// Per-page <head> data used by scripts/prerender.mjs (project pages). The home page keeps the
// hand-written head in index.html.
import { SITE_URL, projectPath } from './routes.js';

const PERSON_ID = `${SITE_URL}/#person`;

export function projectHead(project) {
  const url = `${SITE_URL}${projectPath(project.id)}`;
  const title = `${project.name}: ${project.headline} | Francis Naga`;
  const { schema } = project;

  const software = {
    '@type': schema.type,
    '@id': `${url}#software`,
    name: project.name,
    description: project.metaDescription,
    url,
    author: { '@id': PERSON_ID },
    ...(schema.type === 'SoftwareSourceCode'
      ? { codeRepository: schema.repo, programmingLanguage: schema.language }
      : {
          applicationCategory: schema.category,
          operatingSystem: schema.os,
          sameAs: schema.url,
        }),
  };

  const breadcrumbs = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Work', item: `${SITE_URL}/#work` },
      { '@type': 'ListItem', position: 3, name: project.name, item: url },
    ],
  };

  return {
    title,
    description: project.metaDescription,
    url,
    jsonLd: { '@context': 'https://schema.org', '@graph': [software, breadcrumbs] },
  };
}

export function storyHead() {
  const url = `${SITE_URL}/story`;
  const title = 'The longer story | Francis Naga';
  const description = 'How Francis Naga got from a Python script on his mum\u2019s work computer to building web and Android apps, told as a short walk.';
  return {
    title,
    description,
    url,
    jsonLd: { '@context': 'https://schema.org', '@type': 'AboutPage', name: title, url, about: { '@id': PERSON_ID } },
  };
}
