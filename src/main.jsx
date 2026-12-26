import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './index.css';
import './story.css';
import './views.css';
import Root from './Root.jsx';

const root = document.getElementById('root');
const app = (
  <StrictMode>
    <Root pathname={window.location.pathname} />
  </StrictMode>
);

// The production build ships pre-rendered HTML (see scripts/prerender.mjs), so hydrate it.
// In `vite dev` the root is empty and the app renders from scratch.
if (root.hasChildNodes()) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
