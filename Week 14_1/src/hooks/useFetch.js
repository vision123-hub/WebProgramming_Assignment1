import { useEffect, useState } from 'react';

export default function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(Boolean(url));
  const [error, setError] = useState('');
  const [requestVersion, setRequestVersion] = useState(0);

  useEffect(() => {
    if (!url) {
      setData(null);
      setLoading(false);
      setError('');
      return undefined;
    }

    const controller = new AbortController();
    setData(null);
    setLoading(true);
    setError('');

    async function getData() {
      try {
        const response = await fetch(url, {
          signal: controller.signal,
          headers: { Accept: 'application/vnd.github+json' },
        });
        if (!response.ok) {
          if (response.status === 403 || response.status === 429) {
            const remaining = response.headers.get('x-ratelimit-remaining');
            const resetAt = Number(response.headers.get('x-ratelimit-reset'));
            if (response.status === 429 || remaining === '0') {
              const retryTime = Number.isFinite(resetAt) && resetAt > 0
                ? new Date(resetAt * 1000).toLocaleTimeString([], {
                  hour: 'numeric',
                  minute: '2-digit',
                })
                : '';
              throw new Error(
                retryTime
                  ? `GitHub API rate limit reached. Try again at ${retryTime}.`
                  : 'GitHub API rate limit reached. Please try again later.',
              );
            }
            throw new Error('GitHub denied this request. Please try again later.');
          }
          if (response.status === 404) {
            throw new Error('The requested GitHub profile or repository could not be found.');
          }
          throw new Error(`GitHub request failed (HTTP ${response.status}).`);
        }
        const result = await response.json();
        if (!controller.signal.aborted) setData(result);
      } catch (requestError) {
        if (!controller.signal.aborted && requestError.name !== 'AbortError') {
          setError(requestError.message || 'Could not connect to the GitHub API.');
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    getData();
    return () => controller.abort();
  }, [url, requestVersion]);

  function refresh() {
    setRequestVersion((version) => version + 1);
  }

  return { data, loading, error, refresh };
}
