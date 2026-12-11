import { Link } from 'react-router-dom';

export default function RepoCard({ repo, detailsPath }) {
  const projectPath = detailsPath || `/projects/${encodeURIComponent(repo.name)}`;

  return (
    <article className="repo-card">
      <h2>
        <Link to={projectPath}>{repo.name}</Link>
      </h2>
      <p>{repo.description || 'No description provided.'}</p>
      <div className="repo-meta">
        <span>{repo.language || 'Language not listed'}</span>
        <span aria-label={`${repo.stargazers_count ?? 0} stars`}>★ {repo.stargazers_count ?? 0}</span>
        <span aria-label={`${repo.forks_count ?? 0} forks`}>⑂ {repo.forks_count ?? 0}</span>
      </div>
      {Array.isArray(repo.topics) && repo.topics.length > 0 ? (
        <ul className="repo-topics" aria-label="Repository topics">
          {repo.topics.map((topic) => <li key={topic}>{topic}</li>)}
        </ul>
      ) : <p className="repo-topic-empty">No topics listed.</p>}
      <div className="repo-links">
        <Link to={projectPath}>Repository details →</Link>
        {repo.html_url && <a href={repo.html_url} target="_blank" rel="noopener noreferrer">View on GitHub ↗</a>}
        {repo.homepage && <a href={repo.homepage} target="_blank" rel="noopener noreferrer">Live demo ↗</a>}
      </div>
    </article>
  );
}
