# Implementation Plan: Wal Product Detail Pages

**Branch**: `feat/007-wal-product-detail-pages` | **Date**: 2026-12-03 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/007-wal-product-detail-pages/spec.md`

## Summary

Extend the existing Spec 003 product-detail implementation into the approved full-fidelity version
for Walday and Walplay: one shared page foundation, product-specific composition within that
foundation, a primary screenshot plus adaptive gallery, an accessible native-dialog lightbox,
conditional GitHub/live links, English/Spanish URL pairs (`/` and `/es/`, `/products/{product}` and
`/es/products/{product}`), and a complete Development Review Mode that renders every planned section
with clearly provisional English and Spanish content.

The existing static Vite multi-page routing remains authoritative and gains Spanish counterparts:
`/products/walday`, `/products/walplay`, `/es/products/walday`, `/es/products/walplay`, and the
matching home/404 documents. Development preview detail pages are added as separate static HTML
entries under `preview/products/` and `es/preview/products/`, are not listed in the production Vite
build inputs, and render through the same page foundation and section components with preview-only
content. Preview modules never enter the production import graph.

No dependency is added. The lightbox uses the native `<dialog>` element already used by the mobile
menu; the URL determines the locale, and the language selector links to the paired URL. Published
pages are prerendered at build time with the existing React/Vite stack and `react-dom/server`, then
hydrated on the client (D-017). No router, i18n library, SSG framework, backend, CMS, analytics, or
deployment workflow is introduced.

Content, screenshots, final Spanish copy, product availability states, external URLs, base URL, and
publication approvals remain owner-supplied content/publication gates. The implementation is
designed to build and be reviewable with pending production records while production fails closed.

## Technical Context

**Language/Version**: TypeScript 5.x (`strict`, `noUncheckedIndexedAccess`,
`exactOptionalPropertyTypes`), React 19, Node.js 26 LTS (D-001, `.nvmrc` `26`).

**Primary Dependencies**: Existing only — runtime `react`, `react-dom`; dev tooling `vite` 8,
`tailwindcss` v4, `vitest` 3, `@testing-library/react`, `axe-core`, ESLint, Prettier. **No
dependency is added.** Router (DEF-14) and i18n library (DEF-15) remain deferred. Rendering is
resolved by D-017 (build-time prerender with the existing stack); no separate SSG tool (DEF-16) is
added. Hosting (DEF-03) remains deferred.

**Storage**: No storage is authoritative for the locale. The URL determines the language. A
non-authoritative preference may be stored for convenience, but it MUST NOT override a requested URL
or trigger an automatic redirect. No backend, API, CMS, database, authentication, analytics, cookie,
or server-side storage is used. Page content remains version-controlled TypeScript and assets
co-located in the repository.

**Testing**: Vitest + React Testing Library + jsdom, `axe-core` through the existing `runAxe`
helper, `fireEvent` plus explicit focus assertions, the existing console/unhandled-rejection guard,
and the existing 80 % global coverage thresholds. Test-only approved product fixtures remain under
`src/test/fixtures/`. Preview content is tested through the preview graph and is never imported by
production tests of production modules.

**Target Platform**: Static browser build to `dist/` with prerendered English and Spanish HTML,
hydrated on the client. Supported validation widths: 375, 768, 1024, 1280, and 1440 px.
Product-page and gallery layouts are owner-approved `Proposed` adaptations; no Verified reference
design exists (OI-16 resolved 2026-12-03). Desktop band rhythm is inherited from the existing design
system; responsive gallery/lightbox behavior requires manual visual validation.

**Project Type**: Single static frontend application at the repository root (no
`frontend/`/`backend/` directories).

**Performance Goals**: No numeric budgets are approved. MPA entries continue to provide route-level
code splitting. Gallery images declare dimensions/aspect ratio, below-the-fold images lazy-load,
the primary product visual may load eagerly, and no fixed height may clip content. Raster gallery
images use responsive `srcSet`/`sizes` or sized derivatives so small viewports are not served an
oversized original. No gallery, carousel, or lightbox library is added.

**Constraints**:
- Production routes and `noindex` behavior for unpublished products are preserved.
- Production renders only owner-approved, evidence-backed content; unapproved sections and
  screenshots are omitted with no empty wrapper.
- Development preview content must never be imported by production modules or listed in the Vite
  build inputs.
- English uses root paths and Spanish uses the `/es/` prefix (D-017). Published pages emit a
  self-canonical and reciprocal `hreflang` (`en`, `es`, `x-default`) once an approved base URL
  exists; no placeholder domain or language query parameter is emitted. The URL determines the
  locale, and no automatic redirect is performed.
- One `main`, one H1, logical H2/H3 order, 44 px control targets, visible focus, reduced-motion
  support, and no public WCAG conformance claim.
- Gallery media declares dimensions/aspect ratio, lazy-loads below-the-fold images, and uses
  responsive sources (srcSet/sizes or sized derivatives) so a small viewport is not served an
  oversized original (Principle IX, spec FR-038).
- No new design token or arbitrary visual value; reuse documented tokens and primitives.

**Scale/Scope**: The bilingual Home (`/` ↔ `/es/`, cross-cutting from Spec 002), two production
pages in two languages (four published product URLs), two development preview detail pages in two
languages (four preview URLs), one preview home entry in two languages,
one shared product page foundation, ~4 new gallery/lightbox components, 2 preview product content
records in 2 locales, preview-only representative assets, per-page URL-pair metadata, a build-time
prerender/hydration step, expanded product content/publication models, and updated contracts/tests.
No third product and no Walfolio detail page.

## Constitution Check

*GATE: evaluated before Phase 0 research and re-evaluated after Phase 1 design.*

| Principle | Gate | Status |
| --- | --- | --- |
| I. Clean Code, Simplicity, and Maintainability | Real responsibilities only; no speculative layers | **PASS** — the page becomes a pure renderer of one resolved view; production and preview resolvers stay separate; gallery interaction is one justified feature slice |
| II. Strict TypeScript and Type Safety | Strict flags, no `any`, justified assertions only | **PASS** — discriminated unions for page mode, gallery item role, sequence shape, and link availability; `localStorage` values narrowed through an explicit guard |
| III. Design Fidelity and Token Governance | Semantic tokens, no arbitrary values, Proposed stays Proposed | **PASS** — zero new tokens; gallery/lightbox reuse radius, surface, spacing, focus, target, and media tokens. The product composition and gallery patterns remain an owner-approved `Proposed` adaptation (OI-16 resolved 2026-12-03), not a Verified reference; visual validation still applies |
| IV. FSD-Lite Architecture and Module Boundaries | `app`/`pages`/`features`/`shared`, downward imports, public slice APIs | **PASS** — add `features/product-gallery` for the gallery/lightbox interaction; `pages/product` composes it; preview is a separate development graph that may import production APIs but is never imported by production |
| V. Component Design and Function Syntax | Arrow functions, explicit props, presentational components | **PASS** — section components receive resolved view models; approval, filtering, and preview resolution live in model modules |
| VI. Accessibility as a Requirement | Landmarks, one H1, keyboard, focus, targets, reduced motion, no conformance claim | **PASS** — native modal dialog supplies focus containment/top layer; Escape and focus return are verified; every gallery control has a name and 44 px target; status/state/link kind are textual |
| VII. Internationalization Readiness | Externalized text, descriptive keys, English fallback, `Intl`, locale metadata | **PASS** — all new labels, captions, alt text, and metadata are catalogue entries; the language selector links to the paired `/es/` or English URL; preview Spanish content is representative, not a released translation claim; production parity remains owner-gated |
| VIII. Testing, Zero-Warning, Coverage | Vitest/RTL, behavior tests, console guard, thresholds unchanged | **PASS with documented limitation** — behavior, isolation, metadata, i18n, gallery, lightbox, and accessibility tests are defined; jsdom cannot measure layout overflow, so structural responsive contracts plus manual browser verification at all five widths are required. No threshold is lowered |
| IX. Performance and Media Efficiency | Minimal deps, dimensions, lazy loading, responsive sources where appropriate, no fixed heights | **PASS** — no dependency; native dialog and lazy images; aspect ratios declared; responsive `srcSet`/`sizes` or sized derivatives for raster gallery images; no carousel library |
| X. SEO, Metadata, Semantic Structure | Accurate per-page metadata; no rendering assumption; canonical rules; language alternates for distinct language URLs | **PASS** — D-017 (2026-12-03) establishes English root paths and Spanish `/es/` pairs, self-canonical, and reciprocal `hreflang` (`en`, `es`, `x-default`) once the base URL exists. Production pages are prerendered (DEF-01/DEF-16). Canonical/hreflang stay suppressed while `siteConfig.baseUrl` is `null`; DEF-01 measurement evidence remains open |
| XI. Honest Content and Product-Status Accuracy | No invented claims; status explicit; placeholders marked | **PASS** — production omits unapproved regions; preview content/assets/status are visibly marked review-only; publication requires the expanded minimum set including one approved screenshot |
| XII. Static Architecture, Privacy, Security | No backend/CMS/auth/analytics; safe external links | **PASS** — static build; locale preference only; production external links use safe `ButtonLink` behavior; preview link examples create no real destination |
| XIII. Technology Stack and Dependency Governance | Approved stack only; architecture decisions documented | **PASS** — React/TS/Vite/Tailwind only; native platform APIs; bilingual URL/prerender architecture recorded in D-017 and ADR 0004; no router, i18n library, or SSG framework added |
| XIV. Quality Gates, Git Workflow, Commit Convention | Canonical scripts, no bypass | **PASS** — scripts, hooks, and CI are unchanged; no commit, push, or PR is created by this plan |
| XV. Documentation, Decision Records, Visual Validation | ADRs for durable decisions; real evidence; deviations documented | **PASS with prerequisite** — add ADR 0004 for bilingual URLs and preview detail routing; capture real browser evidence at the supported widths; record the jsdom overflow limitation and any visual deviation |

**Gate result**: no unresolved constitutional conflict. Principle X, DEF-01, DEF-04, and DEF-16 are
updated under D-017 for bilingual URLs and build-time prerendering, and all other gates pass or
carry recorded prerequisites. Complexity Tracking remains empty. The following owner/content
prerequisites block **publication, metadata values, or final fidelity**, not construction and
review:

| Gate | Blocks | Resolution owner |
| --- | --- | --- |
| ADR 0004 (bilingual URL pairs and preview detail locations) | Implementation of URL-pair and preview entry architecture | Owner acceptance during implementation review |
| Per-product content, evidence, approved screenshots with redaction, approved availability state, final English/Spanish copy, and metadata | Production rendering of sections, gallery, status, and indexing | Owner |
| GitHub/live URLs with independent enablement and verification | Rendering production project links | Owner |
| Approved base URL and share metadata | Canonical, share tags, public release | Owner |

## Project Structure

### Documentation (this feature)

```text
specs/007-wal-product-detail-pages/
├── plan.md              # This file
├── research.md          # Phase 0 decisions and rejected alternatives
├── data-model.md        # Phase 1 entities, validation, and state transitions
├── quickstart.md        # Phase 1 runnable and manual validation guide
├── contracts/
│   ├── routes-and-preview.md
│   ├── product-page-template.md
│   ├── gallery-lightbox.md
│   └── preview-isolation-locale-metadata.md
└── tasks.md             # Created by /speckit.tasks, not here
```

### Source Code (repository root)

```text
index.html                                  # English Home entry
es/index.html                               # NEW Spanish Home entry
products/walday/index.html                  # English Walday entry
products/walplay/index.html                 # English Walplay entry
es/products/walday/index.html               # NEW Spanish Walday entry
es/products/walplay/index.html              # NEW Spanish Walplay entry
404.html                                    # English not-found entry
es/404.html                                 # NEW Spanish not-found entry (host permitting)
preview.html                                # Development review Home (English)
es/preview.html                             # NEW development review Home (Spanish)
preview/products/walday/index.html          # NEW development-only preview detail (English)
preview/products/walplay/index.html         # NEW development-only preview detail (English)
es/preview/products/walday/index.html       # NEW development-only preview detail (Spanish)
es/preview/products/walplay/index.html      # NEW development-only preview detail (Spanish)
scripts/prerender.ts                        # NEW build-time prerender for published EN/ES URLs
vite.config.ts                              # Production build inputs include EN/ES published docs; preview excluded

src/
├── main.tsx                                # English Home bootstrap
├── entries/
│   ├── home-es.tsx                         # NEW Spanish Home bootstrap
│   ├── product-walday.tsx                  # English Walday production entry
│   ├── product-walplay.tsx                 # English Walplay production entry
│   ├── product-walday-es.tsx               # NEW Spanish Walday production entry
│   ├── product-walplay-es.tsx               # NEW Spanish Walplay production entry
│   ├── not-found.tsx                       # English not-found
│   └── not-found-es.tsx                    # NEW Spanish not-found
├── app/
│   └── App.tsx                             # Composition; locale comes from the entry/URL, not storage
├── entities/product/model/catalog.ts       # Unchanged identity/publication source
├── pages/product/
│   ├── index.ts                            # Exposes ProductPage and view types through public API
│   ├── model/
│   │   ├── content.ts                      # Adds screenshot/gallery records to detail content
│   │   ├── presenters.ts                   # Adds approved gallery presenters
│   │   ├── pageView.ts                     # NEW production view resolver (mode: production)
│   │   ├── publication.ts                  # Adds screenshot and gallery to publishable gates
│   │   └── regions.ts                      # Adds product-experience region to shared vocabulary
│   └── ui/
│       ├── ProductPage.tsx                 # Pure renderer for a resolved ProductPageView
│       └── sections/
│           ├── ProductGallerySection.tsx   # NEW primary + secondary + sequence composition
│           ├── ProductHero.tsx             # Accepts preview status marker when supplied
│           └── Product*.tsx                # Existing sections unchanged in responsibility
├── features/product-gallery/
│   ├── index.ts                            # Public API
│   ├── model/
│   │   ├── gallery.ts                      # Shape/presence helpers, focus/index state
│   │   └── useImageDialog.ts               # Native <dialog> open/close/focus-return state
│   └── ui/
│       ├── ProductGallery.tsx              # Grid/primary/sequence presentation
│       ├── GallerySequence.tsx             # Optional keyboard-operable carousel
│       └── ImageLightbox.tsx               # Accessible enlarged viewer
├── preview/
│   ├── main.tsx                            # Existing English preview Home bootstrap
│   ├── main-es.tsx                         # NEW Spanish preview Home bootstrap
│   ├── entries/
│   │   ├── product-walday.tsx              # NEW English preview detail entry
│   │   ├── product-walplay.tsx             # NEW English preview detail entry
│   │   ├── product-walday-es.tsx           # NEW Spanish preview detail entry
│   │   └── product-walplay-es.tsx          # NEW Spanish preview detail entry
│   ├── model/
│   │   ├── previewProductContent.ts        # NEW distinct EN/ES provisional product records
│   │   └── previewProductPage.ts           # NEW preview view resolver (mode: review)
│   ├── ui/
│   │   └── PreviewProductPage.tsx          # Banner + shared ProductPage foundation
│   ├── assets/                             # NEW representative gallery visuals
│   ├── i18n/index.ts                       # Preview-only labels/copy, never production
│   ├── PreviewProductPage.test.tsx         # NEW preview completeness/interaction test
│   └── preview-isolation.contract.test.ts  # Extended preview graph isolation (existing path)
├── shared/
│   ├── config/
│   │   └── site.ts                         # Per-page EN/ES URL pairs, canonical, hreflang, metadata
│   ├── i18n/
│   │   ├── en.ts                           # Gallery/lightbox/status/preview-safe labels
│   │   ├── es.ts                           # Owner-approved structural Spanish labels
│   │   ├── locale.tsx                      # URL-derived locale; no authoritative storage
│   │   └── locale.test.tsx                 # Extended locale/navigation cases (existing)
│   └── ui/
│       ├── AssetSlot.tsx                   # Existing image primitive; used by gallery
│       └── ButtonLink.tsx                  # Existing safe external-link primitive
└── test/
    ├── fixtures/products.ts                # Adds approved screenshot/gallery fixtures
    ├── routing.contract.test.ts            # EN/ES documents, production inputs, direct URLs
    ├── production-gating.contract.test.tsx # Production stays closed
    ├── bilingual-routing.test.tsx          # NEW URL pairs, language links, no auto-redirect
    ├── prerender.contract.test.ts          # NEW prerendered EN/ES HTML and hydration checks
    ├── responsive.contract.test.tsx        # NEW structural width contracts (manual overflow check)
    └── document.test.ts                    # Extended canonical/hreflang/share assertions
```

**Structure Decision**: The existing `pages/product` foundation and static MPA routing remain, now
with paired English root and Spanish `/es/` documents. The page is refactored from a production-only
component to a renderer of one resolved `ProductPageView`; production and preview each supply their
own resolver, which preserves the shared foundation without placing preview-only modules in the
production graph. The gallery interaction moves to `features/product-gallery` because it is a real,
repeated user interaction used by both product pages and both preview pages. Preview detail pages use
separate static HTML documents, the same pattern already accepted for production routes, so direct
entry and reload work without a router or pathname parsing. Each entry supplies its locale and URL
metadata; a build-time prerender step writes the localized HTML, and the client hydrates it.

## Phase 0 Research

See [research.md](./research.md). All technical unknowns are resolved; no `NEEDS CLARIFICATION`
remains. Open owner content, base-URL, share-metadata, and publication items are recorded as release
gates, not technical unknowns. Bilingual URLs and build-time prerendering are decided in D-017.

## Phase 1 Design

- [data-model.md](./data-model.md) — page view, gallery, screenshot, sequence, link, locale, and
  preview entities with validation and publication rules.
- [contracts/routes-and-preview.md](./contracts/routes-and-preview.md) — production routes, preview
  locations, Home/sibling/back navigation, reload, and unknown-route behavior.
- [contracts/product-page-template.md](./contracts/product-page-template.md) — shared foundation,
  section vocabulary, production omission, and preview completeness.
- [contracts/gallery-lightbox.md](./contracts/gallery-lightbox.md) — primary/secondary/sequence
  presentation, modal behavior, focus, images, failure handling, and reduced motion.
- [contracts/preview-isolation-locale-metadata.md](./contracts/preview-isolation-locale-metadata.md)
  — build-graph isolation, locale persistence, metadata, and URL invariants.
- [quickstart.md](./quickstart.md) — commands, automated validation, manual journeys, responsive
  widths, and evidence capture.

### Post-design Constitution re-check

The Phase 1 model and contracts preserve the pre-research gate results:

- The shared `ProductPageView` boundary keeps approval and preview content out of JSX and out of
  the production import graph (Principles I, IV, XI, XIII).
- Screenshot and sequence records carry approval, rights, redaction, dimensions, and alt/caption
  rules; publication now requires at least one approved screenshot (Principles IX, XI).
- The native-dialog lightbox reuses the proven platform pattern with no dependency; focus,
  Escape, naming, targets, and reduced motion are contract requirements (Principles VI, IX).
- The URL determines the locale; the language selector links to the paired English or `/es/` URL,
  and no stored preference overrides it (Principles VII, X, XII). D-017 and the Principle X
  amendment record bilingual URLs, self-canonical, reciprocal `hreflang`, and no auto-redirect
  (C-08/OQ-007 resolved).
- Published pages are prerendered with the existing React/Vite stack and `react-dom/server`, then
  hydrated; crawlers receive locale content and metadata without executing client JavaScript
  (Principle X, DEF-01/DEF-16).
- Gallery media declares dimensions/aspect ratio, lazy-loads, and uses responsive sources where
  appropriate (Principle IX, spec FR-038).
- Preview documents are excluded from Vite inputs and tested for build-graph isolation; preview
  content and metadata remain `noindex` and provisional (Principles XI, XIII).
- ADR 0004, owner content/assets/links/status/base URL, and real visual evidence remain
  prerequisites before publication or final fidelity (Principles III, VIII, XV). OI-16 is resolved.

No constitutional violation is introduced; the Principle X conflict is resolved by D-017 and the
constitution amendment. Complexity Tracking remains empty.

## Risks and Mitigations

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Preview graph leaks into production | Production ships provisional content | Separate HTML entries excluded from Vite inputs; import-graph and rendered-output contract tests; preview entries never imported by production |
| jsdom cannot measure horizontal overflow | Automated responsive claims would be false | Structural width contracts plus mandatory manual browser verification at 375/768/1024/1280/1440; record evidence; do not claim automated overflow proof |
| Native `<dialog>` support differs in older browsers | Lightbox unusable | Use the project's existing native-dialog pattern; verify in supported browsers; no new library |
| Preview and production compositions drift | Review no longer represents the intended page | Both resolve the same `ProductPageView` and render the same section components; only content/mode-specific markers differ |
| Spanish preview copy is mistaken for approved copy | Honesty violation | Preview banner, review-only markers, preview metadata `noindex`, and isolation tests; production Spanish remains owner-gated |
| Gallery assets arrive late or fail | Layout shift or fabricated fallback | Aspect-ratio slots, lazy loading, error state preserves frame with no substitute, preview placeholders are aspect-correct and marked |
| Raster images are served oversized to small viewports | Unnecessary transfer and Core Web Vitals risk | Responsive `srcSet`/`sizes` or sized derivatives; dimensions/aspect ratio; automated structural assertions plus manual width checks |
| Prerendered HTML and hydrated client disagree | Visual flicker, wrong locale, SEO/content mismatch | Render the same view model at build and hydration; contract tests compare prerendered lang/title/content; guard browser-only APIs in effects |
| Wrong or missing `hreflang`/canonical pair | Incorrect indexing or duplicate content | Central per-page URL-pair registry; tests assert en/es/x-default reciprocity and self-canonical; no placeholder domain |
| Stored preference overrides URL or auto-redirects | Wrong language served and indexed | URL is authoritative; no auto-redirect; tests assert `/es/` renders Spanish and `/` renders English regardless of storage |
| Spanish URL ships with English fallback before copy approval | Indexed Spanish page is not actually Spanish | Spanish release pages stay unpublished/`noindex` until owner-approved Spanish copy exists; fallback is defect-only |
| Refactor destabilizes Spec 003 behavior | Regressions in existing product pages | Preserve existing presenters/publication rules; run all existing contracts; add only additive model fields and tests |

## Complexity Tracking

No constitutional violations require justification. D-017 (2026-12-03) records the owner-approved
English root / Spanish `/es/` URL pairs, self-canonical, reciprocal `hreflang`, and build-time
prerendering. Principle X, DEF-01, DEF-04, and DEF-16 were amended to match. The spec C-08/OQ-007
conflict is resolved. All other gates pass or carry the recorded prerequisites above.
