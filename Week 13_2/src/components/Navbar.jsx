import { NavLink } from 'react-router-dom';

const navigation = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
  { to: '/practice', label: 'Router practice' },
];

export default function Navbar() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <NavLink className="brand" to="/" aria-label="Vision Parajuli home">
          <span className="brand__monogram" aria-hidden="true">
            VP
          </span>
          <span className="brand__name">Vision Parajuli</span>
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
