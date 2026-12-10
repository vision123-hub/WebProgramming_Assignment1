import { useEffect, useState } from 'react';

const postUrl = 'https://jsonplaceholder.typicode.com/posts/1';

const asyncEffectExample = `useEffect(() => {
  const controller = new AbortController();

  async function loadPost() {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) throw new Error(\`HTTP \${response.status}\`);
    setPost(await response.json());
  }

  loadPost();
  return () => controller.abort();
}, [url]);`;

export default function Exercises() {
  const [requestNumber, setRequestNumber] = useState(0);
  const [post, setPost] = useState(null);
  const [responseInfo, setResponseInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [parsedPost, setParsedPost] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadPost() {
      setLoading(true);
      setError('');
      setPost(null);
      setResponseInfo(null);
      setParsedPost(null);

      try {
        const response = await fetch(postUrl, { signal: controller.signal });
        const contentType = response.headers.get('content-type') || 'Not provided';
        setResponseInfo({ status: response.status, contentType });
        if (!response.ok) {
          throw new Error(`The practice API returned HTTP ${response.status}.`);
        }

        const result = await response.json();
        if (!result || typeof result.title !== 'string' || typeof result.body !== 'string') {
          throw new Error('The practice API returned an unexpected post.');
        }
        setPost(result);
      } catch (requestError) {
        if (requestError.name !== 'AbortError') {
          setError(requestError.message || 'Could not load the practice post.');
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadPost();
    return () => controller.abort();
  }, [requestNumber]);

  function parsePostText() {
    if (!post) return;
    setParsedPost(JSON.parse(JSON.stringify(post)));
  }

  return (
    <section className="content-page api-exercises">
      <p className="eyebrow">Week 14 · Practice</p>
      <h1>API Integration Exercises</h1>
      <p>These exercises demonstrate the fetch, response, and cleanup patterns used by this portfolio.</p>

      <div className="exercise-list">
        <article className="exercise-panel">
          <p className="eyebrow">Exercise 1</p>
          <h2>Keep async work inside an effect</h2>
          <p>
            An <code>async</code> effect callback returns a Promise, but React expects an optional cleanup
            function. Define an async function inside the effect, call it, and return cleanup separately.
          </p>
          <pre><code>{asyncEffectExample}</code></pre>
        </article>

        <article className="exercise-panel">
          <p className="eyebrow">Exercise 2</p>
          <h2>Fetch a post when the page loads</h2>
          {loading && <p className="message" role="status">Loading a live JSONPlaceholder post...</p>}
          {error && (
            <div className="message error" role="alert">
              <p>{error}</p>
              <button className="button" type="button" onClick={() => setRequestNumber((number) => number + 1)}>
                Try again
              </button>
            </div>
          )}
          {post && (
            <div className="post-example">
              <h3>{post.title}</h3>
              <p>{post.body}</p>
              <p className="post-example__meta">Post {post.id} · User {post.userId}</p>
            </div>
          )}
        </article>

        <article className="exercise-panel">
          <p className="eyebrow">Exercise 3</p>
          <h2>Compare JSON parsing methods</h2>
          <p>
            <code>response.json()</code> reads and parses a network response asynchronously.
            <code> JSON.parse(text)</code> parses a string that is already in memory.
          </p>
          <button className="button" type="button" onClick={parsePostText} disabled={!post}>
            Parse the fetched post text
          </button>
          {parsedPost && (
            <pre className="parsed-json" aria-live="polite">
              <code>{JSON.stringify(parsedPost, null, 2)}</code>
            </pre>
          )}
        </article>

        <article className="exercise-panel">
          <p className="eyebrow">Exercise 4</p>
          <h2>Inspect the HTTP response</h2>
          <p>Check <code>response.ok</code> before treating a fetch response as successful.</p>
          {responseInfo ? (
            <dl className="response-details">
              <div><dt>HTTP status</dt><dd>{responseInfo.status}</dd></div>
              <div><dt>Content-Type</dt><dd>{responseInfo.contentType}</dd></div>
            </dl>
          ) : (
            <p className="message" role="status">{loading ? 'Waiting for the API response...' : 'No response details are available.'}</p>
          )}
          <button className="button" type="button" onClick={() => setRequestNumber((number) => number + 1)} disabled={loading}>
            Fetch response again
          </button>
        </article>
      </div>
    </section>
  );
}
