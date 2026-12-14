// Tiny static server for the dev harness: npm run dev, then open http://localhost:5179/dev/
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8' };
const port = Number(process.env.PORT) || 5179;

createServer(async (req, res) => {
  let path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^([/\\])+/, '');
  if (path === '' || path.endsWith('/') || path.endsWith('\\')) path = join(path, 'index.html');
  const art = /^dev[\\/]art[\\/]([0-9a-f]{6})\.svg$/.exec(path);
  if (art) {
    // Flat colour placeholder covers for the fake library.
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><rect width="10" height="10" fill="#${art[1]}"/><circle cx="7" cy="3" r="5" fill="none" stroke="rgba(255,255,255,.25)" stroke-width=".4"/></svg>`;
    return res.writeHead(200, { 'content-type': 'image/svg+xml' }).end(svg);
  }
  const file = join(root, path);
  if (!file.startsWith(root)) return res.writeHead(403).end();
  try {
    const body = await readFile(file);
    res.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream', 'cache-control': 'no-store' }).end(body);
  } catch {
    res.writeHead(404).end('Not found');
  }
}).listen(port, '127.0.0.1', () => console.log(`http://localhost:${port}/dev/`));
