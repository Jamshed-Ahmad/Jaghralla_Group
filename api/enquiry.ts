import http from 'node:http';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { getEnquiryServiceStatus, processEnquirySubmission } from '../server/enquiryHandler';

async function readJsonBody(req: IncomingMessage): Promise<unknown> {
  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  const raw = Buffer.concat(chunks).toString('utf8');
  return raw ? JSON.parse(raw) : {};
}

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  if (req.method === 'GET') {
    const status = getEnquiryServiceStatus();
    res.statusCode = 200;
    res.end(JSON.stringify(status));
    return;
  }

  if (req.method !== 'POST') {
    res.statusCode = 405;
    res.end(JSON.stringify({ ok: false, message: 'Method not allowed' }));
    return;
  }

  try {
    const body = await readJsonBody(req);
    const ipHeader = req.headers['x-forwarded-for'];
    const clientIp = Array.isArray(ipHeader)
      ? ipHeader[0]
      : typeof ipHeader === 'string'
        ? ipHeader.split(',')[0].trim()
        : req.socket.remoteAddress || 'unknown';

    const result = await processEnquirySubmission(body, clientIp);
    res.statusCode = result.status;
    res.end(JSON.stringify(result.body));
  } catch (err) {
    if (err instanceof SyntaxError) {
      res.statusCode = 400;
      res.end(JSON.stringify({ ok: false, message: 'Invalid JSON request payload.' }));
      return;
    }
    res.statusCode = 500;
    res.end(JSON.stringify({ ok: false, message: 'Unexpected server error.' }));
  }
}

export { http };
