# Implementation Plan: Wal Product Detail Visual Refinement

**Branch**: `feat/008-wal-product-detail-visual-refinement` | **Date**: 2026-12-04 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/008-wal-product-detail-visual-refinement/spec.md`

## Summary

Refine the existing Walday and Walplay product detail pages without rebuilding the shared page foundation. The implementation adds an editorial introduction composition, preserves the current Overview composition, replaces the duplicated gallery/carousel with one unified asymmetric gallery and a refined native-dialog lightbox, renames Features to Features & Capabilities with an adaptive card layout, restructures Technical Implementation into two balanced Technology/Architecture columns (stacked with Technology first on mobile) with a dependency-layered React/CSS diagram, converts the process cards into an ordered editorial sequence, adds descriptive project-link labels, and gives the sibling action bidirectional "Explore …" labels.

The work is a delta over Specs 003 and 007. It reuses the existing `ProductPage` composition, `SectionShell`, `SectionHeader`, `CapabilityCard`, `StatusTag`, `ButtonLink`, gallery view model, `useImageDialog`, and preview isolation. It adds only optional data-model fields and backward-compatible resolver/presenter behavior. No route, URL pair, prerender entry, metadata strategy, publication gate, Home Page behavior, or case-study page changes.

No new dependency is added. Gallery controls use inline SVG with Lucide-style geometry. The architecture diagram uses React, CSS, and existing design tokens. Development Review Mode remains a separate preview graph; production continues to fail closed on unapproved content.

Content and assets remain owner dependencies: real editorial copy, screenshots, technology and architecture facts, process evidence, links, status, metadata, base URL, and production Spanish. The plan defines how the refined presentation behaves when those inputs exist, not invented product facts.

## Technical Context

**Language/Version**: TypeScript 5.x with strict flags (`strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`), React 19, Node.js 26 LTS (D-001, `.nvmrc` `26`).

**Primary Dependencies**: Existing only — runtime `react`, `react-dom`; dev tooling Vite 8, Tailwind CSS v4, Vitest 3, React Testing Library, axe-core, ESLint, Prettier. **No runtime dependency is added.** No `lucide-react`, icon library, diagram library, gallery library, carousel library, router, i18n library, or SSG tool.

**Storage**: No new storage. The URL remains authoritative for locale. Existing non-authoritative preference behavior, if any, does not override the URL. Content remains repository-authored TypeScript and assets.

**Testing**: Vitest, React Testing Library, jsdom, `axe-core` through the existing `runAxe` helper, the existing native-dialog test shim, explicit focus assertions, and the existing console/unhandled-rejection guard. Extend existing component, page, responsive, a11y, preview-isolation, and contract tests rather than introducing a new test framework.

**Target Platform**: Static bilingual React/Vite build with build-time prerendering, hydrated on the client. Supported validation widths: 375, 768, 1024, 1280, and 1440 px. Product-page and refined compositions remain owner-approved Proposed adaptations; no Verified reference design exists.

**Project Type**: Single static frontend application at the repository root (no `frontend/`/`backend/` directories).

**Performance Goals**: No numeric budget is approved. Preserve route-level code splitting, existing token-driven CSS, no new runtime dependency, no oversized gallery originals, primary image prioritized as the likely LCP candidate, secondary images lazy-loaded, declared dimensions/aspect ratios, and no fixed heights that clip content. The lightbox renders only the active enlarged image and uses the existing native dialog.

**Constraints**:
- Reuse the existing shared page foundation; do not rebuild `ProductPage` or fork a product-specific layout.
- Preserve route, URL pair, prerender, metadata, canonical/`hreflang`, publication, and preview-isolation behavior.
- Four screenshots are a preferred composition, not a new publication minimum. AM-04's one-real-approved-screenshot minimum remains.
- No duplicate carousel on these two pages; preserve generic `GallerySequence` for future use.
- No production content invention; missing optional content is omitted.
- No new design token or arbitrary visual value; use documented tokens and the approved Proposed composition.
- Native `<dialog>` supplies modal semantics, focus containment, Escape, and top-layer behavior. Do not add a manual focus trap or unconditional Esc handler. Arrow-key handling is scoped to the open viewer.
- The viewer is sized to the dynamic viewport height minus a small token-driven gap, leaving equal space above and below, and never scrolls internally. The header and optional caption stay natural-height; the bounded image area absorbs the remaining height and the active image scales with `object-contain` and its media radius. Previous/next overlay the image area at the sides, vertically centered, so they do not reduce image width; close stays in the header.
- Icon-only controls must have accessible names, visible focus, 44 px minimum targets, disabled boundaries, and sufficient contrast.
- The architecture diagram must have an accessible text equivalent; no diagram library.
- Technical Implementation uses two balanced columns from `md` upward, with Technology left and Architecture right, and stacks with Technology first below `md`. A single block renders full width instead of leaving an empty column.
- Technology uses concise category labels and a restrained text list; individual technologies are not badge pills.
- The diagram groups nodes into dependency layers derived from real edges and draws directional, labeled connectors only for real edges. Cycles fall back to one readable layer; no decorative arrows or invented layers.
- No Walday/Walplay application source exists in this repository. Architecture facts remain owner-supplied; preview diagrams stay review-only and production omits the diagram/section until approved evidence exists.

**Scale/Scope**: Two product pages in two locales, one shared refined introduction composition, one unified gallery and refined lightbox, one adaptive Features composition, one Technology/Architecture composition with two product-specific diagram datasets, one process sequence, one link-label refinement, one sibling-label refinement, optional content-model additions, preview content updates, and updated tests/contracts. No new routes, no third product, no Walfolio detail page, no Home Page redesign.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-checked after Phase 1 design.*

| Principle | Gate | Status |
| --- | --- | --- |
| **I. Clean Code, Simplicity, and Maintainability** | Small responsibilities; no speculative abstraction; reuse existing components and models. | **PASS** — optional fields and resolver changes only; one gallery composition path; no new page architecture. |
| **II. Strict TypeScript and Type Safety** | Strict flags, no `any`, explicit contracts, safe optional fields. | **PASS** — optional model additions are typed; existing discriminated unions remain; no unsafe casts planned. |
| **III. Design Fidelity and Token Governance** | Reuse tokens; Proposed composition remains Proposed; no arbitrary values. | **PASS with validation** — no new token; asymmetric gallery, intro blocks, diagram, and process sequence are approved Proposed adaptations and require visual validation. |
| **IV. FSD-Lite Architecture and Module Boundaries** | `app`/`pages`/`features`/`shared`; downward imports; public slice APIs. | **PASS** — refinement stays in `pages/product`, `features/product-gallery`, `shared/ui`, `shared/i18n`, and `preview`; no new layer. |
| **V. Component Design and Function Syntax** | Small presentational components; explicit props; composition over configuration. | **PASS** — section components receive resolved views; model logic stays in presenters/resolvers; no config-heavy mega-component. |
| **VI. Accessibility as a Requirement** | Semantic HTML, one H1, keyboard, focus, targets, reduced motion, meaningful names. | **PASS** — native dialog, inline SVG decorative icons, named controls, visible focus, 44 px targets, text alternative for diagram, manual verification. |
| **VII. Internationalization Readiness** | Externalized text; English/Spanish parity; no hardcoded visible copy. | **PASS** — new labels resolve through existing catalogs and preview overrides; production Spanish remains owner-approved; fallback is safeguard only. |
| **VIII. Testing, Zero-Warning, Coverage** | Behavior tests; console guard; thresholds unchanged. | **PASS** — extend existing tests; no new framework; coverage thresholds unchanged. jsdom layout limits remain documented. |
| **IX. Performance and Media Efficiency** | Minimal deps; dimensions; lazy loading; responsive sources. | **PASS** — no dependency; primary image priority, lazy secondary images, existing `srcSet`/`sizes` support, no fixed heights. |
| **X. SEO, Metadata, Semantic Structure** | Accurate metadata; rendering/indexability; language alternates unchanged. | **PASS** — no route, canonical, `hreflang`, or metadata change; existing prerender remains; pages stay `noindex` while unpublished. |
| **XI. Honest Content and Product-Status Accuracy** | No invented claims; preview marked; production real. | **PASS** — optional content fields; preview provisional; production omits missing content; no new claims. |
| **XII. Static Architecture, Privacy, Security** | No backend/CMS/auth/analytics; safe links; no sensitive data. | **PASS** — static build; existing safe external links; diagram and screenshots must exclude private data. |
| **XIII. Technology Stack and Dependency Governance** | Approved stack only; justify dependencies. | **PASS** — React/TS/Vite/Tailwind only; inline SVG and CSS; no dependency. |
| **XIV. Automated Quality Gates and Git Workflow** | Canonical scripts; no bypass. | **PASS** — scripts unchanged; plan creates no commit, push, or PR. |
| **XV. Documentation, Decisions, Visual Validation** | ADR when durable; real visual evidence; deviations documented. | **PASS with prerequisite** — no new ADR expected for this presentation delta; real browser captures and manual accessibility evidence required before release. |

**Gate result**: No unresolved constitutional conflict. No Complexity Tracking entry is required.

## Project Structure

### Documentation (this feature)

```text
specs/008-wal-product-detail-visual-refinement/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   ├── product-page-refinement.md
│   ├── gallery-lightbox-refinement.md
│   ├── architecture-diagram.md
│   └── data-model-compatibility.md
├── checklists/
│   └── requirements.md
└── tasks.md             # Created by /speckit.tasks, not by this plan
```

### Source Code (repository root)

```text
src/
├── app/
│   └── styles/                       # Existing tokens and global CSS only
├── entities/
│   └── product/                      # Existing product identity/publication source
├── features/
│   └── product-gallery/
│       ├── model/
│       │   ├── gallery.ts             # Composition/dedup/order helpers
│       │   └── useImageDialog.ts      # Native dialog state/focus
│       └── ui/
│           ├── ProductGallery.tsx     # Single unified gallery composition
│           ├── ImageLightbox.tsx      # Icon controls, position, keyboard
│           └── labels.ts              # Gallery/lightbox labels
├── pages/
│   └── product/
│       ├── model/
│       │   ├── content.ts             # Optional editorial/diagram/category/link fields
│       │   ├── presenters.ts          # Resolve approved/preview views
│       │   ├── pageView.ts            # Resolved page view additions
│       │   ├── architectureLayout.ts  # Derive dependency layers/connectors from real edges
│       │   └── publication.ts         # Unchanged minimum gates
│       └── ui/
│           ├── ProductPage.tsx        # Existing composition, no rebuild
│           └── sections/
│               ├── ProductHero.tsx    # Editorial introduction + back arrow
│               ├── ProductOverview.tsx
│               ├── ProductFeatures.tsx
│               ├── ProductTechnical.tsx
│               ├── ArchitectureDiagram.tsx # Optional accessible HTML/CSS diagram
│               ├── ProductProcess.tsx
│               ├── ProductLinks.tsx
│               └── ProductSiblingNav.tsx
├── preview/
│   ├── assets/                        # Existing provisional product images
│   ├── model/                         # Preview content and resolver
│   └── ui/                            # Preview page composition
├── shared/
│   ├── i18n/                          # EN/ES catalogs and message resolution
│   └── ui/                            # SectionShell, SectionHeader, StatusTag, ButtonLink, etc.
├── test/                              # Existing fixtures and contract tests
└── widgets/
    └── site-chrome/                   # Shared header/footer
```

**Structure Decision**: Single static Vite application at the repository root, using the existing FSD-lite layers. The refinement stays inside the existing `pages/product` composition, the `features/product-gallery` interaction slice, existing shared primitives, the preview graph, and the i18n catalogs. No new architectural layer, route, build target, or feature slice is introduced.

## Complexity Tracking

No constitutional violations or justified exceptions are required.

## Phase 0: Research

Research is documented in [`research.md`](./research.md). The main decisions are:

1. Use the existing CSS Grid and responsive layout tokens for the asymmetric gallery, not a new gallery component.
2. Keep the native `<dialog>` lightbox and add only scoped keyboard handling, scroll containment, and visual refinements.
3. Use inline SVG paths for the back arrow, chevrons, and close icon; do not add Lucide or another icon package.
4. Use an optional typed architecture-diagram record rendered as accessible HTML/CSS, not a diagram library.
5. Add optional, additive content-model fields for editorial description, technology categories, and descriptive project-link labels.
6. Preserve conditional region omission and publication gates; four screenshots are not a publication minimum.
7. Keep the generic `GallerySequence` type/component but do not resolve a sequence for Walday or Walplay.
8. Update existing contract tests rather than replacing the test strategy.

## Phase 1: Design and Contracts

Phase 1 outputs:

- [`data-model.md`](./data-model.md) — additive model changes, resolved views, validation, compatibility, and gallery composition rules.
- [`contracts/product-page-refinement.md`](./contracts/product-page-refinement.md) — introduction, Overview, Features, process, links, sibling, preview/production behavior.
- [`contracts/gallery-lightbox-refinement.md`](./contracts/gallery-lightbox-refinement.md) — unified gallery, four/fewer composition, icon controls, keyboard, focus, scroll containment, alt text.
- [`contracts/architecture-diagram.md`](./contracts/architecture-diagram.md) — diagram model, responsive/accessible rendering, production evidence rules.
- [`contracts/data-model-compatibility.md`](./contracts/data-model-compatibility.md) — optional fields, fallbacks, preserved consumers, migration rules.
- [`quickstart.md`](./quickstart.md) — runnable and manual validation scenarios.

### Post-design Constitution re-evaluation

| Principle | Post-design result |
| --- | --- |
| I, II, IV, V | **PASS** — additive typed fields, existing layers, small section components, no speculative service layer. |
| III, XV | **PASS with validation** — no token changes; refined composition remains Proposed; visual evidence required. |
| VI, VII | **PASS** — native dialog, accessible SVG/icons, text alternative for diagram, new labels in both catalogs, manual keyboard/focus checks. |
| VIII, IX, XIII, XIV | **PASS** — existing test/tooling/dependency stack; no new dependency; no gate changes; no commit or CI change in this plan. |
| X, XI, XII | **PASS** — routes/metadata unchanged; preview/production separation; no invented content or sensitive data. |

## Implementation Boundaries

- Do not modify Specs 003 or 007.
- Do not change the Home Page, Wal Ecosystem cards, Walfolio case study, routes, URL pairs, prerender, canonical, `hreflang`, or metadata strategy.
- Do not change the publication aggregate, minimum publishable set, availability vocabulary, or preview isolation.
- Do not render Technical Challenge on these pages; retain the type/contract for compatibility.
- Do not remove generic `GallerySequence`; simply do not supply it for these pages.
- Do not present provisional preview content, links, screenshots, or diagrams as production evidence.
- Do not add a dependency or a new visual token.
- Capture real visual and manual accessibility evidence before release.

## Next Phase

`/speckit.tasks` will break this plan into implementation tasks. It is not run by this command.
