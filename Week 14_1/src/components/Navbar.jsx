import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <header className="site-header">
      <NavLink className="brand" to="/" end>Vision Parajuli</NavLink>
      <nav aria-label="Main navigation">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/projects">Projects</NavLink>
        <NavLink to="/code-challenge/">Code Challenge</NavLink>
        <NavLink to="/exercises/">Exercises</NavLink>
      </nav>
    </header>
  );
}
