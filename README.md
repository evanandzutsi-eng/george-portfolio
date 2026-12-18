# George Owulama Andzutsi — Unified Career Portfolio

Premium React + TypeScript + Vite portfolio for George Owulama Andzutsi.

## V2.8 focus
- Unified career positioning across software engineering, web development, AI/LLM integration and automation.
- Preserves verified career/program context including NASITDEA and NJFP without inventing employment claims.
- Photo 1 remains the hero image; Photo 2 remains the primary profile image.
- AVIF + WebP photographic assets with responsive `<picture>` delivery.
- Added dedicated Privacy, Terms and Accessibility pages.
- Added real footer links to those legal/accessibility pages.
- Contact intake now creates a structured email draft instead of falsely reporting a server-side submission.
- Removed the fake `YOUR-DOMAIN.example` canonical URL from the static HTML.
- Keeps external social/booking placeholders until the owner supplies the actual destinations.

## Run locally
```powershell
npm install
npm run dev
npm run build
```

## Project structure
- `src/data/site.ts` — centralized profile, skills, services, projects, experience and social configuration.
- `src/pages/` — routed portfolio pages.
- `src/components/` — reusable UI components.
- `public/assets/images/` — AVIF/WebP hero and profile photography.
- `public/assets/George_Andzutsi_Web_Developer_CV_99xAutomation.pdf` — current CV asset.

## Production notes
Before deployment, replace remaining bracketed social/booking placeholders and verify the production domain for canonical metadata and social previews. The assistant backend is optional; its availability depends on the production `VITE_PORTFOLIO_AI_ENDPOINT` setting. If analytics or a server-side contact form is added, update the privacy policy to reflect the actual data processing.

## AI Portfolio Assistant

The portfolio assistant uses `knowledge/library.json` as its canonical public knowledge source. The React frontend uses deterministic local retrieval for curated profile, hiring and project questions. An optional FastAPI service provides retrieval-grounded responses through a server-side Groq integration.

To connect the backend, set `VITE_PORTFOLIO_AI_ENDPOINT` to the deployed `/api/assistant` URL in the Vercel project environment. Never put provider API keys in Vite variables or frontend source. The frontend sends the visitor's question; the backend retrieves public records from the shared library and returns an answer with source links. The backend abstains when it cannot find sufficiently relevant evidence.


## V3.3 AI backend

The portfolio includes an optional FastAPI backend under `server/`. The frontend sends only the visitor question; the backend loads the shared portfolio knowledge library, validates requests, applies a lightweight rate limit, and optionally calls Groq's OpenAI-compatible chat-completions endpoint.

1. Run the frontend with `npm run dev`.
2. Run the backend from `server` with `uvicorn main:app --reload --port 8000`.
3. Set `VITE_PORTFOLIO_AI_ENDPOINT=http://localhost:8000/api/assistant` in `.env.local`.
4. Keep `GROQ_API_KEY` only in the backend environment. See `server/DEPLOYMENT.md` for supported environment variables.

Without an API key, the backend remains usable through its grounded fallback mode.

## V3.4 production AI deployment

The `server/` directory is a separate FastAPI service. Deploy it independently, configure `ALLOWED_ORIGINS` to the exact production frontend origin, and keep `GROQ_API_KEY` server-side. See `server/DEPLOYMENT.md`.
