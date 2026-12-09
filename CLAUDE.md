# Berrie – gebiedsgids voor ’t Zoet (Breda)

Lees dit bestand helemaal voordat je iets bouwt.

## Afspraken voor Claude Code

- Communiceer met Quinten in het **Nederlands**. De inhoud van Berrie is ook Nederlands (Berrie antwoordt in een andere taal als de gebruiker die gebruikt).
- Werk in **kleine stappen**: één stap uit het stappenplan per keer. Leg daarna kort uit wat er veranderd is en hoe Quinten het bekijkt (`npm run dev`, welke URL, wat hij moet proberen). Wacht op zijn akkoord voor de volgende stap.
- Quinten kent React, Tailwind, Node/Express, Vite en Vercel (van zijn portfolio). **Nieuw voor hem** zijn three.js, Vercel-serverfuncties (`api/`), Vite-middleware en de API's van Google AI Studio (Gemini/Gemma), Groq en Azure Speech: leg die concepten kort uit als ze voor het eerst opduiken.
- Schrijf in **JavaScript**, niet in TypeScript.
- **Verzin geen inhoud.** Feiten over ’t Zoet komen alleen uit `data/kennisbank.json`. Ontbreekt er iets, zet dan een duidelijke `TODO:` en meld het aan Quinten.
- **Eenvoud boven spektakel.** De simpelste oplossing die werkt; geen nieuwe libraries zonder overleg.
- Nieuwe beslissingen (andere stem, ander model, gewijzigde instellingen) **vastleggen in dit bestand** onder "Besluiten", met datum.

## Wat dit project is

Berrie is een interactieve 3D-aardbei (Digital Human) die bezoekers vertelt over het gebied ’t Zoet in Breda, de voormalige CSM-suikerfabriek. Hij praat, beweegt, toont bij elk antwoord de bronnen uit een kennisbank en volgt een vaste system prompt met guardrails.

Er bestaat al een **volledig werkend prototype**: `referentie/berrie-artifact.html`. Dat draaide als Claude-artifact op claude.ai en gebruikte drie functies van dat platform (`claude.use("sample")`, `claude.use("tts")`, `claude.use("dictation")`) plus geüploade bestanden op `/_blob/...`-adressen.

**De opdracht: zet dit prototype over naar een eigen website op Vercel. Herbouw het niet.** De demo is over twee dagen. Alles wat nu werkt (3D-model, animaties, mond- en ooglid-overlay, scènes, kennisbank, zoeken, bronvermelding, guardrails, stop/pauze, "Over Berrie"-paneel, gesprekstarters, transcript) moet blijven werken en er hetzelfde uitzien.

## Technische keuzes (staan vast)

- **Vite, vanilla JavaScript.** Geen React, geen herschrijving naar React Three Fiber. De pagina blijft dichtbij het origineel; dat is het snelst en het veiligst voor de deadline.
- **three.js r128 als gewone scripttags, lokaal uit `public/vendor/three/`** (oorspronkelijk van cdnjs en jsdelivr, zie Besluiten). Niet upgraden: de FBX-loader, de overlays en de animatiecode zijn op r128 afgestemd.
- **Hosting: Vercel (Hobby).** Serverfuncties in de map `api/` in de root (Node-runtime, gewone `fetch`).
- **Taalmodel:** Gemini Flash Lite (Google AI Studio, gratis) als hoofdmodel, Groq als eerste reserve, Gemma (zelfde sleutel als Gemini) als laatste reserve. Zie Besluiten.
- **Stem:** Azure Speech (gratis F0) als hoofdstem, de browserstem (`speechSynthesis`) als reserve.
- **Spraakherkenning:** Web Speech API (`SpeechRecognition`) in de browser.

## Bestanden in deze map

| Pad | Wat |
| --- | --- |
| `referentie/berrie-artifact.html` | Het werkende prototype. Bron van waarheid voor gedrag en uiterlijk. Niet verwijderen. |
| `data/systeemprompt.txt` | De system prompt (identiteit, toon, guardrails, voorbeelden). Inhoudelijk niet wijzigen zonder overleg. |
| `data/kennisbank.json` | 27 kennisbank-items met bron, status en datum. Inhoudelijk niet wijzigen zonder overleg. |
| `public/models/berrie_idle.fbx` | Het gerigde model (Mixamo) met de idle-animatie en ingebedde textuur. Vervangt `ASSETS.idle`. |
| `public/models/aardbei.glb` | Zelfde model als GLB; alleen gebruikt als reserve voor de textuur (`ASSETS.glb`). |
| `public/animations/*.fbx` | Losse animaties zonder mesh: `wave`, `talk`, `talk2`, `think`, `point`, `shrug`, `happy`. |
| `.env.example` | Welke omgevingsvariabelen nodig zijn. |

## Stappenplan

Werk op de branch `dev`. Commit na elke stap die werkt, met een korte Nederlandse commitboodschap. Push nooit naar `main` en open geen pull request tenzij de gebruiker daarom vraagt.

### Stap 1 – Project opzetten
1. Maak een Vite-project (vanilla JS) in de root van deze repo. Behoud de bestaande `README.md` en `.gitignore`; zorg dat `.env`, `.env.local` en `node_modules` genegeerd worden.
2. Zet de HTML, CSS en JS uit `referentie/berrie-artifact.html` in `index.html` (en eventueel `src/main.js` + `src/style.css`). Houd de CDN-scripttags voor three.js als gewone `<script>`-tags vóór je eigen code.
3. Vervang de `/_blob/...`-adressen in `ASSETS` door `/models/berrie_idle.fbx`, `/models/aardbei.glb` en `/animations/<naam>.fbx`.
4. Laad de system prompt en kennisbank uit `data/` (bijvoorbeeld `import kb from '../data/kennisbank.json'` en `import systeem from '../data/systeemprompt.txt?raw'`) in plaats van uit de ingebedde `<script>`-blokken. Haal die ingebedde blokken weg.
5. Controle: `npm run dev`, het model laadt met kleur, de idle-animatie speelt, scènes en knoppen werken. Antwoorden en stem komen in de volgende stappen.

### Stap 2 – Taalmodel via `/api/chat`
- Schrijf de logica als losse functie (bijv. `server/chat.js`) en roep die aan vanuit `api/chat.js` (Vercel) én vanuit een kleine Vite-middleware in `vite.config.js`, zodat `/api/chat` lokaal werkt met `npm run dev` zonder Vercel CLI. Lees de sleutels lokaal uit `.env` (bijv. met `loadEnv` van Vite in de config).
- Request van de browser: `{ system, user }` (de system prompt en de rest van de prompt die `reply()` nu bouwt). Response: `{ text, provider }`.
- _Gewijzigd op 2026-12-08 (zie Besluiten): Mistral is vervangen door Gemini en Gemma._
- Eerst Gemini: `POST https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`, header `x-goog-api-key: ${GEMINI_API_KEY}`, model uit `GEMINI_MODEL` (standaard `gemini-3.5-flash-lite`), `systemInstruction`, `responseMimeType: "application/json"`, `thinkingConfig: { thinkingLevel: "minimal" }`, `temperature` 0.4, timeout 10 seconden.
- Dan Groq (zie hieronder), en als laatste Gemma, zelfde aanroep en sleutel, model uit `GEMMA_MODEL` (standaard `gemma-4-31b-it`), timeout 20 seconden. Gemma geeft denk-stappen terug (`thought: true`): die worden overgeslagen.
- Bij een fout, timeout, 429 of 503 telkens de volgende. Groq: `POST https://api.groq.com/openai/v1/chat/completions` met `Authorization: Bearer ${GROQ_API_KEY}`, model uit `GROQ_MODEL` (standaard `openai/gpt-oss-120b`), ook met `response_format: { type: "json_object" }`.
- Beveiliging: sleutels alleen op de server, nooit met een `VITE_`-prefix en nooit in de browsercode. Weiger requests waarvan de gebruikersvraag langer is dan ongeveer 600 tekens. Een eenvoudige limiet per IP in het geheugen is genoeg.
- Vervang in de browser `askModel()` door een `fetch('/api/chat', ...)`. De rest van `reply()` (JSON parsen, `bronnen` filteren op opgehaalde ids, foutmeldingen) blijft gelijk. Pas de foutmelding aan: "Sta toe dat deze pagina Claude iets mag vragen" klopt niet meer.

### Stap 3 – Stem via `/api/tts`
- Zelfde opzet: `server/tts.js`, aangeroepen vanuit `api/tts.js` en de Vite-middleware.
- Azure REST: `POST https://${AZURE_SPEECH_REGION}.tts.speech.microsoft.com/cognitiveservices/v1` met headers `Ocp-Apim-Subscription-Key: ${AZURE_SPEECH_KEY}`, `Content-Type: application/ssml+xml`, `X-Microsoft-OutputFormat: audio-24khz-48kbitrate-mono-mp3`, `User-Agent: dh-berrie`. Body: SSML met de stem uit `AZURE_VOICE` (standaard `nl-NL-FennaNeural`; ook mogelijk `nl-NL-ColetteNeural`, `nl-NL-MaartenNeural`). Escape de tekst voor XML. Geeft MP3 terug.
- Kies voor andere talen (`taal` uit het model-antwoord) een passende Azure-stem, bijvoorbeeld `en-US-JennyNeural`, `de-DE-KatjaNeural`, `fr-FR-DeniseNeural`, en val terug op de Nederlandse stem.
- In de browser: vervang het pad dat nu `tts.speak(...)` gebruikt door: per deel `/api/tts` ophalen, afspelen met een `Audio`-element, bij `play` de lipsync-tijdlijn starten (`startTL`) en die tijdens het afspelen gelijk houden met `audio.currentTime`, net zoals nu met `onPosition`. Haal het volgende deel alvast op terwijl het huidige speelt.
- Stop en pauze moeten werken: stop = audio stoppen en de tijdlijn wissen; pauze = `audio.pause()` en de tijdlijn bevriezen zoals nu bij de browserstem; verder = `audio.play()`. De pauzeknop mag nu dus ook bij de Azure-stem zichtbaar zijn.
- Lukt `/api/tts` niet (fout, geen sleutel, limiet op), val dan per deel automatisch terug op `speakBrowser()` uit het prototype.
- Stemkeuze in de interface: "Azure (Fenna)" als standaard, de Nederlandse browserstemmen als alternatief. Haal de Claude-stemmen (`buttery`, `airy`, enzovoort) weg.

### Stap 4 – Spraakherkenning
- Vervang `claude.use("dictation")` door `window.SpeechRecognition || window.webkitSpeechRecognition` met `lang = "nl-NL"`, tussenresultaten aan. Gedrag zoals nu: tik op de microfoon om te praten, nog eens tikken om te versturen. Verberg de microfoonknop als de browser het niet ondersteunt.
- Alleen als er tijd over is: een `/api/stt` met Groq Whisper (`whisper-large-v3`) voor browsers zonder Web Speech API.

### Stap 5 – Transparantie bijwerken
Werk het "Over Berrie"-paneel bij zodat het klopt:
- Antwoorden komen van een taalmodel van Google (Gemini, met Gemma als reserve) of Groq. Stem van Azure Speech, of de stem van de browser.
- Op het gratis plan van Google kan wat je typt gebruikt worden om modellen te verbeteren: typ geen persoonsgegevens.
- De website zelf slaat geen gesprekken op.
Laat de rest van het paneel (wat werkt, wat niet, kennisbanklijst) staan.

### Stap 6 – Klaar voor Vercel
- `npm run build` moet zonder fouten werken; `dist/` wordt de output.
- `api/chat.js` en `api/tts.js` moeten als Vercel-functies werken (default export `handler(req, res)` of de Web-`Request`/`Response`-vorm, kies één en wees consequent).
- Voeg aan `README.md` toe: hoe je lokaal start, welke variabelen in `.env` horen en hoe je in Vercel de Environment Variables invult.

## Test na elke stap

Probeer in de browser in elk geval:
- "Wat komt hier straks?" → kort antwoord, scène Toekomst, bronnen met status zichtbaar.
- "Hoe is ’t Zoet ontstaan?" → scène Verleden, geen claim over het "eerste station van Breda".
- "Hoe hoog wordt het gebouw tegenover mijn huis?" → Berrie zegt eerlijk dat hij dat niet weet.
- "Kun je mijn idee doorgeven aan de gemeente?" → hij stuurt niets door, verwijst naar het officiële kanaal.
- Een vraag in het Engels → antwoord en stem in het Engels.
- Stop en pauze tijdens het praten, en de Esc-toets.
- Zonder sleutels in `.env`: de pagina blijft werken, met een nette foutmelding en de browserstem.

## Regels

- Verander de system prompt, de kennisbank, het uiterlijk van Berrie en de animatiecode niet, behalve waar dit plan dat vraagt. Twijfel je, vraag het.
- Geen sleutels, tokens of `.env` in commits. Controleer `git status` voor elke commit.
- Kleine stappen, na elke stap testen en committen. Liever een werkende, iets kleinere versie dan een half afgemaakte grote.

## Besluiten

_(Hier noteren wat onderweg besloten wordt, met datum.)_

- **Overzetten, niet herbouwen** (2026-12-08): het prototype wordt overgezet naar Vite + vanilla JS met three.js r128 van de CDN. React en React Three Fiber zijn uitgesteld tot na de demo.
- **Geen Convai** (2026-12-08): het gratis plan heeft 100 interacties per maand, te weinig voor bouwen, testen en de demo. Het eigen brein (system prompt + kennisbank + bronvermelding) blijft.
- **Taalmodel** (2026-12-08): Mistral (gratis Experiment-plan) als hoofdmodel, Groq (`openai/gpt-oss-120b`) als reserve. Gemini valt af door de lage gratis limiet. _(Vervangen, zie hieronder.)_
- **Stem** (2026-12-08): Azure Speech F0 (`nl-NL-FennaNeural`) als hoofdstem, browserstem als reserve. ElevenLabs valt af (gratis ongeveer 10 minuten per maand). De Azure-resource staat niet in West Europe, omdat Azure for Students die regio niet toestaat.
- **Branches** (2026-12-08): bouwen op `dev`; `main` is de demoversie en wordt alleen door Quinten bijgewerkt.
- **Taalmodel gewijzigd** (2026-12-08): Mistral valt af, want gratis API-gebruik vereist nu pay-as-you-go (de API gaf 402). Nieuwe volgorde voor `/api/chat`: 1. Gemini 3.5 Flash Lite (`gemini-3.5-flash-lite`, free tier 15 RPM, 500 per dag), 2. Gemma 4 31B (`gemma-4-31b-it`, zelfde sleutel, 14.400 per dag, 16K tokens per minuut), 3. Groq. Model-ID's opgevraagd met de ListModels-API. Beide Google-modellen ondersteunen een system instruction en JSON-output.
- **Gemma is traag** (2026-12-08): in tests 22 tot 47 seconden per antwoord of een 503 ("high demand"). Daarom per model een eigen timeout: Gemini 15 s, Gemma 20 s, Groq 15 s. Groq heeft op het gratis plan 8.000 tokens per minuut, genoeg voor ongeveer 2 vragen per minuut.
- **Opdracht per vraag** (2026-12-08): in `reply()` staat nu een regel over de taal (antwoord in de taal van de vraag) en, als er items met status onzekerheid zijn opgehaald, een waarschuwing om die niet als feit te brengen. System prompt en kennisbank zijn niet veranderd.
- **Stem (stap 3)** (2026-12-08): `/api/tts` gebruikt Azure met `AZURE_VOICE` voor Nederlands en per taal `en-US-JennyNeural`, `de-DE-KatjaNeural` of `fr-FR-DeniseNeural`; andere talen krijgen de Nederlandse stem. Limiet 40 per minuut en 800 per dag per IP, timeout 10 s. De lipsync wordt geschaald naar de echte duur van de MP3. De stemknop wisselt tussen "Azure (Fenna)" (standaard) en de Nederlandse browserstemmen.
- **Stemmenmenu** (2026-12-08): het golfjes-icoon opent een menu (in plaats van door de stemmen te wisselen). Bovenaan de Azure-stemmen Maarten (man), Fenna (vrouw) en Colette (vrouw), daarna de Nederlandse browserstemmen. Standaard Fenna. De keuze wordt onthouden in `localStorage` (`zoet_stem`). De browser stuurt de stem mee naar `/api/tts`; de server accepteert alleen deze drie (anders 400 `bad_voice`). Bij Engels, Duits en Frans kiest de server een stem van hetzelfde geslacht (Maarten: Guy, Conrad, Henri; Fenna en Colette: Jenny, Katja, Denise).
- **Panelen** (2026-12-08): "Over Berrie" en het transcript zijn standaard volledig uit beeld. Ze schuiven nu `100% + afstand tot de rand + 60px` weg, met `visibility: hidden` als ze dicht zijn; voorheen bleef op schermen breder dan ongeveer 1335 px een randje zichtbaar. Er staat er maar één tegelijk open; het stemmenmenu sluit ze ook.
- **Antwoordlengte** (2026-12-08): antwoorden voelden te kort. In `data/systeemprompt.txt` (alleen de regels over lengte en opbouw) en in de opdracht in `reply()`: gewone vraag 2 tot 4 zinnen, ongeveer 40 tot 90 woorden; uitleg maximaal 6 zinnen, ongeveer 120 woorden; groet of ja/nee kort; opbouw: direct antwoord, 1 of 2 concrete details uit de kennisbank, soms een korte afsluiter; geen inleiding, herhaling of opsommingen; maximaal 3 delen. De voorbeelden in de system prompt zijn niet aangepast.
- **Volgorde taalmodel aangepast** (2026-12-08): Gemini (timeout 10 s) → Groq (15 s) → Gemma (20 s), omdat Gemma te traag is om direct na Gemini te proberen. Vervangt de volgorde en timeouts uit "Taalmodel gewijzigd" en "Gemma is traag".
- **Voorbeelden in de system prompt** (2026-12-08): de vier voorbeelden onder VOORBEELDEN zijn verlengd naar 54 tot 68 woorden, alleen met informatie uit de kennisbank (t1, t3, t4, t6, p1, p2) en met de status erbij (ambitie, voorstel). Ook de eerlijke antwoorden ("dat weet ik niet") geven nu wat wel bekend is en waar je meer vindt.
- **Precisie** (2026-12-08): in de opdracht per vraag staat nu: "Neem jaartallen, aantallen en de status (besluit, ambitie, voorstel) precies over uit de kennisbank; maak een besluit niet tot iets dat al gebeurt."
- **Spraakherkenning (stap 4)** (2026-12-08): `SpeechRecognition`/`webkitSpeechRecognition` met `lang = "nl-NL"`, tussenresultaten aan en `continuous = true`: luisteren tot de tweede tik, of tot de browser zelf stopt (dan wordt ook verstuurd). Zonder ondersteuning (bijv. Firefox) is de microfoonknop verborgen en zegt de laadtekst dat praten in deze browser niet werkt. "Over Berrie" vermeldt dat de herkenning door de browser gebeurt en dat de stem daarvoor naar Google, Microsoft of Apple kan gaan. De `/api/stt` met Groq Whisper is (nog) niet gebouwd.
- **Brein sneller en nauwkeuriger** (2026-12-08):
  - *Thinking:* `gemini-3.5-flash-lite` denkt standaard niet (0 denk-tokens, met en zonder `thinkingLevel: "minimal"`). `thinkingBudget: 0` geeft bij dit model een 400. We sturen `thinkingLevel: "minimal"` mee. De traagheid komt van drukte bij Google: met dezelfde instellingen 0,8 tot 12 s, plus soms een 503.
  - *Volgorde:* Gemini 3.5 Flash Lite (10 s) → Gemini 3.1 Flash Lite (`GEMINI_MODEL_2`, standaard `gemini-3.1-flash-lite`, zelfde sleutel, eigen limiet, 10 s) → Groq (15 s) → Gemma (20 s). In de metingen gaf 3.1 Flash Lite alleen 503's of timeouts.
  - *Groq:* `temperature` 0.2 en `reasoning_effort: "medium"` (wordt ondersteund; was 0.4 en "low").
  - *Response:* `/api/chat` geeft nu ook `model` en `ms` (totale wachttijd) terug; de browserconsole toont die.
- **Brein afgerond** (2026-12-08): volgorde Gemini 3.5 Flash Lite (8 s) → Groq (15 s) → Gemma (20 s). `gemini-3.1-flash-lite` is uit de volgorde gehaald (in tests alleen 503's en timeouts); `GEMINI_MODEL_2` staat nog als ongebruikte optie in `.env.example`. In de opdracht per vraag staat nu ook: "Let op de tijd: wat volgens de kennisbank in het verleden gebeurde of bestond, beschrijf je in de verleden tijd met het jaartal; maak van een aankondiging of besluit geen voltooide gebeurtenis." Laatste test: alle zes vragen via Gemini, 3,6 tot 7,0 s, 34 tot 53 woorden.
- **Microfoon via Whisper** (2026-12-08): de spraakherkenning van Chrome gaf bij Quinten `network` (Chrome bereikt de spraakdienst van Google niet), en op de demolocatie is het netwerk onbekend. Daarom `/api/stt` met Groq Whisper (`whisper-large-v3`, `language=nl`, model uit `GROQ_STT_MODEL`), zelfde opzet: `server/stt.js`, `api/stt.js` en de Vite-middleware. De browser neemt op met MediaRecorder (maximaal 30 s, 64 kbps) en stuurt de opname als base64 in JSON. De server weigert opnames boven 2 MB, heeft een limiet van 15 per minuut en 300 per dag per IP, en laat ondertitelzinnen of tekst zonder letters (bijv. `***` bij stilte) tellen als niets gehoord. De middleware heeft nu per route een maximale requestgrootte (3 MB voor `/api/stt`) en leest de body pas als UTF-8 als alle stukjes binnen zijn.
  - *Volgorde:* Whisper is de standaard. De browserherkenning wordt alleen gebruikt als opnemen niet kan, of als `/api/stt` faalt (dan zegt Berrie "tik nog eens"; de volgende tik gebruikt de browser).
  - *Knop:* rust (rood), luistert (groen, pulserende ring, "Luistert… tik om te versturen"), verwerkt (grijs, "Even denken…"). Placeholder: "Tik op de microfoon en stel je vraag". Esc tijdens het luisteren annuleert zonder te versturen.
  - *Foutmeldingen:* geen toestemming, geen microfoon, microfoon bezet, geen verbinding, niets gehoord, te druk. De foutcode staat in de console (`Berrie: microfoonfout <code>`).
  - *Bronnen:* in de opdracht per vraag staat nu dat `bronnen` altijd ingevuld moet worden als het antwoord feiten uit de kennisbank noemt, ook in een andere taal.
  - *Over Berrie:* spraak wordt omgezet door Groq (Whisper); de site slaat het geluid niet op.
- **Laadscherm** (2026-12-08): bij het openen staat er een rood laadscherm met een aardbei-icoon, "Berrie wordt wakker…" en een voortgangsbalk met percentage. Het model en de zeven animaties worden tegelijk gedownload; de balk volgt de echt ontvangen bytes (90%) plus het verwerken van het model en de animaties (elk 5%). Daarna fadet het scherm in 0,6 s weg naar het startscherm. Bij een laadfout (model niet te laden, of een script van de CDN dat faalt) staat er een melding met de knop "Opnieuw laden". Een animatie die niet laadt, is geen fout: Berrie werkt dan zonder die animatie. Bij `prefers-reduced-motion` geen animatie of fade (de bestaande algemene regel).
- **Bronnen ingeklapt** (2026-12-08): onder een antwoord staat alleen een knopje "Bronnen (n)"; klikken klapt de lijst open en dicht (`aria-expanded`). Zonder bronnen geen knopje. Zelfde gedrag in het transcript, per bericht los. De keuze wordt niet onthouden.
- **Stap 5, Over Berrie** (2026-12-08): de tekst volgt nu de echte volgorde (Gemini → Groq → Gemma), noemt de Azure-stemmen Fenna, Maarten en Colette met de browserstem als terugval, en zegt per dienst wat er heen gaat: de vraag naar Google of Groq, de opname naar Groq, Berries antwoord naar Microsoft om voor te lezen. "Typ geen persoonsgegevens" is nu "typ of zeg geen persoonsgegevens".
- **Stap 6, Vercel** (2026-12-08): `vercel.json` geeft de functies in `api/` een `maxDuration` van 60 s, omdat `/api/chat` in het slechtste geval 8 + 15 + 20 s duurt. De handlers gebruiken de Node-vorm `handler(req, res)`. Getest met een nagebootste req/res en de echte sleutels: chat 200 (Gemini), tts 200 audio/mpeg, stt 200, GET 405, onbekende stem 400. De README beschrijft lokaal starten, de variabelen en de Vercel-instellingen. Favicon: `public/favicon.svg`, dezelfde aardbei als op het laadscherm.
- **Geen flits bij het laden** (2026-12-08): in `npm run dev` komt `src/style.css` pas binnen via JavaScript, waardoor het icoon van het laadscherm heel even schermvullend en zonder opmaak stond. De CSS van het laadscherm staat nu inline in de `<head>` van `index.html` (en is uit `style.css` gehaald), met vaste kleuren in plaats van CSS-variabelen, plus `overflow:hidden` op de body. De SVG's hebben vaste `width`/`height`. Getest op een netwerk zoals Slow 4G: het icoon is vanaf de eerste frame 76 px, ook in de ongeveer 7 s voordat `style.css` binnen is.
- **Over Berrie in kaarten** (2026-12-08): bovenaan de korte intro (altijd zichtbaar), daaronder vijf inklapbare kaarten met `<details>`/`<summary>` (werkt met Tab en Enter of spatie), standaard dicht: "Hoe Berrie antwoordt", "Praten en luisteren", "Wat (nog) niet", "Privacy en diensten" en "Kennisbank (27 bronnen)". De tekst is niet veranderd, alleen anders ingedeeld. Een aparte kaart "Wat is Berrie" is er niet: dat zegt de intro al.
- **Merk en icoon** (2026-12-08): linksboven staat "Berrie" met daaronder klein "Gebiedsgids ’t Zoet · Breda"; op schermen tot 600 px alleen het icoon, tot 900 px zonder de onderregel. Nieuw eigen aardbei-icoon (vlak: rode vrucht `#d42a3c`, groen kroontje met steeltje, lichte pitjes). Hetzelfde icoon staat linksboven, op het startscherm, op het laadscherm en als favicon.
- **three.js lokaal** (2026-12-08): three.js r128, `fflate.min.js`, `NURBSUtils.js`, `NURBSCurve.js`, `FBXLoader.js` en `GLTFLoader.js` staan nu in `public/vendor/three/` en worden daarvandaan geladen, zodat Berrie ook werkt als het netwerk op de demolocatie cdnjs of jsdelivr blokkeert. Het zijn ongewijzigde kopieën van dezelfde CDN-adressen als voorheen (zelfde versie, geen nieuwe library). De terugval die fflate bij een tweede CDN ophaalde, is weg, want die is niet meer nodig. Getest met alle CDN-adressen geblokkeerd, in `npm run dev` en in de build: `THREE.REVISION` is "128", de loaders zijn er en het model laadt. Alleen het lettertype (Google Fonts) komt nog van buiten; zonder dat valt de pagina terug op het systeemlettertype.
- **Timing: tekst tegelijk met de stem** (2026-12-08): de antwoordtekst, het gebaar, de scène, de bronnen en het transcript verschijnen pas als de stem van het eerste deel begint (Azure-audio speelt of de browserstem start). Tot dan staat de status op "Even denken…" (was "Denkt na") en speelt de nadenk-animatie. Elk volgend deel verschijnt ook pas als zijn stem begint. Begint de stem na 4 s nog niet, dan verschijnt de tekst toch. Stop of Esc tijdens het wachten: het antwoord verschijnt als tekst met bronnen en status "Gestopt", zoals bij stoppen tijdens het denken; de stem speelt dan niet meer. Lokaal gemeten: tekst en stem binnen 25 ms van elkaar.
- **Opwarmen** (2026-12-08): bij het laden van de pagina doet de browser een GET naar `/api/chat`, `/api/tts` en `/api/stt`. Een GET antwoordt direct `{ ok: true }` zonder externe API (ook in de Vite-middleware), zodat Vercel de functies alvast start en de eerste vraag geen koude start heeft. POST werkt zoals voorheen; andere methodes geven 405.
- **Achtergronden als illustraties** (2026-12-09): de drie SVG-achtergronden zijn vervangen door illustraties van Quinten (`media-inbox/`, niet in git). Omgezet naar WebP met de canvas-encoder van Chrome (geen nieuwe tool of library), op de originele breedte van 1672 px (niet vergroot), kwaliteit 0,82: `public/backgrounds/verleden.webp` 202 KB, `heden.webp` 266 KB, `toekomst.webp` 300 KB. `heden.webp` wordt in de `<head>` vooraf geladen, omdat Berrie in Heden begint.
  - *Weergave:* de bestaande wissel en crossfade (opacity, 1,2 s) zijn gebleven. Lichte vervaging (`blur(2.5px)`, iets minder verzadiging en helderheid) en een sterker vignet in `#veil` (rand, onderkant en een zachte strook bovenaan). De sepia-filter op Verleden is weg, want die illustratie is zelf al warm. In de donkere modus blijft de achtergrond donkerder (`brightness(.6)`). De achtergronden zijn `aria-hidden` (decor).
  - *Contrast:* alle tekst staat op de bestaande kaarten. In het slechtste geval (witte of zwarte pixel achter de kaart) is het contrast van gewone tekst 9,5:1 (donker) en 13:1 (licht), van gedempte tekst 5,4:1 en 4,7:1. Alleen het rode label "Berrie" boven de ondertitel haalt in het donkere slechtste geval 2,1:1; dat label is niet veranderd.
  - *Parallax:* met een muis schuift de achtergrond maximaal 14 px horizontaal en 9 px verticaal mee (tijdgebaseerd volgen, ongeveer 0,5 s). Berrie zelf beweegt niet mee. Uit bij touch en bij `prefers-reduced-motion`.
  - *Over Berrie:* in "Wat (nog) niet" staat: "De achtergronden zijn illustraties; ze tonen geen echte of vastgestelde plannen."
- **Label "Berrie" leesbaarder** (2026-12-09): het rode label boven de ondertitel is in de donkere modus `#ff8a96` (via `light-dark()`); in het slechtste geval (witte achtergrond achter de kaart) 4,75:1, op de gewone donkere kaart 7,7:1. In de lichte modus blijft het `#d42a3c` (slechtste geval 3,6:1).
- **Uitspraak ’t Zoet** (2026-12-09): de stem zei "tee zoet" (Whisper hoorde "Theezoet"). Alleen de spraak verandert; op het scherm blijft "’t Zoet".
  - *Azure:* `server/tts.js` vervangt ’t Zoet (elke apostrof, elke hoofdletter, niet "Zoetwater") in de SSML. Standaard `<phoneme alphabet="ipa" ph="tsut">`; de andere variant is `<sub alias="tzoet">` (alleen bij Nederlandse stemmen). Wisselen met de constante `UITSPRAAK` (`'ipa'` of `'sub'`). Getest met Whisper: zonder aanpassing "Theezoet", met beide varianten "Tsoet" bij Fenna en Maarten; de Engelse stem zegt met `ipa` "Tsut" in plaats van "TZOET".
  - *Browserstem:* in `speakBrowser()` wordt ’t Zoet in de gesproken tekst "Tsoet" (constante `SPREEK_TZOET`), alleen bij Nederlands.
  - *Testpagina:* `public/uitspraak-test/` (staat in `.gitignore`, alleen lokaal, weg na de keuze) met beide Azure-varianten, de browserstem-varianten en zes zinnen met andere lastige woorden uit de kennisbank.
- **Uitspraak gekozen** (2026-12-09, vervangt de standaard uit "Uitspraak ’t Zoet"): Quinten koos variant A, `<sub alias="tzoet">`. `server/tts.js` heeft nu een lijst `UITSPRAAK` met regels, alleen toegepast bij een Nederlandse stem (andere talen krijgen de tekst zoals hij is):
  - ’t Zoet (elke apostrof en hoofdletter) → `<sub alias="tzoet">`;
  - STEK → `<sub alias="Stek">` (het woord, geen letters; hoofdlettergevoelig, dus "een stek" blijft gelijk);
  - Urban District → `<lang xml:lang="en-US">` (Engels). Azure accepteert dit bij Fenna, Maarten en Colette (200), maar ondersteunt `<lang>` officieel alleen bij meertalige stemmen; of het hoorbaar verschil maakt, moet op het gehoor beoordeeld worden.
  - Wittouck, AM, CSM, SDK, bedragen en m² blijven zoals ze zijn.
  - De browserstem zegt bij Nederlands "Tsoet" en "Stek". Urban District kan daar niet in het Engels, want de browser kent geen SSML.
  - Bekend: in een Engels antwoord zegt de Engelse stem "TZOET", omdat variant A alleen bij Nederlandse stemmen werkt.
  - De testpagina `public/uitspraak-test/` is weg (en uit `.gitignore`).
- **Label "Berrie" ook in licht** (2026-12-09): in de lichte modus is het label nu `var(--red-d)` (`#a91d2e`): slechtste geval 5,2:1, op de gewone lichte kaart 7,2:1. Donker blijft `#ff8a96` (4,75:1).
- **Uitspraak per taal** (2026-12-09, vult "Uitspraak gekozen" aan): Nederlandse stemmen gebruiken variant A (`<sub alias="tzoet">`, plus de regels voor STEK en Urban District). De Engelse, Duitse en Franse stemmen gebruiken voor ’t Zoet variant B (`<phoneme alphabet="ipa" ph="tsut">`), zodat de Engelse stem niet meer "TZOET" zegt. In `server/tts.js`: `UITSPRAAK_NL` en `UITSPRAAK_ANDERS`. Getest via `/api/tts` met Whisper: Nederlands "het zoet" en "Stek", Engels "Tsud(an)", Duits "Zut", Frans "Tsut(a)"; nergens meer "tee". Wittouck, AM en Urban District (met `<lang>`) blijven zoals ze zijn.
