# Implementation Plan: Public Live Demo Links and Availability Status

**Branch**: `feat/022-live-demo-links` | **Date**: 2026-12-15 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `specs/022-live-demo-links/spec.md`

## Summary

Publish the owner-approved live demo links for Walplay (`https://walplay.waldir04.workers.dev/`)
and Walday (`https://walday.waldir04.workers.dev/`), record the approval in a new decision record
D-025, and move both products from **Functional prototype / Prototipo funcional** to **Available /
Disponible** in the shared product catalog.

The implementation reuses the existing `ProjectLink` record, `ProductLinkCard` and `ProductLinks`
components without layout, styling, or token change; the only post-implementation owner-approved
adjustment is an inline `GlobeIcon` destination icon for demo links in the existing icon slot. The demo entries already exist as pending records in
`src/pages/product/model/content.ts`; they are approved with the exact destinations, verification
date `2026-12-15`, and approval reference `D-025`. The catalog `statusKey` changes to the existing
approved `ecosystem.availability.available` translation key. All labels and descriptions already
exist in both i18n catalogues and require no copy changes.

The work also adds the D-025 decision record, updates the three product content documents to remove
pending-demo and functional-prototype guidance, updates stale assertions/contract tests, and adds
one consolidated live-demo/status contract test. No dependency, component, token, route, metadata,
SEO, prerender, framework, or deployment change is introduced.

## Technical Context

**Language/Version**: TypeScript 5 (strict, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`),
React 19, Node.js 26 LTS (D-001).

**Primary Dependencies**: Existing stack only — React, Vite, Tailwind CSS v4, Vitest, React Testing
Library, jsdom, axe-core. No new runtime or development dependency.

**Storage**: Repository-authored TypeScript records, i18n catalogues, and Markdown content/decision
documents. No database, CMS, API, or runtime content service.

**Testing**: Vitest + React Testing Library contract tests over `ProductPage`, `App` Home, and
resolvers; jsdom DOM assertions for link order, destinations, accessible names, descriptions,
new-context attributes and absence on Home/footer; existing accessibility, routing, prerender, SEO,
responsive, motion, gallery, and publication suites remain green.

**Target Platform**: Static bilingual portfolio build, prerendered to HTML and served as static
assets; evergreen browsers under the existing support policy.

**Project Type**: Static bilingual personal portfolio web application (FSD-Lite React/TypeScript).

**Performance Goals**: No runtime behavior change beyond rendering one additional static anchor per
product detail page. No new dependency, request, asset, layout shift, or client computation.

**Constraints**:

- Live Demo URLs must be byte-identical in English and Spanish; no locale parameter or localized
  path may be appended.
- Walplay and Walday each use only their own approved demo destination.
- Existing GitHub link records, destinations, labels, approval references, and verification dates
  must remain unchanged.
- Existing i18n keys for availability and demo card copy are reused unchanged:
  `ecosystem.availability.available`, `product.linkCards.demo.label`,
  `product.linkCards.demo.description`, `common.externalNewContext`.
- No new visual pattern, token, component, route, metadata, canonical, `hreflang`, sitemap or
  prerender target.
- `docs/product-overview.md`, `docs/design/*`, and `.specify/memory/constitution.md` are not
  modified.
- Zero unexpected warnings; no `any`, assertion, or compiler suppression.

**Scale/Scope**: 2 products × 2 locales; 4 product detail page/locale surfaces and 2 Home
locales; 2 project link records approved; 1 new ADR; 3 content documents updated; 0 new routes,
components, tokens or dependencies.

## Constitution Check

*GATE: evaluated before Phase 0 and re-evaluated after Phase 1 design.*

| Principle | Check | Result |
| --- | --- | --- |
| I. Clean Code, Simplicity, and Maintainability | Reuses existing `ProductLink`, `ProductLinkCard`, `ProductLinks`, shared inline icon set, and catalog; no new layer or abstraction; data records, one owner-approved icon branch, and documentation. | PASS |
| II. Strict TypeScript and Type Safety | Approved link records keep the existing typed `ProjectLink` shape; no `any`, assertion, or suppression. | PASS |
| III. Design Fidelity and Token Governance | Demo cards use the existing approved card pattern, layout, styling, and tokens; the owner-approved `GlobeIcon` follows the existing inline icon set with no token change. | PASS |
| IV. FSD-Lite Architecture and Module Boundaries | Changes remain in `entities/product` (status source) and `pages/product/model` (link content); no layer boundary or upward import changes. | PASS |
| V. Component Design and Function Syntax | Presentational components retain existing layout; `ProductLinkCard` adds only the owner-approved `GlobeIcon` destination branch; link resolution remains in pure presenters; arrow functions retained. | PASS |
| VI. Accessibility as a Requirement | Existing accessible name, `aria-describedby` description association, keyboard-native link, focus outline, target size, and new-context announcement are preserved and covered by contract tests; no public conformance claim. | PASS |
| VII. Internationalization Readiness | Reuses complete approved English and Spanish keys; both locales use the same product URL without locale parameters; full parity preserved. | PASS |
| VIII. Testing, Zero-Warning Policy, and Coverage | Contract tests cover status consistency, two-card order, exact destinations, localized labels/accessible names, keyboard/external behavior, absence outside detail pages, and updated content/decision records; thresholds unchanged. | PASS |
| IX. Performance and Media Efficiency | No new dependency, asset, or client computation; one static link per detail page. | PASS |
| X. SEO, Metadata, and Semantic Structure | No metadata, canonical, `hreflang`, sitemap, route, or prerender target change; existing SEO contracts re-run unchanged. | PASS |
| XI. Honest Content and Product-Status Accuracy | Status becomes the owner-approved Available label under D-025/D-012; "Available" claims only public accessibility; planned capabilities remain distinguished and no completeness/production claim is added. | PASS |
| XII. Static Architecture, Privacy, and Security | External links retain `target="_blank"` and `rel="noopener noreferrer"`; static content only; no backend, tracking, secret, or unsanitized injection. | PASS |
| XIII. Technology Stack and Dependency Governance | No dependency, rendering, router, i18n, or tooling change; approved stack only. | PASS |
| XIV. Automated Quality Gates, Git Workflow, and Commit Convention | `lint`, `format:check`, `typecheck`, `test`, `build` remain canonical; no automatic commit or push. | PASS |
| XV. Documentation, Decision Records, and Visual Validation | New ADR D-025 records the owner approval and supersession of D-018 clauses; content documents updated; the owner-approved `GlobeIcon` uses the existing shared icon pattern with visual regression validation. | PASS |

**Pre-design gate**: PASS. No violation requires Complexity Tracking.

**Post-design gate**: PASS after Phase 1. The design is record, content, decision, and test updates
only. No open clarification blocks implementation; the only external assumption is that the two
owner-provided URLs remain the definitive destinations and were verified on 2026-12-15.

## Project Structure

### Documentation (this feature)

```text
specs/022-live-demo-links/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   ├── product-status.md
│   ├── live-demo-links.md
│   └── content-and-decision-records.md
└── tasks.md             # created by /speckit.tasks
```

### Source Code (repository root)

```text
src/
├── entities/product/model/
│   ├── catalog.ts                      # statusKey -> available; approval ref D-025
│   └── catalog.test.ts                 # update status/approval assertions
├── pages/product/model/
│   ├── content.ts                      # approve walday/walplay demo links (href, verified, D-025)
│   ├── presenters.ts                   # demo links resolve to the owner-approved 'globe' icon
│   └── presenters.test.ts              # assert demo link icon resolution
├── pages/product/ui/sections/
│   ├── ProductLinkCard.tsx             # demo destination icon -> GlobeIcon (owner-approved)
│   ├── ProductLinks.tsx                # unchanged
│   └── ProductLinks.test.tsx           # unchanged fixtures; confirm still green
├── shared/ui/
│   └── icons.tsx                       # add inline GlobeIcon to the existing icon set
├── pages/home/ui/sections/
│   └── EcosystemSection.test.tsx       # fixture-local; verify no stale production assertion
├── preview/model/
│   └── previewProductContent.ts        # update review-fixture status literal (EN/ES) if needed
└── test/
    ├── project-link-card.contract.test.tsx        # two ordered cards, demo labels/URLs
    ├── walday-links.contract.test.ts              # update demo assertions
    ├── walplay-links-publication.contract.test.ts # update status/demo assertions
    ├── ecosystem.contract.test.tsx                # Available/Disponible everywhere
    ├── walday-content.contract.test.tsx           # update demo/status assertions
    ├── walday-production-gating.contract.test.tsx # remove stale "no demo/Available" expectations
    ├── live-demo-links.contract.test.tsx          # NEW consolidated FR-020 contract
    └── (existing routing/prerender/SEO/a11y/motion/gallery/publication tests unchanged)

docs/
├── decisions/
│   └── D-025-live-demo-links-and-availability-status.md   # NEW owner decision record
└── content/
    ├── walday-content-v1.md
    ├── walplay-content-en-v1.md
    └── walplay-content-es-v1.md
```

**Structure Decision**: The application stays at the repository root with the existing FSD-Lite
layout. The shared product catalog remains the single source for availability status; the product
detail content module remains the single source for project links; presenters and components are
reused with only the owner-approved `GlobeIcon` destination branch for demo links (`ProductLinks`
unchanged). Documentation changes live exclusively under `docs/decisions/` and `docs/content/`.

## Complexity Tracking

No violations. This section is intentionally empty.
