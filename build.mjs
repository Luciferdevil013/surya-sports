import { copyFile, cp, mkdir, writeFile } from 'node:fs/promises';
import { renderHome } from './src/pages/home.mjs';
import { renderService } from './src/pages/service.mjs';
import { services } from './src/services.mjs';

const output = new URL('./dist/', import.meta.url);
const source = new URL('./src/', import.meta.url);

await mkdir(output, { recursive: true });
await Promise.all([
  writeFile(new URL('index.html', output), renderHome()),
  copyFile(new URL('style.css', source), new URL('style.css', output)),
  copyFile(new URL('site.js', source), new URL('site.js', output)),
  cp(new URL('assets/', source), new URL('assets/', output), { recursive: true }),
  ...services.map(async (service) => {
    const directory = new URL('services/' + service.slug + '/', output);
    await mkdir(directory, { recursive: true });
    await writeFile(new URL('index.html', directory), renderService(service));
  })
]);
