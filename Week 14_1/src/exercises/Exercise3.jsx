import { useEffect, useState } from 'react';

const postUrl = 'https://jsonplaceholder.typicode.com/posts/1';

export default function Exercise3() {
  const [requestNumber, setRequestNumber] = useState(0);
  const [comparison, setComparison] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (requestNumber === 0) return undefined;

    const controller = new AbortController();

    async function compareParsingMethods() {
      setLoading(true);
      setError('');
      setComparison(null);

      try {
        const response = await fetch(postUrl, { signal: controller.signal });
        if (!response.ok) throw new Error(`The API returned HTTP ${response.status}.`);

        const responseCopy = response.clone();
        const parsedByResponse = await response.json();
        const responseText = await responseCopy.text();
        const parsedByJsonParse = JSON.parse(responseText);

        if (!controller.signal.aborted) {
          setComparison({
            responseTitle: parsedByResponse.title,
            parsedTitle: parsedByJsonParse.title,
            matches: JSON.stringify(parsedByResponse) === JSON.stringify(parsedByJsonParse),
          });
        }
      } catch (requestError) {
        if (!controller.signal.aborted && requestError.name !== 'AbortError') {
          setError(requestError.message || 'Could not compare the JSON parsing methods.');
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    compareParsingMethods();
    return () => controller.abort();
  }, [requestNumber]);

  return (
    <article className="exercise-panel" id="exercise-3">
      <p className="eyebrow">Exercise 3</p>
      <h2><code>JSON.parse(text)</code> vs. <code>response.json()</code></h2>
      <p>
        <code>response.json()</code> asynchronously reads and parses the response
        body. <code>JSON.parse()</code> synchronously parses text already in memory.
      </p>
      <button
        className="button"
        type="button"
        disabled={loading}
        onClick={() => setRequestNumber((number) => number + 1)}
      >
        {loading ? 'Comparing...' : 'Compare both methods'}
      </button>
      {error && <p className="message error" role="alert">{error}</p>}
      {comparison && (
        <div className="exercise-demo-result" aria-live="polite">
          <p><strong>response.json():</strong> {comparison.responseTitle}</p>
          <p><strong>JSON.parse(text):</strong> {comparison.parsedTitle}</p>
          <p>Both methods returned matching data: {comparison.matches ? 'Yes' : 'No'}.</p>
        </div>
      )}
    </article>
  );
}
