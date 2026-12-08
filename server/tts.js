// Gedeelde logica voor /api/tts: tekst -> MP3 via de REST-API van Azure Speech.
// Gebruikt door api/tts.js (Vercel) en door de middleware in vite.config.js (lokaal).

const MAX_TEXT = 1000; // één deel van een antwoord; Berrie spreekt meestal minder dan 300 tekens per deel
const TIMEOUT_MS = 10000;

// Stem per taal (uit `taal` in het antwoord van het model). Onbekende taal: de Nederlandse stem.
const STEMMEN = { en: 'en-US-JennyNeural', de: 'de-DE-KatjaNeural', fr: 'fr-FR-DeniseNeural' };

// Eenvoudige limiet per IP, in het geheugen (zelfde opzet als in chat.js).
const LIMIT = { perMinuut: 40, perDag: 800 };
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

const xml = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');

// Geeft { status, body } (JSON bij een fout) of { status: 200, audio: Buffer } terug.
export async function handleTts(input, ip, env) {
  const text = typeof input?.text === 'string' ? input.text.trim() : '';
  const taal = typeof input?.taal === 'string' ? input.taal.slice(0, 2).toLowerCase() : 'nl';
  if (!text) return { status: 400, body: { error: 'bad_request' } };
  if (text.length > MAX_TEXT) return { status: 413, body: { error: 'too_long' } };
  if (!env.AZURE_SPEECH_KEY || !env.AZURE_SPEECH_REGION) {
    console.warn('[tts] geen AZURE_SPEECH_KEY of AZURE_SPEECH_REGION ingesteld');
    return { status: 503, body: { error: 'unavailable' } };
  }
  if (teVaak(ip || 'onbekend')) return { status: 429, body: { error: 'rate_limited' } };

  const stem = STEMMEN[taal] || env.AZURE_VOICE || 'nl-NL-FennaNeural';
  const lang = stem.slice(0, 5); // bijv. "nl-NL" uit "nl-NL-FennaNeural"
  const ssml = `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="${lang}"><voice name="${xml(stem)}">${xml(text)}</voice></speak>`;

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  const t = Date.now();
  try {
    const r = await fetch(`https://${env.AZURE_SPEECH_REGION}.tts.speech.microsoft.com/cognitiveservices/v1`, {
      method: 'POST',
      signal: ctrl.signal,
      headers: {
        'Ocp-Apim-Subscription-Key': env.AZURE_SPEECH_KEY,
        'Content-Type': 'application/ssml+xml',
        'X-Microsoft-OutputFormat': 'audio-24khz-48kbitrate-mono-mp3',
        'User-Agent': 'dh-berrie',
      },
      body: ssml,
    });
    if (!r.ok) throw new Error(`HTTP ${r.status}: ${(await r.text()).slice(0, 200)}`);
    const audio = Buffer.from(await r.arrayBuffer());
    if (!audio.length) throw new Error('lege audio');
    console.info(`[tts] ${stem}, ${text.length} tekens, ${Date.now() - t} ms`);
    return { status: 200, audio };
  } catch (e) {
    const fout = e.name === 'AbortError' ? 'timeout' : e.message;
    console.warn(`[tts] Azure mislukt na ${Date.now() - t} ms:`, fout);
    return { status: fout.startsWith('HTTP 429') ? 429 : 502, body: { error: fout.startsWith('HTTP 429') ? 'rate_limited' : 'unavailable' } };
  } finally {
    clearTimeout(timer);
  }
}
