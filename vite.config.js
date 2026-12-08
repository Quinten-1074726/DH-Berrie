import { defineConfig, loadEnv } from 'vite';
import { handleChat } from './server/chat.js';
import { handleTts } from './server/tts.js';

// Lokaal bestaat er geen Vercel. Deze plugin hangt een kleine middleware in de dev-server
// die /api/chat en /api/tts afhandelt met dezelfde functies als api/chat.js en api/tts.js op Vercel.
const ROUTES = { '/api/chat': handleChat, '/api/tts': handleTts };

function apiRoutes(env) {
  return {
    name: 'berrie-api',
    configureServer(server) {
      for (const [pad, handle] of Object.entries(ROUTES)) {
        server.middlewares.use(pad, async (req, res) => {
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
          const out = await handle(input, req.socket.remoteAddress, env);
          if (!out.audio) return send(out.status, out.body);
          res.statusCode = 200;
          res.setHeader('Content-Type', 'audio/mpeg');
          res.setHeader('Cache-Control', 'no-store');
          res.end(out.audio);
        });
      }
    },
  };
}

export default defineConfig(({ mode }) => {
  // Lege prefix: lees álle variabelen uit .env (dus ook zonder VITE_). Ze blijven in Node,
  // alleen variabelen met VITE_ zouden in de browsercode terechtkomen.
  const env = loadEnv(mode, process.cwd(), '');
  return { plugins: [apiRoutes(env)] };
});
