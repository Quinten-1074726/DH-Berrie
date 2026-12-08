<h1 align="center">
  <img src="public/favicon.svg" width="72" height="72" alt=""><br>
  Berrie
</h1>

<p align="center">
  <b>De digitale gebiedsgids van ’t Zoet in Breda</b><br>
  Een pratende 3D-aardbei die je meeneemt in het verleden, heden en de toekomst van het voormalige CSM-suikerfabrieksterrein.
</p>

<p align="center">
  <a href="https://dh-berrie.vercel.app/"><b>Probeer Berrie live →</b></a>
</p>

![Startscherm van Berrie: links de introductie met Verleden, Heden en Toekomst, rechts Berrie de aardbei in het gebied](docs/berrie.jpg)

## Wat Berrie kan

- **Praten en luisteren.** Typ een vraag of tik op de microfoon. Berrie antwoordt hardop, met lipsync, gebaren en een stemming die bij het antwoord past.
- **Antwoorden met bronnen.** Elk antwoord rust op een vaste kennisbank van 27 items. Onder het antwoord klap je de bronnen open, met hun status: feit, besluit, ambitie, voorstel of onzeker.
- **Verleden, heden, toekomst.** Het decor wisselt mee met het onderwerp, of je kiest het zelf bovenin.
- **Eerlijk over wat hij niet weet.** Berrie verzint geen feiten, stuurt niets door naar de gemeente en verwijst naar het officiële kanaal.
- **Meertalig.** Een vraag in het Engels, Duits of Frans krijgt een antwoord en een stem in die taal.
- **Zelf te bedienen.** Drie stemmen (Fenna, Maarten, Colette) of de stem van je browser, pauze en stop (ook met Esc), een transcript van het gesprek en een paneel "Over Berrie" dat uitlegt hoe hij werkt.

## Hoe het werkt

```
browser (Vite + three.js)            Vercel-serverfuncties            externe diensten
─────────────────────────            ─────────────────────            ────────────────
vraag + passende kennisbank-items ─► /api/chat  ───────────────────► Gemini → Groq → Gemma
antwoordtekst                     ─► /api/tts   ───────────────────► Azure Speech (MP3)
opname van de microfoon           ─► /api/stt   ───────────────────► Groq Whisper
```

De pagina zoekt bij elke vraag de best passende items in `data/kennisbank.json` en stuurt die mee met de vaste system prompt (`data/systeemprompt.txt`). De sleutels van de diensten staan alleen op de server. Lukt de stem van Azure niet, dan spreekt de browser; lukt de microfoon via Whisper niet, dan probeert de browser het zelf.

## Privacy en beperkingen

- De website slaat geen gesprekken en geen geluid op. Berrie onthoudt het gesprek alleen zolang de pagina open is.
- Vragen gaan naar Google of Groq, opnames naar Groq en Berries antwoorden naar Microsoft om voor te lezen. Op het gratis plan van Google kan invoer gebruikt worden om modellen te verbeteren: typ of zeg geen persoonsgegevens.
- De kennis is een vaste selectie, zonder live koppeling met systemen van de gemeente. Het zoeken gaat op trefwoorden, niet op betekenis.
- Berrie is een prototype en spreekt niet namens de gemeente, de provincie of andere partijen.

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

Elk bestand in `api/` wordt een eigen serverfunctie (`/api/chat`, `/api/tts`, `/api/stt`). Bij het laden doet de pagina een GET naar alle drie om ze op te warmen; een GET antwoordt direct, zonder externe dienst. `vercel.json` geeft die maximaal 60 seconden, omdat `/api/chat` in het slechtste geval drie modellen na elkaar probeert (8 + 15 + 20 seconden).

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
| `docs/` | Afbeeldingen voor deze README |

## Gemaakt met

- [three.js](https://threejs.org/) r128 en [fflate](https://github.com/101arrowz/fflate), beide onder de MIT-licentie (ongewijzigd meegeleverd in `public/vendor/three/`)
- Animaties uit [Mixamo](https://www.mixamo.com/)
- [Vite](https://vite.dev/) en [Vercel](https://vercel.com/)
- Taalmodellen van [Google AI Studio](https://aistudio.google.com/) (Gemini, Gemma) en [Groq](https://groq.com/), spraakherkenning met Groq Whisper, stemmen van [Azure Speech](https://azure.microsoft.com/products/ai-services/ai-speech)

Gemaakt door Quinten van der Vlies voor de minor Digital Humans.
