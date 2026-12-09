# Implementation Plan: Shared Motion System and Home Visual Polish

**Branch**: `feat/015-shared-motion-system` | **Date**: 2026-12-09 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/015-shared-motion-system/spec.md`

## Summary

Replace the Home-only reveal of spec 014 with one page-agnostic section-motion contract, then build
the approved Home choreography and adopt section-level entrances on eligible product sections. The
existing `motion` dependency is reused; no runtime dependency is added. A single feature
(`src/features/section-motion/`) owns eligibility, the visibility trigger, once-only state, reduced
motion, no-JS and print safety, the entrance/fade-scale/hover-lift vocabulary, and the capped
parent-orchestrated stagger. The base entrance keeps the 014 values (500 ms, 24 px, 20% threshold,
standard easing) and adds a `0.98 → 1` scale, a 50 ms stagger step capped at 4 items / 200 ms
spread, and a pointer-only 4 px hover lift. The Hero becomes the single mount-time exception with a
four-group sequence; the header, footer, skip link, scroll-to-top, video player/poster/selector,
product hero, and product gallery stay untouched. Tokens are documented in `design-system.md` and
`tokens.css` before implementation, mirrored as typed constants, and enforced by contract tests. A
new ADR records the system, the complexity budget, the values, and the rejected heavier
alternatives. Supersession of specific 014 requirements is recorded here and in the ADR; 014's
completed tasks and history are not edited.

## Technical Context

**Language/Version**: TypeScript 5.x, strict (`strict`, `noUncheckedIndexedAccess`,
`exactOptionalPropertyTypes`) with React 19; Node.js 26 LTS for tooling (D-001).

**Primary Dependencies**: Existing React 19, React DOM 19, Vite 8, Tailwind CSS v4, Vitest 3,
React Testing Library, and axe-core. Existing **Motion for React** (`motion`, resolved 15.x,
evaluated at 15.0.2), imported from `motion/react`, approved by spec 014. This feature adds **no**
new runtime dependency (FR-077). The 014 feature package is renamed to a page-agnostic feature and
its public API is extended.

**Storage**: N/A. All state is in-memory for the current document visit. No `localStorage`, cookie,
URL state, cross-tab state, backend, or analytics.

**Testing**: Vitest with jsdom and React Testing Library. The existing controllable
`IntersectionObserver` double (`src/test/intersectionObserver.ts`) and `matchMedia` doubles drive
trigger, once-only, cleanup, and reduced-motion behavior deterministically. axe-core runs over the
composed Home and product pages in default and reduced-motion states. SSR output is asserted through
`renderPageForPath`. Source/file contract tests assert token parity, dependency boundaries, no
manual scroll listeners, no timers, and no product-identifier branching. The existing
`home-section-reveal.contract.test.tsx` is migrated to the new contract and boundary.

**Target Platform**: Static, build-time-prerendered React/Vite multi-page site for modern desktop
and mobile browsers, served as the existing English and Spanish URL pairs and hydrated by the
client entry.

**Project Type**: Single React/Vite frontend using the repository's FSD-lite layers (`app`, `pages`,
`features`, `shared`, `widgets`, `entities`) with the application at the repository root.

**Performance Goals**: Animate only `opacity` and `transform`; no layout-affecting property. At
most one reveal observer per eligible section and no per-item observers; observation released after
first reveal so active reveal observations reach zero. Zero manual scroll/resize/orientation
listeners and zero timers for motion. Zero layout shift attributable to motion. No replay or
duplicate observers under StrictMode, locale change, or conditional-section change. Production gzip
delta measured for Home and product entries with shared and page-specific chunks separated; pages
that do not adopt the system load no motion code (FR-074, FR-078, SC-018).

**Constraints**: No new runtime dependency or animation library; no backend, CMS, auth, analytics,
autoplay, or new interaction model. Motion confined to an approvable dependency boundary; section
semantics, landmarks, focus, heading order, reading order, and target sizes unchanged. Reduced
motion removes stagger, scale, translation, and entrance transitions. Prerendered/no-JS HTML
contains no hidden motion styles. Print output fully visible. EN/ES eligibility, order, timing, and
final state identical with no product-identifier branching. No gzip budget is claimed; owner
acceptance follows measurement (FR-075).

**Scale/Scope**: Home (Hero + 7 content sections) plus Walday and Walplay product pages (6 eligible
sections each) in 2 locales; 5 validation widths (375, 768, 1024, 1280, 1440); 4 allowed effect
types, 3 used (entrance, subtle scale, hover lift).

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Gate | Status |
| --- | --- | --- |
| I. Clean Code, Simplicity, and Maintainability | One plain feature with a small pure model and thin UI; no speculative abstraction; no duplicated Home logic on product pages. | PASS |
| II. Strict TypeScript and Type Safety | Public props and module boundaries explicitly typed; discriminated unions for recipes/variants; no `any`, assertions, or suppressions. | PASS |
| III. Design Fidelity and Token Governance | New values are owner-approved in the spec and documented in `design-system.md` before use; only semantic tokens consumed; no arbitrary values. | PASS |
| IV. FSD-Lite Architecture and Module Boundaries | The page-agnostic contract lives in `features/section-motion`; `pages` (Home and product) import it downward; `shared` stays Motion-free; no upward imports. | PASS |
| V. Component Design and Function Syntax | Small presentational components, explicit props, arrow functions, state local to the motion boundary, no unjustified memoization. | PASS |
| VI. Accessibility as a Requirement | Reduced motion, focus preservation, unchanged reading order/landmarks/names, hover/focus not sole information channels, axe checks. | PASS |
| VII. Internationalization Readiness | No copy added; eligibility/order/timing/final state identical in EN/ES; locale change does not reset or replay. | PASS |
| VIII. Testing, Zero-Warning Policy, and Coverage | Vitest/RTL behavior tests, deterministic observers and media queries, axe, contract tests; zero unexpected warnings; coverage targets unchanged. | PASS |
| IX. Performance and Media Efficiency | Only opacity/transform; one observer per section; no scroll listeners; bundle delta measured; dependency impact none (existing dependency). | PASS (bundle acceptance deferred to owner) |
| X. SEO, Metadata, and Semantic Structure | No routes, metadata, or document structure change; prerendered HTML stays visible and indexable. | PASS |
| XI. Honest Content and Product-Status Accuracy | No content, copy, availability, or product claims change. | PASS |
| XII. Static Architecture, Privacy, and Security | Static presentation-only behavior; no backend, storage, tracking, or untrusted data. | PASS |
| XIII. Technology Stack and Dependency Governance | Reuses the approved `motion` dependency; no new runtime dependency; no stack change. | PASS |
| XIV. Automated Quality Gates, Git Workflow, and Commit Convention | Work lands on `feat/015-shared-motion-system`; checks are `lint`, `format:check`, `typecheck`, `test`, `build`; no commits without authorization. | PASS |
| XV. Documentation, Decision Records, and Visual Validation | ADR `D-021` records the system and rejected alternatives; token docs and the open item are updated; visual validation at 5 widths in both locales. | PASS |

**Supersession of spec 014 (FR-064)**: this plan and ADR `D-021` record that FR-001, FR-003,
FR-013, FR-017, FR-019/FR-020, FR-021, FR-059, and contract §4/§9 of spec 014 are superseded only
where spec 015 differs: shared contract with product section adoption, Hero choreography, subtle
scale, capped parent-orchestrated stagger, and section-level motion on product pages. Retained
without change: one-time behavior, no replay, no layout shift, reduced-motion safety, no-JS and
print visibility, hash/destination protection, one observer per section, observer cleanup, focus
preservation, and locale parity. Spec 014's tasks are not edited.

**Post-Phase 1 re-check**: No design output introduces a new dependency, a layout-affecting
animation, a nested/per-item observer, a product-identifier branch, or an untokenized value. Gate
remains PASS.

## Project Structure

### Documentation (this feature)

```text
specs/015-shared-motion-system/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/
│   └── shared-motion.contract.md
└── tasks.md             # Phase 2 output (/speckit.tasks — NOT created here)
```

### Source Code (repository root)

```text
src/
├── app/
│   └── styles/
│       ├── tokens.css                 # new semantic motion custom properties
│       └── global.css                 # [data-reveal] reduced-motion/print safety net
├── features/
│   └── section-motion/                # page-agnostic contract (renamed from home-section-reveal)
│       ├── index.ts                   # public API only
│       ├── model/
│       │   ├── motionConstants.ts     # typed tokens + limits
│       │   ├── motionTypes.ts         # recipe/variant/state/eligibility types
│       │   ├── revealDecision.ts      # pure arm/visible policy
│       │   ├── choreography.ts        # capped stagger/count → delay groups
│       │   ├── usePrefersReducedMotion.ts
│       │   └── useHistoryRestore.ts   # back/forward restore detection
│       └── ui/
│           ├── SectionMotionProvider.tsx  # reduced motion + hash/restore context
│           ├── RevealBoundary.tsx         # one section-level entrance
│           ├── RevealGroup.tsx            # one parent-orchestrated group
│           ├── RevealItem.tsx             # entrance/fade-scale item; optional hover lift
│           ├── HeroReveal.tsx             # mount-time Hero sequence (the only exception)
│           └── hoverLift.ts               # pointer-only hover-lift class contract
├── pages/
│   ├── home/
│   │   ├── ui/HomePageLayout.tsx      # provider scope + choreography wiring
│   │   └── ui/sections/*.tsx          # Hero + 7 content section recipes
│   └── product/
│       ├── ui/ProductPage.tsx         # provider scope
│       └── ui/sections/*.tsx          # 6 eligible sections wrapped; Hero/Gallery untouched
├── shared/ui/SectionShell.tsx         # unchanged; stays Motion-free
└── test/
    ├── section-motion.contract.test.tsx  # migrated 014 contract suite + new obligations
    ├── intersectionObserver.ts           # existing double (unchanged)
    └── matchMedia.ts                     # existing double (unchanged)

docs/
├── design/design-system.md             # FR-059 token documentation (§9)
├── design/implementation-decisions.md  # FR-063 relevant open item (OI-01)
└── decisions/D-021-shared-motion-system.md  # FR-062 ADR
```

**Structure Decision**: Keep the single-project FSD-lite layout at the repository root. Promote the
014 `home-section-reveal` feature to the page-agnostic `section-motion` feature so both `pages/home`
and `pages/product` consume one contract through its public API. `shared/ui/SectionShell.tsx`
remains Motion-free and unchanged. Tests stay colocated with their subject or in `src/test/` for
cross-cutting contracts.

## Complexity Tracking

No constitution violations. No entry required.
