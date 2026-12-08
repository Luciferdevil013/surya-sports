import { copyFile, cp, mkdir, writeFile } from 'node:fs/promises';
import { renderHome } from './src/pages/home.mjs';
import { renderSection, sectionPages } from './src/pages/sections.mjs';
import { renderService } from './src/pages/service.mjs';
import { services } from './src/services.mjs';

const output = new URL('./dist/', import.meta.url);
const source = new URL('./src/', import.meta.url);

async function writePage(path, html) {
  const directory = new URL(path, output);
  await mkdir(directory, { recursive: true });
  await writeFile(new URL('index.html', directory), html);
}

await mkdir(output, { recursive: true });
await Promise.all([
  writeFile(new URL('index.html', output), renderHome()),
  copyFile(new URL('style.css', source), new URL('style.css', output)),
  copyFile(new URL('site.js', source), new URL('site.js', output)),
  cp(new URL('assets/', source), new URL('assets/', output), { recursive: true }),
  ...sectionPages.map(section => writePage(section.slug + '/', renderSection(section))),
  ...services.map(service => writePage('services/' + service.slug + '/', renderService(service))),
]);
