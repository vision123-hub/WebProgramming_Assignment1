import { Link } from 'react-router-dom';
import { portfolioFacts, projects, technologies } from '../data.js';
import { assignmentPath } from '../routePath.js';

const statistics = [
  {
    value: String(projects.length).padStart(2, '0'),
    label: 'Course projects',
    note: 'selected from my coursework',
  },
  {
    value: String(technologies.length).padStart(2, '0'),
    label: 'Technologies',
    note: 'used across these projects',
  },
  {
    value: portfolioFacts.yearsCoding ?? '—',
    label: 'Years coding',
    note: portfolioFacts.yearsCoding ? 'and still learning' : 'not listed yet',
  },
];

export default function Home({ basePath = '' }) {
  const isHomework = basePath === 'homework';
  const isCodeChallenge = basePath === 'code-challenge';

  return (
    <div className={`home-page${isCodeChallenge ? ' home-page--challenge' : ''}${isHomework ? ' home-page--homework' : ''}`}>
      <section className="hero-panel" aria-labelledby="home-title">
        <div className="hero-panel__copy">
          <p className="eyebrow">
            <span className="eyebrow__rule" />
            {isCodeChallenge
              ? 'SLIDE 28 · CODE CHALLENGE'
              : isHomework
                ? 'SLIDE 39 · HOMEWORK'
                : 'WEEK 13_2 · REACT ROUTER'}
          </p>
          <h1 id="home-title">
            Hello, I&apos;m
            <span>Vision<span className="accent">.</span></span>
          </h1>
          <p className="hero-panel__role">
            {isCodeChallenge
              ? 'A four-page portfolio, connected with React Router.'
              : isHomework
                ? 'My coursework portfolio, with a working Contact form.'
                : 'A student who likes to make things for the web.'}
          </p>
          <p className="hero-panel__intro">
            {isCodeChallenge
              ? 'This challenge brings Home, About, Projects, and dynamic project details together in one shared portfolio layout.'
              : isHomework
                ? 'The homework keeps the shared portfolio routes and adds a controlled Contact form with validation and clear submission feedback.'
                : 'I’m a Computer Science student at Gachon University. This portfolio gathers practical projects I’ve made while learning for the web.'}
          </p>
          <div className="button-row">
            <Link className="button button--primary" to={assignmentPath(basePath, 'projects')}>
              {isHomework ? 'View homework projects' : 'Browse my projects'} <span aria-hidden="true">↗</span>
            </Link>
            {isHomework ? (
              <Link className="button button--quiet" to={assignmentPath(basePath, 'contact')}>Open the Contact form</Link>
            ) : (
              <Link className="button button--quiet" to={assignmentPath(basePath, 'about')}>A little about me</Link>
            )}
          </div>
          {(isCodeChallenge || isHomework) && (
            <p className="portfolio-route-note">
              <span>{isCodeChallenge ? 'ROUTE STUDY' : 'HOMEWORK ADDITION'}</span>
              {isCodeChallenge
                ? 'Home  /  About  /  Projects  /projects/:id'
                : 'Contact  /  controlled fields  /  validation  /  feedback'}
            </p>
          )}
          <p className="hero-panel__location">
            <span className="status-dot" aria-hidden="true" />
            Learning, building, and growing one project at a time
          </p>
        </div>
        <div className="hero-art" aria-label="Vision Parajuli monogram">
          <div className="hero-art__topline">
            <span>PERSONAL PORTFOLIO</span>
            <span>2026</span>
          </div>
          <div className="hero-art__monogram" aria-hidden="true">
            <span>V</span>
            <span>P</span>
            <i />
          </div>
          <div className="hero-art__bottom">
            <span>G / GACHON UNIVERSITY</span>
            <span>LEARNING BY MAKING</span>
          </div>
          <span className="hero-art__side" aria-hidden="true">CURIOUS BY DESIGN</span>
        </div>
      </section>

      <section className="stats-strip" aria-label="Portfolio statistics">
        {statistics.map((stat) => (
          <article className="stat" key={stat.label}>
            <p className="stat__value">{stat.value}</p>
            <div>
              <h2>{stat.label}</h2>
              <p>{stat.note}</p>
            </div>
          </article>
        ))}
      </section>

      <section className="home-intro section-block">
        <div>
          <p className="eyebrow">A thoughtful work in progress</p>
          <h2>Small projects.<br /><em>Real practice.</em></h2>
        </div>
        <div className="home-intro__body">
          <p>
            My coursework has taken me from semantic HTML and responsive CSS
            to JavaScript interactions, web APIs, forms, and accessibility.
            Each project is a chance to learn a tool and make something useful.
          </p>
          <Link className="text-link" to={assignmentPath(basePath, 'about')}>
            More about my journey <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section className="featured-section section-block" aria-labelledby="featured-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Selected coursework</p>
            <h2 id="featured-title">Made along the way</h2>
          </div>
          <Link className="text-link" to={assignmentPath(basePath, 'projects')}>
            All projects <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="featured-grid">
          {projects.slice(0, 3).map((project) => (
            <article className="featured-tile" key={project.id}>
              <Link to={assignmentPath(basePath, `projects/${project.id}`)} className="featured-tile__image">
                <img
                  src={`${import.meta.env.BASE_URL}${project.image}`}
                  alt={project.imageAlt}
                  loading="lazy"
                />
              </Link>
              <p className="eyebrow">{project.category}</p>
              <h3><Link to={assignmentPath(basePath, `projects/${project.id}`)}>{project.title}</Link></h3>
              <p>{project.summary}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
