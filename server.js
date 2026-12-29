// Serves the game page and a health check. No dependencies.
import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';

const page = readFileSync(new URL('./index.html', import.meta.url));
const port = Number(process.env.PORT) || 3000;

createServer((req, res) => {
  const path = (req.url ?? '/').split('?')[0];
  const send = (status, type, body) => {
    res.writeHead(status, { 'content-type': type, 'cache-control': 'no-cache', 'x-content-type-options': 'nosniff' });
    res.end(req.method === 'HEAD' ? undefined : body);
  };
  if (req.method !== 'GET' && req.method !== 'HEAD') return send(405, 'text/plain', 'Method not allowed');
  if (path === '/health') return send(200, 'application/json', '{"ok":true}');
  if (path === '/' || path === '/index.html') return send(200, 'text/html; charset=utf-8', page);
  send(404, 'text/plain', 'Not found');
}).listen(port, '0.0.0.0', () => console.log(`Monsoon Mile on port ${port}`));
