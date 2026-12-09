import { Link } from 'react-router-dom';
import { portfolioFacts } from '../data.js';
import { assignmentPath } from '../routePath.js';

const skills = [
  { name: 'HTML', detail: 'Semantic structure and accessible forms' },
  { name: 'CSS', detail: 'Responsive layouts and visual styling' },
  { name: 'JavaScript', detail: 'Browser interactions and validation' },
  { name: 'React', detail: 'Components, state, and routing' },
  { name: 'Web APIs', detail: 'Fetching and presenting data' },
  { name: 'Accessibility', detail: 'Inclusive, usable experiences' },
];

export default function About({ basePath = '' }) {
  return (
    <div className="content-page about-page">
      <header className="page-heading">
        <p className="eyebrow">A little about me</p>
        <h1>Curious by nature,<br /><em>learning by doing.</em></h1>
        <p>
          I&apos;m {portfolioFacts.name}, a Computer Science student at{' '}
          {portfolioFacts.university}.
        </p>
      </header>

      <section className="about-profile" aria-labelledby="about-story">
        <figure className="profile-art">
          <img
            className="about-photo"
            src={`${import.meta.env.BASE_URL}images/vision-sunset.jpg`}
            alt="Vision looking out over a city skyline at sunset."
          />
          <figcaption className="profile-art__caption">
            A quiet moment beneath the evening sky
          </figcaption>
        </figure>
        <div className="about-copy">
          <p className="eyebrow">My story</p>
          <h2 id="about-story">Making ideas tangible.</h2>
          <p>
            I enjoy programming, exploring web development, and building
            practical software projects. My coursework gives me a place to try
            new ideas, work through challenges, and learn how the pieces of a
            useful web experience fit together.
          </p>
          <p>
            So far, I&apos;ve practiced with HTML, CSS, JavaScript, APIs,
            React, forms, and accessibility. I&apos;m still learning, and
            I&apos;m excited by the next problem to solve.
          </p>
          <div className="education-card">
            <span className="education-card__icon" aria-hidden="true">G</span>
            <div>
              <p className="eyebrow">Education</p>
              <h3>{portfolioFacts.university}</h3>
              <p>Computer Science</p>
            </div>
          </div>
        </div>
      </section>

      <section className="skills-section" aria-labelledby="skills-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Tools and topics</p>
            <h2 id="skills-title">Things I&apos;m learning</h2>
          </div>
          <p className="section-heading__aside">
            Skills shaped by course exercises and the projects in this portfolio.
          </p>
        </div>
        <ul className="skills-grid">
          {skills.map((skill, index) => (
            <li className="skill-item" key={skill.name}>
              <span className="skill-item__index">0{index + 1}</span>
              <h3>{skill.name}</h3>
              <p>{skill.detail}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="learning-outlook" aria-labelledby="learning-outlook-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Learning direction</p>
            <h2 id="learning-outlook-title">A student-focused mission</h2>
          </div>
        </div>
        <div className="learning-note-grid">
          <article className="learning-note">
            <p className="eyebrow">My mission</p>
            <h3>Learn by making useful things.</h3>
            <p>Keep strengthening my programming fundamentals through practical, accessible web projects.</p>
          </article>
          <article className="learning-note">
            <p className="eyebrow">My direction</p>
            <h3>Stay curious about software.</h3>
            <p>Continue exploring programming and web development as a Computer Science student.</p>
          </article>
        </div>
      </section>

      <div className="page-cta">
        <p>Want to see what I&apos;ve been working on?</p>
        <Link className="button button--primary" to={assignmentPath(basePath, 'projects')}>
          Browse projects <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </div>
  );
}
