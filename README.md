# Calorie Ledger
Personal calorie tracker and installable PWA. React/Vite → Express → Gemini; browser localStorage holds today's meals, profile and historical daily totals. No database or account registration. No personal measurements or secrets are committed.

## Local setup (Node 24)
Run `npm install`, `cp .env.example .env`, `npm run dev`. Open http://localhost:5173. Manual tracking works without Gemini. In Profile & settings enter age, height, weight and activity, choose a deficit or custom target, and save. The 2100 initial target is a placeholder. BMI and Mifflin–St Jeor estimates are not medical advice. The cycling activity factor is illustrative, not measured.

For AI create a key at https://aistudio.google.com/apikey in a free-tier project without billing. Put it in `.env` as GEMINI_API_KEY, verify GEMINI_MODEL is eligible for free usage, and restart. Never commit .env. Text and up to three compressed images are sent to Google only when estimating. Review estimates before saving. The server limits requests to 10 per India calendar day in memory; restarting resets this counter. Google quota is independent. Manual logging remains available.

## Production / iPhone
Run `npm run build` then `npm start` for a local production preview on port 3001. To deploy to a Node-capable HTTPS host, use build command `npm install && npm run build`, start command `npm start`, set HOST=0.0.0.0, GEMINI_API_KEY, GEMINI_MODEL and ACCESS_CODE (a long random private secret). Do not expose the development server. Enter the same access code in Profile & settings on your phone. This is a shared-secret gate, not a multi-user authentication system. Choose a free host only after verifying its current terms; deployment is not included. On iPhone open the HTTPS URL in Safari, Share → Add to Home Screen. Manual tracking can work offline after the service worker caches the production shell; AI needs internet. Use one device and URL consistently. Clearing site data removes records. Daily totals are retained indefinitely; individual meals are discarded at rollover. No cross-device sync.

## Tests
`npm test` runs pure unit tests. `npm run build` verifies frontend compilation. Live API, browser, offline and iPhone tests must be performed locally. No paid services are required by the code; provider free-tier availability is not guaranteed.
