import { Link } from 'react-router-dom';
import { assignmentPath } from '../routePath.js';

export default function NotFound({ basePath = '' }) {
  return (
    <section className="not-found-card" aria-labelledby="not-found-title">
      <p className="eyebrow">404 · Page not found</p>
      <h1 id="not-found-title">This page took a wrong turn.</h1>
      <p>The address may be incorrect, or the page may have moved.</p>
      <div className="button-row">
        <Link className="button button--primary" to={assignmentPath(basePath)}>Return home</Link>
        {basePath && (
          <Link className="button button--quiet" to={assignmentPath(basePath, 'projects')}>
            Browse projects
          </Link>
        )}
        {!basePath && (
          <Link className="button button--quiet" to="/">
            Back to assignments
          </Link>
        )}
      </div>
    </section>
  );
}
