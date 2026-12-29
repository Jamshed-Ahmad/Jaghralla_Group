import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import enquiryHandler from '../api/enquiry';
import { isEnquiryServiceConfigured } from './enquiryHandler';

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const PORT = Number(process.env.PORT || '4173');

const MIME_TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
};

const server = http.createServer(async (req, res) => {
  const urlPath = (req.url || '/').split('?')[0];

  if (urlPath === '/api/health') {
    res.writeHead(200, {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    });
    res.end(JSON.stringify({ status: 'ok', enquiryConfigured: isEnquiryServiceConfigured() }));
    return;
  }

  if (urlPath === '/api/enquiry') {
    await enquiryHandler(req, res);
    return;
  }

  // Serve static production assets and prerendered pages from dist/
  const safePath = path.normalize(urlPath).replace(/^(\.\.[/\\])+/, '');
  let filePath = path.join(DIST_DIR, safePath === '/' ? 'index.html' : safePath);
  let statusCode = 200;

  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    const htmlCandidate = path.join(DIST_DIR, `${safePath.replace(/^[/\\]+/, '')}.html`);
    if (fs.existsSync(htmlCandidate) && !fs.statSync(htmlCandidate).isDirectory()) {
      filePath = htmlCandidate;
    } else {
      const notFoundPath = path.join(DIST_DIR, '404.html');
      filePath = fs.existsSync(notFoundPath) ? notFoundPath : path.join(DIST_DIR, 'index.html');
      statusCode = fs.existsSync(notFoundPath) ? 404 : 200;
    }
  }

  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(statusCode, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, () => {
  console.log(`Jagrala Group production server listening on http://localhost:${PORT}`);
});
