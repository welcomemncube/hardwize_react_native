require('dotenv').config();
const express = require('express');
const { priceFrom } = require('./utils');

const app = express();
const port = process.env.PORT || 3001;
const cache = new Map();
const CACHE_MS = 15 * 60 * 1000;
const retailers = [
  ['Builders', 'builders.co.za'], ['Leroy Merlin', 'leroymerlin.co.za'],
  ['Cashbuild', 'cashbuild.co.za'], ['Build It', 'buildit.co.za'],
  ['BUCO', 'buco.co.za'], ['Mica', 'mica.co.za'], ['Chamberlains', 'chamberlains.co.za'],
];

app.disable('x-powered-by');
app.use(express.json({ limit: '16kb' }));
app.use((_, res, next) => { res.setHeader('Access-Control-Allow-Origin', process.env.APP_ORIGIN || '*'); res.setHeader('X-Content-Type-Options', 'nosniff'); res.setHeader('X-Frame-Options', 'DENY'); next(); });

async function searchRetailer(name, domain, query) {
  const useSerpApi = process.env.SEARCH_PROVIDER === 'serpapi';
  const url = new URL(useSerpApi ? 'https://serpapi.com/search.json' : `${process.env.SEARXNG_URL || 'http://localhost:8080'}/search`);
  const params = useSerpApi ? { engine: 'google', q: `site:${domain} ${query}`, api_key: process.env.SERPAPI_KEY, google_domain: 'google.co.za', gl: 'za', hl: 'en', num: '5' } : { q: `site:${domain} ${query}`, format: 'json', language: 'en' };
  Object.entries(params).forEach(([key, value]) => url.searchParams.set(key, value));
  const response = await fetch(url);
  const data = await response.json();
  if (!response.ok || data.error) throw new Error(data.error || `SerpApi returned ${response.status}`);
  const results = useSerpApi ? data.organic_results || [] : data.results || [];
  return { store: name, domain, products: results.slice(0, 5).map((item) => ({ title: item.title || '', url: item.link || item.url || '', price: priceFrom(`${item.title || ''} ${item.snippet || item.content || ''}`) })) };
}

async function pricesFor(query) {
  const key = query.trim().toLowerCase();
  const hit = cache.get(key);
  if (hit && Date.now() - hit.at < CACHE_MS) return hit.value;
  const settled = await Promise.allSettled(retailers.map(([name, domain]) => searchRetailer(name, domain, query)));
  const value = settled.map((result, index) => result.status === 'fulfilled' ? result.value : { store: retailers[index][0], domain: retailers[index][1], products: [], error: result.reason.message });
  cache.set(key, { at: Date.now(), value });
  return value;
}

app.get('/health', (_, res) => res.json({ ok: true }));
app.get('/v1/prices', async (req, res) => {
  const query = String(req.query.query || '').trim();
  if (query.length < 2) return res.status(400).json({ error: 'A product query of at least two characters is required.' });
  try { res.json({ query, retailers: await pricesFor(query) }); } catch (error) { res.status(502).json({ error: error.message }); }
});
app.get('/v1/store-products', async (req, res) => {
  const store = String(req.query.store || 'Builders');
  const query = String(req.query.query || 'building materials').trim();
  const retailer = retailers.find(([name]) => name === store);
  if (!retailer) return res.status(404).json({ error: 'Retailer is not configured.' });
  try { res.json(await searchRetailer(retailer[0], retailer[1], query)); } catch (error) { res.status(502).json({ error: error.message }); }
});
app.post('/v1/shopping-list', async (req, res) => {
  const { budget, projectType = 'general hardware' } = req.body || {};
  const useGroq = process.env.LLM_PROVIDER === 'groq';
  if (useGroq && !process.env.GROQ_API_KEY) return res.status(503).json({ error: 'GROQ_API_KEY is missing on the server.' });
  const prompt = `Create exactly 6 South African hardware items for a ${projectType} project within R${budget}. Return JSON only: {"items":[{"name":"string","price":number}]}.`;
  const response = await fetch(useGroq ? 'https://api.groq.com/openai/v1/chat/completions' : `${process.env.OLLAMA_URL || 'http://localhost:11434'}/api/chat`, { method: 'POST', headers: useGroq ? { Authorization: `Bearer ${process.env.GROQ_API_KEY}`, 'Content-Type': 'application/json' } : { 'Content-Type': 'application/json' }, body: JSON.stringify(useGroq ? { model: 'llama-3.3-70b-versatile', messages: [{ role: 'user', content: prompt }], response_format: { type: 'json_object' }, temperature: 0.3, max_tokens: 700 } : { model: process.env.OLLAMA_MODEL || 'llama3.2', messages: [{ role: 'user', content: prompt }], format: 'json', stream: false }) });
  const data = await response.json();
  if (!response.ok) return res.status(response.status).json({ error: data.error?.message || 'Groq request failed.' });
  try { res.json(JSON.parse(useGroq ? data.choices[0].message.content : data.message.content)); } catch { res.status(502).json({ error: 'AI provider returned invalid JSON.' }); }
});

app.listen(port, () => console.log(`HardwareWize API listening on http://localhost:${port}`));
