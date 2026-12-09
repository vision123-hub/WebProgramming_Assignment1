import { Outlet } from 'react-router-dom';
import Navbar from './Navbar.jsx';

export default function Layout() {
  return (
    <>
      <Navbar />
      <main className="page-shell">
        <Outlet />
      </main>
      <footer className="site-footer">
        <p>Vision Parajuli · Gachon University · Computer Science</p>
        <a href="https://github.com/vision123-hub" target="_blank" rel="noreferrer">
          GitHub profile ↗
        </a>
      </footer>
    </>
  );
}
