# Walfolio

Walfolio's application lives at the repository root. There is no `frontend/` or `backend/`
directory, no backend service, API, CMS, authentication, or analytics. The MVP is a static React
application.

## Requirements

- Node.js 26 LTS — `.nvmrc` pins `26`. Run `nvm use` (or `nvm install 26`) before installing.
- npm (CI uses `npm ci`).

## Setup

```bash
nvm use
npm ci
npm run dev
```

`npm ci` installs from the committed `package-lock.json` and must not rewrite it.

## Canonical scripts

| Script                 | Command                                                                                                | Purpose                                                      |
| ---------------------- | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| `npm run lint`         | `eslint . --max-warnings 0`                                                                            | Zero errors and zero warnings                                |
| `npm run format:check` | `prettier --check .`                                                                                   | Formatting gate                                              |
| `npm run typecheck`    | `tsc -b --pretty false`                                                                                | Strict, no-emit project build                                |
| `npm run test`         | `vitest run --coverage`                                                                                | Tests, console/rejection guard, 80% coverage                 |
| `npm run build`        | `vite build && node scripts/prerender.ts && node scripts/verify-seo.ts && node scripts/check-dist.mjs` | Prerender, SEO verification, and production build to `dist/` |

`npm run dev` runs the local development server. These five canonical scripts are the same ones CI
runs after `npm ci`.

The build prerenders the six published documents, generates `robots.txt` and `sitemap.xml`, verifies
the approved SEO records and artifacts, and checks the output structure. The SEO gate fails with a
named release blocker when a record is pending or duplicated, a share asset is missing or not
1200×630, or a per-page/locale share-image alt approval is absent.

## Git hooks

Husky is installed by `npm install` through `prepare`. Existing hooks are authoritative:

- `pre-commit` runs `lint-staged` (Prettier write, ESLint with `--max-warnings 0` on staged
  TypeScript/JavaScript).
- `commit-msg` runs commitlint with the conventional type list.
- `pre-push` runs the five canonical scripts in order.

Do not bypass hooks with `--no-verify`.

## Pull request titles and merge policy

- Topic Pull Requests target `develop`, are squash-merged, and their titles follow Conventional
  Commits: `type(scope): description`, with an optional `!` for a breaking change.
- `develop` merges into `main` with a merge commit.
- `Validate PR title` enforces the convention on `develop` and reports a notice for any other base.
- The only Pull Request to `main` that is not from `develop` is the automated Release Please Pull
  Request under the exact predicate in ADR 0005.

## Releases and deployment

- Release Please runs on `main` and proposes the Release PR. A human merge authorizes the tag and
  GitHub Release.
- Deployment starts only from a published, non-prerelease GitHub Release, or a manual dispatch from
  `main` that passes the same preflight. It deploys the exact tagged commit.
- Do not create commits, tags, releases, or deployments automatically. Those remain owner actions.
- Operational details: `docs/release-management.md`; decisions: `docs/adr/0005-release-management.md`.

## Structure

Application code lives under `src/` using a reduced feature-sliced layout:

- `src/app` — composition root, bootstrap, global styles.
- `src/pages` — page-level composition, exposed through each slice's `index.ts`.
- `src/shared` — generic reusable modules such as the typed English resource.
- `src/test` — test infrastructure, not an application layer.

Imports point downward (`app → pages → shared`) and use the `@/…` alias. `features`, `entities`,
and `widgets` are intentionally absent until a real responsibility exists.

`src/app/styles/tokens.css` is the only global design-token source. Values and their provenance
status come from `docs/design/design-system.md`.

## Accessibility tooling

`axe-core` is a development-only dependency used by automated tests. jsdom has no layout engine,
so the `color-contrast` rule is disabled in `src/test/axe.ts`; contrast is verified manually.
Automated checks do not replace manual keyboard and focus verification, and this repository makes
no WCAG conformance claim.
