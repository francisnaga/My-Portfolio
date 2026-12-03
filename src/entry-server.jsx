import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import Root from './Root.jsx';
import { resolveRoute, prerenderPaths } from './routes.js';
import { projectHead } from './seo.js';

export { prerenderPaths };

export function render(pathname) {
  return renderToString(
    <StrictMode>
      <Root pathname={pathname} />
    </StrictMode>
  );
}

/** Page-specific <head> data, or null for the home page (which keeps index.html's head). */
export function headFor(pathname) {
  const route = resolveRoute(pathname);
  return route.type === 'project' ? projectHead(route.project) : null;
}
