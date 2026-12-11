# Implementation Plan: Remove Lightbox Alt-Derived Title

**Branch**: `feat/020-remove-lightbox-title` | **Date**: 2026-12-11 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/020-remove-lightbox-title/spec.md`

## Summary

Remove the visible `<p>` that renders the image `alt` as a heading inside the shared
`ImageLightbox` header. The change is a localized deletion in
`src/features/product-gallery/ui/ImageLightbox.tsx`: the `alt` remains on both `<img>` branches, the
header keeps the visible position label and controls, and the caption below the image is untouched.
The viewer structure, grid, controls, zoom behavior, focus/scroll handling, tokens, and localization
catalogs are unchanged. Regression tests assert that no alt-derived visible text exists in the open
viewer while the image's accessible name, caption, and position remain intact.

## Technical Context

**Language/Version**: TypeScript 5.x, React 19, Vite 8, Tailwind CSS v4; Node.js 26 LTS for tooling
(owner decision D-001).

**Primary Dependencies**: React, React DOM, `motion`, `lucide-react`; Vitest, React Testing Library,
`axe-core` for tests. No new dependency is introduced.

**Storage**: N/A — static, repository-authored content; no backend, API, CMS, or database.

**Testing**: Vitest + React Testing Library, `src/test/accessibility.test.tsx` with `axe-core`,
existing gallery/lightbox contract suites.

**Target Platform**: Static web application for modern browsers at the project's supported widths.

**Project Type**: Single-project web application (repository root, FSD-Lite layers).

**Performance Goals**: No new performance cost. Removing one text node cannot regress rendering;
existing image loading and zoom behavior is preserved.

**Constraints**: No changes to image sources, dimensions, aspect ratios, publication state,
metadata, catalog records, indexability, design tokens, or dependencies. No caption or copy edits.
Removal applies at every supported width and both locales.

**Scale/Scope**: One shared component, two products, two locales, five validation widths
(375×667, 768×900, 1024×900, 1280×900, 1440×900).

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Gate assessment | Result |
| --- | --- | --- |
| I. Clean Code, Simplicity, Maintainability | Removes a redundant element; no new abstraction, state, or branching. | PASS |
| II. Strict TypeScript and Type Safety | No new types, `any`, assertions, or suppressions; deletion only. | PASS |
| III. Design Fidelity and Token Governance | No token or layout-language change. The header keeps its existing tokens; the removed element is not required by any approved contract. Visual validation is still required and the smaller header is documented as the intended fix. | PASS |
| IV. FSD-Lite Architecture | Change stays inside `features/product-gallery/ui`; no upward or cross-slice imports. | PASS |
| V. Component Design and Function Syntax | Component stays focused; no props added; no business logic introduced. | PASS |
| VI. Accessibility as a Requirement | `alt` remains on the `<img>`; dialog keeps its `aria-label`; position stays visible and announced; caption stays; axe and manual keyboard/focus checks remain. | PASS |
| VII. Internationalization Readiness | Localized `alt`, caption, position, and labels are unchanged; no new strings. | PASS |
| VIII. Testing, Zero-Warning Policy, Coverage | Adds regression assertions to existing suites; no warning suppression; critical journey covered. | PASS |
| IX. Performance and Media Efficiency | No dependency, image, or loading change; one fewer text node. | PASS |
| X. SEO, Metadata, Semantic Structure | No page, route, heading hierarchy outside the modal, or metadata change. The viewer is a modal, not page structure. | PASS |
| XI. Honest Content and Product-Status Accuracy | No copy, claim, or status change. | PASS |
| XII. Static Architecture, Privacy, Security | No network, storage, or privacy surface change. | PASS |
| XIII. Technology Stack and Dependency Governance | No dependency or tooling change. | PASS |
| XIV. Automated Quality Gates, Git Workflow, Commit Convention | Plan requires `lint`, `format:check`, `typecheck`, `test`, `build`; no automatic commit. | PASS |
| XV. Documentation, Decision Records, Visual Validation | No ADR needed for a localized UI fix; the existing contracts remain valid. Visual evidence is required for the open viewer at mobile and desktop. | PASS |

No gate violations; Complexity Tracking is not required.

### Post-Design Re-evaluation

After Phase 1, the design adds one contract document, a data-model description, and a validation quickstart; it adds no code, dependency, token, copy, or data change beyond deleting the redundant header element. Principles I, II, III, IV, V, VI, VII, VIII, X, XI, XII, XIII, XIV, and XV remain PASS. Principle IX remains PASS because the design removes a text node and changes no media or loading behavior. No new violation or justification is introduced.

## Project Structure

### Documentation (this feature)

```text
specs/020-remove-lightbox-title/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/
│   └── lightbox-viewer.md
├── checklists/
│   └── requirements.md
└── tasks.md             # Phase 2 output (/speckit.tasks — not created here)
```

### Source Code (repository root)

```text
src/
├── app/
│   └── styles/global.css                     # lightbox-layout grid; no change expected
├── features/
│   └── product-gallery/
│       ├── model/
│       │   ├── gallery.ts                    # positionLabel; no change
│       │   ├── useImageDialog.ts             # focus/scroll behavior; no change
│       │   └── zoom.ts                       # zoom model; no change
│       └── ui/
│           ├── ImageLightbox.tsx             # remove visible alt <p> from header
│           ├── ImageLightbox.test.tsx        # add regression assertions
│           ├── ProductGallery.tsx            # grid/figcaption; no change
│           ├── ProductGallery.test.tsx       # may add grid caption regression
│           └── labels.ts                     # no change
├── shared/
│   └── i18n/{en.ts,es.ts}                    # no change
└── test/
    ├── accessibility.test.tsx                # open-lightbox axe checks already exist
    ├── walday-gallery.contract.test.tsx      # no title dependency; optional regression
    ├── walplay-gallery.contract.test.tsx     # no title dependency; optional regression
    └── responsive.contract.test.tsx          # optional width regression
```

**Structure Decision**: The application lives at the repository root. The implementation touches
only the product-gallery UI slice and colocated tests. No new files are required in `src/`.

## Complexity Tracking

No violations to justify.
