/**
 * SerpApi Search Service
 * 
 * Uses SerpApi as a proxy to query Google for product prices from
 * South African hardware stores without triggering CORS blocks or IP bans.
 * 
 * Free tier: 100 searches/month on SerpApi.
 *
 * Stores targeted:
 *   - Builders Warehouse (builders.co.za)
 *   - Leroy Merlin (leroymerlin.co.za)
 *   - Cashbuild (cashbuild.co.za)
 */

import { SERPAPI_KEY } from './config';

const SERPAPI_BASE = 'https://serpapi.com/search.json';
const TIMEOUT_MS = 15000;
const SERPAPI_PARAMS = {
  engine: 'google',
  // Setting Google search country to South Africa for ZAR pricing
  google_domain: 'google.co.za',
  gl: 'za',
  hl: 'en',
  num: 5, // Keep results low for free-tier optimization
};

class SerpApiError extends Error {
  constructor(message, status, data) {
    super(message);
    this.name = 'SerpApiError';
    this.status = status;
    this.data = data;
  }
}

/**
 * Fetches organic search results from SerpApi for a single site-targeted query.
 * @param {string} siteDomain - The store domain (e.g. 'builders.co.za')
 * @param {string} productQuery - The product the user searched for
 * @returns {Promise<Array<{title: string, snippet: string, link: string}>>}
 */
async function fetchSiteResults(siteDomain, productQuery) {
  const q = `site:${siteDomain} ${productQuery}`;

  const url = new URL(SERPAPI_BASE);
  url.searchParams.set('q', q);
  url.searchParams.set('api_key', SERPAPI_KEY);
  url.searchParams.set('engine', SERPAPI_PARAMS.engine);
  url.searchParams.set('google_domain', SERPAPI_PARAMS.google_domain);
  url.searchParams.set('gl', SERPAPI_PARAMS.gl);
  url.searchParams.set('hl', SERPAPI_PARAMS.hl);
  url.searchParams.set('num', String(SERPAPI_PARAMS.num));

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const response = await fetch(url.toString(), { signal: controller.signal });
    clearTimeout(timeoutId);

    if (!response.ok) {
      const text = await response.text();
      // Detect SerpApi free-tier exhaustion (account limit)
      if (response.status === 429 || response.status === 403) {
        throw new SerpApiError(
          'SerpApi monthly free-tier limit reached (100 searches). Please upgrade or wait for the next billing cycle.',
          response.status,
          text
        );
      }
      throw new SerpApiError(`SerpApi error: ${response.status}`, response.status, text);
    }

    const data = await response.json();

    // If there's an error in the payload (e.g. invalid key)
    if (data.error) {
      throw new SerpApiError(data.error, 400, data);
    }

    // Map organic_results to minimal payload (title, snippet, link)
    const organic = data.organic_results || [];
    return organic.map((result) => ({
      title: result.title || '',
      snippet: result.snippet || '',
      link: result.link || '',
      // Google result snippets commonly contain the current price. Preserve it
      // as a number so the UI can display a live result without AI guessing.
      price: extractZarPrice(`${result.title || ''} ${result.snippet || ''}`),
    }));
  } catch (error) {
    clearTimeout(timeoutId);
    if (error instanceof SerpApiError) throw error;
    if (error.name === 'AbortError') {
      throw new SerpApiError('SerpApi request timed out after 15s', 408);
    }
    throw new SerpApiError('Network error contacting SerpApi', 0);
  }
}

/**
 * Maps a short SerpApi store key to the full display name.
 */
function extractZarPrice(text) {
  // Supports R95, R 95.00, and R1 299,99. Returns null when the source did
  // not publish a price—absence is more honest than an estimate.
  const match = text.match(/(?:^|\s)R\s?([\d\s,.]+)(?:\s|$)/i);
  if (!match) return null;
  const normalised = match[1].replace(/\s/g, '').replace(/,/g, '.');
  const value = Number.parseFloat(normalised.replace(/\.(?=.*\.)/g, ''));
  return Number.isFinite(value) ? value : null;
}

function storeDisplayName(siteDomain) {
  const map = {
    'builders.co.za': 'Builders',
    'leroymerlin.co.za': 'Leroy Merlin',
    'cashbuild.co.za': 'Cashbuild',
    'buildit.co.za': 'Build It',
    'buco.co.za': 'BUCO',
    'mica.co.za': 'Mica',
    'chamberlains.co.za': 'Chamberlains',
  };
  return map[siteDomain] || siteDomain;
}

/**
 * Main export: fetches raw search data from all three stores concurrently.
 *
 * @param {string} productQuery - The product name to search for (e.g. "cement 50kg")
 * @returns {Promise<{store: string, results: Array<{title, snippet, link}>}[]>}
 */
export async function fetchRawStoreData(productQuery) {
  if (!productQuery || productQuery.trim().length < 2) {
    return [];
  }

  // These are national retailers with public South African catalogues. New
  // retailers can be added here without touching the UI.
  const storeDomains = [
    'builders.co.za',
    'leroymerlin.co.za',
    'cashbuild.co.za',
    'buildit.co.za',
    'buco.co.za',
    'mica.co.za',
    'chamberlains.co.za',
  ];

  // Fire all three SerpApi requests concurrently
  const results = await Promise.allSettled(
    storeDomains.map((domain) => fetchSiteResults(domain, productQuery.trim()))
  );

  const output = [];

  results.forEach((settled, index) => {
    const domain = storeDomains[index];
    const store = storeDisplayName(domain);

    if (settled.status === 'fulfilled') {
      // Only include stores that returned actual results
      if (settled.value.length > 0) {
        output.push({
          store,
          domain,
          results: settled.value,
        });
      }
    } else {
      // On error, push an empty result so downstream can set price to null
      output.push({
        store,
        domain,
        results: [],
        error: settled.reason?.message || 'Failed to fetch',
      });
    }
  });

  return output;
}

export { SerpApiError };
