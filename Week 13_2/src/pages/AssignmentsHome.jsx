import { Link } from 'react-router-dom';

const assignments = [
  {
    label: 'Slide 28 · Code Challenge',
    title: '4-Page Portfolio App',
    description:
      'Build a shared-layout portfolio with Home, About, Projects, and dynamic project detail pages using React Router v6.',
    to: '/code-challenge/',
    link: 'Open the Code Challenge',
  },
  {
    label: 'Slide 39 · Homework',
    title: 'Connect Portfolio to React Router',
    description:
      'Rebuild the portfolio as a React single-page app with shared navigation, project data in data.js, project details, and a controlled Contact form.',
    to: '/homework/',
    link: 'Open the Homework',
  },
];

export default function AssignmentsHome() {
  return (
    <div className="content-page assignment-index">
      <header className="page-heading">
        <p className="eyebrow">Week 13_2 · React Router v6</p>
        <h1>Two assignments.<br /><em>Kept distinct.</em></h1>
        <p>
          These are the two tasks specified in the lecture slides. Choose an
          assignment to open its own portfolio route and navigation.
        </p>
      </header>

      <section className="assignment-grid" aria-label="Week 13_2 assignments">
        {assignments.map((assignment) => (
          <article className="assignment-card" key={assignment.label}>
            <p className="eyebrow">{assignment.label}</p>
            <h2>{assignment.title}</h2>
            <p>{assignment.description}</p>
            <Link className="text-link" to={assignment.to}>
              {assignment.link} <span aria-hidden="true">→</span>
            </Link>
          </article>
        ))}
      </section>
    </div>
  );
}
