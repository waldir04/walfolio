# Implementation Plan: Card Interaction, Visual Hierarchy, Hero Action Symmetry, and Content Structure Refinement

**Branch**: `feat/017-card-interaction-and-layout-polish` | **Date**: 2026-12-09 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/017-card-interaction-and-layout-polish/spec.md`

## Summary

Refine presentation only, with no new runtime dependency, token, content, image, route, or data
change. The work reuses the existing `motion`-owned hover-lift vocabulary and CSS media guards,
Tailwind token utilities, the shared `Disclosure` primitive, and the existing grid systems:

- Product Feature cards gain the approved 4 px pointer-only lift; process steps lift their inner
  content while their left rule stays fixed; architecture nodes gain a non-translating shadow
  emphasis so connector geometry and the emphasized node remain intact.
- Capability cards share a row height through grid stretch (`h-full`), grow with content, and keep
  their trailing metadata (state or technology tags) bottom-aligned. Home Skills drops the
  `items-start` override that currently defeats stretch.
- Who It's For is parsed into paragraph/list segments and rendered as semantic paragraphs plus a
  real unordered list; the approved copy is unchanged and the block is still omitted when absent.
- Technical Implementation Technology entries are split on the approved comma-separated labels and
  rendered as token-styled badges inside their existing ordered category lists.
- The Wal Ecosystem Explore project link becomes the card footer action with a trailing directional
  arrow that shifts only on the link's own hover/focus; images and card-only access are unchanged.
- Professional Experience gains a clearer employer → project → achievement hierarchy through
  surface, border, indentation, typography, and a disclosure active state; the existing disclosure
  markup, animation, and tokens are preserved.
- The two Home Hero actions use one equal-width, equal-height grid pair at every resolution, remain
  native anchors with different variants, and wrap or stack together without truncation or overflow.

All changes are additive to existing contracts. The 016/D-022 statement that hover lift applies
only to gallery wrappers is explicitly amended by a new decision record during implementation, as
required by the spec assumptions.

### Resolved plan-level interpretations

- **Architecture nodes (FR-002)**: A 4 px translation would move the node relative to its connector
  and could weaken the first-layer emphasis. The node hover is therefore a pointer-only shadow
  emphasis with no translation. This is the "adjusted where needed" case in the spec assumptions.
- **Process steps (FR-003)**: The left rule is a structural accent of the `<li>`. The step content
  lifts inside a group-hover wrapper while the `<li>` and its border remain fixed.
- **Equal-height trailing metadata (FR-011)**: The spec defines trailing metadata as the state or
  technology tags, whichever the card displays last. The current state tag sits above the
  description; the plan moves the state and technology tags into one bottom-aligned metadata block
  after the description. No copy changes.
- **Technology badges (FR-006/FR-008)**: Each approved technical stack record stores one
  comma-separated label. The label is split on commas, trimmed, and rendered as one badge per
  technology, preserving the approved order and text. Architecture items are not affected.
- **Who It's For (FR-014/FR-016)**: The approved copy contains paragraph blocks and one block of
  `- ` lines. A segment parser preserves the first paragraph(s), converts the marker block into a
  `<ul>`, and keeps the closing paragraph. No new copy is authored and no literal `- ` remains.
- **Hero action pair (FR-043–FR-051)**: One grid owns both actions. Stacked rows use equal `1fr`
  auto rows; side-by-side columns use equal `1fr` columns in a content-sized wrapper capped to the
  available width. Labels may wrap; both actions share the row height, so one wrap never makes them
  unequal. No hard-coded English width and no hover/focus size change.

## Technical Context

**Language/Version**: TypeScript 5.x strict (`strict`, `noUncheckedIndexedAccess`,
`exactOptionalPropertyTypes`) with React 19; Node.js 26 LTS for tooling (D-001).

**Primary Dependencies**: Existing React 19, React DOM 19, Vite 8, Tailwind CSS v4, Vitest 3,
React Testing Library, axe-core, and the already-approved Motion for React 15. No new runtime or
development dependency (spec Out of Scope; Constitution XIII).

**Storage**: N/A. Static presentation; disclosure expansion remains local component state. No
storage, URL state, backend, analytics, or cross-tab state.

**Testing**: Vitest + jsdom + React Testing Library with the existing render helpers, axe helper,
matchMedia/IntersectionObserver doubles, and the existing page/prerender contracts. DOM contract
tests assert semantic structure, list counts, footer alignment, hover class/attribute hooks, CSS
media guards, and preserved disclosure behavior. Visual measurements and pointer/keyboard behavior
are validated manually per `quickstart.md`; jsdom cannot compute layout or `:hover`.

**Target Platform**: Static, build-time-prerendered React/Vite multi-page site for the existing
supported desktop and mobile browser set; English and Spanish URL pairs hydrated by the client
entry.

**Project Type**: Single React/Vite frontend using the repository FSD-lite layers (`app`, `pages`,
`features`, `shared`, `widgets`, `entities`) at the repository root.

**Performance Goals**: Hover and active states are CSS-only, use only existing tokens, add no JS
listeners or observers, and animate only `translate`, `box-shadow`, and existing disclosure
opacity/grid tracks. Equal-height cards are grid-driven with no fixed heights and no measurement
code. Row growth is content-driven; no horizontal overflow at supported widths.

**Constraints**: No copy, image source/dimensions/cropping, route, metadata, or product-status
change. No new token, motion token, animation library, backend, CMS, auth, analytics, or tracking.
Static cards/steps/nodes must not become focusable, must not use a link cursor, and must not
navigate. Reduced motion removes every new hover response; touch-only input receives no sticky
hover. The existing disclosure animation, chevron synchronization, focus indicators, and tab order
must be preserved. Professional Experience keeps its stacked hierarchy and is excluded from the
equal-height policy.

**Scale/Scope**: Home (EN/ES) plus Walday and Walplay product pages (EN/ES); 8 user stories;
validation widths 375, 640, 768, 1024, 1280, and 1440 px; both locales.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Gate | Status |
| --- | --- | --- |
| I. Clean Code, Simplicity, and Maintainability | Changes are local to existing components plus one small pure audience parser; no new layer, feature, or abstraction; hover vocabulary is reused rather than duplicated. | PASS |
| II. Strict TypeScript and Type Safety | New props and segment unions are explicit and typed; no `any`, casts, or suppressions. | PASS |
| III. Design Fidelity and Token Governance | Reuses existing spacing, layout, surface, radius, shadow, and motion tokens; no arbitrary visual values; new non-reference hover states are Proposed and recorded in the decision record. | PASS |
| IV. FSD-Lite Architecture and Module Boundaries | Parser lives in `shared/lib`; sections compose shared primitives; no upward imports. | PASS |
| V. Component Design and Function Syntax | Small presentational components and pure helpers; explicit props; local state only where already present. | PASS |
| VI. Accessibility as a Requirement | Semantic paragraphs and list, preserved heading order, no new focusable static content, no link cursor, reduced-motion and touch guards, visible focus rings, WCAG 2.2 AA internal target. | PASS |
| VII. Internationalization Readiness | No copy edits; parser and badge split preserve approved EN/ES text and order; no locale-specific branching. | PASS |
| VIII. Testing, Zero-Warning Policy, and Coverage | Behavior and contract tests updated/added for parsing, semantics, badges, hover hooks, equal-height policy, footer action, hierarchy, and Hero pair; zero unexpected warnings. | PASS |
| IX. Performance and Media Efficiency | CSS-only states; no new dependency; no listener/observer; no bitmap or layout-shifting animation; no fixed heights. | PASS |
| X. SEO, Metadata, and Semantic Structure | No route, metadata, or document-structure change; headings and landmarks preserved; list semantics improved. | PASS |
| XI. Honest Content and Product-Status Accuracy | No content, availability, or product claim changes; no invented copy or imagery. | PASS |
| XII. Static Architecture, Privacy, and Security | Presentation-only; no backend, storage, tracking, or network behavior. | PASS |
| XIII. Technology Stack and Dependency Governance | Existing approved stack only; no new dependency or configuration change. | PASS |
| XIV. Automated Quality Gates, Git Workflow, and Commit Convention | Work stays on `feat/017-card-interaction-and-layout-polish`; gates are `lint`, `format:check`, `typecheck`, `test`, `build`; commits require owner authorization. | PASS |
| XV. Documentation, Decision Records, and Visual Validation | Implementation records the D-022 hover-scope amendment and the Proposed hierarchy/hover decisions in a new decision record; visual validation at all six widths in both locales. | PASS |

**Post-Phase 1 re-check**: The design adds no dependency, token, route, content, or new interaction
model. It preserves the disclosure primitive and animation and only adds CSS/class hooks, one pure
parser, and layout utilities. Gate remains PASS.

## Project Structure

### Documentation (this feature)

```text
specs/017-card-interaction-and-layout-polish/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/
│   └── card-interaction-layout.contract.md
└── tasks.md             # Phase 2 output (/speckit.tasks — NOT created here)
```

### Source Code (repository root)

```text
src/shared/
├── lib/
│   └── audience.ts                 # NEW: pure paragraph/list segment parser + tests
└── ui/
    ├── CapabilityCard.tsx          # h-full; trailing metadata block; description grows
    ├── ProductCard.tsx             # Explore link as footer action + arrow; pending unchanged
    ├── Disclosure.tsx              # data-expanded root + activeClassName; motion preserved
    └── icons.tsx                   # NEW ArrowRightIcon (decorative)

src/features/section-motion/
├── index.ts                        # export new hover hooks
└── ui/
    ├── hoverLift.ts                # add group-lift and shadow-emphasis contracts
    └── RevealItem.tsx              # unchanged API; consumers pass hoverLift/className

src/pages/product/ui/sections/
├── ProductFeatures.tsx             # liftable, full-height capability cards
├── ProductTechnical.tsx            # Technology badges from comma labels
├── ProductProcess.tsx              # group lift target; fixed left rule
├── ArchitectureDiagram.tsx         # non-translating shadow hover per node
└── ProductHero.tsx                 # audience segments: paragraphs + <ul>

src/pages/product/ui/
└── ProductPage.tsx                 # unchanged composition

src/pages/home/ui/sections/
├── SkillsSection.tsx               # remove items-start; full-height cards; hover lift
├── HeroSection.tsx                 # equal-width/height action pair grid
├── ExperienceSection.tsx           # unchanged list composition
└── experience/
    ├── EmployerCard.tsx            # hierarchy summary, active state, prose measure
    ├── ProjectCard.tsx             # nested surface/border/indent, active state, measure
    └── AchievementItem.tsx         # innermost structural level

src/app/styles/
├── global.css                      # pointer/reduced-motion CSS for group lift + shadow hover
└── tokens.css                      # no changes

src/test/
├── product-motion.contract.test.tsx    # amend hover-scope and focus/geometry assertions
└── (new) audience.test.ts              # parser behavior
```

**Structure Decision**: Keep the existing FSD-lite composition. The only new shared module is the
pure audience parser; all other work edits existing sections and shared primitives. Hover behavior
stays CSS-only and is exposed through the existing `section-motion` public API, so no page imports
`motion/react` and no new feature slice is created. The decision record is an implementation-phase
deliverable, not a Phase 1 artifact.

## Complexity Tracking

No constitutional violations. No new projects, layers, dependencies, tokens, tokens changes,
observers, or content are introduced.
