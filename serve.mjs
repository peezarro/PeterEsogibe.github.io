// Local preview of dist/. Not used by the live site.
import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
const types = { html: 'text/html; charset=utf-8', css: 'text/css', js: 'text/javascript', webp: 'image/webp', svg: 'image/svg+xml', woff2: 'font/woff2', pdf: 'application/pdf', xml: 'application/xml', txt: 'text/plain' };
const root = path.join(import.meta.dirname, 'dist'), port = process.env.PORT || 4180;
http.createServer(async (q, r) => {
  let f = path.join(root, decodeURIComponent(new URL(q.url, 'http://x').pathname));
  if (!f.startsWith(root)) return r.writeHead(403).end();
  if (f.endsWith(path.sep)) f += 'index.html';
  try { const b = await fs.readFile(f); r.writeHead(200, { 'content-type': types[f.split('.').pop()] || 'application/octet-stream' }).end(b); }
  catch (e) {
    if (e.code === 'EISDIR') return r.writeHead(301, { location: new URL(q.url, 'http://x').pathname + '/' }).end();
    r.writeHead(404, { 'content-type': types.html }).end(await fs.readFile(path.join(root, '404.html')).catch(() => 'Not found'));
  }
}).listen(port, '127.0.0.1', () => console.log(`Preview: http://localhost:${port}/`));
