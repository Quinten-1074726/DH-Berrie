// Gedeelde logica voor /api/chat: gebruikt door api/chat.js (Vercel) en door de middleware in vite.config.js (lokaal).
// Sleutels komen uit `env` (process.env op Vercel, .env lokaal) en gaan nooit naar de browser.

const MAX_SYSTEM = 12000; // de system prompt is nu ongeveer 7.500 tekens
const MAX_USER = 16000;   // kennisbank-items + gesprek + opdracht; de vraag zelf is in de browser al begrensd op 600
const TIMEOUT_MS = 15000;

// Eenvoudige limiet per IP, in het geheugen (op Vercel per draaiende instantie; genoeg voor een demo).
const LIMIT = { perMinuut: 15, perDag: 300 };
const hits = new Map();
function teVaak(ip) {
  const nu = Date.now();
  const lijst = (hits.get(ip) || []).filter(t => nu - t < 86400000);
  const laatsteMinuut = lijst.filter(t => nu - t < 60000).length;
  if (laatsteMinuut >= LIMIT.perMinuut || lijst.length >= LIMIT.perDag) { hits.set(ip, lijst); return true; }
  lijst.push(nu);
  hits.set(ip, lijst);
  if (hits.size > 5000) hits.clear(); // geheugen niet laten groeien
  return false;
}

async function vraagModel({ url, key, model, extra }, system, user) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const r = await fetch(url, {
      method: 'POST',
      signal: ctrl.signal,
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
      body: JSON.stringify({
        model,
        messages: [{ role: 'system', content: system }, { role: 'user', content: user }],
        response_format: { type: 'json_object' },
        temperature: 0.4,
        ...extra,
      }),
    });
    if (!r.ok) throw new Error(`HTTP ${r.status}: ${(await r.text()).slice(0, 200)}`);
    const data = await r.json();
    const text = data?.choices?.[0]?.message?.content;
    if (typeof text !== 'string' || !text.trim()) throw new Error('leeg antwoord');
    return text;
  } finally {
    clearTimeout(timer);
  }
}

// Geeft { status, body } terug; de aanroeper zet dat om in een HTTP-antwoord.
export async function handleChat(input, ip, env) {
  const system = input?.system, user = input?.user;
  if (typeof system !== 'string' || typeof user !== 'string' || !system.trim() || !user.trim())
    return { status: 400, body: { error: 'bad_request' } };
  if (system.length > MAX_SYSTEM || user.length > MAX_USER)
    return { status: 413, body: { error: 'too_long' } };
  if (teVaak(ip || 'onbekend'))
    return { status: 429, body: { error: 'rate_limited' } };

  const providers = [];
  if (env.MISTRAL_API_KEY) providers.push({
    name: 'mistral',
    url: 'https://api.mistral.ai/v1/chat/completions',
    key: env.MISTRAL_API_KEY,
    model: env.MISTRAL_MODEL || 'mistral-small-latest',
  });
  if (env.GROQ_API_KEY) providers.push({
    name: 'groq',
    url: 'https://api.groq.com/openai/v1/chat/completions',
    key: env.GROQ_API_KEY,
    model: env.GROQ_MODEL || 'openai/gpt-oss-120b',
    extra: { reasoning_effort: 'low' }, // gpt-oss denkt eerst na; 'low' houdt het snel
  });
  if (!providers.length) {
    console.warn('[chat] geen MISTRAL_API_KEY of GROQ_API_KEY ingesteld');
    return { status: 503, body: { error: 'unavailable' } };
  }

  // Eerst Mistral; bij een fout, timeout of 429 de volgende (Groq).
  let laatsteFout = '';
  for (const p of providers) {
    try {
      const text = await vraagModel(p, system, user);
      return { status: 200, body: { text, provider: p.name } };
    } catch (e) {
      laatsteFout = e.name === 'AbortError' ? 'timeout' : e.message;
      console.warn(`[chat] ${p.name} mislukt:`, laatsteFout);
    }
  }
  // Zat ook de laatste aan zijn limiet, zeg dat dan, zodat Berrie "probeer het over een minuutje" kan zeggen.
  if (laatsteFout.startsWith('HTTP 429')) return { status: 429, body: { error: 'rate_limited' } };
  return { status: 503, body: { error: 'unavailable' } };
}
