import { useParams, Link } from 'react-router-dom';
import useFetch from '../hooks/useFetch.js';

export default function ProjectDetail() {
  const { name } = useParams();
  const safeName = encodeURIComponent(name || '');
  const repoUrl = `https://api.github.com/repos/vision123-hub/${safeName}`;
  const commitsUrl = `${repoUrl}/commits?per_page=3`;
  const repoRequest = useFetch(repoUrl);
  const commitsRequest = useFetch(commitsUrl);

  return (
    <section className="content-page">
      <Link className="back-link" to="/projects">← Back to projects</Link>
      {repoRequest.loading && <p role="status">Loading repository...</p>}
      {repoRequest.error && <p className="message error" role="alert">{repoRequest.error}</p>}
      {repoRequest.data && (
        <article className="repo-detail">
          <p className="eyebrow">Repository</p>
          <h1>{repoRequest.data.name}</h1>
          <p>{repoRequest.data.description || 'No description provided.'}</p>
          <dl className="repo-stats">
            <div><dt>Language</dt><dd>{repoRequest.data.language || 'Not listed'}</dd></div>
            <div><dt>Stars</dt><dd>{repoRequest.data.stargazers_count}</dd></div>
            <div><dt>Forks</dt><dd>{repoRequest.data.forks_count}</dd></div>
            <div><dt>Created</dt><dd>{new Date(repoRequest.data.created_at).toLocaleDateString()}</dd></div>
            <div><dt>Updated</dt><dd>{new Date(repoRequest.data.updated_at).toLocaleDateString()}</dd></div>
          </dl>
          <a className="button primary" href={repoRequest.data.html_url} target="_blank" rel="noreferrer">
            Open repository on GitHub ↗
          </a>
          <h2>Latest commits</h2>
          {commitsRequest.loading && <p role="status">Loading commits...</p>}
          {commitsRequest.error && <p className="message error" role="alert">{commitsRequest.error}</p>}
          {commitsRequest.data && commitsRequest.data.length === 0 && (
            <p>No commits are available.</p>
          )}
          {commitsRequest.data && (
            <ul className="commit-list">
              {commitsRequest.data.slice(0, 3).map((commit) => (
                <li key={commit.sha}>
                  <strong>{commit.commit.message}</strong>
                  <p>
                    {commit.commit.author?.name || 'Author unavailable'}
                    {' · '}
                    {commit.commit.author?.date
                      ? new Date(commit.commit.author.date).toLocaleString()
                      : 'Date unavailable'}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </article>
      )}
    </section>
  );
}
