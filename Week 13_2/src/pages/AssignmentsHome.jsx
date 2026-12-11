import { Link } from 'react-router-dom';

const assignments = [
  {
    number: '01',
    label: 'SLIDE 28 · CODE CHALLENGE',
    title: 'Build the portfolio routes',
    description:
      'Create a four-page portfolio with a shared layout, a technology-filtered project index, and a detail page for each project.',
    to: '/code-challenge/',
    action: 'Open the Code Challenge',
    preview: 'portfolio',
  },
  {
    number: '02',
    label: 'SLIDE 39 · HOMEWORK',
    title: 'Connect the portfolio to Router',
    description:
      'Turn the portfolio into a React single-page app, keep project data separate, and add a controlled Contact form with validation.',
    to: '/homework/',
    action: 'Open the Homework',
    preview: 'routes',
  },
];

export default function AssignmentsHome() {
  return (
    <div className="content-page assignment-index">
      <header className="assignment-intro">
        <p className="eyebrow">WEEK 13_2 · REACT ROUTER</p>
        <h1>One portfolio.<br /><em>Two assignments.</em></h1>
        <p>
          Start with the four-page Code Challenge, then open the Homework to
          see the portfolio extended with a Contact form. Each part has its own
          routes and navigation.
        </p>
      </header>

      <section className="assignment-pair" aria-label="Week 13_2 assignment parts">
        {assignments.map((assignment) => (
          <article
            className={`assignment-feature assignment-feature--${assignment.preview}`}
            key={assignment.label}
          >
            <div className="assignment-feature__preview">
              {assignment.preview === 'portfolio' ? (
                <>
                  <div className="preview-window-bar" aria-hidden="true"><i /><i /><i /><span>PROJECT INDEX</span></div>
                  <img
                    src={`${import.meta.env.BASE_URL}images/api-applications.png`}
                    alt="Screenshot of the API applications coursework project featured in the portfolio."
                    loading="lazy"
                    decoding="async"
                  />
                  <p className="preview-caption"><span>01 / SELECTED WORK</span><span>PROJECT → DETAIL</span></p>
                </>
              ) : (
                <div className="route-preview" aria-label="Homework route map">
                  <p className="route-preview__label">HOMEWORK ROUTE MAP</p>
                  <ol>
                    <li><span>01</span><code>/</code><small>Home</small></li>
                    <li><span>02</span><code>/about</code><small>About</small></li>
                    <li><span>03</span><code>/projects</code><small>Index</small></li>
                    <li><span>04</span><code>/projects/:id</code><small>Detail</small></li>
                    <li><span>05</span><code>/contact</code><small>Form</small></li>
                  </ol>
                  <p className="route-preview__note">Shared layout · controlled fields · submission feedback</p>
                </div>
              )}
            </div>
            <div className="assignment-feature__copy">
              <p className="assignment-feature__label"><span>{assignment.number}</span>{assignment.label}</p>
              <h2>{assignment.title}</h2>
              <p>{assignment.description}</p>
              <Link className="assignment-feature__link" to={assignment.to}>
                {assignment.action}<span aria-hidden="true">↗</span>
              </Link>
            </div>
          </article>
        ))}
      </section>

      <aside className="forms-practice-callout">
        <div className="forms-practice-callout__index">PRACTICE / 03</div>
        <div>
          <p className="eyebrow">OPTIONAL REACT FORMS LAB</p>
          <h2>Turn form state into a live preview.</h2>
          <p>Explore controlled inputs, validation, checkbox arrays, and a student profile card while keeping the two Router assignments above clear.</p>
        </div>
        <Link className="assignment-feature__link" to="/exercises/">Open Forms Practice <span aria-hidden="true">↗</span></Link>
      </aside>
    </div>
  );
}
