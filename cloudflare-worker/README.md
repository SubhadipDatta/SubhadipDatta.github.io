# Portfolio Worker

Quick Guide sends questions to `POST /chat` and falls back to local BM25 search when AI is unavailable. Both contact forms use `POST /contact`. The Worker checks the submission locally, then requires explicit model approval before forwarding it to Apps Script. If moderation is unavailable, it returns HTTP 503 without sending the message.

## Deploy separately from GitHub Pages

Deploy `worker.js` as the ES module entry point and include `language.js` beside it. The latter contains the shared multilingual rules. A single-file dashboard editor requires bundling both files first.

Keep the Workers AI binding named `AI` and configure `APPS_SCRIPT_URL` as a Worker secret. The optional `ALLOWED_ORIGIN` defaults to `https://subhadipdatta.github.io`. The optional `AI_MODEL` overrides the default `@cf/google/gemma-4-26b-a4b-it`. Check for old overrides before rollout.

Keep the public Worker URL in `src/utils/constants.ts` aligned with the deployed Worker. The GitHub Pages workflow publishes the frontend only.
