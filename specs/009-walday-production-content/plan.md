# Implementation Plan: Walday Product Detail — Production Content Update

**Branch**: `feat/009-walday-production-content` | **Date**: 2026-12-04 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/009-walday-production-content/spec.md`

## Summary

Replace the pending Walday detail record's visible fields with the owner-approved editorial content and the eight locale-specific screenshots from `docs/content/walday-content-v1.md` v1.1, while preserving the existing page composition, tokens, routes, metadata strategy, approval gates, and publication posture. The work adds the approved English copy and its faithful Spanish translation, authorizes the four Walday content records and gallery assets, integrates the approved four-component architecture diagram as the existing editable HTML/CSS diagram, makes the gallery and lightbox resolve locale-matched screenshot sources, hardens the lightbox (full-image fit, scroll lock/restore, index clamping on set change), and adds validation that fails when a localized screenshot asset is missing.

No visual redesign, route, URL pair, dependency, backend, CMS, auth, analytics, catalog approval, product status/summary, page SEO/share metadata, or publication-state change is included. The Walday page therefore remains **unpublished** and **`noindex`** after this feature.

The plan is a delta over Specs 003, 007, and 008. It reuses `ProductPage`, `SectionShell`, `SectionHeader`, `CapabilityCard`, `StatusTag`, `ButtonLink`, `ProductGallery`, `ImageLightbox`, `useImageDialog`, `ArchitectureDiagram`, the presenter/resolver pipeline, and the i18n catalogue. It adds only additive model fields, locale-aware resolution, approved content/evidence, Spanish copy, and supporting tests.

## Technical Context

**Language/Version**: TypeScript 5.x with strict flags (`strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`), React 19, Node.js 26 LTS (D-001, `.nvmrc` `26`).

**Primary Dependencies**: Existing only — runtime `react`, `react-dom`; dev tooling Vite 8, Tailwind CSS v4, Vitest 3, React Testing Library, jsdom, axe-core, ESLint, Prettier. **No runtime dependency is added.** No router, i18n library, gallery/diagram library, or SSG tool.

**Storage**: No new storage. Content and assets remain repository-authored: approved copy in `src/shared/i18n/{en,es}.ts` and typed records in `src/pages/product/model/content.ts`; approved PNGs under `public/projects/walday/{en,es}/`. The URL (not storage) remains authoritative for locale.

**Testing**: Vitest, React Testing Library, jsdom, the existing `runAxe` helper, the existing native-`<dialog>` test shim, explicit focus assertions, and the existing console/unhandled-rejection guard. Extend existing component, page, gating, responsive, accessibility, prerender, and i18n contract tests; no new test framework. Add (a) an in-memory locale-change harness for the open-lightbox scenario because the production language switcher performs a full navigation, (b) deterministic stubs for jsdom `window.scrollY`/`window.scrollTo` so scroll lock/restore assertions do not emit "Not implemented" console errors, and (c) production-content axe checks for both locales.

**Target Platform**: Static bilingual React/Vite MPA with build-time prerendering, hydrated on the client. Validation widths: **375, 768, 1024, 1280, and 1440 px**.

**Project Type**: Single static frontend application at the repository root (no `frontend/`/`backend/` directories).

**Performance Goals**: No numeric budget is approved. Preserve no new dependency, token-driven CSS, declared image dimensions/aspect ratios, eager primary screenshot, lazy secondary screenshots, and route-level code splitting. The lightbox renders only the active enlarged image.

**Constraints**:
- Preserve the existing visual identity, tokens, typography, spacing, section order, shared components, responsive behavior, routing, metadata conventions, gallery composition, navigation, and keyboard model.
- Approved copy MUST come from `docs/content/walday-content-v1.md` v1.1; no rewriting, shortening, or invented product facts.
- Exactly 8 implemented capabilities and 2 planned capabilities (`Authentication`; `Cloud Synchronization and PWA Support`); **no In Progress group**.
- One unified gallery, four locale-matched screenshots in order `home`, `tasks`, `commitments`, `settings`, Home primary; visible localized captions plus alt text.
- Missing localized screenshot: omit at runtime, keep composition valid, and fail build/test validation naming the exact missing asset path; never fall back to the other locale or a placeholder.
- Lightbox must show the complete image, scaled proportionally, with no crop/stretch/distortion/internal scroll, at every documented width; background scroll locked and restored; focus restored.
- Locale change while the lightbox is open keeps it open at the same valid index, updates sources, alt, captions, labels, and position, and clamps only if the new set is shorter.
- Architecture diagram: four components, approved responsibilities and directed flows, editable HTML/CSS, no static image or diagram library, accessible text alternative; must not imply a database, auth, cloud sync, remote persistence, or server-side agenda/suggestion calculation.
- **Out of scope, stay pending and unchanged**: catalog-level Walday approval, product status/summary, page SEO/share metadata, base URL, and catalog publication state. The page stays unpublished and `noindex`.
- Source link `https://github.com/waldir04/walday` is active and safe; Live Demo stays absent; Walplay stays unpublished and is not shown as available.
- No Walday application source exists in this repository; approved architecture facts come from the owner-validated v1.1 reference. Any discovered discrepancy is reported, not resolved by invention or structural reinterpretation.

**Scale/Scope**: One product detail page (Walday) in two locales; 8 approved screenshots; 8 + 2 capability records; 4 process stages; one 4-node/3-relationship architecture diagram; full English copy plus Spanish parity; supported tests/contracts. No new routes, products, pages, or layers.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-checked after Phase 1 design.*

| Principle | Gate | Status |
| --- | --- | --- |
| **I. Clean Code, Simplicity, and Maintainability** | Small responsibilities; no speculative abstraction; reuse existing models and components. | **PASS** — additive model fields, one gallery, one resolver pipeline, no new layer. |
| **II. Strict TypeScript and Type Safety** | Strict flags; explicit contracts; no `any`; safe optional additions. | **PASS** — locale source map and `bidirectional` flag are typed; no unsafe casts planned. |
| **III. Design Fidelity and Token Governance** | Reuse tokens; no arbitrary values; approved composition preserved. | **PASS** — no new token; existing diagram/gallery visual language reused; responsive validation required. |
| **IV. FSD-Lite Architecture and Module Boundaries** | `app`/`pages`/`features`/`shared`; downward imports; public slice APIs. | **PASS** — changes stay in `entries`/`prerender` composition, `pages/product`, `features/product-gallery`, `shared/i18n`, and existing styles/tests; no upward import or new layer. |
| **V. Component Design and Function Syntax** | Small presentational components; explicit props; logic in models/hooks. | **PASS** — presentation unchanged; resolution stays in presenters/resolvers; lightbox behavior stays in its hook. |
| **VI. Accessibility as a Requirement** | Semantic HTML; keyboard; focus; names; targets; reduced motion; WCAG 2.2 AA internal target. | **PASS with validation** — native dialog, named controls, focus restoration, text alternative; axe checks on production Walday content in both locales plus manual keyboard/focus checks required. |
| **VII. Internationalization Readiness** | Externalized text; English/Spanish parity; no hardcoded visible copy. | **PASS** — approved English and faithful Spanish authored in the existing catalogues; proper nouns stay untranslated. |
| **VIII. Testing, Zero-Warning, Coverage** | Behavior tests; console guard; thresholds unchanged; no real network. | **PASS** — extend existing tests; asset-presence test reads local files only; coverage thresholds unchanged; scroll APIs stubbed and axe extended. |
| **IX. Performance and Media Efficiency** | Minimal deps; dimensions; lazy loading; no unnecessary work. | **PASS** — no dependency; primary eager; secondary lazy; declared dimensions/aspect ratios. |
| **X. SEO, Metadata, Semantic Structure** | Accurate metadata; rendering/indexability; language alternates unchanged. | **PASS** — metadata remains pending; no canonical/hreflang change; page stays `noindex`. |
| **XI. Honest Content and Product-Status Accuracy** | No invented claims; maturity explicit; no placeholder in production. | **PASS** — copy is approved v1.1; planned vs implemented separated; product status remains pending and the page stays unpublished, so no maturity or availability claim is made or implied (DEF-10 remains open). |
| **XII. Static Architecture, Privacy, Security** | No backend/CMS/auth/analytics; safe links; no sensitive data. | **PASS** — static build; approved screenshots are redacted; external link behavior preserved. |
| **XIII. Technology Stack and Dependency Governance** | Approved stack only; justify dependencies. | **PASS** — React/TS/Vite/Tailwind only; no dependency added. |
| **XIV. Automated Quality Gates and Git Workflow** | Canonical scripts; no bypass; no automatic commits. | **PASS** — scripts unchanged; this plan creates no commit, push, or PR. |
| **XV. Documentation, Decisions, Visual Validation** | ADR when durable; real evidence; deviations documented. | **PASS with prerequisite** — no new ADR expected; real browser captures and manual accessibility evidence required before release. |

**Gate result**: No unresolved constitutional conflict. No Complexity Tracking entry is required.

## Existing Implementation Audit (FR-001 / FR-002)

| Area | Finding |
| --- | --- |
| Content records | `src/pages/product/model/content.ts` holds Walday copy, capabilities, technical, process, links, media, screenshots, metadata, and approval as **pending**; `resolveProductionPageView` therefore renders only the introduction name and omits conditional sections. |
| Localization | `src/shared/i18n/es.ts` is a partial catalogue; `translation-inventory.test.ts` snapshots every English-fallback key. Gallery labels are Spanish; most `product.*` structural labels, header/footer, back link, and capability/link state labels still fall back to English. |
| Gallery | `src/features/product-gallery` uses one `ScreenshotItem.src`; `toGalleryView` resolves alt/caption strings once per build locale. There is no locale source map. |
| Lightbox | `ImageLightbox` uses native `<dialog>` and `useImageDialog`; it does **not** explicitly lock/restore body scroll, and the stored index is not clamped when the image set shrinks. |
| Architecture | `ArchitectureDiagram` + `architectureLayout` derive dependency layers from edges; a cycle collapses to a flat layer. The approved Walday flows are reciprocal (frontend↔storage, frontend↔express, Express↔Open-Meteo), so separate reverse edges would always cycle. `toArchitectureDiagramView` currently replaces edge endpoints with display labels while the layout matches node ids, which prevents production layering; the resolved view must keep ids and resolve labels for display. |
| Assets | All eight PNGs exist under `public/projects/walday/{en,es}/`; measured width is **1425 px**, heights vary per capture. |
| Publication | `catalog.ts` keeps Walday `unpublished` and approval pending; `pageMetadata.walday*` is pending `noindex`; `publication.ts` requires catalog approval, status/summary, metadata, base URL, and owner sign-off. |
| Links | Walday source and demo links are pending with `href: null`; no demo URL exists. |
| Tests | Existing gating, responsive-structure, accessibility, prerender, navigation, and i18n contracts already cover the shared page; they must be extended, not replaced. |
| App source | No Walday application source exists in this repository; v1.1 is the only approved architecture reference. |

**Minimal proposed changes**: authorize Walday visible content/assets and evidence; add locale-specific screenshot sources; make the production view resolve from the active locale; add Spanish coverage for every Walday-page key; add a `bidirectional` architecture edge flag; keep resolved edge endpoints as ids so layering works and resolve labels for display; add lightbox scroll lock/restore and index clamping; add asset-presence, content-parity, production axe, and prerender tests. Nothing else.

## Project Structure

### Documentation (this feature)

```text
specs/009-walday-production-content/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── audit.md             # Created by T001 (FR-001/FR-002 audit and implementation outcome)
├── contracts/
│   ├── walday-content.md
│   ├── gallery-lightbox-locale.md
│   ├── architecture-diagram.md
│   └── publication-gating.md
├── checklists/
│   └── requirements.md
└── tasks.md             # Created by /speckit.tasks, not by this plan
```

### Source Code (repository root)

```text
src/
├── entries/
│   ├── product-walday.tsx           # Resolve from active locale instead of a fixed view
│   ├── product-walday-es.tsx
│   ├── product-walplay.tsx          # Same mechanism; output unchanged
│   └── product-walplay-es.tsx
├── features/
│   └── product-gallery/
│       ├── model/
│       │   ├── gallery.ts            # Ordered images; unchanged order/dedup rules
│       │   └── useImageDialog.ts     # Add scroll lock/restore and index clamping
│       └── ui/
│           ├── ProductGallery.tsx    # Same composition; locale-driven sources
│           └── ImageLightbox.tsx     # Safe index, captions, full-image fit
├── pages/
│   └── product/
│       ├── model/
│       │   ├── content.ts            # Approved Walday records, evidence, locale sources, bidirectional edges
│       │   ├── presenters.ts         # Locale-aware gallery, bidirectional edge view
│       │   ├── pageView.ts           # Pass active locale into gallery resolution
│       │   └── architectureLayout.ts # Treat reciprocal edges as one layered relationship
│       └── ui/
│           ├── ProductPage.tsx       # Resolve from useLocale when no supplied view
│           └── sections/
│               └── ArchitectureDiagram.tsx  # Render bidirectional connectors
├── prerender/
│   └── renderPage.tsx                # Product pages resolve from the prerender locale
├── preview/
│   └── model/previewProductPage.ts   # Support-field mapping only: bidirectional:false; preview behavior unchanged
├── shared/
│   └── i18n/
│       ├── en.ts                     # Approved English copy + page keys
│       └── es.ts                     # Faithful Spanish copy + structural coverage
└── test/
    ├── fixtures/                     # Add locale-source fixtures if needed
    ├── production-gating.contract.test.tsx
    ├── responsive.contract.test.tsx
    ├── accessibility.test.tsx        # Extend with production Walday axe checks (both locales)
    ├── prerender.contract.test.ts    # Extend with locale-correct Walday prerender content
    ├── walday-content.contract.test.tsx
    ├── walday-spanish-parity.contract.test.tsx
    ├── walday-assets.contract.test.ts
    ├── walday-gallery.contract.test.tsx
    ├── walday-architecture.contract.test.tsx
    └── walday-links-publication.contract.test.tsx

public/projects/walday/
├── en/{home,tasks,commitments,settings}.png
└── es/{home,tasks,commitments,settings}.png
```

**Structure Decision**: Single static Vite application at the repository root using the existing FSD-lite layers. The change stays inside the existing product page composition, the product-gallery interaction slice, the i18n catalogues, and the existing test suite. No new architectural layer, route, build target, dependency, or feature slice is introduced.

## Complexity Tracking

No constitutional violations or justified exceptions are required.

## Phase 0: Research

Research is documented in [`research.md`](./research.md). The main decisions are:

1. Resolve the production product view from the active locale in `ProductPage` (no fixed view in production entries/prerender) so locale changes update the whole page, including the open lightbox.
2. Add additive locale maps (`srcByLocale`, `sizeByLocale`) to `ScreenshotItem` and resolve the source and display metrics per locale; keep one gallery order, one primary, and shared alt/caption keys.
3. Author approved English copy and faithful Spanish copy in the existing catalogues; extend the Spanish coverage to every key visible on the Walday page, including shared chrome.
4. Model reciprocal architecture flows as single `bidirectional` edges so the existing layered diagram renders a readable four-component graph instead of collapsing to a flat fallback.
5. Add lightbox scroll lock/restore and index clamping in `useImageDialog`, preserving native `<dialog>` semantics and focus return.
6. Add a local asset-presence test that fails with the exact missing `public/...` path; do not add a fallback or placeholder.
7. Preserve every publication gate; only visible content records and assets become approved.
8. Add no dependency and no visual token; reuse the existing tokens, gallery, diagram, and controls.

## Phase 1: Design and Contracts

Phase 1 outputs:

- [`data-model.md`](./data-model.md) — additive model fields, locale resolution, validation rules, publication state, and measured asset dimensions.
- [`contracts/walday-content.md`](./contracts/walday-content.md) — section mapping, capability/process/link invariants, and English/Spanish parity.
- [`contracts/gallery-lightbox-locale.md`](./contracts/gallery-lightbox-locale.md) — locale sources, order, captions/alt, lightbox fit, scroll/focus behavior, locale-switch behavior, and missing-asset validation.
- [`contracts/architecture-diagram.md`](./contracts/architecture-diagram.md) — four components, relationships, bidirectional rendering, accessibility, and forbidden implications.
- [`contracts/publication-gating.md`](./contracts/publication-gating.md) — what becomes approved and what stays pending/`noindex`/unpublished.
- [`quickstart.md`](./quickstart.md) — runnable and manual validation scenarios.

Required test coverage introduced or extended by this feature:

- English content presence and capability/process counts (`walday-content`).
- Full English/Spanish leaf parity with a proper-noun allowlist (`walday-spanish-parity` plus `translation-inventory`).
- Explicit per-locale asset records and file presence with exact missing paths (`walday-assets`).
- Locale-correct gallery sources/order/dimensions/captions/alt, lightbox fit structure, scroll lock/restore, focus return, index clamping, and in-memory locale change while open (`walday-gallery` plus component tests).
- Four nodes, three bidirectional relationships, layered output, text alternative, and structural absence of forbidden capabilities (`walday-architecture`).
- Source link, absent demo/Walplay availability, and pending `noindex` publication posture (`walday-links-publication` plus `production-gating`).
- Production Walday axe checks for both locales and prerendered locale-correct content.
- Responsive structural checks at 375, 768, 1024, 1280, and 1440 px (browser fit remains manual).

### Post-design Constitution re-evaluation

| Principle | Post-design result |
| --- | --- |
| I, II, IV, V | **PASS** — additive typed fields, existing layers, small components, no speculative service layer. |
| III, XV | **PASS with validation** — no token change; existing gallery/diagram language; real visual evidence required. |
| VI, VII | **PASS** — native dialog, named controls, focus/scroll restoration, text alternative; production-content axe checks, full Spanish coverage, and manual keyboard/focus checks. |
| VIII, IX, XIII, XIV | **PASS** — existing test/tooling/dependency stack; no new dependency; no gate changes; no commit or CI change in this plan. |
| X, XI, XII | **PASS** — routes/metadata/publication unchanged; approval-gated content; redacted assets; safe external links. |

## Implementation Boundaries

- Do not modify Specs 003, 007, or 008.
- Do not change the Home Page, Wal Ecosystem cards, Walfolio case study, routes, URL pairs, prerender targets, canonical, `hreflang`, or metadata strategy.
- Do not change the catalog, product status/summary, publication aggregate, minimum publishable set, or `noindex` posture.
- Do not approve catalog-level Walday records, page SEO/share metadata, the base URL, or publication state.
- Do not present Live Demo or Walplay as available.
- Do not redesign the page, gallery, lightbox, or diagram; only the strictly necessary support fields and behavior. The only preview change permitted is adding the default `bidirectional: false` mapping so the new required view field type-checks; preview content and behavior stay unchanged.
- Do not add a dependency or a new visual token.
- Do not present preview assets/content or fabricated captures as production evidence.
- Do not add UI to switch locale in memory. Production language switching remains the existing paired-URL link navigation (a full page load); the open-lightbox locale-change behavior is validated through a programmatic/test locale change only.
- Capture real browser and manual accessibility evidence before release.

## Next Phase

`/speckit.tasks` will break this plan into implementation tasks. It is not run by this command.
