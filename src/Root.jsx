import App from './App';
import ProjectPage from './pages/ProjectPage';
import StoryPage from './pages/StoryPage';
import { resolveRoute } from './routes';

export default function Root({ pathname }) {
  const route = resolveRoute(pathname);
  if (route.type === 'story') return <StoryPage />;
  return route.type === 'project' ? <ProjectPage project={route.project} /> : <App />;
}
