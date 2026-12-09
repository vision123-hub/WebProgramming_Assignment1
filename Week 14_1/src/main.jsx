import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import './styles/style.css';

const fallbackLocation = new URLSearchParams(window.location.search).get('p');
if (fallbackLocation?.startsWith('/') && !fallbackLocation.startsWith('//')) {
  const destination = new URL(
    `${import.meta.env.BASE_URL}${fallbackLocation.slice(1)}`,
    window.location.origin,
  );
  const appBase = new URL(import.meta.env.BASE_URL, window.location.origin).pathname;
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
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);
