// Writes one finished HTML file per page into dist/, so visitors, search engines and link previews
// get the full page before any JavaScript runs.
import fs from 'node:fs';
import crypto from 'node:crypto';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist');
const { render, pages } = await import(pathToFileURL(path.join(root, 'dist-ssr/server.js')).href);
const manifest = JSON.parse(fs.readFileSync(path.join(dist, '.vite/manifest.json'), 'utf8'));
const client = manifest['src/client.jsx'].file;
const cssVersion = crypto.createHash('md5').update(fs.readFileSync(path.join(root, 'public/css/site.css'))).digest('hex').slice(0, 10);

const SITE = 'https://farhaneusoffe.github.io/';
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

for (const page of pages) {
  const url = SITE + (page.file === 'index.html' ? '' : page.file);
  // React lists the first images to fetch as preload hints at the start of the body; they belong in <head>.
  const body = render(page.file);
  const preloads = (body.match(/^(?:<link rel="preload"[^>]*\/>)+/) || [''])[0];
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Farhan Yusoff">
<meta property="og:title" content="${esc(page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}assets/me/share.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="${url}">
<link rel="icon" href="assets/favicon.png?v=2" type="image/png" sizes="64x64">
<link rel="icon" href="assets/favicon-32.png?v=2" type="image/png" sizes="32x32">
<link rel="apple-touch-icon" href="assets/apple-touch-icon.png?v=2">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500..800&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="css/site.css?v=${cssVersion}">
<script type="module" src="${client}"></script>
${preloads.replace(/\/>/g, '>\n')}</head>
<body class="${page.theme}" data-page="${page.file}">
<div id="root">${body.slice(preloads.length)}</div>
</body>
</html>
`;
  fs.writeFileSync(path.join(dist, page.file), html);
  console.log('wrote', page.file);
}

fs.rmSync(path.join(dist, '.vite'), { recursive: true, force: true });
fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true });
