import { useEffect, useState } from 'react';

const postUrl = 'https://jsonplaceholder.typicode.com/posts/1';

const exampleCode = `useEffect(() => {
  const controller = new AbortController();

  async function loadPost() {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) throw new Error(\`HTTP \${response.status}\`);
    const result = await response.json();
    if (!controller.signal.aborted) setPost(result);
  }

  loadPost();
  return () => controller.abort();
}, [url]);`;

function AsyncEffectDemo() {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function loadPost() {
      try {
        const response = await fetch(postUrl, { signal: controller.signal });
        if (!response.ok) throw new Error(`The API returned HTTP ${response.status}.`);
        const result = await response.json();
        if (!controller.signal.aborted) setPost(result);
      } catch (requestError) {
        if (!controller.signal.aborted && requestError.name !== 'AbortError') {
          setError(requestError.message || 'Could not load the example post.');
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadPost();
    return () => controller.abort();
  }, []);

  if (loading) return <p className="message" role="status">Loading the effect example...</p>;
  if (error) return <p className="message error" role="alert">{error}</p>;
  return <p className="exercise-demo-result">Loaded post {post.id}: {post.title}</p>;
}

export default function Exercise1() {
  const [showDemo, setShowDemo] = useState(false);

  return (
    <article className="exercise-panel" id="exercise-1">
      <p className="eyebrow">Exercise 1</p>
      <h2>Why can’t the <code>useEffect</code> callback itself be async?</h2>
      <p>
        An async function returns a Promise, but an effect may return only a cleanup
        function. Put the async work inside the effect, then return cleanup normally.
        Closing the demo unmounts it and aborts its request.
      </p>
      <button
        className="button"
        type="button"
        aria-expanded={showDemo}
        aria-controls="async-effect-demo"
        onClick={() => setShowDemo((visible) => !visible)}
      >
        {showDemo ? 'Close async-effect demo' : 'Run async-effect demo'}
      </button>
      {showDemo && (
        <div className="exercise-demo-result" id="async-effect-demo">
          <AsyncEffectDemo />
        </div>
      )}
      <pre><code>{exampleCode}</code></pre>
    </article>
  );
}
