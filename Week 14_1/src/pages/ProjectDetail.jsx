import { useParams, Link } from 'react-router-dom';
import useFetch from '../hooks/useFetch.js';

export default function ProjectDetail({
  commitCount = 3,
  backTo = '/projects',
  backLabel = 'projects',
}) {
  const { name } = useParams();
  const safeName = encodeURIComponent(name || '');
  const repoUrl = `https://api.github.com/repos/vision123-hub/${safeName}`;
  const commitsUrl = `${repoUrl}/commits?per_page=${commitCount}`;
  const repoRequest = useFetch(repoUrl);
  const commitsRequest = useFetch(commitsUrl);
  const commits = Array.isArray(commitsRequest.data) ? commitsRequest.data : [];

  return (
    <section className="content-page">
      <Link className="back-link" to={backTo}>← Back to {backLabel}</Link>
      {repoRequest.loading && <p role="status">Loading repository...</p>}
      {repoRequest.error && (
        <div className="message error" role="alert">
          <p>{repoRequest.error}</p>
          <button className="button" type="button" onClick={repoRequest.refresh}>Try again</button>
        </div>
      )}
      {!repoRequest.loading && !repoRequest.error && !repoRequest.data && (
        <p className="message" role="status">No repository information was returned.</p>
      )}
      {repoRequest.data && (
        <article className="repo-detail">
          <p className="eyebrow">Repository</p>
          <h1>{repoRequest.data.name || 'Repository information unavailable'}</h1>
          <p>{repoRequest.data.description || 'No description provided.'}</p>
          <dl className="repo-stats">
            <div><dt>Language</dt><dd>{repoRequest.data.language || 'Not listed'}</dd></div>
            <div><dt>Stars</dt><dd>{repoRequest.data.stargazers_count ?? '—'}</dd></div>
            <div><dt>Forks</dt><dd>{repoRequest.data.forks_count ?? '—'}</dd></div>
            <div><dt>Created</dt><dd>{repoRequest.data.created_at ? new Date(repoRequest.data.created_at).toLocaleDateString() : 'Not listed'}</dd></div>
            <div><dt>Updated</dt><dd>{repoRequest.data.updated_at ? new Date(repoRequest.data.updated_at).toLocaleDateString() : 'Not listed'}</dd></div>
          </dl>
          <section aria-label="Repository topics">
            <h2>Topics</h2>
            {Array.isArray(repoRequest.data.topics) && repoRequest.data.topics.length > 0 ? (
              <ul className="repo-topics">
                {repoRequest.data.topics.map((topic) => <li key={topic}>{topic}</li>)}
              </ul>
            ) : <p className="repo-topic-empty">No topics listed.</p>}
          </section>
          {repoRequest.data.html_url && (
            <a className="button primary" href={repoRequest.data.html_url} target="_blank" rel="noopener noreferrer">
              Open repository on GitHub ↗
            </a>
          )}
          <h2>Last {commitCount} commits</h2>
          {commitsRequest.loading && <p role="status">Loading commits...</p>}
          {commitsRequest.error && (
            <div className="message error" role="alert">
              <p>{commitsRequest.error}</p>
              <button className="button" type="button" onClick={commitsRequest.refresh}>Try again</button>
            </div>
          )}
          {!commitsRequest.loading && !commitsRequest.error && commits.length === 0 && (
            <p>No commits are available.</p>
          )}
          {commits.length > 0 && (
            <ul className="commit-list">
              {commits.slice(0, commitCount).map((commit) => (
                <li key={commit.sha}>
                  <strong>{commit.commit?.message || 'Commit message unavailable'}</strong>
                  <p>
                    {commit.commit?.author?.name || 'Author unavailable'}
                    {' · '}
                    {commit.commit?.author?.date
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
