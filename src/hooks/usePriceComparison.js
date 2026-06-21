/**
 * Custom React Hook: usePriceComparison
 *
 * Glues together the SerpApi search service and the Groq parsing service
 * to provide a clean interface for the frontend UI.
 *
 * States managed:
 *   - loading: boolean
 *   - error: { message, retry } | null
 *   - comparisonData: Array<{store, title, price, url}> | null
 */

import { useState, useCallback, useRef } from 'react';
import { fetchRawStoreData, SerpApiError } from '../services/serpApiService';
import { parsePricesWithGroq, GroqParseError } from '../services/groqParserService';

/**
 * @typedef {Object} PriceComparisonResult
 * @property {string} store - Store display name (e.g. "Builders", "Leroy Merlin")
 * @property {string|null} title - Product title as extracted by Groq
 * @property {number|null} price - Price in ZAR, or null if not found
 * @property {string|null} url - Product URL, or null if not found
 */

/**
 * @typedef {Object} UsePriceComparisonReturn
 * @property {Array<PriceComparisonResult>|null} comparisonData - The parsed pricing results
 * @property {boolean} loading - True while a request is in-flight
 * @property {{message: string, retry: Function}|null} error - Error state with retry callback
 * @property {Function} searchProduct - Triggers a new price comparison search
 * @property {Function} reset - Clears all state back to initial
 */

const FREE_TIER_LIMIT_MSG =
  'SerpApi monthly free-tier limit reached (100 searches). ' +
  'Please upgrade your SerpApi plan or wait for the next billing cycle to continue using live price comparisons.';

/**
 * @param {string} productQuery - The product to search for
 * @returns {Promise<Array<PriceComparisonResult>>}
 */
async function executeFullComparison(productQuery) {
  // Step 1: Fetch raw search data from SerpApi
  const rawData = await fetchRawStoreData(productQuery);

  // Step 2: Parse prices via Groq
  const parsed = await parsePricesWithGroq(rawData);

  return parsed;
}

/**
 * usePriceComparison hook
 *
 * @returns {UsePriceComparisonReturn}
 */
export default function usePriceComparison() {
  const [comparisonData, setComparisonData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const lastQuery = useRef('');

  const searchProduct = useCallback(async (productQuery) => {
    if (!productQuery || productQuery.trim().length < 2) {
      setError({ message: 'Please enter at least 2 characters to search.' });
      return;
    }

    const trimmed = productQuery.trim();
    lastQuery.current = trimmed;

    setLoading(true);
    setError(null);
    setComparisonData(null);

    try {
      const results = await executeFullComparison(trimmed);
      setComparisonData(results);
    } catch (err) {
      let message = err.message || 'An unexpected error occurred during price comparison.';

      // Friendly messaging for SerpApi free-tier limit
      if (err instanceof SerpApiError && (err.status === 429 || err.status === 403)) {
        message = FREE_TIER_LIMIT_MSG;
      }

      setError({
        message,
        retry: () => searchProduct(trimmed),
      });
    } finally {
      setLoading(false);
    }
  }, []);

  const reset = useCallback(() => {
    setComparisonData(null);
    setLoading(false);
    setError(null);
    lastQuery.current = '';
  }, []);

  return { comparisonData, loading, error, searchProduct, reset };
}