import { Outlet } from 'react-router-dom';
import Footer from './Footer.jsx';
import Navbar from './Navbar.jsx';

export default function Layout({
  basePath = '',
  assignmentLabel,
  includeContact = false,
}) {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Navbar
        basePath={basePath}
        assignmentLabel={assignmentLabel}
        includeContact={includeContact}
      />
      <main id="main-content" className="page-shell" tabIndex="-1">
        <Outlet />
      </main>
      <Footer assignmentLabel={assignmentLabel} />
    </>
  );
}
