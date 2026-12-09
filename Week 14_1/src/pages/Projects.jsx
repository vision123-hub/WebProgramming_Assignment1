import { useState } from 'react';
import useFetch from '../hooks/useFetch.js';
import RepoCard from '../components/RepoCard.jsx';

const reposUrl =
  'https://api.github.com/users/vision123-hub/repos?sort=updated&per_page=100';

export default function Projects() {
  const { data: repos, loading, error } = useFetch(reposUrl);
  const [filter, setFilter] = useState('All');
  const languages = repos
    ? ['All', ...new Set(repos.map((repo) => repo.language).filter(Boolean))]
    : ['All'];
  const visibleRepos =
    repos && filter === 'All'
      ? repos
      : repos?.filter((repo) => repo.language === filter) || [];

  return (
    <section className="content-page">
      <p className="eyebrow">GitHub Projects</p>
      <h1>Public repositories</h1>
      <div className="filter-list" aria-label="Filter repositories by language">
        {languages.map((language) => (
          <button
            type="button"
            key={language}
            className={filter === language ? 'selected' : ''}
            aria-pressed={filter === language}
            onClick={() => setFilter(language)}
          >
            {language}
          </button>
        ))}
      </div>
      {loading && <p className="message" role="status">Loading repositories...</p>}
      {error && (
        <div className="message error" role="alert">
          <p>{error}</p>
          <button type="button" onClick={() => setFilter('All')}>Reset filter</button>
        </div>
      )}
      {!loading && !error && visibleRepos.length === 0 && (
        <p className="message" role="status">
          No repositories match this language.{' '}
          <button type="button" onClick={() => setFilter('All')}>Reset filter</button>
        </p>
      )}
      <div className="repo-grid">
        {visibleRepos.map((repo) => <RepoCard key={repo.id} repo={repo} />)}
      </div>
    </section>
  );
}
