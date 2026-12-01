# DigitalMediaHub Website & Gemini AI Creative Studio

Premium dark-mode creative technology agency website for **DigitalMediaHub** (*Creativity Meets Digital Growth*), featuring an integrated **AI Creative Studio & Campaign Architect** powered by the **Gemini Interactions API**.

## Instant Preview (No Build Step Required)

Open `index.html` directly in any modern browser. All sections, animated showcases, portfolio modals, WhatsApp integration, and the AI Creative Studio preview mode work out of the box.

To test live **Gemini API** generation (`gemini-4-hydrogen` structured blueprints + `gemini-nano-banana-2.1` 16:9 keyframe concepts) directly in the browser, click **Connect Gemini API Key** inside the **AI Creative Studio** section and paste a Google AI Studio key (stored only in `sessionStorage`).

## Production Deployment (Server-Side API Key)

1. Install dependencies (Node.js 18+):
   ```bash
   npm install
   ```
2. Set `GEMINI_API_KEY` (see `.env.example`):
   ```bash
   export GEMINI_API_KEY="your_key"
   npm start
   ```
3. Visit `http://localhost:3000` — the frontend automatically routes `/api/gemini` through `server.js` (or `api/gemini.js` on serverless platforms) using the official `@google/genai` SDK.

## Customization

- **WhatsApp & Social Links**: Edit `js/config.js` (`whatsappNumber`, `contactEmail`, `social`).
- **Services, Showcase Reels & Portfolio**: Edit `js/data.js`.

# JEENI-CREATIONS
