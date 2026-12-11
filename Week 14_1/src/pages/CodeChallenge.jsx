import { useState } from 'react';
import useFetch from '../hooks/useFetch.js';
import RepoCard from '../components/RepoCard.jsx';

const reposUrl =
  'https://api.github.com/users/vision123-hub/repos?sort=updated&per_page=10';
const languages = ['All', 'JavaScript', 'CSS', 'Python'];

export default function CodeChallenge() {
  const { data: repos, loading, error, refresh } = useFetch(reposUrl);
  const [filter, setFilter] = useState('All');
  const repositoryList = Array.isArray(repos)
    ? repos.filter((repo) => repo && typeof repo.name === 'string')
    : [];
  const invalidResponse = repos !== null && !Array.isArray(repos);
  const activeFilter = languages.includes(filter) ? filter : 'All';
  const visibleRepos = activeFilter === 'All'
    ? repositoryList
    : repositoryList.filter((repo) => repo.language === activeFilter);

  return (
    <section className="content-page">
      <p className="eyebrow">Week 14 · Code Challenge</p>
      <h1>GitHub repository challenge</h1>
      <p>Explore my ten most recently updated public repositories and open a repository to see its latest five commits.</p>
      <div className="filter-list" aria-label="Filter challenge repositories by language">
        {languages.map((language) => (
          <button
            type="button"
            key={language}
            className={activeFilter === language ? 'selected' : ''}
            aria-pressed={activeFilter === language}
            onClick={() => setFilter(language)}
          >
            {language}
          </button>
        ))}
      </div>
      {loading && <p className="message" role="status">Loading challenge repositories...</p>}
      {error && (
        <div className="message error" role="alert">
          <p>{error}</p>
          <button className="button" type="button" onClick={refresh}>Try again</button>
        </div>
      )}
      {invalidResponse && !error && (
        <div className="message error" role="alert">
          <p>GitHub returned an unexpected repository list.</p>
          <button className="button" type="button" onClick={refresh}>Try again</button>
        </div>
      )}
      {!loading && !error && visibleRepos.length === 0 && (
        <p className="message" role="status">
          {repositoryList.length === 0
            ? 'No public repositories were returned.'
            : `No repositories match the ${activeFilter} filter.`}
          {activeFilter !== 'All' && repositoryList.length > 0 && (
            <button className="button" type="button" onClick={() => setFilter('All')}>
              Show all repositories
            </button>
          )}
        </p>
      )}
      <div className="repo-grid">
        {visibleRepos.map((repo) => (
          <RepoCard
            key={repo.id}
            repo={repo}
            detailsPath={`/code-challenge/projects/${encodeURIComponent(repo.name)}`}
          />
        ))}
      </div>
    </section>
  );
}
