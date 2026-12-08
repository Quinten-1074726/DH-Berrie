// Gedeelde logica voor /api/chat: gebruikt door api/chat.js (Vercel) en door de middleware in vite.config.js (lokaal).
// Sleutels komen uit `env` (process.env op Vercel, .env lokaal) en gaan nooit naar de browser.
// Volgorde: Gemini Flash Lite -> Groq -> Gemma (zelfde Google-sleutel als Gemini).

const MAX_SYSTEM = 12000; // de system prompt is nu ongeveer 7.500 tekens
const MAX_USER = 16000;   // kennisbank-items + gesprek + opdracht; de vraag zelf is in de browser al begrensd op 600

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

async function post(url, headers, body, timeoutMs) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const r = await fetch(url, { method: 'POST', signal: ctrl.signal, headers: { 'Content-Type': 'application/json', ...headers }, body: JSON.stringify(body) });
    if (!r.ok) throw new Error(`HTTP ${r.status}: ${(await r.text()).slice(0, 200)}`);
    return await r.json();
  } finally {
    clearTimeout(timer);
  }
}

// Google AI Studio (Gemini en Gemma): generateContent met system instruction en JSON-output.
async function viaGoogle(p, system, user) {
  const data = await post(
    `https://generativelanguage.googleapis.com/v1beta/models/${p.model}:generateContent`,
    { 'x-goog-api-key': p.key },
    {
      systemInstruction: { parts: [{ text: system }] },
      contents: [{ role: 'user', parts: [{ text: user }] }],
      generationConfig: {
        temperature: 0.4,
        responseMimeType: 'application/json',
        thinkingConfig: { thinkingLevel: 'minimal' }, // zo min mogelijk "nadenken": sneller en minder tokens
      },
    },
    p.timeout,
  );
  // Gemma geeft ook denk-stappen terug (thought: true); die horen niet in het antwoord.
  const parts = data?.candidates?.[0]?.content?.parts || [];
  return parts.filter(x => !x.thought && typeof x.text === 'string').map(x => x.text).join('');
}

// Groq: OpenAI-compatibele chat completions.
async function viaGroq(p, system, user) {
  const data = await post(
    'https://api.groq.com/openai/v1/chat/completions',
    { Authorization: `Bearer ${p.key}` },
    {
      model: p.model,
      messages: [{ role: 'system', content: system }, { role: 'user', content: user }],
      response_format: { type: 'json_object' },
      temperature: 0.4,
      reasoning_effort: 'low', // gpt-oss denkt eerst na; 'low' houdt het snel
    },
    p.timeout,
  );
  return data?.choices?.[0]?.message?.content || '';
}

function providers(env) {
  const lijst = [];
  // Volgorde: Gemini (snel, maar soms 503 of traag) -> Groq (snel, lage tokenlimiet) -> Gemma (traag, laatste redmiddel).
  if (env.GEMINI_API_KEY)
    lijst.push({ name: 'gemini', call: viaGoogle, key: env.GEMINI_API_KEY, model: env.GEMINI_MODEL || 'gemini-3.5-flash-lite', timeout: 10000 });
  if (env.GROQ_API_KEY)
    lijst.push({ name: 'groq', call: viaGroq, key: env.GROQ_API_KEY, model: env.GROQ_MODEL || 'openai/gpt-oss-120b', timeout: 15000 });
  if (env.GEMINI_API_KEY)
    lijst.push({ name: 'gemma', call: viaGoogle, key: env.GEMINI_API_KEY, model: env.GEMMA_MODEL || 'gemma-4-31b-it', timeout: 20000 });
  return lijst;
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

  const lijst = providers(env);
  if (!lijst.length) {
    console.warn('[chat] geen GEMINI_API_KEY of GROQ_API_KEY ingesteld');
    return { status: 503, body: { error: 'unavailable' } };
  }

  // Op volgorde proberen; bij een fout, timeout, 429 of 503 de volgende.
  let laatsteFout = '';
  for (const p of lijst) {
    const t = Date.now();
    try {
      const text = await p.call(p, system, user);
      if (!text.trim()) throw new Error('leeg antwoord');
      console.info(`[chat] ${p.name} antwoordde in ${Date.now() - t} ms`);
      return { status: 200, body: { text, provider: p.name } };
    } catch (e) {
      laatsteFout = e.name === 'AbortError' ? 'timeout' : e.message;
      console.warn(`[chat] ${p.name} mislukt na ${Date.now() - t} ms:`, laatsteFout);
    }
  }
  // Zat ook de laatste aan zijn limiet, zeg dat dan, zodat Berrie "probeer het over een minuutje" kan zeggen.
  if (laatsteFout.startsWith('HTTP 429')) return { status: 429, body: { error: 'rate_limited' } };
  return { status: 503, body: { error: 'unavailable' } };
}
