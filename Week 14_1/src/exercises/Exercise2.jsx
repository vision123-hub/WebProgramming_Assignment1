import { useEffect, useState } from 'react';

const postUrl = 'https://jsonplaceholder.typicode.com/posts/1';

export default function Exercise2() {
  const [requestNumber, setRequestNumber] = useState(0);
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function loadPost() {
      setLoading(true);
      setError('');
      setPost(null);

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
  }, [requestNumber]);

  return (
    <article className="exercise-panel" id="exercise-2">
      <p className="eyebrow">Exercise 2</p>
      <h2>Fetch post #1 when the page loads</h2>
      {loading && <p className="message" role="status">Loading a live JSONPlaceholder post...</p>}
      {error && <p className="message error" role="alert">{error}</p>}
      {post && (
        <div className="post-example">
          <h3>{post.title}</h3>
          <p>{post.body}</p>
          <p className="post-example__meta">Post {post.id} · User {post.userId}</p>
        </div>
      )}
      <button
        className="button"
        type="button"
        disabled={loading}
        onClick={() => setRequestNumber((number) => number + 1)}
      >
        Fetch post again
      </button>
    </article>
  );
}
