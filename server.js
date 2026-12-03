// Halaman "nyasar" OYMO: dipasang sebagai penangkap semua subdomain *.oymo.com yang tidak terdaftar.
// Semua alamat dijawab dengan halaman yang sama dan status 404 (biar mesin pencari tidak mengindeks).
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), 'public');
const page = fs.readFileSync(path.join(dir, 'index.html'));
const icon = fs.readFileSync(path.join(dir, 'favicon.svg'));
const PORT = Number(process.env.PORT) || 3000;
const base = { 'x-content-type-options': 'nosniff', 'referrer-policy': 'strict-origin-when-cross-origin', 'x-robots-tag': 'noindex' };

http.createServer((req, res) => {
  const url = req.url.split('?')[0];
  if (url === '/healthz') { res.writeHead(200, { ...base, 'content-type': 'application/json' }); return res.end('{"ok":true}'); }
  if (url === '/favicon.svg' || url === '/favicon.ico') { res.writeHead(200, { ...base, 'content-type': 'image/svg+xml', 'cache-control': 'public, max-age=86400' }); return res.end(req.method === 'HEAD' ? undefined : icon); }
  if (url === '/robots.txt') { res.writeHead(200, { ...base, 'content-type': 'text/plain' }); return res.end('User-agent: *\nDisallow: /\n'); }
  res.writeHead(404, { ...base, 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-cache' });
  res.end(req.method === 'HEAD' ? undefined : page);
}).listen(PORT, () => console.log(`oymo-nyasar di port ${PORT}`));
