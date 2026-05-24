/**
 * API Service Layer
 * Handles all external API calls with error handling and timeout support
 */

import { GROQ_API_KEY } from './config';

const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

const API_TIMEOUT = 15000; // 15 seconds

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
  const prompt = `You are a South African hardware expert assistant. 
Create a shopping list for a ${projectType || 'general hardware'} project with a budget of R${budget}.
Return ONLY a JSON array of objects with "name" and "price" keys (no markdown, no code blocks).
Include exactly 6 items that fit within the budget and are commonly needed for hardware projects.
Prices should be in South African Rands (ZAR).`;

  try {
    const response = await fetchWithTimeout(GROQ_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'mixtral-8x7b-32768',
        messages: [
          {
            role: 'system',
            content: 'You are a hardware and building supply expert. Always respond with valid JSON arrays only.',
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        temperature: 0.7,
        max_tokens: 1024,
      }),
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
    const content = data.choices[0]?.message?.content || '[]';

    // Parse the JSON response - clean it if needed
    const cleaned = content
      .replace(/```json/g, '')
      .replace(/```/g, '')
      .trim();

    return JSON.parse(cleaned);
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
  // Simulate comparing prices across stores
  return new Promise((resolve) => {
    setTimeout(() => {
      const { STORES } = require('../data/stores');
      const comparisons = STORES.slice(0, 5).map((store) => ({
        store: store.fullName || store.name,
        storeColor: store.color,
        price: Math.floor(Math.random() * 200) + 50,
        inStock: Math.random() > 0.2,
      }));
      resolve(comparisons);
    }, 600);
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