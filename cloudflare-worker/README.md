# Cloudflare Worker AI Guard & Quick Guide Backend

This folder contains the serverless Cloudflare Worker (`worker.js`) that powers:
- `POST /chat`: Hybrid BM25-RAG Quick Guide using `@cf/meta/llama-3.2-3b-instruct` (free tier: 10,000 Neurons/day).
- `POST /contact`: Semantic anti-troll, NSFW, fake-email, and dummy-phone guard before forwarding clean inquiries to Google Apps Script.

## Quick 3-Step Setup (Free Tier, No Credit Card Required)
1. Go to [Cloudflare Dashboard](https://dash.cloudflare.com/) -> **Workers & Pages** -> **Create** -> **Create Worker** (e.g. `portfolio-ai-guard`).
2. Paste the contents of `worker.js` and click **Deploy**.
3. Go to **Settings -> Bindings & Variables**:
   - **Add Binding -> Workers AI**: Variable name `AI`
   - **Add Secret**: Name `APPS_SCRIPT_URL`, Value = your Google Apps Script Web App URL
   - **Add Variable (optional)**: Name `ALLOWED_ORIGIN`, Value = `https://subhadipdatta.github.io`
4. Copy your Worker URL (e.g. `https://portfolio-ai-guard.<your-subdomain>.workers.dev`) into `CONTACT_FORM.workerUrl` in `src/utils/constants.ts`.
