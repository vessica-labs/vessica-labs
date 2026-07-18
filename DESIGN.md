# Design constraints

Repository: **vessica-labs**

Remote: `git@github.com:vessica-labs/vessica-labs.git`

Detected stack: **node**. The detected components and entry points define the initial change boundaries; changes crossing them should explain the dependency impact and validation evidence.

## Frameworks

- `Next.js`
- `React`
- `Vite`

## Operational risks

- `Local working tree differs from the mapped remote commit`
- Public capability claims must distinguish available behavior from roadmap work.
- The documentation registry and MDX content must remain synchronized.
- Canonical, sitemap, and robots URLs must continue to identify the Railway production domain.

## Product and interface constraints

- Keep the public site light-first with an explicit persisted dark-mode control.
- Preserve keyboard navigation, visible focus, reduced-motion support, and the skip link.
- Keep marketing routes and curated documentation within the shared site shell.
- Treat `lib/docs.ts` as the authoritative navigation and content registry.
- Keep current capabilities separate from near-term hosted roadmap claims.
