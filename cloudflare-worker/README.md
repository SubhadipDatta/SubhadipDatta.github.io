# Cloudflare Worker AI Guard & Quick Guide Backend

This folder contains the serverless Cloudflare Worker (`worker.js` + `language.js`) deployed at `security.subhadipdatta007.workers.dev` that powers:
- `POST /chat`: Hybrid BM25-RAG Quick Guide using `@cf/google/gemma-4-26b-a4b-it` (free tier: 10,000 Neurons/day) + `language.js`.
- `POST /contact`: Semantic + deterministic anti-troll, multilingual abuse, fake-email, and dummy-phone guard before forwarding clean inquiries to Google Apps Script (graceful fallback enabled).

## Automated Sync via GitHub Actions (Recommended)
`wrangler.toml` (`keep_vars = true`, `[ai] binding = "AI"`) and `.github/workflows/deploy-worker.yml` deploy both `worker.js` and `language.js` automatically whenever `cloudflare-worker/**` changes on `main`.

1. In [Cloudflare Dashboard -> API Tokens](https://dash.cloudflare.com/profile/api-tokens), click **Create Token** → use the **Edit Cloudflare Workers** template scoped to your account and create the token.
2. In your GitHub repo **Settings → Secrets and variables → Actions**, add a New repository secret named **`CLOUDFLARE_API_TOKEN`** with that token.

## Local CLI Deploy (Alternative)
```sh
cd cloudflare-worker
npx wrangler login
npx wrangler deploy
```

`keep_vars = true` ensures `wrangler deploy` never overwrites `APPS_SCRIPT_URL` or other variables configured in the Cloudflare Dashboard.
