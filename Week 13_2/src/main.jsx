import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import './App.css';

let appBase;
if (window.location.protocol === 'file:') {
  const currentPath = window.location.pathname;
  const lastSlash = currentPath.lastIndexOf('/');
  appBase = currentPath.slice(0, lastSlash + 1);
} else {
  appBase = new URL(import.meta.env.BASE_URL, window.location.origin).pathname;
}
if (window.location.pathname === `${appBase}index.html`) {
  window.history.replaceState(
    null,
    '',
    `${appBase}${window.location.search}${window.location.hash}`,
  );
}

const fallbackLocation = new URLSearchParams(window.location.search).get('p');
if (window.location.protocol !== 'file:' && fallbackLocation?.startsWith('/') && !fallbackLocation.startsWith('//')) {
  const destination = new URL(
    `${import.meta.env.BASE_URL}${fallbackLocation.slice(1)}`,
    window.location.origin,
  );
  if (destination.pathname.startsWith(appBase)) {
    window.history.replaceState(
      null,
      '',
      `${destination.pathname}${destination.search}${destination.hash}`,
    );
  }
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter
      basename={appBase}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);
