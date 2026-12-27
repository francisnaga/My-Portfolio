// Pre-renders every page into dist/ so crawlers, link previews and no-JS visitors get the full
// content. The browser then hydrates it (src/main.jsx).
//   /            -> dist/index.html
//   /work/<id>   -> dist/work/<id>/index.html (own title, description, canonical, JSON-LD)
import { build } from 'vite';
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { pathToFileURL } from 'node:url';

const ssrDir = resolve('dist-ssr');

await build({
  logLevel: 'warn',
  build: { ssr: 'src/entry-server.jsx', outDir: ssrDir, emptyOutDir: true },
});

const { render, headFor, prerenderPaths } = await import(
  pathToFileURL(resolve(ssrDir, 'entry-server.js')).href
);

const template = await readFile('dist/index.html', 'utf8');
const marker = '<div id="root"></div>';
if (!template.includes(marker)) throw new Error('prerender: root marker not found in dist/index.html');

const escAttr = (v) => String(v).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const escText = (v) => String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;');

/** Replace exactly one match, or fail loudly so a template change can't silently skip SEO tags. */
function swap(html, pattern, replacement) {
  if (!pattern.test(html)) throw new Error(`prerender: template is missing ${pattern}`);
  return html.replace(pattern, () => replacement);
}

function applyHead(html, head) {
  let out = html;
  out = swap(out, /<title>[\s\S]*?<\/title>/, `<title>${escText(head.title)}</title>`);
  out = swap(out, /<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${escAttr(head.description)}" />`);
  out = swap(out, /<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${escAttr(head.url)}" />`);
  out = swap(out, /<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${escAttr(head.url)}" />`);
  out = swap(out, /<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${escAttr(head.title)}" />`);
  out = swap(out, /<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${escAttr(head.description)}" />`);
  out = swap(out, /<meta name="twitter:url" content="[^"]*" \/>/, `<meta name="twitter:url" content="${escAttr(head.url)}" />`);
  out = swap(out, /<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${escAttr(head.title)}" />`);
  out = swap(out, /<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${escAttr(head.description)}" />`);
  const ld = JSON.stringify(head.jsonLd).replace(/</g, '\\u003c');
  return swap(out, /<\/head>/, `<script type="application/ld+json">${ld}</script>\n  </head>`);
}

for (const path of prerenderPaths()) {
  let html = template.replace(marker, () => `<div id="root" data-page="${path}">${render(path)}</div>`);
  const head = headFor(path);
  if (head) html = applyHead(html, head);

  const file = path === '/' ? 'dist/index.html' : `dist${path}/index.html`;
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
  console.log(`prerender: ${path} -> ${file}`);
}

await rm(ssrDir, { recursive: true, force: true });
