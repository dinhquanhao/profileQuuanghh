import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';

const trackerUrl = './js/tracker.js';
void import(/* @vite-ignore */ trackerUrl).catch(() => {
  // Optional visitor tracking module in public/js/tracker.js
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
