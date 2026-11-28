# ADR 0001: Portfolio Foundation

| Field   | Value                             |
| ------- | --------------------------------- |
| Status  | Accepted                          |
| Date    | 2026-11-28                        |
| Feature | `specs/001-portfolio-foundation/` |

## Context

Walfolio needed a runnable foundation before any portfolio section work: one static application at
the repository root, a governed design-token layer, an honest shell, and real quality gates. The
repository already contained governance documents, CI workflows, Husky hooks, lint-staged, and
commitlint, but no application.

## Decision

### Stack

- React 19 with TypeScript in strict mode.
- Vite for development and the production build.
- Tailwind CSS v4 through `@tailwindcss/vite`.
- Node.js **26 LTS**, approved by the owner on 2026-11-28 in
  `docs/decisions/D-001-nodejs-version.md` (resolves spec D-001 and constitution DEF-17). `.nvmrc`
  pins `26`; `package.json`, `package-lock.json`, and `.nvmrc` landed together.

### Design tokens

`src/app/styles/tokens.css` is the single global token source. It holds Tailwind `@theme`
definitions and semantic custom properties, and every block records the originating design-system
token and its status (`Verified`, `Approx.`, `Proposed`, `Open`, `reference-only`).
`color.teal-primary` (`#088D84`) is `Verified` as a color and its white-text contrast remains
`Open`; no text-bearing teal button was built.

### Architecture

The application uses a reduced feature-sliced layout: `app` → `pages` → `shared`, with `src/test`
as test infrastructure. `features`, `entities`, and `widgets` are deliberately absent because no
real responsibility exists yet. Cross-layer imports use the `@/…` alias. Boundaries are verified in
review only; no boundary lint plugin was added.

### Testing and coverage

Vitest with jsdom and React Testing Library, a console/rejection guard that fails the suite, a
styles-contract test over the token and global stylesheets, and axe-core assertions. The enforced
threshold is **80% globally** for lines, statements, functions, and branches. The proposed 90%
critical-module threshold is **not enforced**.

`axe-core` is approved as development-only tooling (D-007) under constitution Principle XIII. The
`color-contrast` rule is disabled in `src/test/axe.ts` because jsdom has no layout engine; contrast
is verified manually.

### Typography deviation

`Inter` is declared in the font-family token with a system fallback chain. No `@font-face`, font
file, CDN, or font dependency was added while D-005 (font assets and licensing) remains open. This
deviation is intentional and must be revisited when D-005 is resolved.

## Deferred decisions

This foundation does not resolve: rendering strategy, router, i18n library, SSG tool, hosting,
deployment or preview workflows, analytics, backend, or API. No such dependency, configuration, or
workflow exists in the delivered change.

## Consequences

- Later sections extend `pages` and add layers only when a real responsibility justifies them.
- Token changes update `docs/design/design-system.md` first and remain provisional until approved.
- New interactive elements require the bypass mechanism, focus verification, and target-size work
  described in `specs/001-portfolio-foundation/contracts/app-shell.md`.
- CI continues to adapt to the application, never the reverse.
