// Vercel-serverfunctie voor POST /api/tts: geeft MP3-audio terug (of JSON bij een fout).
// De logica staat in server/tts.js, zodat de Vite-middleware lokaal precies hetzelfde doet.
import { handleTts } from '../server/tts.js';

export default async function handler(req, res) {
  // GET = opwarmen (de pagina doet dit bij het laden): direct antwoorden, zonder externe API
  if (req.method === 'GET') { res.setHeader('Cache-Control', 'no-store'); return res.status(200).json({ ok: true }); }
  if (req.method !== 'POST') return res.status(405).json({ error: 'method_not_allowed' });
  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || req.socket?.remoteAddress;
  const out = await handleTts(req.body, ip, process.env);
  if (!out.audio) return res.status(out.status).json(out.body);
  res.setHeader('Content-Type', 'audio/mpeg');
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).send(out.audio);
}
