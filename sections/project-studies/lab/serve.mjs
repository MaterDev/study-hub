// Static server for the lab copy. Logs every request (URL, status, bytes) and sends no-store so repeats are visible.
// usage: node serve.mjs <rootDir> <port>
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
const root = path.resolve(process.argv[2] || '.');
const port = parseInt(process.argv[3] || '4791', 10);
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.glb': 'model/gltf-binary', '.gltf': 'model/gltf+json',
  '.bin': 'application/octet-stream', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.woff2': 'font/woff2', '.woff': 'font/woff', '.pdf': 'application/pdf' };
let log = [];
http.createServer((req, res) => {
  const u = new URL(req.url, 'http://x');
  if (u.pathname === '/__lab/log') { res.setHeader('content-type', 'application/json'); res.end(JSON.stringify(log)); return; }
  if (u.pathname === '/__lab/reset') { log = []; res.end('ok'); return; }
  let rel = decodeURIComponent(u.pathname); if (rel.endsWith('/')) rel += 'index.html';
  const file = path.join(root, rel);
  if (!file.startsWith(root)) { res.statusCode = 403; res.end(); return; }
  fs.stat(file, (e, st) => {
    if (e || !st.isFile()) { log.push({ url: rel, status: 404, bytes: 0 }); res.statusCode = 404; res.end('nf'); return; }
    res.setHeader('content-type', types[path.extname(file).toLowerCase()] || 'application/octet-stream');
    res.setHeader('content-length', st.size); res.setHeader('cache-control', 'no-store');
    log.push({ url: rel, status: 200, bytes: st.size });
    fs.createReadStream(file).pipe(res);
  });
}).listen(port, '127.0.0.1', () => console.log('serving', root, 'on', port));
