# DH-Berrie
Berrie, interactieve 3D-gids voor ’t Zoet in Breda (minor Digital Humans)

Berrie is een 3D-aardbei die bezoekers vertelt over ’t Zoet, met antwoorden uit een vaste kennisbank en bronvermelding. Vite + vanilla JavaScript, three.js r128 (lokaal in `public/vendor/three/`), serverfuncties in `api/` op Vercel.

## Lokaal starten

Nodig: Node.js 20 of nieuwer.

```bash
npm install
cp .env.example .env    # en vul de sleutels in (zie hieronder)
npm run dev             # http://localhost:5173
```

`npm run dev` start Vite met een kleine middleware (in `vite.config.js`) die `/api/chat`, `/api/tts` en `/api/stt` lokaal afhandelt. Je hebt de Vercel CLI dus niet nodig. De middleware en de Vercel-functies gebruiken dezelfde code in `server/`.

Overige commando's:

- `npm run build`: bouwt de site naar `dist/`.
- `npm run preview`: bekijkt de build. Let op: `/api` werkt hier niet, alleen in `npm run dev` en op Vercel.

Zonder sleutels werkt de pagina ook: het 3D-model laadt, maar Berrie geeft een nette foutmelding in plaats van een antwoord en gebruikt de browserstem.

## Omgevingsvariabelen (`.env`)

| Variabele | Verplicht | Standaard | Waarvoor |
| --- | --- | --- | --- |
| `GEMINI_API_KEY` | ja | | Google AI Studio-sleutel voor Gemini en Gemma ([aanmaken](https://aistudio.google.com/apikey)) |
| `GEMINI_MODEL` | nee | `gemini-3.5-flash-lite` | Hoofdmodel |
| `GEMMA_MODEL` | nee | `gemma-4-31b-it` | Laatste reserve |
| `GROQ_API_KEY` | ja | | Groq-sleutel voor het reservemodel en Whisper ([aanmaken](https://console.groq.com/keys)) |
| `GROQ_MODEL` | nee | `openai/gpt-oss-120b` | Eerste reserve |
| `GROQ_STT_MODEL` | nee | `whisper-large-v3` | Spraak naar tekst (microfoon) |
| `AZURE_SPEECH_KEY` | ja | | Sleutel van de Azure Speech-resource ("Keys and Endpoint") |
| `AZURE_SPEECH_REGION` | ja | | Regio van die resource, bijv. `germanywestcentral` |
| `AZURE_VOICE` | nee | `nl-NL-FennaNeural` | Nederlandse stem als de browser er geen meestuurt (`nl-NL-FennaNeural`, `nl-NL-MaartenNeural` of `nl-NL-ColetteNeural`) |

`GEMINI_MODEL_2` in `.env.example` wordt nu niet gebruikt.

Sleutels staan alleen op de server. Gebruik **nooit** een `VITE_`-prefix, want dan komt de sleutel in de browsercode terecht. `.env` staat in `.gitignore`.

## Op Vercel zetten

1. Importeer de repository in Vercel. Vercel herkent Vite zelf: build command `npm run build`, output `dist`.
2. Ga naar **Settings > Environment Variables** en vul dezelfde namen in als in je `.env`. Minimaal: `GEMINI_API_KEY`, `GROQ_API_KEY`, `AZURE_SPEECH_KEY` en `AZURE_SPEECH_REGION`. De rest is optioneel; zonder waarde gelden de standaarden uit de tabel. Vink **Production** aan (en Preview als je previews wilt gebruiken).
3. Deploy opnieuw nadat je variabelen hebt toegevoegd of gewijzigd: een bestaande deployment krijgt de nieuwe waarden niet.

Elk bestand in `api/` wordt een eigen serverfunctie (`/api/chat`, `/api/tts`, `/api/stt`). `vercel.json` geeft die maximaal 60 seconden, omdat `/api/chat` in het slechtste geval drie modellen na elkaar probeert (8 + 15 + 20 seconden).

De limieten per IP (vragen, stem, spraak) worden in het geheugen van de functie bijgehouden. Op Vercel kunnen meerdere instanties tegelijk draaien, dus het is een ruwe rem en geen harde grens.

## Mappen

| Pad | Wat |
| --- | --- |
| `index.html`, `src/` | De pagina: 3D-scène, gesprek, stem, microfoon |
| `data/` | System prompt en kennisbank |
| `server/` | Logica voor chat, stem en spraak (gedeeld door Vercel en de Vite-middleware) |
| `api/` | Vercel-serverfuncties |
| `public/` | Model, animaties, three.js r128 (`vendor/three/`) en favicon |
| `referentie/` | Het oorspronkelijke prototype |
