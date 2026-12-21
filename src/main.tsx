import React from 'react';
import ReactDOM from 'react-dom/client';
import { Analytics } from '@vercel/analytics/react';
import App from './App.tsx';
import './index.css';

try {
  if (window.localStorage.getItem('portfolio-theme') === 'dark') {
    document.documentElement.classList.add('dark');
  }
} catch {
  // Keep the default light theme when storage is unavailable.
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
    {import.meta.env.PROD && <Analytics mode="production" />}
  </React.StrictMode>
);
