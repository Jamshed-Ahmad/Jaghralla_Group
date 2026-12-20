import { loadEnv, type Connect, type Plugin } from 'vite';
import { getEnquiryServiceStatus, processEnquirySubmission } from './server/enquiryHandler';

function syncEnvToProcess(mode: string) {
  const loaded = loadEnv(mode, process.cwd(), '');
  for (const [key, value] of Object.entries(loaded)) {
    if (process.env[key] === undefined) {
      process.env[key] = value;
    }
  }
}

function attachEnquiryMiddleware(middlewares: Connect.Server) {
  middlewares.use('/api/health', (_req, res) => {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({ status: 'ok', enquiry: getEnquiryServiceStatus() }));
  });

  middlewares.use('/api/enquiry', async (req, res) => {
    res.setHeader('Content-Type', 'application/json; charset=utf-8');

    if (req.method === 'GET') {
      res.statusCode = 200;
      res.end(JSON.stringify(getEnquiryServiceStatus()));
      return;
    }

    if (req.method !== 'POST') {
      res.statusCode = 405;
      res.end(JSON.stringify({ ok: false, message: 'Method not allowed' }));
      return;
    }

    try {
      const chunks: Buffer[] = [];
      for await (const chunk of req) {
        chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
      }
      const raw = Buffer.concat(chunks).toString('utf8');
      const body = raw ? JSON.parse(raw) : {};
      const clientIp =
        (typeof req.headers['x-forwarded-for'] === 'string'
          ? req.headers['x-forwarded-for'].split(',')[0].trim()
          : req.socket.remoteAddress) || 'unknown';
      const result = await processEnquirySubmission(body, clientIp);
      res.statusCode = result.status;
      res.end(JSON.stringify(result.body));
    } catch {
      res.statusCode = 400;
      res.end(JSON.stringify({ ok: false, message: 'Invalid JSON request payload.' }));
    }
  });
}

export function enquiryApiPlugin(): Plugin {
  return {
    name: 'aa-group-enquiry-api',
    configureServer(server) {
      syncEnvToProcess(server.config.mode);
      attachEnquiryMiddleware(server.middlewares);
    },
    configurePreviewServer(server) {
      syncEnvToProcess(server.config.mode);
      attachEnquiryMiddleware(server.middlewares);
    },
  };
}
