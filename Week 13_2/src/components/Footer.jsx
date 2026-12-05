import { Link } from 'react-router-dom';
import { portfolioFacts } from '../data.js';

export default function Footer({ assignmentLabel }) {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <Link className="footer-signature" to="/">
          <span className="brand__monogram" aria-hidden="true">
            VP
          </span>
          <span>
            <strong>{portfolioFacts.name}</strong>
            <small>{portfolioFacts.role} · {portfolioFacts.university}</small>
          </span>
        </Link>
        <p>{assignmentLabel}</p>
        <a href={portfolioFacts.repositoryUrl} target="_blank" rel="noreferrer">
          Coursework on GitHub <span aria-hidden="true">↗</span>
        </a>
      </div>
    </footer>
  );
}
