// Pre-renders the React app into dist/index.html so crawlers, link previews and
// no-JS visitors get the full content. The browser then hydrates it (src/main.jsx).
import { build } from 'vite';
import { readFile, writeFile, rm } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const ssrDir = resolve('dist-ssr');

await build({
  logLevel: 'warn',
  build: { ssr: 'src/entry-server.jsx', outDir: ssrDir, emptyOutDir: true },
});

const { render } = await import(pathToFileURL(resolve(ssrDir, 'entry-server.js')).href);
const html = await readFile('dist/index.html', 'utf8');
const marker = '<div id="root"></div>';
if (!html.includes(marker)) throw new Error('prerender: root marker not found in dist/index.html');

await writeFile('dist/index.html', html.replace(marker, `<div id="root">${render()}</div>`));
await rm(ssrDir, { recursive: true, force: true });
console.log('prerender: dist/index.html now contains the rendered app');
