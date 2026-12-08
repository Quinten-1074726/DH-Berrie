import { defineConfig, loadEnv } from 'vite';
import { handleChat } from './server/chat.js';
import { handleTts } from './server/tts.js';
import { handleStt } from './server/stt.js';

// Lokaal bestaat er geen Vercel. Deze plugin hangt een kleine middleware in de dev-server
// die /api/chat, /api/tts en /api/stt afhandelt met dezelfde functies als de bestanden in api/ op Vercel.
// Per route een maximale grootte van de request (in tekens JSON); /api/stt bevat een opname als base64.
const ROUTES = {
  '/api/chat': { handle: handleChat, max: 100000 },
  '/api/tts': { handle: handleTts, max: 100000 },
  '/api/stt': { handle: handleStt, max: 3000000 },
};

function apiRoutes(env) {
  return {
    name: 'berrie-api',
    configureServer(server) {
      for (const [pad, { handle, max }] of Object.entries(ROUTES)) {
        server.middlewares.use(pad, async (req, res) => {
          const send = (status, body) => {
            res.statusCode = status;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify(body));
          };
          // GET = opwarmen: direct antwoorden, zonder externe API
          if (req.method === 'GET') return send(200, { ok: true });
          if (req.method !== 'POST') return send(405, { error: 'method_not_allowed' });
          // eerst alle stukjes verzamelen, dan pas als UTF-8 lezen (anders kan een ’ of é op een grens breken)
          const chunks = [];
          let size = 0;
          for await (const chunk of req) {
            chunks.push(chunk);
            size += chunk.length;
            if (size > max) return send(413, { error: 'too_long' });
          }
          let input;
          try { input = JSON.parse(Buffer.concat(chunks).toString('utf8')); } catch { return send(400, { error: 'bad_request' }); }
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
