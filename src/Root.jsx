import React from 'react';
import App from './App';
import ProjectPage from './pages/ProjectPage';
import { resolveRoute } from './routes';

export default function Root({ pathname }) {
  const route = resolveRoute(pathname);
  return route.type === 'project' ? <ProjectPage project={route.project} /> : <App />;
}
