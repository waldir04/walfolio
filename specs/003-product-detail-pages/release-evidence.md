# Release Evidence: Wal Product Detail Pages

**Feature**: `003-product-detail-pages` | **Recorded**: 2026-11-30 | **Branch**:
`feat/003-product-detail-pages`

This record captures what was actually executed during construction. It is not approval and does
not publish either product. Both products remain `unpublished`, `noindex`, and unlinked.

## Automated gates

| Gate | Command | Result |
| --- | --- | --- |
| Lint | `npm run lint` | PASS, zero warnings |
| Format | `npm run format:check` | PASS, all files match Prettier |
| Typecheck | `npm run typecheck` | PASS, strict mode, no `any` added |
| Tests | `npm run test` | PASS, 41 files / 251 tests, no unexpected console output or unhandled rejections |
| Coverage | Included in `npm run test` | Global 97.5% lines, 91.42% branches, 97.66% functions, 98.08% statements; thresholds unchanged at 80% |
| Build | `npm run build` | PASS |

Build output includes `dist/index.html`, `dist/products/walday/index.html`,
`dist/products/walplay/index.html`, `dist/404.html`, one shared React chunk, per-entry chunks, and
one CSS bundle. Product and 404 documents contain one title, the brand fallback, and
`<meta name="robots" content="noindex">`; no description, share, canonical, or `hreflang` tag is
emitted.

## Route delivery observation

Direct visits were checked with `npm run dev` and `npx vite preview`.

| URL | Dev server | Preview | Notes |
| --- | --- | --- | --- |
| `/` | 200 | 200 | Home |
| `/products/walday/` | 200 | 200 | Product document |
| `/products/walplay/` | 200 | 200 | Product document |
| `/products/walday` (no trailing slash) | 404 | 404 | Vite serves the directory index only at the trailing-slash URL |
| `/products/walplay` (no trailing slash) | 404 | 404 | Same |
| `/404.html` | 200 | 200 | Static not-found document |

The approved path values remain `/products/walday` and `/products/walplay`. Exact slashless
delivery is host behavior and remains **DEF-03 manual release evidence**; no host is selected and
no claim is made here that a production host serves or redirects the slashless URL. No router or
host rewrite was added.

## Visual validation (T069, T070)

**Not performed in this environment.** No browser automation or screenshot capture is available,
and the repository has no approved visual-testing dependency (DEF-19). The required captures at
375, 768, 1024, 1280, and 1440 px are therefore an explicit placeholder for the PR evidence:

- [ ] 375 px captures: pending
- [ ] 768 px captures: pending
- [ ] 1024 px captures: pending
- [ ] 1280 px captures: pending
- [ ] 1440 px captures: pending

Manual keyboard, focus, 200% text, reduced-motion, landmark, and contrast checks were **not
performed**. Automated axe coverage passes with `color-contrast` disabled in jsdom; manual contrast
verification is still required, and the primary teal button contrast remains Open. Product layouts
remain `Proposed`, not verified reference designs.

## Release blockers (do not publish)

Both products remain blocked by the Section 13 gates:

- Owner content approval (WLD-01…13, WLP-01…13), including each product's availability state
  (OD-04; the three-state vocabulary is approved by D-012) and the minimum publishable set.
- SHR-01/SHR-08 design-document approval for the expanded Features, Process, and Project Links
  composition; OI-16 remains Open.
- SHR-04/SHR-05 base URL and share metadata; SHR-06 contact destinations.
- Owner sign-off and the derived publication aggregate in `pages/product/model/publication.ts`.

No sitemap, `robots.txt`, structured data, analytics, or prerendering was added.

## Principle IX performance evidence (T073)

Lighthouse or an equivalent measurement was **not run**. The repository has no approved
measurement tool or hosting target (DEF-19/DEF-03), and adding a tool or CI gate without approval is
prohibited. This is recorded as the blocker rather than an unperformed result.

## Indexability (T074)

DEF-01 (rendering/indexability approach) and DEF-02 remain unresolved. Static HTML provides
crawlable entry documents, but the page body is client-rendered; AC-049 and SC-007 are **not**
claimed. No indexability evidence exists for either product URL.

## Publication step (T075)

Not performed. Removing `noindex` and updating the static heads together with each
`PageMetadataRecord` is a publication-time action blocked by the content, base-URL, share-metadata,
design, and owner-sign-off gates above.
