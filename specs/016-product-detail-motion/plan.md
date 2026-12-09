# Implementation Plan: Product Detail Motion and Visual Polish for Walday and Walplay

**Branch**: `feat/016-product-detail-motion` | **Date**: 2026-12-09 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/016-product-detail-motion/spec.md`

## Summary

Add restrained, product-shaped entrance choreography to the two product detail pages on top of the
shared motion system delivered by spec 015. No new dependency is added: the existing `motion`
runtime and the `src/features/section-motion/` feature are extended and reused. The product hero
becomes the second approved mount-time sequence (max four groups; portrait fade/scale only), the
gallery grid gains one 016-owned visibility boundary plus a capped item stagger and pointer-only
hover lift, Features/Technical/Process gain parent-orchestrated item staggers inside their existing
015 boundaries, architecture nodes stagger without connector drawing, and the gallery lightbox gets
a CSS-only opacity fade-in with immediate native close. Overview, links, and sibling navigation keep
their 015 section entrance and receive no new motion.

The only shared-contract changes are additive and explicitly recorded: a fade/translate-only item
variant (no per-item scale), item orchestration inside an existing 015 boundary, the gallery as a
016-owned boundary and section key, and the hero slot-sequence generalization. No new tokens, no
new observer pattern, no second section fade, no product-identifier branch. The 015 contract tests
that assert a motion-free product hero/gallery are amended to the refined 016 contract rather than
deleted, and new contract tests cover effects, caps, once-only behavior, reduced motion, print,
no-JS, locale parity, and observer cleanup.

### Resolved plan-level interpretations

- **Lightbox close fade (FR-024 vs FR-026/FR-027)**: A visible exit fade requires keeping the
  native dialog open after the close command, which delays dialog dismissal and focus return. FR-026
  preserves native close/focus behavior and FR-027 forbids delaying opening or closing, so the plan
  implements the opacity fade on **open only** and closes immediately. Image-change fade is optional
  under FR-025 and is omitted to avoid remounting the scroll/zoom region. This resolution is
  recorded in the 016 contract and flagged for owner acceptance.
- **Product hero "actions" group**: The product hero has no action button group; its only action is
  the back link. Hero groups are mapped to present content in visual order: back link (0), title and
  status (1), description plus challenge/audience metadata (2), portrait (3, fade/scale only).
  Indices collapse when a group is absent so no empty stagger step is created.
- **Architecture nodes**: Stagger is applied to presentation-only wrappers inside each `<li>`, so
  list semantics, node counts, sibling parentage, and the accessible text equivalent stay unchanged.

## Technical Context

**Language/Version**: TypeScript 5.x strict (`strict`, `noUncheckedIndexedAccess`,
`exactOptionalPropertyTypes`) with React 19; Node.js 26 LTS for tooling (D-001).

**Primary Dependencies**: Existing React 19, React DOM 19, Vite 8, Tailwind CSS v4, Vitest 3,
React Testing Library, axe-core, and the already-approved Motion for React 15 (`motion/react`,
approved by spec 014/015). No new runtime dependency (FR-003).

**Storage**: N/A. Motion state is in-memory per document visit. No storage, URL state, backend,
analytics, or cross-tab state (FR-002/FR-008).

**Testing**: Vitest + jsdom + React Testing Library. Existing controllable
`IntersectionObserver` (`src/test/intersectionObserver.ts`) and `matchMedia` doubles drive trigger,
once-only, cleanup, and reduced-motion cases. axe-core covers both products, both locales, default
and reduced motion. SSR is asserted through `renderPageForPath`. Source-contract tests keep
`motion/react` confined to `src/features/section-motion/` and product sections on the public API.

**Target Platform**: Static, build-time-prerendered React/Vite multi-page site for the existing
supported desktop and mobile browser set; English and Spanish URL pairs hydrated by the client
entry.

**Project Type**: Single React/Vite frontend using the repository FSD-lite layers (`app`, `pages`,
`features`, `shared`, `widgets`, `entities`) at the repository root.

**Performance Goals**: Only `opacity` and `transform` animate. One visibility trigger and one
boundary per region; hero has zero observers; gallery adds exactly one; item motion owns no
observer. Observations released after the first reveal. No scroll/resize/orientation listeners and
no motion timers. Zero layout shift attributable to motion and no bitmap transform on gallery
images. Production gzip delta measured per product entry with shared and page-specific chunks
separated; no budget claimed (FR-049/FR-050).

**Constraints**: No new animation library, backend, CMS, auth, analytics, page/view transition,
scroll-linked animation, parallax, blur/filter, 3D, connector drawing, dual-layer crossfade,
directional slide, backdrop animation, or custom lightbox focus/Escape logic. Reduced motion,
prerendered/no-JS, and print show the final visible state immediately with no initial hidden style
in server output. EN/ES behavior identical with no product-identifier branching.

**Scale/Scope**: Walday and Walplay (EN/ES); 7 in-scope regions per product; 5 validation widths
(375, 768, 1024, 1280, 1440 px); 4 effect types, 3 used (entrance, item fade/translate, restricted
fade/scale, hover lift).

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Gate | Status |
| --- | --- | --- |
| I. Clean Code, Simplicity, and Maintainability | Extends one existing feature with a small pure model and thin UI; adds one item variant and one slot sequence; no duplicated reveal system, no speculative abstraction. | PASS |
| II. Strict TypeScript and Type Safety | New props and variants are explicit union members; slot and index helpers are pure and typed; no `any`, casts, or suppressions. | PASS |
| III. Design Fidelity and Token Governance | Reuses only approved 015 tokens; no new token, duration, offset, scale, stagger, or easing; lightbox open fade uses `--motion-reveal-duration`. | PASS |
| IV. FSD-Lite Architecture and Module Boundaries | `motion/react` stays in `features/section-motion`; product-gallery consumes only the feature public API; pages compose features; no upward imports. | PASS |
| V. Component Design and Function Syntax | Small presentational slot/group/item components with explicit props and arrow functions; state local to the motion feature. | PASS |
| VI. Accessibility as a Requirement | No focus movement, hidden content, or semantic change; reduced motion/print/no-JS safety nets; axe on both products and locales. | PASS |
| VII. Internationalization Readiness | No copy; identical eligibility, order, timing, and final state in EN/ES; locale change never re-arms or replays. | PASS |
| VIII. Testing, Zero-Warning Policy, and Coverage | Behavior tests with deterministic observers/media queries, updated 015 contract tests, new 016 contract tests, zero unexpected warnings. | PASS |
| IX. Performance and Media Efficiency | Opacity/transform only; bounded observers; no bitmap animation; gzip delta measured and reported without claiming a budget. | PASS (acceptance deferred to owner) |
| X. SEO, Metadata, and Semantic Structure | No route, metadata, heading, landmark, or document-structure change; prerendered HTML stays visible and indexable. | PASS |
| XI. Honest Content and Product-Status Accuracy | No content, availability, or product claim changes. | PASS |
| XII. Static Architecture, Privacy, and Security | Presentation-only, in-memory state, no network/storage/tracking. | PASS |
| XIII. Technology Stack and Dependency Governance | Reuses the approved Motion dependency; no new runtime dependency or stack change. | PASS |
| XIV. Automated Quality Gates, Git Workflow, and Commit Convention | Work stays on `feat/016-product-detail-motion`; gates are `lint`, `format:check`, `typecheck`, `test`, `build`; commits require owner authorization. | PASS |
| XV. Documentation, Decision Records, and Visual Validation | New ADR `D-022` records the product motion choices and rejected heavier alternatives; contract documents the lightbox close-fade interpretation; visual validation at 5 widths in both locales. | PASS |

**Post-Phase 1 re-check**: The design adds no dependency, token, observer layer, layout-affecting
animation, second section fade, or product-id branch. The only contract amendments are the approved
016 refinements (hero/gallery boundaries, item orchestration inside 015 boundaries, fade/translate
item variant). Gate remains PASS.

## Project Structure

### Documentation (this feature)

```text
specs/016-product-detail-motion/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/
│   └── product-motion.contract.md
└── tasks.md             # Phase 2 output (/speckit.tasks — NOT created here)
```

### Source Code (repository root)

```text
src/features/section-motion/
├── index.ts                       # export HeroSequence, HeroGroup, new RevealItem props
├── model/
│   ├── motionTypes.ts             # add 'gallery'; add 'fade-translate' variant
│   ├── heroGroups.ts              # NEW pure product-hero group index helper
│   └── heroPlayback.ts            # NEW extracted mount/once-only decision hook
└── ui/
    ├── HeroSequence.tsx           # NEW layout-agnostic mount-time sequence
    ├── HeroGroup.tsx              # NEW indexed group (fade/translate or fade/scale)
    ├── HeroReveal.tsx             # refactored to share heroPlayback; Home behavior unchanged
    ├── RevealItem.tsx             # add fade-translate, `as`, `className`, `hoverLift`
    ├── RevealBoundary.tsx         # recipe `stagger` nests item variants; 015 entrance retained
    └── RevealGroup.tsx            # unchanged API; opacity-only boundary for gallery items

src/pages/product/
├── ui/ProductPage.tsx             # unchanged composition
└── ui/sections/
    ├── ProductHero.tsx            # wrap back link/title/description-metadata/portrait groups
    ├── ProductGallerySection.tsx  # one 016 boundary via RevealGroup(sectionKey="gallery")
    ├── ProductFeatures.tsx        # RevealBoundary recipe="stagger" + RevealItem items
    ├── ProductTechnical.tsx       # RevealBoundary recipe="stagger" + item boundary
    ├── ProductProcess.tsx         # RevealBoundary recipe="stagger" + RevealItem items
    └── ArchitectureDiagram.tsx    # per-node RevealItem wrappers inside existing <li>

src/features/product-gallery/
├── ui/ProductGallery.tsx          # RevealItem around primary/secondary figures (inside li)
└── ui/ImageLightbox.tsx           # data-lightbox-content hook for CSS open fade

src/app/styles/global.css          # lightbox open fade, reduced-motion and print safety

src/test/
├── section-motion.contract.test.tsx  # amend product boundary/item expectations
├── section-motion.tokens.test.ts     # unchanged parity; extend with no-new-token assertion
└── (new) product-motion.contract.test.tsx

docs/decisions/D-022-product-detail-motion.md   # implementation-phase ADR
```
**Structure Decision**: Keep one motion feature (`src/features/section-motion/`) as the only owner
of `motion/react`, tokens, triggers, and choreography. Pages and the gallery feature compose its
public API. The product hero slot sequence lives in the feature so the page layer never imports the
runtime. Features, Technical, and Process keep their existing `RevealBoundary` and 015 entrance
values; `recipe="stagger"` additionally nests a presentation-only variant container so
`RevealItem` children follow the same single boundary state (no second observer, data boundary, or
section fade). The gallery is the only product region whose boundary is created by 016 and uses
`RevealGroup` (opacity-only boundary plus items). The lightbox fade is CSS-only, keeping the
gallery feature free of runtime animation code and preserving native dialog behavior.
## Complexity Tracking

No constitutional violations. No new projects, layers, dependencies, abstractions, or
layout-affecting animation are introduced.
