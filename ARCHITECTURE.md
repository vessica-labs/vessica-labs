# Architecture

Repository: **vessica-labs**

Remote: `git@github.com:vessica-labs/vessica-labs.git`

Detected stack: **node**.

## Components

- `app/` owns routes, layouts, metadata, and the curated MDX documentation pages.
- `components/` owns reusable marketing, documentation, and site-shell UI.
- `lib/docs.ts` is the single source of truth for documentation navigation and lazy-loaded content.
- `worker/` adapts the Vinext application to its Worker-compatible runtime.
- `db/`, `drizzle/`, and `examples/d1/` are optional starter surfaces; the public marketing and docs site does not currently require durable application state.

## Entry points

- `app/layout.tsx` defines the application shell and global metadata.
- `app/page.tsx` is the marketing homepage.
- `app/docs/[[...slug]]/page.tsx` resolves documentation routes from `lib/docs.ts`.
- `worker/index.ts` is the runtime entry point.

## Important directories

- `app/`
- `build/`
- `components/`
- `db/`
- `dist/`
- `drizzle/`
- `examples/`
- `lib/`
- `public/`
- `tests/`
- `worker/`

## Manifest dependencies

- `@cloudflare/vite-plugin`
- `@mdx-js/loader`
- `@mdx-js/react`
- `@mdx-js/rollup`
- `@next/mdx`
- `@tailwindcss/postcss`
- `@types/node`
- `@types/react`
- `@types/react-dom`
- `@vitejs/plugin-react`
- `@vitejs/plugin-rsc`
- `drizzle-kit`
- `drizzle-orm`
- `eslint`
- `eslint-config-next`
- `lucide-react`
- `next`
- `react`
- `react-dom`
- `react-server-dom-webpack`
- `remark-gfm`
- `tailwindcss`
- `typescript`
- `vinext`
- `vite`
- `wrangler`

## Execution contract

- Build: `pnpm run build`
- Test: `pnpm run test`
- Lint: `pnpm run lint`
- Preview: `PORT=3000 pnpm run dev`

The build phase must run before the rendered-route test phase because the tests import `dist/server/index.js`. Validation is orchestrated by the Vessica harness rather than a repository CI workflow.
