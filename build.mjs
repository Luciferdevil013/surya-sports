import { copyFile, cp, mkdir, rm, writeFile } from 'node:fs/promises';
import { renderHome } from './src/pages/home.mjs';
import { renderSection, renderNotFound, sectionPages } from './src/pages/sections.mjs';
import { renderService } from './src/pages/service.mjs';
import { services } from './src/content/services.mjs';

const output = new URL('./dist/', import.meta.url);
const source = new URL('./src/', import.meta.url);
// GitHub Pages serves the site from /<repo>/, so root-relative links get that prefix.
const basePath = (process.env.SITE_BASE_PATH ?? '').replace(/\/+$/, '');
const withBasePath = (html) => html.replace(/\b(href|src)="\/(?!\/)/g, `$1="${basePath}/`);

async function writePage(path, html, file = 'index.html') {
  const directory = new URL(path, output);
  await mkdir(directory, { recursive: true });
  await writeFile(new URL(file, directory), withBasePath(html));
}

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await Promise.all([
  writePage('./', renderHome()),
  writePage('./', renderNotFound(), '404.html'),
  copyFile(new URL('styles/main.css', source), new URL('main.css', output)),
  copyFile(new URL('scripts/main.js', source), new URL('main.js', output)),
  cp(new URL('assets/', source), new URL('assets/', output), { recursive: true }),
  ...sectionPages.map(section => writePage(section.slug + '/', renderSection(section))),
  ...services.map(service => writePage('services/' + service.slug + '/', renderService(service))),
]);

console.log(`Built ${2 + sectionPages.length + services.length} pages into dist/`);
