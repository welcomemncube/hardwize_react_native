/**
 * API Service Layer
 * Handles all external API calls with error handling and timeout support
 */

// API keys live on the server, never in the Expo bundle.
const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'http://192.168.0.247:3001';

const API_TIMEOUT = 15000; // 15 seconds
// mixtral-8x7b-32768 is no longer available on Groq and produces a 400.
const GROQ_MODEL = 'llama-3.3-70b-versatile';

class ApiError extends Error {
  constructor(message, status, data) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
  }
}

async function fetchWithTimeout(url, options = {}, timeout = API_TIMEOUT) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
    });
    clearTimeout(timeoutId);
    return response;
  } catch (error) {
    clearTimeout(timeoutId);
    if (error.name === 'AbortError') {
      throw new ApiError('Request timed out. Please check your connection.', 408);
    }
    throw new ApiError('Network error. Please check your connection.', 0);
  }
}

export async function fetchProducts(searchQuery) {
  if (!searchQuery || searchQuery.trim().length < 2) {
    return [];
  }

  // Simulate API call - in production, this would hit your backend
  return new Promise((resolve) => {
    setTimeout(() => {
      const { MATLAND_PRODUCTS, SEARCH_RESULTS } = require('../data/stores');
      const query = searchQuery.toLowerCase();

      // Search Matland products
      const matlandResults = MATLAND_PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query)
      ).map((p) => ({
        id: p.id,
        name: p.name,
        price: p.price,
        store: 'Matland Hardware',
        storeColor: '#2E7D32',
        inStock: p.inStock,
        emoji: getProductEmoji(p.category),
      }));

      // Check if any main search results match
      const mainResults = SEARCH_RESULTS.filter(
        (r) => r.name.toLowerCase().includes(query)
      ).map((r) => ({
        id: r.id,
        name: r.name,
        bestPrice: r.bestPrice,
        bestStore: r.bestStore,
        savings: r.savings,
        emoji: r.emoji,
        storesCompared: r.storesCompared,
      }));

      resolve({ matlandResults, mainResults });
    }, 800); // Simulated network delay
  });
}

export async function generateShoppingListWithAI(budget, projectType) {
  try {
    const response = await fetchWithTimeout(`${API_BASE_URL}/v1/shopping-list`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ budget, projectType }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      throw new ApiError(
        `AI service error: ${response.status}`,
        response.status,
        errorData
      );
    }

    const data = await response.json();
    return Array.isArray(data.items) ? data.items : [];
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    // Fallback: return local suggestions if API fails
    const { AI_SUGGESTIONS } = require('../data/stores');
    return AI_SUGGESTIONS.map((item) => ({
      name: item.name,
      price: item.price,
    }));
  }
}

export async function getStorePriceComparison(productName) {
  // Live results from the configured South African retailers. We deliberately
  // show a price only when it appears in the retailer's search result; the AI
  // must never invent a retail price.
  const response = await fetchWithTimeout(`${API_BASE_URL}/v1/prices?query=${encodeURIComponent(productName)}`);
  if (!response.ok) throw new ApiError(`Price service error: ${response.status}`, response.status);
  const data = await response.json();
  const rawStoreData = data.retailers || [];
  const { STORES } = require('../data/stores');

  return rawStoreData.map((storeData) => {
    const store = STORES.find((item) => item.name === storeData.store);
    const firstPricedResult = storeData.results.find((result) => result.price !== null);

    return {
      store: storeData.store,
      storeColor: store?.color || '#64748B',
      price: firstPricedResult?.price ?? null,
      inStock: Boolean(firstPricedResult),
      productName: firstPricedResult?.title || null,
      url: firstPricedResult?.link || null,
    };
  });
}

function getProductEmoji(category) {
  const emojis = {
    Tools: '🔧',
    Safety: '🦺',
    'Power Tools': '🛠️',
    Painting: '🎨',
    Ladders: '🪜',
    Plumbing: '🔩',
  };
  return emojis[category] || '📦';
}

export { ApiError };
