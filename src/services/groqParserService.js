/**
 * Groq Pricing Parser Service
 *
 * Takes raw SerpApi search results (title, snippet, link) from South African
 * hardware stores and passes them to the Groq LLM to extract structured
 * pricing data in a unified JSON schema.
 *
 * The Groq API is already configured in config.js with the user's key.
 */

import { GROQ_API_KEY } from './config';

const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';
const TIMEOUT_MS = 20000;
// mixtral-8x7b-32768 was retired by Groq. Keep this in one place so a future
// model upgrade does not leave one feature silently using an old model.
const GROQ_MODEL = 'llama-3.3-70b-versatile';

class GroqParseError extends Error {
  constructor(message, status, data) {
    super(message);
    this.name = 'GroqParseError';
    this.status = status;
    this.data = data;
  }
}

/**
 * Builds a concise text block from the raw store data to minimise token usage.
 * Each store entry is formatted as:
 *   [Store: Builders]
 *   - Title: ... | Snippet: ... | URL: ...
 *
 * @param {Array} rawSearchData - The output from fetchRawStoreData()
 * @returns {string} A compact prompt body for Groq
 */
function buildPromptBody(rawSearchData) {
  if (!rawSearchData || rawSearchData.length === 0) {
    return 'No store data was returned. Return prices as null for all stores.';
  }

  const lines = [];
  for (const storeEntry of rawSearchData) {
    lines.push(`[Store: ${storeEntry.store}]`);
    if (storeEntry.error) {
      lines.push(`  ERROR: ${storeEntry.error}`);
    } else if (storeEntry.results.length === 0) {
      lines.push('  No results returned for this store.');
    } else {
      // Only send first 3 results per store to stay within free-tier token limits
      const topResults = storeEntry.results.slice(0, 3);
      for (const result of topResults) {
        const snippetPreview = result.snippet
          ? result.snippet.replace(/\n/g, ' ').substring(0, 200)
          : '';
        lines.push(`  - Title: ${result.title} | Snippet: ${snippetPreview} | URL: ${result.link}`);
      }
    }
  }

  return lines.join('\n');
}

/**
 * Parses raw SerpApi store data into a structured JSON price comparison using
 * the Groq LLM.
 *
 * @param {Array} rawSearchData - Output from fetchRawStoreData()
 * @returns {Promise<Array<{store: string, title: string, price: number|null, url: string}>>}
 */
export async function parsePricesWithGroq(rawSearchData) {
  const promptBody = buildPromptBody(rawSearchData);

  const systemPrompt = `You are a strict data-extraction engine. Analyze the provided web search snippet data from South African hardware retailers. Extract the exact item price (in ZAR), the product title, and the URL for each store. Return ONLY a valid, minified JSON array matching this exact shape, with no markdown formatting, no code blocks, and no extra text: 
[{"store": "Builders", "title": "Product Name", "price": 450.00, "url": "string"}, {"store": "Leroy Merlin", "title": "Product Name", "price": 420.00, "url": "string"}, {"store": "Cashbuild", "title": "Product Name", "price": null, "url": "string"}]. If a store is missing from the data, or a price is not found, set its price to null.`;

  const userPrompt = `Extract prices from the following raw search data. Remember to return ONLY a valid JSON array, nothing else:\n\n${promptBody}`;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const response = await fetch(GROQ_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: GROQ_MODEL,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        temperature: 0.1, // Low temperature for deterministic extraction
        max_tokens: 1024,
      }),
      signal: controller.signal,
    });
    clearTimeout(timeoutId);

    if (!response.ok) {
      const errorText = await response.text();
      throw new GroqParseError(
        `Groq API error ${response.status}: ${errorText.slice(0, 240)}`,
        response.status,
        errorText
      );
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || '';

    if (!content.trim()) {
      throw new GroqParseError('Groq returned empty content', 500);
    }

    // Strip any markdown code fences the model may add
    const cleaned = content
      .replace(/```json\s*/gi, '')
      .replace(/```\s*/g, '')
      .trim();

    const parsed = JSON.parse(cleaned);

    // Validate shape – must be an array
    if (!Array.isArray(parsed)) {
      throw new GroqParseError('Groq response was not a JSON array', 500, cleaned);
    }

    // Normalise: ensure every object has store, title, price, url
    return parsed.map((entry) => ({
      store: entry.store || null,
      title: entry.title || null,
      price: typeof entry.price === 'number' ? entry.price : null,
      url: entry.url || null,
    }));
  } catch (error) {
    clearTimeout(timeoutId);
    if (error instanceof GroqParseError) throw error;
    if (error.name === 'AbortError') {
      throw new GroqParseError('Groq request timed out after 20s', 408);
    }
    // If JSON parsing fails, return a fallback array of nulls for each store
    if (error instanceof SyntaxError) {
      // Extract store names from the input to build a valid fallback
      const storeNames = (rawSearchData || []).map((s) => s.store);
      return storeNames.map((store) => ({
        store,
        title: null,
        price: null,
        url: null,
      }));
    }
    throw new GroqParseError('Network error contacting Groq', 0);
  }
}

export { GroqParseError };
