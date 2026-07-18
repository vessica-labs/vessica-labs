#!/usr/bin/env bash
set -euo pipefail

repo_root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$repo_root"

required_paths=(
  app/layout.tsx
  app/page.tsx
  'app/docs/[[...slug]]/page.tsx'
  components/docs-shell.tsx
  lib/docs.ts
  tests/rendered-html.test.mjs
  worker/index.ts
  pnpm-lock.yaml
  pnpm-workspace.yaml
)

for required_path in "${required_paths[@]}"; do
  if [[ ! -e "$required_path" ]]; then
    echo "lint-arch: missing required path: $required_path" >&2
    exit 1
  fi
done

if [[ -e package-lock.json || -e yarn.lock ]]; then
  echo "lint-arch: pnpm is authoritative; remove foreign lockfiles" >&2
  exit 1
fi

node --input-type=module <<'NODE'
import { readFile } from 'node:fs/promises';

const manifest = JSON.parse(await readFile('package.json', 'utf8'));
if (!String(manifest.packageManager ?? '').startsWith('pnpm@')) {
  throw new Error('package.json must pin pnpm in packageManager');
}
if (String(manifest.scripts?.test ?? '').includes('build')) {
  throw new Error('test must not duplicate the harness build phase');
}

const productionOrigin = 'https://vessica-labs-production.up.railway.app';
for (const path of ['app/layout.tsx', 'app/sitemap.ts', 'app/robots.ts']) {
  const source = await readFile(path, 'utf8');
  if (!source.includes(productionOrigin)) {
    throw new Error(`${path} must reference the Railway production origin`);
  }
}
NODE

echo "lint-arch: ok"
