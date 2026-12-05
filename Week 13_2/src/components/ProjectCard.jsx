import { Link } from 'react-router-dom';
import { assignmentPath } from '../routePath.js';

export default function ProjectCard({ project, basePath = '' }) {
  return (
    <article className="project-card">
      <Link
        className="project-card__image-link"
        to={assignmentPath(basePath, `projects/${project.id}`)}
        aria-label={`View ${project.title} project details`}
      >
        <img
          className="project-card__image"
          src={`${import.meta.env.BASE_URL}${project.image}`}
          alt={project.imageAlt}
          loading="lazy"
          decoding="async"
        />
        <span className="project-card__number">{project.number}</span>
      </Link>
      <div className="project-card__body">
        <p className="eyebrow">{project.category}</p>
        <h2>
          <Link to={assignmentPath(basePath, `projects/${project.id}`)}>{project.title}</Link>
        </h2>
        <p className="project-card__summary">{project.summary}</p>
        <ul className="tag-list" aria-label="Technologies">
          {project.technologies.slice(0, 3).map((technology) => (
            <li className="tag" key={technology}>
              {technology}
            </li>
          ))}
        </ul>
        <Link className="text-link" to={assignmentPath(basePath, `projects/${project.id}`)}>
          Explore project <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </article>
  );
}
