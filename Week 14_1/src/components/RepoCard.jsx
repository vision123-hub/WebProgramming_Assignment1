import { Link } from 'react-router-dom';

export default function RepoCard({ repo }) {
  return (
    <article className="repo-card">
      <h2>
        <Link to={`/projects/${encodeURIComponent(repo.name)}`}>{repo.name}</Link>
      </h2>
      <p>{repo.description || 'No description provided.'}</p>
      <div className="repo-meta">
        <span>{repo.language || 'Language not listed'}</span>
        <span aria-label={`${repo.stargazers_count} stars`}>★ {repo.stargazers_count}</span>
      </div>
      <a href={repo.html_url} target="_blank" rel="noreferrer">View on GitHub ↗</a>
    </article>
  );
}
