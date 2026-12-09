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
      </footer>
    </>
  );
}
