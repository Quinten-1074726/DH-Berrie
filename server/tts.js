// Gedeelde logica voor /api/tts: tekst -> MP3 via de REST-API van Azure Speech.
// Gebruikt door api/tts.js (Vercel) en door de middleware in vite.config.js (lokaal).

const MAX_TEXT = 1000; // één deel van een antwoord; Berrie spreekt meestal minder dan 300 tekens per deel
const TIMEOUT_MS = 10000;

// Vaste lijst: alleen deze Nederlandse stemmen mag de browser kiezen (m = man, v = vrouw).
const NL_STEMMEN = { 'nl-NL-MaartenNeural': 'm', 'nl-NL-FennaNeural': 'v', 'nl-NL-ColetteNeural': 'v' };
// Andere talen (uit `taal` in het antwoord van het model): een stem van hetzelfde geslacht. Onbekende taal: de Nederlandse stem.
const ANDERE_TALEN = {
  en: { v: 'en-US-JennyNeural', m: 'en-US-GuyNeural' },
  de: { v: 'de-DE-KatjaNeural', m: 'de-DE-ConradNeural' },
  fr: { v: 'fr-FR-DeniseNeural', m: 'fr-FR-HenriNeural' },
};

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

// Uitspraak: alleen in de SSML, de tekst op het scherm blijft gelijk.
// Elke regel: een patroon en hoe de stem het moet zeggen.
const T_ZOET = /['’‘`´]\s?t\s+zoet\b/gi; // ’t Zoet, elke apostrof en hoofdletter: de stem zei "tee zoet"
const UITSPRAAK_NL = [ // Nederlandse stemmen
  [T_ZOET, w => `<sub alias="tzoet">${w}</sub>`],
  // STEK (tijdelijke plek op het Haveneiland): als het woord "stek", niet als letters
  [/\bSTEK\b/g, w => `<sub alias="Stek">${w}</sub>`],
  // Urban District: Engels uitspreken
  [/\burban\s+district\b/gi, w => `<lang xml:lang="en-US">${w}</lang>`],
];
const UITSPRAAK_ANDERS = [ // Engelse, Duitse en Franse stemmen: alleen ’t Zoet, met de klanken [tsut]
  [T_ZOET, w => `<phoneme alphabet="ipa" ph="tsut">${w}</phoneme>`],
];
function pasToe(text, regels) {
  const alles = new RegExp(regels.map(([re]) => `(${re.source})`).join('|'), 'gi');
  let out = '', i = 0;
  for (const m of text.matchAll(alles)) {
    const regel = regels.find(([re]) => { re.lastIndex = 0; return re.test(m[0]); });
    out += xml(text.slice(i, m.index)) + (regel ? regel[1](xml(m[0])) : xml(m[0]));
    i = m.index + m[0].length;
  }
  return out + xml(text.slice(i));
}
export const ssmlTekst = (text, nl) => pasToe(text, nl ? UITSPRAAK_NL : UITSPRAAK_ANDERS);

// Geeft { status, body } (JSON bij een fout) of { status: 200, audio: Buffer } terug.
export async function handleTts(input, ip, env) {
  const text = typeof input?.text === 'string' ? input.text.trim() : '';
  const taal = typeof input?.taal === 'string' ? input.taal.slice(0, 2).toLowerCase() : 'nl';
  if (!text) return { status: 400, body: { error: 'bad_request' } };
  const gekozen = input?.stem == null || input.stem === '' ? null : input.stem;
  if (gekozen !== null && !Object.hasOwn(NL_STEMMEN, gekozen)) return { status: 400, body: { error: 'bad_voice' } };
  if (text.length > MAX_TEXT) return { status: 413, body: { error: 'too_long' } };
  if (!env.AZURE_SPEECH_KEY || !env.AZURE_SPEECH_REGION) {
    console.warn('[tts] geen AZURE_SPEECH_KEY of AZURE_SPEECH_REGION ingesteld');
    return { status: 503, body: { error: 'unavailable' } };
  }
  if (teVaak(ip || 'onbekend')) return { status: 429, body: { error: 'rate_limited' } };

  const nlStem = gekozen || (Object.hasOwn(NL_STEMMEN, env.AZURE_VOICE || '') ? env.AZURE_VOICE : 'nl-NL-FennaNeural');
  const stem = ANDERE_TALEN[taal]?.[NL_STEMMEN[nlStem]] || nlStem;
  const lang = stem.slice(0, 5); // bijv. "nl-NL" uit "nl-NL-FennaNeural"
  const ssml = `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="${lang}"><voice name="${xml(stem)}">${ssmlTekst(text, lang === 'nl-NL')}</voice></speak>`;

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
