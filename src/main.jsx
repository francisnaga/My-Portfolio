import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './index.css';
import './story.css';
import './views.css';
import Root from './Root.jsx';
import { resolveRoute } from './routes.js';

const root = document.getElementById('root');
const app = (
  <StrictMode>
    <Root pathname={window.location.pathname} />
  </StrictMode>
);

// The production build ships pre-rendered HTML (see scripts/prerender.mjs), so hydrate it.
// Only when it was built for this path: a server may answer /work/x or a mistyped URL with the
// home page's HTML. In `vite dev` the root is empty and the app renders from scratch.
if (root.hasChildNodes() && root.dataset.page === resolveRoute(window.location.pathname).path) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
