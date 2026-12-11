import { NavLink } from 'react-router-dom';
import { assignmentPath } from '../routePath.js';

export default function Navbar({
  basePath = '',
  assignmentLabel,
  includeContact = false,
}) {
  const navigation = basePath
    ? [
        { to: assignmentPath(basePath), label: 'Home', end: true },
        { to: assignmentPath(basePath, 'about'), label: 'About' },
        { to: assignmentPath(basePath, 'projects'), label: 'Projects' },
        ...(includeContact
          ? [{ to: assignmentPath(basePath, 'contact'), label: 'Contact' }]
          : []),
        { to: '/', label: 'Assignments', end: true },
      ]
    : [
        { to: '/', label: 'Assignments', end: true },
        { to: '/code-challenge/', label: 'Code Challenge' },
        { to: '/homework/', label: 'Homework' },
        { to: '/exercises/', label: 'Forms Practice' },
      ];

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <NavLink className="brand" to="/" aria-label="Vision Parajuli home">
          <span className="brand__monogram" aria-hidden="true">
            VP
          </span>
          <span className="brand__text">
            <span className="brand__name">Vision Parajuli</span>
            <span className="brand__assignment">{assignmentLabel}</span>
          </span>
        </NavLink>
        <nav className="primary-nav" aria-label="Main navigation">
          {navigation.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `primary-nav__link${isActive ? ' is-active' : ''}`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
