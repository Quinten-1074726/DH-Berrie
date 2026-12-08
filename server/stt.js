// Gedeelde logica voor /api/stt: spraak -> tekst via Groq Whisper (whisper-large-v3).
// Gebruikt door api/stt.js (Vercel) en door de middleware in vite.config.js (lokaal).
// De browser stuurt de opname als base64 in JSON: { audio, type }. Er wordt niets opgeslagen.

const MAX_BYTES = 2 * 1024 * 1024; // ~30 s spraak is 100 tot 600 KB, afhankelijk van de browser
const TIMEOUT_MS = 15000;

// Bestandsextensie per opnameformaat: Groq herkent het formaat aan de bestandsnaam.
const EXT = { 'audio/webm': 'webm', 'audio/ogg': 'ogg', 'audio/mp4': 'mp4', 'audio/mpeg': 'mp3', 'audio/wav': 'wav', 'audio/x-wav': 'wav' };

// Whisper "hoort" bij stilte soms vaste zinnen uit ondertitels; die tellen als niets gehoord.
const SPOOK = /ondertitel|amara\.org|bedankt voor het kijken|tv gelderland/i;

// Eenvoudige limiet per IP, in het geheugen (zelfde opzet als in chat.js).
const LIMIT = { perMinuut: 15, perDag: 300 };
const hits = new Map();
function teVaak(ip) {
  const nu = Date.now();
  const lijst = (hits.get(ip) || []).filter(t => nu - t < 86400000);
  if (lijst.filter(t => nu - t < 60000).length >= LIMIT.perMinuut || lijst.length >= LIMIT.perDag) { hits.set(ip, lijst); return true; }
  lijst.push(nu);
  hits.set(ip, lijst);
  if (hits.size > 5000) hits.clear();
  return false;
}

// Geeft { status, body } terug: { text } bij succes, { error } bij een fout.
export async function handleStt(input, ip, env) {
  const type = typeof input?.type === 'string' ? input.type.split(';')[0].trim().toLowerCase() : '';
  if (typeof input?.audio !== 'string' || !EXT[type]) return { status: 400, body: { error: 'bad_request' } };
  if (input.audio.length > Math.ceil(MAX_BYTES / 3) * 4) return { status: 413, body: { error: 'too_long' } };
  const audio = Buffer.from(input.audio, 'base64');
  if (!audio.length) return { status: 400, body: { error: 'bad_request' } };
  if (audio.length > MAX_BYTES) return { status: 413, body: { error: 'too_long' } };
  if (!env.GROQ_API_KEY) {
    console.warn('[stt] geen GROQ_API_KEY ingesteld');
    return { status: 503, body: { error: 'unavailable' } };
  }
  if (teVaak(ip || 'onbekend')) return { status: 429, body: { error: 'rate_limited' } };

  const form = new FormData();
  form.append('file', new Blob([audio], { type }), 'vraag.' + EXT[type]);
  form.append('model', env.GROQ_STT_MODEL || 'whisper-large-v3');
  form.append('language', 'nl');
  form.append('response_format', 'json');
  form.append('temperature', '0');

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  const t = Date.now();
  try {
    const r = await fetch('https://api.groq.com/openai/v1/audio/transcriptions', {
      method: 'POST',
      signal: ctrl.signal,
      headers: { Authorization: `Bearer ${env.GROQ_API_KEY}` }, // Content-Type (multipart) zet fetch zelf
      body: form,
    });
    if (!r.ok) throw new Error(`HTTP ${r.status}: ${(await r.text()).slice(0, 200)}`);
    const data = await r.json();
    let text = typeof data?.text === 'string' ? data.text.trim() : '';
    if (SPOOK.test(text) || !/[\p{L}\p{N}]/u.test(text)) text = ''; // ondertitelzinnen of alleen tekens zoals "***"
    console.info(`[stt] ${Math.round(audio.length / 1024)} KB ${type}, ${text.length} tekens, ${Date.now() - t} ms`);
    return { status: 200, body: { text } };
  } catch (e) {
    const fout = e.name === 'AbortError' ? 'timeout' : e.message;
    console.warn(`[stt] Groq Whisper mislukt na ${Date.now() - t} ms:`, fout);
    const limiet = fout.startsWith('HTTP 429');
    return { status: limiet ? 429 : 502, body: { error: limiet ? 'rate_limited' : 'unavailable' } };
  } finally {
    clearTimeout(timer);
  }
}
