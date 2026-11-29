
import React from 'react';
import './index.css';

// When built with a base path (vite build --base /homeservice/), send the app's /api/* calls under it too.
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
if (BASE) {
  const send = window.fetch.bind(window);
  window.fetch = (input: RequestInfo | URL, init?: RequestInit) =>
    send(typeof input === 'string' && input.startsWith('/api/') ? BASE + input : input, init);
}
import ReactDOM from 'react-dom/client';
import App from './App';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
