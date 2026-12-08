import { defineConfig, loadEnv } from 'vite';
import { handleChat } from './server/chat.js';

// Lokaal bestaat er geen Vercel. Deze plugin hangt een kleine middleware in de dev-server
// die /api/chat afhandelt met dezelfde functie als api/chat.js op Vercel.
function apiRoutes(env) {
  return {
    name: 'berrie-api',
    configureServer(server) {
      server.middlewares.use('/api/chat', async (req, res) => {
        const send = (status, body) => {
          res.statusCode = status;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify(body));
        };
        if (req.method !== 'POST') return send(405, { error: 'method_not_allowed' });
        let raw = '';
        for await (const chunk of req) {
          raw += chunk;
          if (raw.length > 100000) return send(413, { error: 'too_long' });
        }
        let input;
        try { input = JSON.parse(raw); } catch { return send(400, { error: 'bad_request' }); }
        const { status, body } = await handleChat(input, req.socket.remoteAddress, env);
        send(status, body);
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  // Lege prefix: lees álle variabelen uit .env (dus ook zonder VITE_). Ze blijven in Node,
  // alleen variabelen met VITE_ zouden in de browsercode terechtkomen.
  const env = loadEnv(mode, process.cwd(), '');
  return { plugins: [apiRoutes(env)] };
});
