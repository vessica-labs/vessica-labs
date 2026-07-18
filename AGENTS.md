# Repository agent guidance

<!-- vessica:managed:start -->
## Vessica engineering harness

Repository: **vessica-labs**

Remote: `git@github.com:vessica-labs/vessica-labs.git`

Detected stack: **node**. Treat the generated harness commands as the evidenced execution contract; commands marked `not inferred` require an explicit repository decision before use. Preserve existing work and never expose credentials.

- Build: `pnpm run build`
- Test: `pnpm run test`
- Lint: `pnpm run lint`
- Preview: `PORT=3000 pnpm run dev`

Key components:
- `app/`: Next.js App Router pages, layouts, metadata, and MDX documentation content
- `components/`: shared marketing, documentation, and site-shell UI
- `lib/docs.ts`: authoritative documentation registry and navigation model
- `worker/`: Vinext worker entry point
- `tests/`: rendered-route and public-contract validation

Validation is owned by the Vessica harness. Run its build, test, lint, and preview phases; this repository intentionally does not duplicate those gates in CI.
<!-- vessica:managed:end -->
