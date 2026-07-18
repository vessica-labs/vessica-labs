# Testing

Repository: **vessica-labs**

Remote: `git@github.com:vessica-labs/vessica-labs.git`

Detected stack: **node**. Run focused checks while iterating and the manifest-backed gates below before handoff. Do not invent commands for entries marked `not inferred`.

- Build: `pnpm run build`
- Test: `pnpm run test`
- Lint: `pnpm run lint`
- Preview: `PORT=3000 pnpm run dev`

## Validation order

The Vessica harness is the repository's full validation pipeline:

1. `pnpm run build` creates `dist/server/index.js`.
2. `pnpm run test` imports that build and checks marketing routes, documentation routes, availability language, accessibility, theming, and social metadata.
3. `pnpm run lint` runs ESLint and `.vessica/lint-arch.sh` checks repository structure and package-manager invariants.
4. The preview phase starts the application on port 3000 and checks the homepage health endpoint.

Tests intentionally do not invoke the build themselves; the harness preserves the required phase ordering without duplicating work.
