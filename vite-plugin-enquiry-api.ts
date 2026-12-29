import { loadEnv, type Connect, type Plugin } from 'vite';
import enquiryHandler from './api/enquiry';
import { isEnquiryServiceConfigured } from './server/enquiryHandler';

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
    res.setHeader('Cache-Control', 'no-store');
    res.end(JSON.stringify({ status: 'ok', enquiryConfigured: isEnquiryServiceConfigured() }));
  });

  middlewares.use('/api/enquiry', (req, res) => {
    void enquiryHandler(req, res);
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
