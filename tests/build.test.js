// Checks the built site. Needs `npm run build` first.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { prerenderPaths, SITE_URL } from '../src/routes.js';

const dist = 'dist';
const read = (file) => readFileSync(join(dist, file), 'utf8');
const pageFile = (path) => (path === '/' ? 'index.html' : `${path.slice(1)}/index.html`);
const exists = (url) => {
  const clean = url.split(/[?#]/)[0].replace(SITE_URL, '') || '/';
  const file = join(dist, clean);
  return existsSync(file) && (statSync(file).isFile() || existsSync(join(file, 'index.html')));
};
const files = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(join(dir, e.name)) : [join(dir, e.name)]));

test('every route is pre-rendered and marked with its own path', () => {
  for (const path of prerenderPaths()) assert.ok(read(pageFile(path)).includes(`data-page="${path}"`), path);
});

test('local links and images in every page resolve to a file', () => {
  const broken = [];
  for (const file of [...prerenderPaths().map(pageFile), 'resume.html']) {
    for (const [, url] of read(file).matchAll(/(?:href|src|content)="((?:\/|https:\/\/www\.francisnaga\.site)[^"]*)"/g)) {
      if (!url.startsWith('//') && !exists(url)) broken.push(`${file} -> ${url}`);
    }
  }
  assert.deepEqual(broken, []);
});

test('sitemap and manifest point at things that exist', () => {
  const urls = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  assert.ok(urls.length >= prerenderPaths().length);
  for (const url of urls) assert.ok(exists(url), url);
  for (const icon of JSON.parse(read('site.webmanifest')).icons) assert.ok(exists(icon.src), icon.src);
});

test('no image is heavier than 200 KB', () => {
  const heavy = files(dist).filter((f) => /\.(png|jpe?g|webp|gif)$/.test(f) && statSync(f).size > 200 * 1024);
  assert.deepEqual(heavy, []);
});
