import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/archivo/wdth.css';
import '@fontsource/instrument-serif/400-italic.css';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/500.css';
import '@fontsource-variable/instrument-sans/wght.css';
import './styles/site.css';
import './styles/story.css';
import Root from './Root.jsx';
import { resolveRoute } from './routes.js';

const root = document.getElementById('root');
const app = (
  <StrictMode>
    <Root pathname={window.location.pathname} />
  </StrictMode>
);

// The production build ships pre-rendered HTML (see scripts/prerender.mjs), so hydrate it. A host that
// falls back to the home page's HTML for another path, and `vite dev` with its empty root, render afresh.
if (root.dataset.page === resolveRoute(window.location.pathname).path) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
