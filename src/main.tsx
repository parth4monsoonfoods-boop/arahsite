import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import './fonts.css';
import { SUB_ALIASES } from './lib/content';

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);
const path = window.location.pathname.replace(/\/+$/, '') || '/';
if (root.hasChildNodes() && root.dataset.prerenderPath === (SUB_ALIASES[path] || path)) hydrateRoot(root, app);
else createRoot(root).render(app);
