# Implementation Plan: SEO and Social-Sharing Foundation

**Branch**: `feat/021-seo-social-foundation` | **Date**: 2026-12-11 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `specs/021-seo-social-foundation/spec.md`

## Summary

Complete the existing metadata layer into a single authoritative SEO record set, resolve it into a
full document-head payload, and emit that payload both in the prerendered HTML and after hydration.
The work adds approved per-page/locale titles, descriptions and share records; enforces pair-level
indexability; emits self-canonical, reciprocal `en`/`es`/`x-default` `hreflang`, Open Graph, and a
minimal JSON-LD subset; generates `robots.txt` and `sitemap.xml` from the same records; and adds
build/ test validation that fails on any pending, duplicated, contradictory, preview-leaking or
fabricated value.

No new dependency, router, SSG tool, i18n library, backend, analytics or visual change is
introduced. The approved origin `https://walfolio.waldir04.workers.dev` is the only source of
absolute URLs. SEO copy is condensed from approved visible copy under SEO-OD-01. Share images are
committed 1200×630 derivatives of existing approved assets under SEO-OD-04. Per-page/locale
`og:image:alt` text was subsequently approved as SEO-OD-05 (2026-12-11); Open Graph is now emitted
and the release check passes.

## Technical Context

**Language/Version**: TypeScript 5 (strict, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`),
React 19, Node.js 26 LTS (D-001).

**Primary Dependencies**: React, `react-dom/server`, Vite 8, Tailwind CSS v4, Vitest 3, React
Testing Library, jsdom, axe-core. No new runtime or development dependency. Build scripts use only
`node:fs/promises`, `node:path` and the already-installed libraries.

**Storage**: Repository-authored TypeScript records and i18n catalogues; generated static files in
`dist/`. No database, CMS, API or runtime content service.

**Testing**: Vitest + React Testing Library for record, resolver, head, structured-data, semantic
and site-file contracts; jsdom for DOM assertions; axe-core where applicable; a Node verification
script over the built `dist/` output.

**Target Platform**: Static multi-page build served by Cloudflare Workers assets
(`wrangler.jsonc`: `drop-trailing-slash`, `404-page`); evergreen browsers under the project's
existing support policy.

**Project Type**: Static bilingual personal portfolio web application.

**Performance Goals**: No added client dependency or blocking request. SEO data is resolved once at
prerender; hydration only re-applies an identical head. Share images are fixed 1200×630 files with
no runtime processing. No layout or CLS impact.

**Constraints**:

- Metadata MUST exist in the initial prerendered HTML (FR-038, SC-006).
- Exact D-017 URL pairs; English root, Spanish `/es/`; no trailing slash on product paths.
- Only `https://walfolio.waldir04.workers.dev` may produce absolute URLs; normalized without a
  trailing slash in configuration.
- Copy may only condense/adapt approved visible English and Spanish copy (SEO-OD-01); no machine
  translation, invented claim or keyword stuffing.
- Share assets may only derive from approved hero/product captures (SEO-OD-04); per-page/locale alt
  text was approved as SEO-OD-05 and remains a release input if withdrawn.
- No new dependency, router, SSG framework, i18n library, analytics, tracking or backend.
- Zero warnings; semantic audit and accessibility validation included.
- The approved design, tokens, composition and product content are unchanged.

**Scale/Scope**: 3 published pages × 2 locales = 6 indexable documents, 2 not-found documents, 6
sitemap entries, 5 share images, 3 page-record pairs (home, Walday, Walplay), 0 new routes.

## Constitution Check

*GATE: evaluated before Phase 0 and re-evaluated after Phase 1 design.*

| Principle | Check | Result |
| --- | --- | --- |
| I. Clean Code, Simplicity, and Maintainability | One record source; small pure resolvers; no duplicated route or copy lists; no speculative abstraction. | PASS |
| II. Strict TypeScript and Type Safety | Discriminated `pending`/`approved` records; explicit return types; no `any`, assertion or suppression. | PASS |
| III. Design Fidelity and Token Governance | No token, layout, color, typography or component-structure change; only semantic markup corrections if the audit finds a defect. | PASS |
| IV. FSD-Lite Architecture and Module Boundaries | New `shared/seo` slice contains pure metadata infrastructure; `pages`, `features` and `widgets` do not gain SEO rules; imports flow downward. | PASS |
| V. Component Design and Function Syntax | Components remain presentational; logic lives in pure resolvers; arrow functions retained. | PASS |
| VI. Accessibility as a Requirement | Semantic audit enforces one `h1`, ordered headings, landmarks, labels, descriptive links and URL-matching `lang`; no public conformance claim. | PASS |
| VII. Internationalization Readiness | All metadata copy remains in `en.ts`/`es.ts`; URL determines locale; English fallback is a defect safeguard only; Spanish parity is a release gate. | PASS |
| VIII. Testing, Zero-Warning Policy, and Coverage | Contract tests cover records, uniqueness, parity, robots, head, JSON-LD, site files and semantics; the existing 80% thresholds remain. | PASS |
| IX. Performance and Media Efficiency | No new client library; build-time generation only; finite share assets; no runtime image work. | PASS |
| X. SEO, Metadata, and Semantic Structure | Implements indexable published pages, meaningful titles/descriptions, share metadata, canonical, reciprocal `hreflang`, prerendered HTML and semantic structure. | PASS |
| XI. Honest Content and Product-Status Accuracy | Copy derives only from approved visible copy; share rights derive from SEO-OD-04; missing alt approval suppresses OG rather than fabricating text. | PASS |
| XII. Static Architecture, Privacy, and Security | Static `robots.txt`/`sitemap.xml`; no tracking, backend, secret or unsanitized injection; JSON-LD is serialized and escaped. | PASS |
| XIII. Technology Stack and Dependency Governance | No dependency, rendering, router, SSG or i18n change; approved stack only. | PASS |
| XIV. Automated Quality Gates, Git Workflow, and Commit Convention | `lint`, `format:check`, `typecheck`, `test`, `build` remain canonical; `build` gains the SEO generation/verification step; no automatic commit or push. | PASS |
| XV. Documentation, Decision Records, and Visual Validation | Durable implementation decisions recorded in an ADR; no visual redesign; validation evidence documented. | PASS |

**Pre-design gate**: PASS. No violation requires Complexity Tracking.

**Post-design gate**: PASS after Phase 1. The design adds no dependency, route, visual change or
scope outside the spec. The only open input is owner approval of per-page/locale share-image alt
text, which the spec already records as an approval requirement; it blocks release, not design.

## Project Structure

### Documentation (this feature)

```text
specs/021-seo-social-foundation/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   ├── seo-records.md
│   ├── prerendered-head.md
│   ├── site-files.md
│   └── structured-data.md
└── tasks.md             # created by /speckit.tasks
```

### Source Code (repository root)

```text
src/
├── shared/
│   ├── config/
│   │   ├── site.ts                  # URL pairs, origin, page records (extended)
│   │   └── contact.ts               # approved profile links for Person JSON-LD
│   ├── i18n/
│   │   ├── en.ts                    # approved English meta copy keys
│   │   ├── es.ts                    # approved Spanish counterparts
│   │   └── locale.tsx               # calls the shared SEO head API
│   └── seo/                         # new shared infrastructure slice
│       ├── index.ts                 # client-safe public head API
│       ├── model/
│       │   ├── resolvePageSeo.ts    # record -> complete head payload with guards
│       │   ├── indexability.ts      # pair-level robots derivation
│       │   ├── structuredData.ts    # allowed JSON-LD builders
│       │   └── siteFiles.ts         # build-only robots/sitemap builders
│       └── ui/
│           └── documentHead.ts      # idempotent DOM application
└── prerender/
    └── renderPage.tsx               # unchanged page rendering

scripts/
├── prerender.ts                     # injects full head; writes robots/sitemap
├── verify-seo.ts                    # new build-time consistency/approval gate
└── check-dist.mjs                   # extended structural post-build check

public/
└── og/
    ├── home.jpg
    ├── walday-en.jpg
    ├── walday-es.jpg
    ├── walplay-en.jpg
    └── walplay-es.jpg

src/test/
├── seo-records.contract.test.ts
├── seo-head.contract.test.ts
├── seo-structured-data.contract.test.ts
├── seo-site-files.contract.test.ts
└── seo-semantics.contract.test.ts
```

**Structure Decision**: The application stays a single root-level Vite project. SEO records remain
in the existing shared configuration boundary, while derivation, DOM application and file building
move into a dedicated `shared/seo` slice so that page and feature code never carry SEO rules. The
prerender script and a new verification script consume the same public API, keeping build output and
validation on one source.

## Implementation Approach

### 1. Authoritative records and indexability

- Extend `site.ts` records with `pairId`, approved `titleKey`/`descriptionKey`, an approved share
  record (image, dimensions, rights, alt key, alt approval), and approval references. Preview
  metadata also gains `pairId` but stays pending and `noindex`; it never enters the production
  record set.
- Remove hand-maintained `robots` from the record. Derive `index`/`noindex` from one
  `indexability.ts` function using: pair is public and not preview/not-found, product publication,
  explicit SEO-OD-03 approval, and both locale records being approved.
- Set `siteConfig.baseUrl` to the approved origin without a trailing slash.
- Add `meta.home.*`, `meta.walday.*`, `meta.walplay.*` title/description keys in both catalogues,
  condensed only from approved visible copy (hero headline/body, product names and approved
  summaries/introductions). Record `SEO-OD-01` as the approval reference.
- Keep share alt keys in the catalogues and record the owner-approved per-page/locale alt reference
  (SEO-OD-05). Withdrawal of that approval suppresses Open Graph for the affected page.

### 2. Head resolution and emission

- `resolvePageSeo(record, messages, locale, origin)` returns a complete immutable payload:
  `lang`, `title`, `description`, `robots`, `canonical`, `alternates`, `openGraph`,
  `structuredData`.
- Atomic guards: no origin means no canonical, no `hreflang`, no absolute OG/JSON-LD URL. No
  approved share (including alt approval) means no Open Graph. `noindex` means no canonical,
  `hreflang`, Open Graph or URL-bearing JSON-LD.
- `documentHead.ts` removes every managed tag it owns and re-adds the resolved payload, making
  repeated hydration idempotent. `scripts/prerender.ts` injects the same payload into the built
  shell and strips any older managed tags, so initial and hydrated heads are identical.
- The existing `applyDocumentMetadata` implementation moves from `site.ts` to
  `shared/seo/ui/documentHead.ts`; `site.ts` keeps URL pairs, origin, records and canonical helpers.
  The locale provider and the tests update their import to the `shared/seo` public API.
- `resolvePageMetadata` is superseded by `resolvePageSeo`; `PrerenderMetadata` and
  `injectPrerenderedHtml` are widened to carry the canonical, alternates, Open Graph and JSON-LD
  payload so the prerender script no longer assembles head tags independently.
- JSON-LD is serialized with `JSON.stringify` and `<` escaped to `\u003c` to prevent script
  breakout.
- The client-safe `shared/seo` barrel exports the resolver and head applier only. `siteFiles.ts` is
  imported exclusively by build scripts, so sitemap/robots builders are not shipped to the browser.

### 3. Share assets

- Commit five 1200×630 derivatives: a locale-neutral home crop from the approved hero portrait, and
  per-locale Walday and Walplay crops from approved captures.
- Record source asset, rights derived from SEO-OD-04, dimensions and approval in the share record.
- Verify actual pixel dimensions at build/test time with a small header parser (PNG/JPEG); no
  runtime or build dependency is added.
- Alt text is not invented. SEO-OD-05 records owner approval of the final per-page/locale alt text;
  withdrawal suppresses Open Graph and `verify-seo.ts` reports the release blocker.

### 4. `robots.txt` and `sitemap.xml`

- Build both files inside `scripts/prerender.ts` after page injection, from
  `shared/seo/model/siteFiles.ts` and the same resolved records.
- `robots.txt` allows public crawling, disallows `/preview` and `/es/preview`, and references the
  absolute sitemap only when the origin is approved.
- `sitemap.xml` contains exactly the six published, indexable URLs, each absolute, with reciprocal
  `xhtml:link` alternates matching the page `hreflang`. No `lastmod`, `changefreq` or `priority`.
- Neither file contains a preview, not-found, noindex or unpublished route.

### 5. Validation and tests

- `scripts/verify-seo.ts` loads the record modules through Vite SSR, parses built HTML with jsdom,
  and fails the build on any mismatch: record approval, uniqueness, locale parity, robots,
  canonical/alternate reciprocity, OG completeness and absoluteness, JSON-LD allowlist, sitemap
  set/alternates, robots policy, share-file dimensions and preview leakage.
- `scripts/check-dist.mjs` keeps structural checks and adds the presence of `robots.txt` and
  `sitemap.xml`.
- Contract tests cover records, head/DOM parity, structured data, site files and the semantic
  audit over rendered pages.
- Existing metadata tests that assert "no canonical while base URL is null" or "no `hreflang` for
  product pages" are updated to the approved origin and record state rather than weakened.

### 6. Semantic audit and documentation

- Audit every published page for one visible `h1`, ordered headings, one `main`, labelled
  navigation and footer landmarks, descriptive link names, and URL-matching `lang`.
- Fix only semantic defects found; no visual or content change.
- Add `docs/decisions/D-024-seo-metadata-implementation.md` recording the record topology,
  pair-level indexability, head emission, site-file generation and validation approach as the
  implementation of D-017 and this specification. It creates no new owner decision.

## Complexity Tracking

No constitutional violations. No entries required.

## Post-Design Constitution Re-Check

| Area | Outcome |
| --- | --- |
| Scope | Six published documents and two not-found documents; no new route. |
| Dependencies | Zero additions; Node built-ins and existing dev tooling only. |
| Architecture | `shared/seo` is a pure shared slice; no business logic in pages or components. |
| Data sources | One record set feeds pages, head, robots and sitemap; no duplicated lists. |
| Approvals | Copy, origin and share alt text recorded (SEO-OD-01–SEO-OD-05); withdrawal re-blocks release. |
| Quality gates | Build gains generation and verification; canonical script names are unchanged. |
| Visual/accessibility | No visual change; semantic audit and existing accessibility tests remain. |

All gates pass. Phase 0 and Phase 1 artifacts are complete in `research.md`, `data-model.md`,
`contracts/` and `quickstart.md`.
