import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { pageMetadata, pagePaths, renderPage } from '../dist-ssr/prerender.js';

const template = await readFile('dist/index.html', 'utf8');
const metadataSlot = /<!-- page metadata -->[\s\S]*?<!-- end page metadata -->/;
const rootSlot = '<div id="root"></div>';
if (!metadataSlot.test(template) || !template.includes(rootSlot)) {
  throw new Error('Missing static rendering slot in the built HTML template.');
}
const urls = [];
for (const path of [...pagePaths, '/404']) {
  const { head, body } = renderPage(path);
  if (!body.includes('<h1') || (path !== '/404' && body.includes('>Page not found</h1>'))) {
    throw new Error('Missing page content for ' + path);
  }
  const html = template.replace(metadataSlot, () => head)
    .replace(rootSlot, () => '<div id="root">' + body + '</div>');
  const file = join('dist', path === '/' ? 'index.html' : path.slice(1) + '.html');
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
  const { canonical } = pageMetadata(path);
  if (canonical && new URL(canonical).pathname === path) urls.push(canonical);
}
const entries = urls.map(url => '  <url><loc>' + url + '</loc></url>').join('\n');
await writeFile('dist/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + entries + '\n</urlset>\n');
console.log('Rendered ' + pagePaths.length + ' pages, a 404 page and ' + urls.length + ' sitemap URLs.');
