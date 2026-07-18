# Deployment

Repository: **vessica-labs**

Remote: `git@github.com:vessica-labs/vessica-labs.git`

Detected stack: **node**. Deployment secrets must stay in the hosting provider and outside repository files, logs, and agent output.

## Deployment evidence

- Railway is the canonical production target at `https://vessica-labs-production.up.railway.app`.
- `.openai/hosting.json` declares the separate OpenAI Sites project surface. It currently requires no D1 or R2 resources.
- The application is a Vinext Node/Worker-compatible build and requires no application database or runtime secrets for the public marketing and documentation routes.
- Canonical metadata, `sitemap.xml`, and `robots.txt` must all use the Railway production origin.

## CI evidence

- This repository intentionally has no CI workflow. The Vessica harness is the full validation pipeline and owns build, rendered-route tests, lint, architectural checks, and preview health verification.

## Build and preview

- Build: `pnpm run build`
- Test: `pnpm run test`
- Lint: `pnpm run lint`
- Preview: `PORT=3000 pnpm run dev`

## Release verification

1. Run the complete Vessica harness validation pipeline.
2. Deploy the validated revision to Railway.
3. Wait for Railway to report terminal `SUCCESS`.
4. Verify the production homepage returns HTTP 200.
5. Verify canonical metadata, sitemap, and robots output use the Railway production origin.

Do not describe a queued, building, or deploying release as complete.
