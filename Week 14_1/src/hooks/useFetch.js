import { useEffect, useState } from 'react';

export default function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(Boolean(url));
  const [error, setError] = useState('');

  useEffect(() => {
    if (!url) {
      setLoading(false);
      return undefined;
    }

    const controller = new AbortController();
    setLoading(true);
    setError('');

    async function getData() {
      try {
        const response = await fetch(url, {
          signal: controller.signal,
          headers: { Accept: 'application/vnd.github+json' },
        });
        if (!response.ok) {
          if (response.status === 403) {
            throw new Error('GitHub API rate limit reached. Please try again later.');
          }
          if (response.status === 404) {
            throw new Error('The requested GitHub repository could not be found.');
          }
          throw new Error(`GitHub request failed (HTTP ${response.status}).`);
        }
        const result = await response.json();
        setData(result);
      } catch (requestError) {
        if (requestError.name !== 'AbortError') {
          setError(requestError.message || 'Could not connect to the GitHub API.');
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    getData();
    return () => controller.abort();
  }, [url]);

  return { data, loading, error };
}
