import { CASE_PROJECTS } from './data/projects';

export const SITE_URL = 'https://www.francisnaga.site';
export const projectPath = (id) => `/work/${id}`;

/** Maps a URL path to a page. Unknown paths fall back to the home page (the SPA rewrite serves them). */
export function resolveRoute(pathname = '/') {
  const path = pathname.replace(/\/+$/, '') || '/';
  const match = path.match(/^\/work\/([a-z0-9-]+)$/);
  if (path === '/story') return { type: 'story', path };
  if (match) {
    const project = CASE_PROJECTS.find((p) => p.id === match[1]);
    if (project) return { type: 'project', project, path };
  }
  return { type: 'home', path: '/' };
}

/** Every path that gets its own pre-rendered HTML file. */
export const prerenderPaths = () => ['/', '/story', ...CASE_PROJECTS.map((p) => projectPath(p.id))];
