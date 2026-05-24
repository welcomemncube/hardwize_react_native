/**
 * Custom hook for API calls with loading states, error handling, and retry logic
 */

import { useState, useCallback, useRef } from 'react';

export default function useApi(apiFunction) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const retryCount = useRef(0);
  const mountedRef = useRef(true);

  const execute = useCallback(async (...args) => {
    setLoading(true);
    setError(null);
    retryCount.current = 0;

    const attempt = async () => {
      try {
        const result = await apiFunction(...args);
        if (mountedRef.current) {
          setData(result);
          setLoading(false);
          return result;
        }
      } catch (err) {
        if (retryCount.current < 2 && err.status >= 500) {
          retryCount.current += 1;
          await new Promise((r) => setTimeout(r, 1000 * retryCount.current));
          return attempt();
        }
        if (mountedRef.current) {
          setError({
            message: err.message || 'An unexpected error occurred',
            status: err.status || 0,
            retry: () => execute(...args),
          });
          setLoading(false);
        }
        throw err;
      }
    };

    return attempt();
  }, [apiFunction]);

  const reset = useCallback(() => {
    setData(null);
    setError(null);
    setLoading(false);
  }, []);

  return { data, loading, error, execute, reset };
}