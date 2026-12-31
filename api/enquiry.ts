import type { IncomingMessage, ServerResponse } from 'node:http';
import { processEnquirySubmission } from '../server/enquiryHandler.js';

const MAX_BODY_BYTES = 32 * 1024;

class PayloadTooLargeError extends Error {}

type RequestWithOptionalBody = IncomingMessage & { body?: unknown };

async function readJsonBody(req: RequestWithOptionalBody): Promise<unknown> {
  if (req.body !== undefined) {
    if (typeof req.body === 'string') {
      if (Buffer.byteLength(req.body, 'utf8') > MAX_BODY_BYTES) {
        throw new PayloadTooLargeError();
      }
      return req.body.trim() ? JSON.parse(req.body) : {};
    }
    return req.body;
  }

  const chunks: Buffer[] = [];
  let totalBytes = 0;

  for await (const chunk of req) {
    const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    totalBytes += buf.length;
    if (totalBytes > MAX_BODY_BYTES) {
      throw new PayloadTooLargeError();
    }
    chunks.push(buf);
  }

  const raw = Buffer.concat(chunks).toString('utf8').trim();
  return raw ? JSON.parse(raw) : {};
}

export default async function handler(req: RequestWithOptionalBody, res: ServerResponse) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.statusCode = 405;
    res.end(JSON.stringify({ ok: false, message: 'Method not allowed' }));
    return;
  }

  const contentType = req.headers['content-type'];
  if (contentType && !contentType.toLowerCase().includes('application/json')) {
    res.statusCode = 415;
    res.end(JSON.stringify({ ok: false, message: 'Content-Type must be application/json.' }));
    return;
  }

  try {
    const body = await readJsonBody(req);
    const ipHeader = req.headers['x-forwarded-for'] ?? req.headers['x-real-ip'];
    const clientIp = Array.isArray(ipHeader)
      ? ipHeader[0]?.split(',')[0].trim() || 'unknown'
      : typeof ipHeader === 'string'
        ? ipHeader.split(',')[0].trim() || 'unknown'
        : req.socket?.remoteAddress || 'unknown';

    const result = await processEnquirySubmission(body, clientIp);
    res.statusCode = result.status;
    res.end(JSON.stringify(result.body));
  } catch (err) {
    if (err instanceof PayloadTooLargeError) {
      res.statusCode = 413;
      res.end(JSON.stringify({ ok: false, message: 'Enquiry payload is too large.' }));
      return;
    }
    if (err instanceof SyntaxError) {
      res.statusCode = 400;
      res.end(JSON.stringify({ ok: false, message: 'Invalid JSON request payload.' }));
      return;
    }
    res.statusCode = 500;
    res.end(JSON.stringify({ ok: false, message: 'Unexpected server error.' }));
  }
}
