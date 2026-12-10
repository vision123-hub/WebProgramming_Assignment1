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
        <span aria-label={`${repo.stargazers_count ?? 0} stars`}>★ {repo.stargazers_count ?? 0}</span>
        <span aria-label={`${repo.forks_count ?? 0} forks`}>⑂ {repo.forks_count ?? 0}</span>
      </div>
      {Array.isArray(repo.topics) && repo.topics.length > 0 && (
        <ul className="repo-topics" aria-label="Repository topics">
          {repo.topics.map((topic) => <li key={topic}>{topic}</li>)}
        </ul>
      )}
      <div className="repo-links">
        {repo.html_url && <a href={repo.html_url} target="_blank" rel="noreferrer">View on GitHub ↗</a>}
        {repo.homepage && <a href={repo.homepage} target="_blank" rel="noreferrer">Live demo ↗</a>}
      </div>
    </article>
  );
}
