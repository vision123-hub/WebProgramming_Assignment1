import { Link, useNavigate, useParams } from 'react-router-dom';
import { projects } from '../data.js';
import { assignmentPath } from '../routePath.js';

export default function ProjectDetail({ basePath = '' }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = projects.find((item) => item.id === id);

  if (!project) {
    return (
      <section className="not-found-card" aria-labelledby="project-missing-title">
        <p className="eyebrow">Project not found</p>
        <h1 id="project-missing-title">That project isn&apos;t here.</h1>
        <p>The project link may be incorrect or the project may have moved.</p>
        <div className="button-row">
          <button className="button button--quiet" type="button" onClick={() => navigate(-1)}>
            <span aria-hidden="true">←</span> Go back
          </button>
          <Link className="button button--primary" to={assignmentPath(basePath, 'projects')}>All projects</Link>
        </div>
      </section>
    );
  }

  return (
    <article className="project-detail">
      <button className="back-link" type="button" onClick={() => navigate(-1)}>
        <span aria-hidden="true">←</span> Back
      </button>
      <header className="project-detail__heading">
        <p className="eyebrow">{project.number} / {project.category}</p>
        <h1>{project.title}</h1>
        <p>{project.summary}</p>
      </header>
      <img
        className="project-detail__image"
        src={`${import.meta.env.BASE_URL}${project.image}`}
        alt={project.imageAlt}
      />
      <div className="project-detail__body">
        <section>
          <p className="eyebrow">About this project</p>
          <h2>Learning through practice.</h2>
          <p>{project.description}</p>
        </section>
        <aside className="project-detail__aside">
          <h2>Built with</h2>
          <ul className="tag-list">
            {project.technologies.map((technology) => (
              <li className="tag" key={technology}>{technology}</li>
            ))}
          </ul>
          <a className="text-link" href={project.assignmentUrl} target="_blank" rel="noreferrer">
            Open the coursework <span aria-hidden="true">↗</span>
          </a>
          {project.githubUrl && (
            <a className="text-link" href={project.githubUrl} target="_blank" rel="noreferrer">
              View repository <span aria-hidden="true">↗</span>
            </a>
          )}
        </aside>
      </div>
    </article>
  );
}
