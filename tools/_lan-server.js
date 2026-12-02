const http = require('http'), fs = require('fs'), path = require('path');
const root = fs.realpathSync(path.resolve(__dirname, '..'));
const port = Number(process.env.PORT) || 8080;
const mime = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.txt': 'text/plain', '.xml': 'application/xml', '.webmanifest': 'application/manifest+json' };
const deny = (res, status, text) => { res.writeHead(status, { 'Content-Type': 'text/plain' }); res.end(text); };
http.createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD');
    deny(res, 405, 'method not allowed');
    return;
  }
  let pathname;
  try {
    pathname = decodeURIComponent(req.url.split('?')[0]);
  } catch {
    deny(res, 400, 'bad request');
    return;
  }
  if (pathname.includes('\0')) {
    deny(res, 400, 'bad request');
    return;
  }
  if (pathname === '/') pathname = '/Disease-Atlas-Single-File.html';
  const file = path.resolve(root, '.' + pathname);
  if (file !== root && !file.startsWith(root + path.sep)) {
    deny(res, 403, 'forbidden');
    return;
  }
  fs.realpath(file, (error, real) => {
    if (error || (real !== root && !real.startsWith(root + path.sep))) {
      deny(res, error ? 404 : 403, error ? 'not found' : 'forbidden');
      return;
    }
    fs.stat(real, (error, stat) => {
      if (error || !stat.isFile()) {
        deny(res, 404, 'not found');
        return;
      }
      fs.readFile(real, (error, body) => {
        if (error) {
          deny(res, 404, 'not found');
          return;
        }
        res.writeHead(200, { 'Content-Type': mime[path.extname(real).toLowerCase()] || 'application/octet-stream', 'Content-Length': body.length, 'Cache-Control': 'no-cache' });
        res.end(req.method === 'HEAD' ? undefined : body);
      });
    });
  });
}).listen(port, '0.0.0.0', () => console.log('LAN server on http://0.0.0.0:' + port + '/'));
