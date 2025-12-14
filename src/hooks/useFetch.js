import { useState, useEffect, useCallback } from 'react';

/**
 * Custom hook for data fetching with automatic loading/error handling
 * @param {Function} fetchFn - Async function that returns data
 * @param {Array} dependencies - Dependencies array for refetching
 * @param {boolean} immediate - Whether to fetch immediately on mount
 */
export const useFetch = (fetchFn, dependencies = [], immediate = true) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(immediate);
  const [error, setError] = useState(null);

  const execute = useCallback(async (...args) => {
    try {
      setLoading(true);
      setError(null);
      const result = await fetchFn(...args);
      setData(result);
      return result;
    } catch (err) {
      setError(err.message || 'An error occurred');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [fetchFn]);

  useEffect(() => {
    if (immediate) {
      execute();
    }
  }, dependencies);

  return { data, loading, error, refetch: execute };
};
