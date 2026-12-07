# Implementation Plan: Walplay Product Detail — Approved Content, Seven-Screenshot Gallery, and Updated Lightbox

**Branch**: `feat/010-walplay-detail-content` | **Date**: 2026-12-07 | **Spec**: [spec.md](./spec.md)  
**Revision**: 1.1 — Masonry supporting gallery and three-status public model.

**Input**: Feature specification from `/specs/010-walplay-detail-content/spec.md`

## Summary

Replace the pending Walplay detail records with the approved English and Spanish editorial content, the seven locale-matched screenshots already in the repository, three public feature statuses, and the five-component architecture diagram, while preserving the shared product-detail architecture and Walday. Revision 1.1 adds a responsive Masonry composition for the six Walplay supporting screenshots and removes the disabled-by-default public status.

The work is a delta over Specs 003, 007, and 008, and the Walplay counterpart to Spec 009. It reuses `ProductPage`, the presenter/resolver pipeline, `SectionShell`, `SectionHeader`, `CapabilityCard`, `StatusTag`, `ButtonLink`, `ProductGallery`, `ImageLightbox`, `useImageDialog`, `ArchitectureDiagram`, and the i18n catalogue. It adds only:

- approved Walplay content/evidence and full Spanish parity;
- one public `exploration` state and its localized label; the public model is exactly Implemented, Planned, Future Exploration;
- a responsive Masonry supporting-image layout for Walplay, with Walday's grid unchanged;
- an explicit `processIntro` and `ecosystem` copy field;
- a data-driven `LightboxPresentation` (`fit` | `width-scroll-zoom`) with width-fit scrolling and 100/200/300% zoom for Walplay only;
- a five-node/four-edge Walplay architecture view;
- the approved Source link, with the Live Demo omitted;
- supporting tests and preservation coverage.

No visual redesign, route, URL pair, dependency, backend, CMS, auth, analytics, catalog approval, product status/summary, page SEO/share metadata, or publication-state change is included. The Walplay page therefore remains **unpublished** and **`noindex`**.

## Technical Context

**Language/Version**: TypeScript 5.x with strict flags (`strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`), React 19, Node.js 26 LTS (D-001, `.nvmrc` `26`).

**Primary Dependencies**: Existing only — runtime `react`, `react-dom`; dev tooling Vite 8, Tailwind CSS v4, Vitest 3, React Testing Library, jsdom, axe-core, ESLint, Prettier. **No runtime dependency is added.** No zoom, gallery, diagram, router, i18n, or SSG library.

**Storage**: No new storage. Content and assets remain repository-authored: approved copy in `src/shared/i18n/{en,es}.ts`; typed records in `src/pages/product/model/content.ts`; PNGs under `public/projects/walplay/{en,es}/`. The URL (not storage) remains authoritative for locale. Walplay's own Local Storage is editorial architecture content, not a Walfolio storage mechanism.

**Testing**: Vitest, React Testing Library, jsdom, the existing `runAxe` helper, the native-`<dialog>` test shim, explicit focus/scroll stubs, and the existing console/unhandled-rejection guard. Extend the existing content, gallery, lightbox, architecture, gating, responsive, accessibility, prerender, i18n, and copy-contract suites; no new test framework. Browser validation remains manual.

**Target Platform**: Static bilingual React/Vite MPA with build-time prerendering, hydrated on the client. Validation widths: **375, 768, 1024, 1280, and 1440 px** (heights 667/900 per spec).

**Project Type**: Single static frontend application at the repository root (no `frontend/`/`backend/` directories).

**Performance Goals**: No numeric budget is approved. Preserve no new dependency, token-driven CSS, declared image dimensions/aspect ratios, eager primary screenshot, lazy supporting screenshots, and route-level code splitting. The lightbox renders only the active enlarged image and uses native scrolling.

**Constraints**:
- Preserve the existing visual identity, tokens, typography, spacing, section order, shared components, responsive behavior, routing, metadata conventions, gallery composition (except Walplay's approved Masonry supporting layout), navigation, and keyboard model.
- Approved copy MUST come from `docs/content/walplay-content-en-v1.md` (canonical) and `docs/content/walplay-content-es-v1.md`; no rewriting, shortening, or invented product facts.
- Exactly 12 implemented (including streaming availability, promotional trailers, and recommendations), 2 planned, and 1 future-exploration capability; no disabled or in-progress public status.
- All Implemented features are part of the intended production release and must be enabled and available once applicable release checks pass; blockers are reported.
- One unified seven-screenshot gallery per locale; `home` primary/eager, six supporting/lazy in responsive Masonry (Walplay) or the existing grid (Walday); no cross-locale fallback.
- Lightbox: initial width-fit, internal vertical scroll, 100/200/300% zoom, return-to-fit, two-axis scrolling when enlarged, per-image zoom reset, background scroll lock/restore, focus return, keyboard-scrollable image region. Walday keeps `fit` mode.
- Architecture: exactly five components and four approved relationships; editable HTML/CSS renderer; no database/auth/cloud/credentialed-frontend/in-app-playback/Live TV implication.
- Source link `https://github.com/waldir04/walplay`; Live Demo pending and omitted; Walday detail link absent while Walday is unpublished.
- **Out of scope, stay pending and unchanged**: catalog approval, product status/summary, page metadata, base URL, canonical/`hreflang`, publication state, deployment, feature flags, and the content documents.
- No Walplay application source exists in this repository; approved stack/architecture facts are editorial and verification remains pending. Any discrepancy is reported, not invented or silently rewritten.

**Scale/Scope**: One product detail page (Walplay) in two locales; 14 screenshots; 15 capability records; 3 technical records; 4 process stages plus an introduction; one 5-node/4-relationship diagram; full English copy plus Spanish parity; lightbox mode support and preservation tests. No new routes, products, pages, or layers.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-checked after Phase 1 design.*

| Principle | Gate | Status |
| --- | --- | --- |
| **I. Clean Code, Simplicity, and Maintainability** | Small responsibilities; no speculative abstraction; reuse existing models/components. | **PASS** — additive fields, one gallery, one resolver, one diagram renderer, no new layer. |
| **II. Strict TypeScript and Type Safety** | Strict flags; explicit contracts; no `any`; safe optional additions. | **PASS** — new unions/fields are explicit; no unsafe casts planned. |
| **III. Design Fidelity and Token Governance** | Reuse tokens; no arbitrary visual values; approved composition preserved. | **PASS with validation** — zoom uses functional percentage widths; Masonry uses existing spacing tokens and CSS columns; no new token; browser validation required. |
| **IV. FSD-Lite Architecture and Module Boundaries** | `app`/`pages`/`features`/`shared`; downward imports; public slice APIs. | **PASS** — changes stay in `entries`/`prerender` composition (unchanged), `pages/product`, `features/product-gallery`, `shared/i18n`, and tests; no upward import or new layer. |
| **V. Component Design and Function Syntax** | Small presentational components; explicit props; logic in models/hooks. | **PASS** — presentation stays in sections; zoom state/model and dialog behavior stay in the gallery slice. |
| **VI. Accessibility as a Requirement** | Semantic HTML; keyboard; focus; names; targets; reduced motion; WCAG 2.2 AA internal target. | **PASS with validation** — native dialog, named controls, focusable scroll region, focus/scroll restoration, text alternative; axe checks both locales plus manual keyboard/focus verification. |
| **VII. Internationalization Readiness** | Externalized text; English/Spanish parity; no hardcoded visible copy. | **PASS** — approved English and faithful Spanish authored in the existing catalogues; proper nouns stay untranslated. |
| **VIII. Testing, Zero-Warning, Coverage** | Behavior tests; console guard; thresholds unchanged; no real network. | **PASS** — extend existing suites; asset test reads local files only; scroll APIs stubbed; thresholds unchanged. |
| **IX. Performance and Media Efficiency** | Minimal deps; dimensions; lazy loading; no unnecessary work. | **PASS** — no dependency; eager primary; lazy supporting; declared dimensions; lightbox renders one image. |
| **X. SEO, Metadata, Semantic Structure** | Accurate metadata; rendering/indexability; language alternates unchanged. | **PASS** — metadata remains pending; page stays `noindex`; no canonical/hreflang change. |
| **XI. Honest Content and Product-Status Accuracy** | No invented claims; maturity explicit; no placeholder in production. | **PASS** — approved copy; exactly implemented/planned/exploration public statuses; implemented features are part of the intended release with release checks tracked; page stays unpublished; structured status remains unassigned (DEF-10). |
| **XII. Static Architecture, Privacy, Security** | No backend/CMS/auth/analytics; safe links; no sensitive data. | **PASS** — static build; owner-provided redacted captures; existing safe external-link behavior. |
| **XIII. Technology Stack and Dependency Governance** | Approved stack only; justify dependencies. | **PASS** — React/TS/Vite/Tailwind only; no dependency added. |
| **XIV. Automated Quality Gates and Git Workflow** | Canonical scripts; no bypass; no automatic commits. | **PASS** — scripts unchanged; this plan creates no commit, push, or PR. |
| **XV. Documentation, Decisions, Visual Validation** | ADR when durable; real evidence; deviations documented. | **PASS with prerequisite** — no new ADR expected; real browser and manual accessibility evidence required before release; pending verification recorded honestly. |

**Gate result**: No unresolved constitutional conflict. No Complexity Tracking entry is required.

## Existing Implementation Audit (FR-001 / FR-002)

| Area | Finding |
| --- | --- |
| Content records | `src/pages/product/model/content.ts` holds Walplay as all-pending: null copy/technical/process keys, null architecture, null source/demo destinations, empty screenshots, pending metadata/approval. `resolveProductionPageView` therefore renders only the name. |
| Localization | `src/shared/i18n/en.ts` and `es.ts` contain **zero** `walplay.*` keys; the Spanish catalogue is a partial override with an English-fallback inventory test and an approved-key allowlist. |
| Gallery | One shared gallery already supports `srcByLocale`/`sizeByLocale` and omission of non-renderable items. Walplay has six supporting screenshots; the gallery gains a data-driven Masonry layout at four or more supporting images (Walday's three keep the grid). |
| Assets | Seven PNGs exist per locale under `public/projects/walplay/{en,es}/`; measured headers match the spec: six full-page captures (five at 1425 px wide plus the short 1440×900 `settings`) and one 1440×900 viewport capture (`details_trailer`). |
| Source documents | The latest v1.0 content documents already record the seven screenshots (`home`, `browse`, `search`, `saved`, `settings`, `details`, `details_trailer`) and approve width-fit presentation with internal scrolling, zoom, and return-to-fit. No supersession is needed; the documents are not edited. |
| Lightbox | Native `<dialog>` fit-to-viewport mode with focus return, index clamping, and body scroll lock/restore already implemented. No internal scroll container, no zoom controls, no presentation mode. |
| Capability model | `CapabilityState` is `implemented | planned | exploration`; `toCapabilityGroups` and `ProductFeatures` group generically. The three flag-controlled capabilities are data-classified as implemented. |
| Architecture | `ArchitectureDiagram` + `architectureLayout` support arbitrary nodes, forward edges, and `bidirectional` edges; Walplay diagram is `null`; Walday uses four nodes. |
| Technical/process | Walplay technical and process records are pending; `ProductProcess` renders only ordered stages, with no process-introduction field. |
| Links/ecosystem | Walplay source/demo hrefs are null; the sibling/ecosystem region renders only when a sibling link exists and has no ecosystem-copy field. |
| Publication | `catalog.ts` keeps Walplay `unpublished` and approval pending; `pageMetadata.walplay*` is pending `noindex`; `publication.ts` requires catalog approval, status/summary, metadata, base URL, and owner sign-off. |
| Tests | Existing Walday content/gallery/asset/architecture/publication contracts and shared accessibility/responsive/prerender tests cover the foundation. Walplay tests currently use fixtures, not production content; i18n inventory and copy-contract allowlists encode the previous pending state. |
| App source | No Walplay application source exists in this repository; approved stack/architecture facts cannot be verified here. |

**Minimal proposed changes**: approve Walplay visible content/assets/evidence; simplify the public capability model to exactly three statuses and classify the three flag-controlled features as Implemented; add `processIntro`, `ecosystem`, and `galleryPresentation`; make the ecosystem region render copy without a sibling link; add the seven locale screenshots; add the responsive Masonry supporting layout with a grid fallback for Walday; add the opt-in lightbox scroll/zoom mode; add the five-node architecture; author full Spanish parity and update the inventory/allowlist; add feature and regression tests. Nothing else.

## Project Structure

### Documentation (this feature)

```text
specs/010-walplay-detail-content/
├── plan.md              # This file (/speckit.plan output)
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── audit.md             # Created by T001 (FR-001/FR-002 audit and implementation outcome)
├── contracts/
│   ├── walplay-content.md
│   ├── gallery-lightbox.md
│   ├── architecture-diagram.md
│   └── publication-links-ecosystem.md
├── checklists/          # Created by /speckit.checklist if requested
└── tasks.md             # Created by /speckit.tasks, not by this plan
```

### Source Code (repository root)

```text
src/
├── entities/product/model/catalog.ts          # Unchanged: Walplay stays unpublished
├── features/product-gallery/
│   ├── model/
│   │   ├── gallery.ts                         # Presentation-aware helpers + data-driven secondary layout
│   │   └── zoom.ts                            # New small zoom model (levels/clamp/fit)
│   ├── ui/
│   │   ├── ProductGallery.tsx                 # Masonry secondary layout; pass presentation to the lightbox
│   │   ├── ImageLightbox.tsx                  # Opt-in width-fit scroll/zoom mode
│   │   └── labels.ts                          # Resolve new control/region labels
│   └── index.ts                               # Export surface unchanged
├── pages/product/
│   ├── model/
│   │   ├── content.ts                         # Walplay records, evidence, states, fields
│   │   ├── presenters.ts                      # States order, process intro, ecosystem, presentation
│   │   ├── pageView.ts                        # Resolve new fields from the active locale
│   │   └── publication.ts                     # Unchanged gates
│   └── ui/
│       └── sections/
│           ├── ProductProcess.tsx             # Optional process introduction
│           └── ProductSiblingNav.tsx          # Ecosystem copy with optional link
├── preview/
│   └── model/previewProductPage.ts            # Support fields only: ecosystem null, presentation 'fit'
├── shared/
│   └── i18n/
│       ├── en.ts                              # Approved Walplay English + new labels
│       └── es.ts                              # Approved Walplay Spanish + new labels/allowlist
└── test/
    ├── fixtures/products.ts                   # Add new required fields; keep fixtures test-only
    ├── walplay-content.contract.test.tsx       # Sections, counts, process, links, ecosystem
    ├── walplay-spanish.contract.test.ts        # Parity and proper-noun allowlist
    ├── walplay-assets.test.ts                  # 14 PNG headers, exact paths, missing-path failure
    ├── walplay-gallery.contract.test.tsx       # 7 images, locale switch, lightbox mode
    ├── walplay-architecture.contract.test.tsx  # 5 nodes, 4 edges, text alternative, no forbidden
    ├── walplay-links-publication.contract.test.ts # Source only, noindex, no sibling link
    ├── accessibility.test.tsx                  # Extend with production Walplay axe (both locales)
    ├── responsive.contract.test.tsx            # Extend with 7-image gallery at five widths
    ├── prerender.contract.test.ts              # Extend with locale-correct Walplay output
    ├── copy.contract.test.ts                   # Allowlist/inventory updates
    └── preview-isolation.contract.test.ts      # Unchanged isolation guard

public/projects/walplay/
├── en/{home,browse,search,saved,settings,details,details_trailer}.png
└── es/{home,browse,search,saved,settings,details,details_trailer}.png
```

**Structure Decision**: Single static Vite application at the repository root using the existing FSD-lite layers. The change stays inside the existing product page composition, the product-gallery interaction slice, the i18n catalogues, and the existing test suite. No new architectural layer, route, build target, dependency, or feature slice is introduced.

## Complexity Tracking

No constitutional violations or justified exceptions are required.

## Phase 0: Research

Research is documented in [`research.md`](./research.md). The main decisions are:

1. Supply Walplay through the existing locale-aware resolver (no product-specific page).
2. Keep `CapabilityState` at exactly `implemented`, `planned`, and `exploration`; classify flag-controlled features as Implemented and document release checks.
3. Use the existing `srcByLocale`/`sizeByLocale` screenshot maps for seven images, with strict no-fallback resolution.
4. Add responsive Masonry for six supporting screenshots using CSS columns and existing tokens; keep Walday's grid.
5. Add a typed `LightboxPresentation` opt-in and implement width-fit scrolling plus 100/200/300% zoom with native scrolling; preserve Walday's `fit` mode.
6. Render the five-component architecture with the existing editable HTML/CSS renderer and reciprocal/forward edges.
7. Add `processIntro` and `ecosystem` as explicit approved fields; render the ecosystem region without requiring a sibling link.
8. Author full Walplay Spanish parity and update the inventory/allowlist deliberately.
9. Preserve publication gates and keep the pages unpublished/`noindex`.
10. Add no dependency or token; use native scrolling, CSS columns, and existing styles.
11. Update and extend tests without weakening Walday coverage.

## Phase 1: Design and Contracts

Phase 1 outputs:

- [`data-model.md`](./data-model.md) — additive model changes, exact Walplay records, measured screenshot dimensions, validation rules, and publication state.
- [`contracts/walplay-content.md`](./contracts/walplay-content.md) — section mapping, copy invariants, 12/2/1 capabilities with three public statuses, release availability, technical content, and bilingual parity.
- [`contracts/gallery-lightbox.md`](./contracts/gallery-lightbox.md) — seven-image order, locale sources, Masonry supporting layout, missing assets, width-fit/scroll/zoom behavior, accessibility, and Walday preservation.
- [`contracts/architecture-diagram.md`](./contracts/architecture-diagram.md) — five components, four relationships, rendering, forbidden implications, and accessibility.
- [`contracts/publication-links-ecosystem.md`](./contracts/publication-links-ecosystem.md) — approved Source link, omitted demo, ecosystem copy without a sibling link, and unchanged publication posture.
- [`quickstart.md`](./quickstart.md) — runnable and manual validation scenarios.

Required test coverage introduced or extended by this feature:

- Ten sections in eight regions; 12/2/1 capability counts and exactly three public statuses; process introduction + four stages; technical narrative; source-only link; ecosystem copy.
- Full English/Spanish leaf parity with a proper-noun allowlist; intentional inventory/allowlist updates.
- Explicit per-locale asset records and all 14 PNG headers; exact missing-path failure.
- Seven-image locale-correct gallery order, dimensions, captions, alt; responsive Masonry structure for six supporting images; Walday grid regression; locale switch while the viewer is open.
- Walplay width-fit/scroll/zoom structure, zoom cycle/disable/reset, return-to-fit, focusable scroll region, scroll lock/restore, focus return.
- Walday `fit` mode regression and absence of zoom controls.
- Five nodes, four relationships, layered output, text alternative, and structural absence of forbidden capabilities.
- Source link, absent demo/Walday link, and pending `noindex` publication posture.
- Production Walplay axe checks for both locales and prerendered locale-correct content.
- Responsive structural checks at 375, 768, 1024, 1280, and 1440 px (browser fit remains manual).

### Post-design Constitution re-evaluation

| Principle | Post-design result |
| --- | --- |
| I, II, IV, V | **PASS** — additive typed fields, existing layers, small components, no speculative service layer. |
| III, XV | **PASS with validation** — no token change; functional percentage zoom; existing gallery/diagram language; real visual evidence required. |
| VI, VII | **PASS** — native dialog, named controls, focusable scroll region, focus/scroll restoration, text alternative; production-content axe checks, full Spanish coverage, and manual keyboard/focus checks. |
| VIII, IX, XIII, XIV | **PASS** — existing test/tooling/dependency stack; no new dependency; no gate changes; no commit or CI change in this plan. |
| X, XI, XII | **PASS** — routes/metadata/publication unchanged; approval-gated content; redacted assets; safe external links; page stays unpublished/`noindex`. |

## Implementation Boundaries

- Do not modify Specs 003, 007, 008, or 009.
- Do not modify `docs/content/walplay-content-{en,es}-v1.md`. Their “Implemented” list already matches the corrected model; the remaining “disabled by default” wording is proposed in the audit and requires owner approval before any document edit.
- Do not change the Home Page, Wal Ecosystem cards, Walfolio case study, routes, URL pairs, prerender targets, canonical, `hreflang`, or metadata strategy.
- Do not change the catalog, product status/summary, publication aggregate, minimum publishable set, or `noindex` posture.
- Do not approve catalog-level Walplay records, page SEO/share metadata, the base URL, or publication state.
- Do not present Live Demo, a Walday detail link while Walday is unpublished, or Walplay as available/deployed.
- Do not apply Masonry to Walday, change Walday's gallery, or redesign the approved lightbox.
- Do not describe the three flag-controlled Implemented features as a public disabled-by-default category; do not change their development feature flags.
- Do not redesign the page, gallery, lightbox, or diagram; only the strictly necessary model fields and behavior. The preview change is limited to the new required fields with `ecosystem: null` and `presentation: 'fit'`.
- Do not add a dependency or a new visual token.
- Do not create, regenerate, replace, crop, or reformat screenshots or generate new image variants.
- Do not present preview assets/content or fabricated captures as production evidence.
- Record Walplay stack/architecture verification as pending; do not substitute Walfolio's own versions.
- Capture real browser and manual accessibility evidence before release.

## Next Phase

`/speckit.tasks` will break this plan into implementation tasks. It is not run by this command.
