# Security

Repository: **vessica-labs**

Remote: `git@github.com:vessica-labs/vessica-labs.git`

Detected stack: **node**. The repository scan used supported manifests and path metadata; it did not ingest secret-file contents. Keep provider credentials, local environment files, raw agent output, and sandbox credentials out of commits and logs.

## Relevant manifests and deployment surfaces

- `package.json`
- `pnpm-lock.yaml`
- `.openai/hosting.json`
- `.vessica/config.yaml`

## Local state

- `.vessica/state/` is local runtime state and must remain ignored and uncommitted.
- Do not add Vessica SQLite databases, WAL files, hosted credentials, provider tokens, environment files, or raw run output to source control.

## Validation commands

- Build: `pnpm run build`
- Test: `pnpm run test`
- Lint: `pnpm run lint`
- Preview: `PORT=3000 pnpm run dev`
