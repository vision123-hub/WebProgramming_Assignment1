import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="not-found-card" aria-labelledby="not-found-title">
      <p className="eyebrow">404 · Page not found</p>
      <h1 id="not-found-title">This page took a wrong turn.</h1>
      <p>The address may be incorrect, or the page may have moved.</p>
      <div className="button-row">
        <Link className="button button--primary" to="/">Return home</Link>
        <Link className="button button--quiet" to="/projects">Browse projects</Link>
      </div>
    </section>
  );
}
