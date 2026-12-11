# Implementation Plan: Life Outside Code

**Branch**: `feat/005-life-outside-code` | **Date**: 2026-12-01 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/005-life-outside-code/spec.md`

## Summary

Add one compact, owner-approved personal section to the landing page between Video Introductions
(conditional) and Contact. The section renders only when its content record is approved. English and
Spanish copy live in the i18n catalog. An optional single photograph is independently approved and is
omitted (text-only section) when absent. The implementation reuses the existing section shell/header,
asset slot, typed content records, pure-resolver pattern from the video section, and the existing
design tokens. No new dependency, route, navigation entry, analytics, backend, or visual identity is
introduced.

## Technical Context

**Language/Version**: TypeScript 5 (strict), React 19, Node.js 26 LTS (D-001; `.nvmrc` pins `26`).

**Primary Dependencies**: React, React DOM, Vite 8, Tailwind CSS v4, and the existing `shared` UI
primitives; no new runtime dependency.

**Storage**: Static repository content; no database, CMS, upload flow, or backend.

**Testing**: Vitest 3, React Testing Library, jsdom, axe-core; the existing 80% coverage thresholds in
`vitest.config.ts`.

**Target Platform**: Static browser application; supported widths 375, 768, 1024, 1280, and 1440 px.

**Project Type**: Single-project frontend using the reduced FSD-lite layers (`app`, `pages`, `features`,
`shared`).

**Performance Goals**: No layout shift from the optional image; below-the-fold media lazy-loaded; no
new bundle dependency; no oversized media; no eager loading of personal media.

**Constraints**: English and Spanish; approved copy only; optional zero-or-one image; no CTA; no
navigation entry; no motion; no placeholder in published output. Full bilingual parity is required
site-wide by D-010; OD-06 is resolved as a WCAG 2.2 AA internal target (D-014), and no public
conformance is claimed.

**Scale/Scope**: One section on the landing page; two locales; zero or one image.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Assessment |
| --- | --- |
| I. Clean Code, Simplicity, and Maintainability | **PASS** — one small feature slice with a pure resolver, one presentational section, and typed records; no speculative abstraction. |
| II. Strict TypeScript and Type Safety | **PASS** — discriminated unions for content/image availability, explicit props, no `any`, no non-null assertions outside validated boundaries. |
| III. Design Fidelity and Token Governance | **PASS** — existing semantic tokens only; the compact split is approved as Proposed by D-009, not presented as Airfolio-verified; no token change. |
| IV. FSD-Lite Architecture and Module Boundaries | **PASS** — content/gating in `features/life-outside-code`, presentation in `pages/home/ui/sections`, composition in `pages/home`; imports flow downward and the feature exposes one public barrel. |
| V. Component Design and Function Syntax | **PASS** — arrow-function components, small props, no data fetching in presentational components, logic in the feature resolver. |
| VI. Accessibility as a Requirement | **PASS** — semantic section, one H2, logical order, alt text for meaningful images, no motion, no color-only meaning; axe plus manual keyboard verification. |
| VII. Internationalization Readiness | **PASS** — `life.heading` and `life.body` externalized in EN and ES; per-key English fallback retained as defect handling; full parity required by D-010. |
| VIII. Testing, Zero-Warning Policy, and Coverage | **PASS** — resolver, component, composition, contract, and accessibility tests; coverage thresholds unchanged; no unexpected console output. |
| IX. Performance and Media Efficiency | **PASS** — optional image uses declared aspect ratio, lazy loading, and no new dependency; section is one band below the fold. |
| X. SEO, Metadata, and Semantic Structure | **PASS** — one H1 unchanged, new H2 in the existing hierarchy, no metadata or routing change. |
| XI. Honest Content and Product-Status Accuracy | **PASS** — only the D-007 approved copy and approved facts; no stock/generated image; development markers excluded from release. |
| XII. Static Architecture, Privacy, and Security | **PASS** — static repository content, no backend/analytics/third party; only the approved personal facts are published. |
| XIII. Technology Stack and Dependency Governance | **PASS** — approved stack only; zero new runtime dependencies; Node 26 LTS remains pinned. |
| XIV. Automated Quality Gates, Git Workflow, and Commit Convention | **PASS** — `lint`, `format:check`, `typecheck`, `test`, and `build` remain the gate; no hook or CI change. |
| XV. Documentation, Decision Records, and Visual Validation | **PASS** — D-007, D-008, and D-009 record the decisions; visual validation against approved proposals is planned. |

**Result**: PASS. No violations; Complexity Tracking is empty.

**Governance note**: the constitution's DEF-13 row now records Life Outside Code as resolved by
D-007 (inclusion and content), D-008 (placement), and D-009 (layout), and keeps Video Introductions
conditional under D-003; the amendment is recorded as constitution version 1.0.3 (2026-12-01). The
stale placement/layout sentences in `docs/product-overview.md` §10 C2 and
`docs/design/implementation-decisions.md` §3 are corrected. DEF-09 (final section order and
composition, OD-05) is resolved for order and mapping by D-013 (2026-12-02); the D-008 placement and
D-009 layout are ratified, and per-section visual fidelity remains Proposed pending visual
validation. Feature tasks must not edit these documents again without explicit owner authorization.

## Project Structure

### Documentation (this feature)

```text
specs/005-life-outside-code/
├── spec.md
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── life-outside-code.md
└── tasks.md              # created by /speckit.tasks, not by this plan
```

### Source Code (repository root)

```text
src/features/life-outside-code/
├── index.ts                       # public barrel (production records and types only)
└── model/
    ├── lifeContent.ts             # approved copy record + image record + view types
    ├── resolveLifeSection.ts      # pure availability resolver
    ├── resolveLifeSection.test.ts
    └── resolveLifeSection.image.test.ts

src/pages/home/
├── model/
│   ├── sections.ts                # add `life` section metadata; order 8
│   ├── sections.test.ts           # update exact order/count/heading assertions
│   ├── content.test.ts            # update the section-count assertion (9 → 10)
│   └── ...
└── ui/
    ├── HomePage.tsx               # compose the gated section after video, before Contact
    ├── HomePage.test.tsx          # ten pageSections, seven main sections without video
    ├── HomePage.life.test.tsx
    ├── HomePage.life.locale.test.tsx
    └── sections/
        ├── LifeOutsideCodeSection.tsx
        ├── LifeOutsideCodeSection.test.tsx
        ├── LifeOutsideCodeSection.image.test.tsx
        └── LifeOutsideCodeSection.a11y.test.tsx

src/shared/i18n/
├── en.ts                          # add life.heading / life.body
├── es.ts                          # add the approved Spanish life.heading / life.body
└── messages.test.ts               # both life keys, fallback behavior, word limit

src/test/
├── copy.contract.test.ts          # allow only the approved ES keys; release markers
├── accessibility.test.tsx         # page-level axe coverage includes the section
├── life-section.contract.test.ts  # removability, no navigation, production markers
└── fixtures/lifeOutsideCode.ts    # approved/pending/withdrawn and image fixtures
```

**Structure Decision**: FSD-lite. The feature slice owns the approved copy record, the optional image
record, and the pure resolver. The page section is presentational and receives a resolved view. The
page composes the section conditionally. No new layer, empty folder, or shared component is created.

## Phase 0: Research

`research.md` records the decisions and rejected alternatives for:

- the availability model and omission reasons;
- the content and optional-image records;
- the i18n keys and the Spanish-catalog contract change;
- section metadata, order, and the absence of a navigation entry;
- the band surface and the no-new-token constraint;
- the test strategy and the release-marker exclusion.

No `NEEDS CLARIFICATION` remains: OD-07, D-007, D-008, and D-009 close the product inputs; OD-01 is
resolved to full parity by D-010, and OD-06 is resolved site-wide as a WCAG 2.2 AA internal target
(D-014) and is not a blocker for this feature.

## Phase 1: Design and Contracts

- `data-model.md` defines `LifeContentRecord`, `LifeImageRecord`, `LifeSectionView`,
  `LifeSectionAvailability`, and the recorded placement/layout references.
- `contracts/life-outside-code.md` defines the content-record contract, i18n keys, render/omission
  contract, DOM contract, and composition order.
- `quickstart.md` defines the runnable validation scenarios and expected outcomes.

## Implementation Sequence

1. **Content and image models** — add the approved copy record (`D-007`) and the image record in the
   `absent` state. No image file is selected, so production renders text-only.
2. **Resolver** — publish only when the record is approved and both locale keys resolve to non-empty
   text. A missing key or unapproved record omits the section. An approved image is included; an
   absent or unapproved image is dropped without collapsing the section.
3. **i18n** — add `life.heading` and `life.body` to `en.ts` and the approved Spanish keys to `es.ts`.
   Update the Spanish-catalog contract test to allow only these keys and still forbid other Spanish.
4. **Section component** — `LifeOutsideCodeSection` uses `SectionShell` (`id="life"`, `light`
   surface, straight boundary), `SectionHeader` (H2), the body paragraph, and `AssetSlot` for the
   optional image. No CTA, no caption, no motion.
5. **Composition** — extend `SectionId` and `pageSections` with `life` at order 8; Contact becomes 9
   and Footer 10. The section is not a `ContentSectionId` and gets no navigation entry. Render it
   after the conditional video section and before Contact.
6. **Tests** — resolver states, section copy/no-image/image, composition order and omission, no
   navigation reference, Spanish keys, and axe.
7. **Validation** — run the five canonical gates and the manual checks in `quickstart.md`.

## Risks and Mitigations

| Risk | Mitigation |
| --- | --- |
| The Spanish catalog is intentionally empty and a contract test asserts `{}` | Change only that assertion to allow the two approved `life.*` keys; assert no other Spanish is authored. |
| Two adjacent light bands when Video Introductions is present | The section uses the approved light surface and straight boundary; validate the video-present and video-absent sequences. If validation finds the bands merged, switch to the existing white surface token rather than inventing a new surface. |
| An image record exists but is not approved | The resolver drops the image and publishes text-only; the release build renders no pending asset slot. |
| An `approved` image record is incomplete (missing source, dimensions, rights, alt, or consent) | Contract §5 treats it as not approved: the resolver drops only the image and keeps the section published; it never omits the section for an image defect. |
| A fixture or test-only record leaks into the production barrel | `src/features/life-outside-code/index.ts` exports only production records and types; `approvedLifeImage` stays in `src/test/fixtures` and T029 guards the release marker. |
| The dual-locale publication gate is not enforceable by a single-locale resolver | The runtime resolver resolves the active locale; the catalog/contract test (T026) asserts both `life.*` keys exist in EN and ES, so fallback output is never accepted as approval. |
| Section accidentally becomes a navigation or fragment target | Keep `life` out of `ContentSectionId`, `headerNavSectionIds`, and `fragmentTargetIds`; add a contract test. |
| Visual validation is unavailable | Record the unvalidated widths and do not claim desktop/tablet/mobile fidelity. |

## Validation Plan

- `lint`, `format:check`, `typecheck`, `test`, `build`.
- Lighthouse or equivalent manual measurement of the landing page before release (Principle IX). If
  no measurement runner is available, record it as not measured; never report an unperformed
  performance result.
- Manual keyboard and screen-reader pass; one H2; no traps; logical reading order.
- Widths 375, 768, 1024, 1280, and 1440 px with EN and ES copy; no overflow, clipping, or distorted
  image.
- No-image variant and approved-image variant (when a file exists).
- Omission variant: an unapproved record renders no section, no gap, no anchor, and no placeholder;
  verify in the running app, not only in unit tests.
- Incomplete-image variant: an `approved` record missing source, dimensions, rights, alt, or consent
  renders text-only with no media frame and no layout gap.
- Confirm no new dependency, no third-party request, and no metadata or route change.

## Complexity Tracking

No violations. No fourth project, repository abstraction, or speculative layer is introduced.
