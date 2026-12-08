# Implementation Plan: Walday and Walplay Product Detail Consistency and Polish

**Branch**: `feat/011-product-detail-consistency` | **Date**: 2026-12-07 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/011-product-detail-consistency/spec.md`

## Summary

This is a presentation-only consistency pass over the two existing Wal product detail pages. It
delivers four deltas through the shared product-detail composition rather than per-product forks:

1. A reusable project link card replaces the current kind-tag-plus-button row on both pages.
2. Walday gains the approved Explore Wal Ecosystem copy and renders the existing ecosystem region.
3. Walday selects the already-approved Walplay width-fit, vertical-scroll, 100/200/300% zoom viewer
   by changing its data-driven gallery presentation from `fit` to `width-scroll-zoom`.
4. Walday gains the approved three-paragraph process introduction before its existing stages.

The implementation extends existing content records, presenters, and sections. It adds no
dependency, backend, token, publication change, gallery-layout change, or Walplay viewer change.
Both products remain `unpublished` and `noindex`.

## Technical Context

**Language/Version**: TypeScript 5.x (strict, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`) on React 19; Node.js 26 LTS pinned in `.nvmrc` for tooling (D-001).

**Primary Dependencies**: Existing React 19, React DOM 19, Vite 8, Tailwind CSS v4, Vitest 3, React Testing Library, axe-core. No dependency is added or replaced.

**Storage**: N/A. Content is authored in the repository; there is no backend, API, CMS, authentication, or database.

**Testing**: Vitest and React Testing Library component/contract tests, axe accessibility checks where applicable, plus manual keyboard, focus, touch, screen-reader, reduced-motion, and responsive verification.

**Target Platform**: Static web application, modern desktop and mobile browsers, verified at 375, 768, 1024, 1280, and 1440 px.

**Project Type**: Single React/Vite frontend using the repository's FSD-lite layers (`app`, `pages`, `features`, `shared`, `widgets`).

**Performance Goals**: No new JavaScript or network cost; preserved image dimensions and aspect ratios; no layout shift from card, paragraph, or viewer changes; viewer zoom remains a width/style change inside the existing dialog.

**Constraints**: Both products remain `unpublished` and `noindex`; English is canonical and Spanish must reach equivalent meaning; no demo card may render without a real approved destination; Walday and Walplay process stages, screenshots, gallery order, and Masonry composition remain unchanged; no new design tokens or arbitrary visual values.

**Scale/Scope**: Two product detail pages in two locales, four Walday screenshots, seven Walplay screenshots (one primary and six supporting), one shared detail composition, one shared lightbox, and one shared Project Links region.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Gate | Pre-design status | Evidence / notes |
| --- | --- | --- | --- |
| **I. Clean Code, Simplicity, and Maintainability** | Shared behavior over forks; no speculative abstractions | PASS | One shared card presentation, one existing ecosystem section, one existing viewer. No product-id branches are introduced in shared UI. |
| **II. Strict TypeScript and Type Safety** | No `any`, explicit public contracts, no unjustified assertions | PASS | New view fields and props are explicitly typed; approval narrowing reuses existing guards. No assertion or suppression is planned. |
| **III. Design Fidelity and Token Governance** | Semantic tokens only; no bypassing the design system | PASS | Card treatment uses existing `rounded-card`, `border-border-subtle`, `bg-(--surface-section-white)`, `shadow-small`, spacing, radius, and focus tokens. No token is added or changed. |
| **IV. FSD-Lite Architecture and Module Boundaries** | Downward imports only; shared primitives stay business-free | PASS | View models stay in `pages/product/model`; the card section stays in `pages/product/ui/sections`; only generic GitHub/external icons are added to `shared/ui/icons`. |
| **V. Component Design and Function Syntax** | Small, presentational components; typed props; arrow functions | PASS | The card is a presentational component driven by a resolved view. State remains in the existing gallery hook and page composition. |
| **VI. Accessibility as a Requirement** | Keyboard, names, focus, target size, reduced motion, WCAG 2.2 AA internal target | PASS | Primary label plus project context, `aria-describedby` description, one link per card, visible focus, 44 px target, aria-hidden decorative icons, native dialog behavior preserved. Manual verification remains required. |
| **VII. Internationalization Readiness** | All user-facing text externalized; English/Spanish parity | PASS | Every new label, description, introduction, and ecosystem copy resolves from `en.ts`/`es.ts`; Spanish leaves are added to the approved inventory; no component copy is hardcoded. |
| **VIII. Testing, Zero-Warning Policy, and Coverage** | Vitest/RTL, observable behavior, zero unexpected warnings | PASS | Existing contract/component tests are updated for the intentional amendments and new behavior tests are added. No coverage threshold is lowered. |
| **IX. Performance and Media Efficiency** | No unnecessary libraries; dimensions and aspect ratios preserved | PASS | Reuses the existing lightbox and image records. No new media, dependency, or loading behavior is introduced. |
| **X. SEO, Metadata, and Semantic Structure** | Semantic structure; publication and metadata unchanged | PASS | Headings stay H1/H2/H3 as before; `metadata`, canonical, `hreflang`, and `noindex` records are untouched. |
| **XI. Honest Content and Product-Status Accuracy** | Approved copy only; no invented demo, capability, or availability | PASS | New copy is the owner-approved text in spec §§8.2–8.4. The pending demo record stays unrenderable; no placeholder or "coming soon" card is added. |
| **XII. Static Architecture, Privacy, and Security** | No backend; safe external links; no secrets | PASS | External cards use `target="_blank"` with `rel="noopener noreferrer"`; only repository-authored content is used. |
| **XIII. Technology Stack and Dependency Governance** | Approved stack only; dependencies justified | PASS | No dependency, build tool, router, i18n library, or rendering change is proposed. |
| **XIV. Automated Quality Gates, Git Workflow, and Commit Convention** | Canonical script contract; no unauthorized commit | PASS | Implementation must pass `lint`, `format:check`, `typecheck`, `test`, and `build`. This plan creates no commit; the optional pre-plan commit hook was not executed. |
| **XV. Documentation, Decision Records, and Visual Validation** | Plans include Constitution Check; UI evidence is real; docs aligned | PASS | This plan includes the check. Evidence will be captured from the running implementation at the supported widths; content-document reconciliation remains a separate owner-authorized change (A-04). |

**Gate result**: PASS. No constitutional violation or exception requires `Complexity Tracking`.

Token status note: the card reuses existing documented card, surface, spacing, target, and focus
tokens. Their `Approx.` or `Proposed` design-system status is unchanged; this feature does not
promote them to `Verified`.

## Project Structure

### Documentation (this feature)

```text
specs/011-product-detail-consistency/
├── plan.md              # This file
├── research.md          # Phase 0 decisions
├── data-model.md        # Phase 1 view and content model
├── quickstart.md        # Phase 1 validation guide
├── contracts/
│   ├── project-link-card.contract.md
│   ├── product-detail-content.contract.md
│   ├── ecosystem-process.contract.md
│   └── lightbox-zoom.contract.md
└── tasks.md             # Generated later by /speckit.tasks
```

### Source Code (repository root)

```text
src/
├── pages/product/
│   ├── model/
│   │   ├── content.ts                    # Walday process intro/ecosystem/viewer mode; link card copy keys
│   │   ├── presenters.ts                 # Project link card view resolution; paragraph-safe copy
│   │   ├── paragraphs.ts                 # Blank-line paragraph splitter for intro/ecosystem copy
│   │   ├── paragraphs.test.ts            # Split/trim/empty-block unit coverage
│   │   └── pageView.ts                   # Passes project context and resolved card views to the page
│   └── ui/
│       ├── ProductPage.tsx               # Unchanged composition; consumes resolved views
│       ├── ProductPage.test.tsx          # Intentional update: card link name/href
│       └── sections/
│           ├── ProductLinks.tsx          # Renders the shared card grid; heading/position unchanged
│           ├── ProductLinks.test.tsx     # Intentional update: card grid and preview example card
│           ├── ProductLinkCard.tsx       # New presentational card; one link per destination
│           ├── ProductProcess.tsx        # Renders multi-paragraph introduction before stages
│           ├── ProductProcess.test.tsx   # Intentional update: paragraph wrapper and blocks
│           ├── ProductSiblingNav.tsx     # Ecosystem copy; optional published-sibling link only
│           └── ProductSiblingNav.test.tsx # Intentional update: paragraph blocks and copy-only state
├── shared/
│   ├── i18n/
│   │   ├── en.ts                         # New English link-card, Walday process, ecosystem keys
│   │   └── es.ts                         # Equivalent Spanish keys and approved inventory entries
│   └── ui/
│       └── icons.tsx                     # Inline GitHub mark and external-link indicator
├── preview/model/previewProductPage.ts   # Keeps preview example rows compiling against the card view
├── preview/PreviewProductPage.test.tsx   # Intentional update: preview example card hook
├── features/product-gallery/
│   ├── ui/ImageLightbox.tsx              # Reused unchanged for Walday zoom parity
│   ├── ui/ProductGallery.tsx             # Reused unchanged; mode comes from the gallery view
│   └── ui/ProductGallery.test.tsx        # Regression: fit mode stays fitted
└── test/
    ├── fixtures/                         # Updated typed fixtures for link descriptions and copy
    ├── production-gating.contract.test.tsx # Intentional update: card label replaces link-kind text
    ├── navigation-links.contract.test.tsx  # Intentional update: copy-only ecosystem and sibling gating
    ├── target-size.contract.test.ts        # Intentional update: ProductLinkCard target coverage
    ├── walday-content.contract.test.tsx   # Walday process/ecosystem assertions
    ├── walday-gallery.contract.test.tsx  # Intentional update: fitted-only expectation becomes zoom parity
    ├── walday-links.contract.test.ts     # Intentional update: GitHub card and description
    ├── walplay-gallery.contract.test.tsx # Regression: Walplay zoom/Masonry unchanged
    ├── walplay-links-publication.contract.test.ts
    └── accessibility.test.tsx            # Walday open-zoom dialog axe coverage
```

**Structure Decision**: Keep the existing single-page composition and shared viewer. Add one
presentational section component rather than a product-specific fork, and drive all differences
from approved content records. No `frontend/` or `backend/` directory is introduced.

## Implementation Approach

### 1. Content and localization

- Add approved English/Spanish message keys for the GitHub card label and description, the demo
  card label and description (dormant until a real demo exists), the Walday process introduction,
  and the Walday ecosystem copy.
- Add optional `cardLabelKey` and `descriptionKey` to `ProjectLink`; set them on the approved
  source link and the pending demo link. Keep the existing `labelKey` kind labels intact for
  process artifact links and generic platform use.
- Set Walday `processIntro` and `ecosystem` to approved copies and `galleryPresentation` to
  `width-scroll-zoom`. Walplay content stays byte-for-byte unchanged.
- Extend `approvedSpanishStructuralKeys`; the translation-inventory fallback snapshot must not
  gain any new fallback keys.

### 2. Link card view model and component

- Extend the resolved link view with `cardLabel`, `description`, `icon`, `accessible context`,
  and the existing safe-link flags. Resolution still filters on approval, non-empty destination,
  and verification date; pending demo records never render.
- Add `GitHubIcon` and `ExternalLinkIcon` as decorative inline SVGs with the existing 24×24
  conventions.
- Add `ProductLinkCard` with one full-card link, a visible primary label and description, and an
  accessible name composed from the localized label, project, and new-context wording. The visible
  description is referenced with `aria-describedby`; icons and the external-link indicator are
  `aria-hidden`.
- Replace the kind-tag-plus-button rows in `ProductLinks` with a responsive one-column/two-column
  card grid. Keep `#links`, the section heading, and its position. Preview example rows render a
  dashed non-link card with no invented destination. The retained `kindLabel` remains available for
  process artifact links and is not rendered inside the card.

### 3. Process introduction and ecosystem region

- Replace the current single `<p data-process-intro="true">` with a wrapper carrying
  `data-process-intro="true"`; render one `<p>` per approved paragraph before the ordered stage
  list. Walplay's strings and stages stay unchanged; Walday's approved three paragraphs render as
  three paragraphs.
- Reuse the same paragraph treatment for ecosystem copy so Walday's approved multi-paragraph text
  reads correctly; text values remain unchanged for Walplay.
- Keep `ProductSiblingNav` gated by resolved copy or a published sibling. The copy-only state is
  the expected current state; no self-link and no unpublished destination is rendered.

### 4. Viewer parity

- Change only Walday's `galleryPresentation` data flag. The shared `ImageLightbox` already
  implements width-fit, internal scroll, 100/200/300% zoom, return-to-fit, keyboard scrolling,
  focus containment, background-scroll lock/restore, and zoom reset.
- Do not alter `ImageLightbox`, `ProductGallery`, gallery order, Walplay's presentation, or the
  Masonry composition.

### 5. Tests and validation

- Update the intentionally amended contracts: Walday fitted-only viewer expectation, link labels
  from "Source code" to "GitHub" where the card is asserted, and the new Walday process/ecosystem
  presence. Include the page-level `ProductPage`, `production-gating`, `navigation-links`,
  `target-size`, and `PreviewProductPage` contracts that assert the old kind label, the absent-copy
  sibling state, or the preview example hook.
- Add contract tests for card anatomy, accessible name/description, one-link-per-card, safe new
  tab, demo omission, self-link exclusion, locale parity, process paragraph order, and zoom parity.
- Run the canonical checks and perform manual keyboard, focus, touch, reduced-motion, screen-reader,
  and responsive validation. Capture real implementation evidence at the supported widths.

## Constitution Check (Post-Design)

Re-evaluated after the Phase 0/Phase 1 artifacts:

| Principle | Post-design status | Evidence |
| --- | --- | --- |
| I. Clean Code, Simplicity, Maintainability | PASS | The four deltas reuse existing sections and one shared card/view model; no fork is introduced. |
| II. Strict TypeScript and Type Safety | PASS | The data model defines explicit fields and approval-gated narrowing; no `any` or assertion is planned. |
| III. Design Fidelity and Token Governance | PASS | Contract files restrict the card to existing semantic tokens; no new token or arbitrary value appears in the design. |
| IV. FSD-Lite Architecture and Module Boundaries | PASS | Model, section, shared icon, and test paths respect layer direction. |
| V. Component Design and Function Syntax | PASS | `ProductLinkCard` is presentational and receives a resolved view; no data fetching or business rule moves into UI. |
| VI. Accessibility as a Requirement | PASS | Card and dialog contracts specify names, descriptions, focus, target size, and reduced motion; manual checks remain required. |
| VII. Internationalization Readiness | PASS | Content contract enumerates every new key in both locales and forbids hardcoded strings. |
| VIII. Testing, Zero-Warning Policy, and Coverage | PASS | Contracts and quickstart enumerate observable behavior tests; no threshold is lowered. |
| IX. Performance and Media Efficiency | PASS | No dependency or media change; existing dimensions and lazy loading are preserved. |
| X. SEO, Metadata, and Semantic Structure | PASS | Content and publication contract preserves metadata, robots, and heading structure. |
| XI. Honest Content and Product-Status Accuracy | PASS | Only approved copy is added; demo gating and publication posture are explicitly preserved. |
| XII. Static Architecture, Privacy, and Security | PASS | Link contract requires `noopener noreferrer`; no backend or external service is introduced. |
| XIII. Technology Stack and Dependency Governance | PASS | No dependency or tooling change appears in any artifact. |
| XIV. Automated Quality Gates, Git Workflow, and Commit Convention | PASS | Quickstart uses the canonical scripts; no commit or push is authorized by this plan. |
| XV. Documentation, Decision Records, and Visual Validation | PASS | Research records decisions and alternatives; quickstart requires real evidence and documents unavailable checks. |

**Post-design gate result**: PASS.

## Complexity Tracking

No violations. No additional projects, abstractions, dependencies, or tokens are introduced.
