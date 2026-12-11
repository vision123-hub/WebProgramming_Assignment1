import { useEffect, useState } from 'react';

const validUrl = 'https://jsonplaceholder.typicode.com/posts/1';
const missingUrl = 'https://jsonplaceholder.typicode.com/posts/999999';

export default function Exercise4() {
  const [url, setUrl] = useState('');
  const [requestNumber, setRequestNumber] = useState(0);
  const [responseInfo, setResponseInfo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (requestNumber === 0) return undefined;

    const controller = new AbortController();

    async function inspectResponse() {
      setLoading(true);
      setError('');
      setResponseInfo(null);

      try {
        const response = await fetch(url, { signal: controller.signal });
        const contentType = response.headers.get('content-type') || 'Not provided';

        if (!controller.signal.aborted) {
          setResponseInfo({
            status: response.status,
            contentType,
            ok: response.ok,
          });
        }
      } catch (requestError) {
        if (!controller.signal.aborted && requestError.name !== 'AbortError') {
          setError(requestError.message || 'Could not inspect the response.');
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    inspectResponse();
    return () => controller.abort();
  }, [requestNumber, url]);

  function checkUrl(nextUrl) {
    setUrl(nextUrl);
    setRequestNumber((number) => number + 1);
  }

  return (
    <article className="exercise-panel" id="exercise-4">
      <p className="eyebrow">Exercise 4</p>
      <h2>Check the HTTP status and Content-Type</h2>
      <p>Inspect a successful response and a missing resource. A 404 response still resolves, so check <code>response.ok</code>.</p>
      <div className="exercise-actions">
        <button className="button" type="button" disabled={loading} onClick={() => checkUrl(validUrl)}>
          Test valid JSON (200)
        </button>
        <button className="button" type="button" disabled={loading} onClick={() => checkUrl(missingUrl)}>
          Test missing resource (404)
        </button>
      </div>
      {loading && <p className="message" role="status">Checking response...</p>}
      {error && <p className="message error" role="alert">{error}</p>}
      {responseInfo && (
        <dl className="response-details" aria-live="polite">
          <div><dt>HTTP status</dt><dd>{responseInfo.status}</dd></div>
          <div><dt>Content-Type</dt><dd>{responseInfo.contentType}</dd></div>
          <div><dt>response.ok</dt><dd>{String(responseInfo.ok)}</dd></div>
        </dl>
      )}
      <pre><code>{`const response = await fetch(url);
console.log(response.status);
console.log(response.headers.get('content-type'));
if (!response.ok) throw new Error(\`HTTP \${response.status}\`);
const data = await response.json();`}</code></pre>
    </article>
  );
}
