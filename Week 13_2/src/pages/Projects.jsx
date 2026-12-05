import { useSearchParams } from 'react-router-dom';
import ProjectCard from '../components/ProjectCard.jsx';
import { projects, technologies } from '../data.js';

export default function Projects({ basePath = '' }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedTechnology = searchParams.get('tech') || 'All';
  const visibleProjects =
    selectedTechnology === 'All'
      ? projects
      : projects.filter((project) =>
          project.technologies.includes(selectedTechnology),
        );

  function selectTechnology(technology) {
    const nextSearchParams = new URLSearchParams(searchParams);
    if (technology === 'All') {
      nextSearchParams.delete('tech');
    } else {
      nextSearchParams.set('tech', technology);
    }
    setSearchParams(nextSearchParams);
  }

  return (
    <div className="content-page projects-page">
      <header className="page-heading page-heading--row">
        <div>
          <p className="eyebrow">A selection from my coursework</p>
          <h1>Projects &amp;<br /><em>practice.</em></h1>
        </div>
        <p>
          A growing collection of small projects. Each one has taught me
          something new about making for the web.
        </p>
      </header>

      <section aria-labelledby="project-list-title">
        <div className="filter-toolbar">
          <h2 id="project-list-title" className="visually-hidden">Project list</h2>
          <div className="filter-list" role="group" aria-label="Filter projects by technology">
            <button
              className={`filter-button${selectedTechnology === 'All' ? ' is-selected' : ''}`}
              type="button"
              aria-pressed={selectedTechnology === 'All'}
              onClick={() => selectTechnology('All')}
            >
              All projects
            </button>
            {technologies.map((technology) => (
              <button
                className={`filter-button${selectedTechnology === technology ? ' is-selected' : ''}`}
                type="button"
                aria-pressed={selectedTechnology === technology}
                key={technology}
                onClick={() => selectTechnology(technology)}
              >
                {technology}
              </button>
            ))}
          </div>
          <p className="result-count" aria-live="polite">
            {visibleProjects.length} {visibleProjects.length === 1 ? 'project' : 'projects'}
          </p>
        </div>
        <div className="projects-grid">
          {visibleProjects.length > 0 ? (
            visibleProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                basePath={basePath}
              />
            ))
          ) : (
            <p className="empty-projects" role="status">
              No projects use “{selectedTechnology}” yet.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
