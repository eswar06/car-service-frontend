import { useCallback, useEffect, useState } from 'react';

const emptyData = [];

export const useAsyncData = (loader, options = {}) => {
  const { enabled = true, initialData = emptyData } = options;
  const [data, setData] = useState(initialData);
  const [loading, setLoading] = useState(enabled);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    if (!enabled) {
      setLoading(false);
      setError(null);
      setData(initialData);
      return initialData;
    }

    setLoading(true);
    setError(null);

    try {
      const result = await loader();
      const nextData = Array.isArray(result) ? result : result ? [result] : [];
      setData(nextData);
      return nextData;
    } catch (err) {
      setError(err);
      return initialData;
    } finally {
      setLoading(false);
    }
  }, [enabled, initialData, loader]);

  useEffect(() => {
    load();
  }, [load]);

  return { data, loading, error, refetch: load };
};
