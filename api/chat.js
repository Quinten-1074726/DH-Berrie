// Vercel-serverfunctie: elk bestand in api/ wordt een eigen endpoint, dit is POST /api/chat.
// De logica staat in server/chat.js, zodat de Vite-middleware lokaal precies hetzelfde doet.
import { handleChat } from '../server/chat.js';

export default async function handler(req, res) {
  // GET = opwarmen (de pagina doet dit bij het laden): direct antwoorden, zonder externe API
  if (req.method === 'GET') { res.setHeader('Cache-Control', 'no-store'); return res.status(200).json({ ok: true }); }
  if (req.method !== 'POST') return res.status(405).json({ error: 'method_not_allowed' });
  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || req.socket?.remoteAddress;
  const { status, body } = await handleChat(req.body, ip, process.env); // Vercel heeft de JSON-body al geparsed
  res.status(status).json(body);
}
