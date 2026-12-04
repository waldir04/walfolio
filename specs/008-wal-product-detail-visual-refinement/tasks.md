---

description: "Task list for Wal Product Detail Visual Refinement"
---

# Tasks: Wal Product Detail Visual Refinement

**Input**: Design documents from `/specs/008-wal-product-detail-visual-refinement/`

**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/`, `quickstart.md`

**Tests**: Required. Spec 008 FR-089 through FR-091 require automated coverage and FR-094 requires manual keyboard, focus, touch, reduced-motion, 200% zoom, and responsive verification. Tests are written before the implementation task they verify.

**Organization**: Tasks are grouped by user story so each increment is independently implementable and testable. The execution order follows dependencies: shared setup, additive model/i18n foundations, the refined sections, then the complete Development Review surface that composes them.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependency on an incomplete task)
- **[Story]**: Which user story this task belongs to (US1–US5)
- Every task includes an exact repository-relative file path

## Path Conventions

Single static frontend application at the repository root. All paths are repository-relative; do not introduce `frontend/` or `backend/`.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Confirm the baseline and add the shared labels needed by every refined region.

- [x] T001 Run `npm run lint`, `npm run format:check`, `npm run typecheck`, `npm run test`, and `npm run build` on the current branch; record any pre-existing failure in `package.json`-based verification notes before changing code.
- [x] T002 [P] Add English structural labels in `src/shared/i18n/en.ts`: change `product.featuresHeading` to `Features & Capabilities`, and add `product.challengeHeading`, `product.audienceHeading`, `product.architectureNodesLabel`, `product.architectureEdgesLabel`, `product.architectureConnectionLabel`, `product.processStepLabel`, and `product.siblingExplorePrefix`; register the same keys in `structuralLabelRecords` in `src/pages/product/model/content.ts`.
- [x] T003 Update the Spanish fallback snapshot in `src/shared/i18n/translation-inventory.test.ts` for every new English leaf added by T002 (do not add unapproved Spanish to `src/shared/i18n/es.ts`).
- [x] T004 [P] Add clearly provisional English and Spanish labels for the refined blocks and controls in `src/preview/i18n/index.ts` only: challenge, audience, Features & Capabilities, architecture nodes/edges/connection, process step, and Explore prefix. Update the existing preview Spanish `featuresHeading` from `Capacidades` to a natural equivalent of `Features & Capabilities` so preview Spanish does not keep the old heading.
- [x] T005 Update `src/shared/i18n/messages.test.ts` expectations for the new `product.featuresHeading` value and the new structural labels, including adding the new keys to the structural-fallback assertion list.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Additive, backward-compatible model types, icons, and fixtures that every story consumes.

**⚠️ CRITICAL**: No user-story implementation starts until this phase is complete.

- [x] T006 Extend `src/pages/product/model/content.ts` with the additive fields from `data-model.md`: `editorialDescription?: LocalizedCopy | null`, `architectureDiagram?: ArchitectureDiagram | null`, `ArchitectureDiagram`/`ArchitectureNode`/`ArchitectureEdge` types, optional `TechnicalRecord.categoryKey`, and optional `ProjectLink.displayLabelKey`; add the new fields as `null` to the existing Walday and Walplay content records.
- [x] T007 Extend the resolved types in `src/pages/product/model/presenters.ts`: keep `IntroductionView.description` as the resolved main description (do not add a duplicate `mainDescription` field), and add `ArchitectureDiagramView`, `TechnicalCategoryView`, and optional `TechnicalItemView.categoryLabel`; keep every existing field and export intact.
- [x] T008 Extend `src/pages/product/model/pageView.ts` with optional `ProductPageView.architecture`; reuse the existing `ProductPageView.description` field for the resolved main description and do not remove or rename existing fields.
- [x] T009 [P] Create `src/shared/ui/icons.tsx` with `ArrowLeftIcon`, `ChevronLeftIcon`, `ChevronRightIcon`, and `CloseIcon`: Lucide-style 24×24 inline SVG, `aria-hidden="true"`, no icon dependency.
- [x] T010 [P] Create `src/test/fixtures/productRefinement.ts` with approved fixtures for an editorial description, an architecture diagram (nodes and edges), categorized stack records, a link with `displayLabelKey`, and screenshot sets for 1, 2, 3, and 4 images.

**Checkpoint**: Types compile, icons exist, and fixtures are ready. Existing tests still pass.

---

## Phase 3: User Story 2 — Editorial Introduction (Priority: P1)

**Goal**: Give each product a prominent main description, a distinct "The Challenge" block, an optional "Who It's For" block, and a back link with a decorative leading arrow.

**Independent Test**: Render a product with approved editorial content and verify the H1, prominent main description, The Challenge, optional Who It's For, and arrow-bearing back link. Render with audience absent and verify no empty block, heading, or gap. Confirm The Challenge does not repeat in Technical Implementation.

### Tests for User Story 2

- [x] T011 [P] [US2] Extend `src/pages/product/ui/sections/ProductHero.test.tsx` for the three-block editorial hierarchy, the visible-text back link with decorative arrow, optional audience omission, exactly one H1, and heading order.
- [x] T012 [P] [US2] Extend `src/pages/product/model/presenters.test.ts` for `toIntroductionView` choosing the approved editorial description first and falling back to the approved short summary, with `null` when neither is approved.

### Implementation for User Story 2

- [x] T013 [US2] Add `toMainDescription` in `src/pages/product/model/presenters.ts` and use it to resolve the existing `IntroductionView.description`; never invent copy when both sources are absent.
- [x] T014 [US2] Keep the existing resolved `description` flowing through `src/pages/product/ui/ProductPage.tsx` into `ProductHero`; do not add a duplicate `mainDescription` page-view field.
- [x] T015 [US2] Rewrite the introduction composition in `src/pages/product/ui/sections/ProductHero.tsx`: decorative `ArrowLeftIcon` beside the visible back-link text, visually dominant main description, localized `The Challenge` secondary block using the approved problem copy, and optional localized `Who It's For` block that renders nothing when audience is absent; use the localized labels from T002/T004, no hardcoded visible copy, and no decorative cards.
- [x] T016 [US2] Extend `src/pages/product/ui/ProductPage.test.tsx` with an approved-content integration case proving the intro labels, back arrow, one H1, and challenge localization; prove no Challenge block appears in Technical Implementation.

**Checkpoint**: Introduction is independently verifiable with approved fixtures and with audience absent.

---

## Phase 4: User Story 3 — Unified Gallery and Lightbox (Priority: P1)

**Goal**: Present one unified, asymmetric gallery per product and a refined native-dialog lightbox with icon-only controls, visible position, Left/Right Arrow navigation, boundaries, focus return, and no duplicate carousel.

**Independent Test**: Render 1, 2, 3, and 4 screenshots; verify one gallery, the preferred one-primary-plus-three-secondary composition at four, adaptive composition below four, no sequence/carousel, and no duplicate image. Open each image, navigate with controls and arrow keys, verify disabled boundaries, Escape/close, visible position, focus return, and native dialog semantics.

### Tests for User Story 3

- [x] T017 [P] [US3] Extend `src/features/product-gallery/model/gallery.test.ts` for a new `galleryComposition` helper across 0, 1, 2, 3, and 4+ images, and for the Walday/Walplay lightbox ordered set being `primary` followed by de-duplicated `secondary` when sequences resolve empty; keep the generic sequence support intact for other consumers.
- [x] T018 [P] [US3] Extend `src/features/product-gallery/ui/ProductGallery.test.tsx` for the single unified composition, 4-image asymmetric layout, 2–3 adaptive layout, primary-only layout, no duplicate sequence/carousel, primary eager/`fetchpriority="high"`, secondary lazy, and failed-image frame preservation.
- [x] T019 [P] [US3] Extend `src/features/product-gallery/ui/ImageLightbox.test.tsx` for the visible `Screenshot n / total` indicator, the visually hidden live-region announcement on every position change, icon-only named controls, Left/Right Arrow navigation, Escape close, first/last disabled boundaries, no wrap, focus containment, and focus return to the exact opener.
- [x] T020 [P] [US3] Extend `src/test/target-size.contract.test.ts` for the gallery and lightbox icon controls meeting the documented minimum target and retaining accessible names in English and Spanish.

### Implementation for User Story 3

- [x] T021 [US3] Add `galleryComposition(view)` to `src/features/product-gallery/model/gallery.ts`, returning `empty`, `primary-only`, `adaptive`, or `asymmetric` from the unique renderable image count; keep the existing `galleryShape` and sequence helpers for generic consumers.
- [x] T022 [US3] Update `src/features/product-gallery/ui/ProductGallery.tsx` to render one unified CSS Grid composition: primary visually dominant, secondary images beneath, no duplicate sequence on these pages, `data-gallery-composition`, `fetchPriority="high"` on the eager primary, and the existing failed-image frame behavior.
- [x] T023 [US3] Update `src/features/product-gallery/ui/ImageLightbox.tsx` to use `ChevronLeftIcon`, `ChevronRightIcon`, and `CloseIcon` with accessible names, a visible `Screenshot n / total` indicator, the visually hidden live-region announcement on change, a dialog-scoped `onKeyDown` handler for ArrowLeft/ArrowRight, disabled boundaries, 44 px targets, visible focus, and no manual Escape handler, focus trap, `role="dialog"`, `aria-modal`, or `inert` toggling.
- [x] T024 [US3] Add the native modal scroll-containment pattern to `src/app/styles/global.css` for `dialog:modal` and `dialog::backdrop` using `overscroll-behavior: contain` and backdrop `overflow: hidden`; do not lock root scrolling.

**Checkpoint**: Gallery and lightbox work independently with fixtures, including keyboard-only and four/fewer image compositions.

---

## Phase 5: User Story 4 — Honest Capabilities, Technology, Architecture, and Process (Priority: P2)

**Goal**: Rename and adapt Features & Capabilities, show only Technology and Architecture with an accessible React/CSS diagram, suppress the Technical Challenge block, and present the real process as an ordered editorial sequence.

**Independent Test**: Render approved capabilities in counts from one to four and verify the adaptive grid. Render Technology and Architecture with categories and a diagram, verify the diagram's text alternative, and verify no Challenge block. Render process stages and verify source order in a semantic ordered list. Render missing sections and verify omission.

### Tests for User Story 4

- [x] T025 [P] [US4] Extend `src/pages/product/ui/sections/ProductFeatures.test.tsx` for the `Features & Capabilities` heading, adaptive 1/2/3/4-card layouts without a forced full row, implemented default content, and optional statuses.
- [x] T026 [P] [US4] Extend `src/pages/product/ui/sections/ProductTechnical.test.tsx` for Technology/Architecture blocks, category grouping, Challenge suppression, diagram presence, diagram omission, and conditional section omission.
- [x] T027 [P] [US4] Extend `src/pages/product/ui/sections/ProductProcess.test.tsx` for the semantic ordered sequence, preserved source order, stage number/title/body, artifact link, and omission when no stages exist.
- [x] T028 [P] [US4] Create `src/pages/product/ui/sections/ArchitectureDiagram.test.tsx` for the `<figure>`/`<figcaption>`, node and edge text alternative, non-color-only meaning, long Spanish label wrapping, and no interactive/focusable diagram elements.
- [x] T029 [P] [US4] Extend `src/pages/product/model/presenters.test.ts` for `toArchitectureDiagramView`: approved evidence and labels resolve, missing/invalid edges omit the diagram, and `textAlternative` conveys nodes and relationships. Also cover `toTechnicalGroups`: `challenge` groups are excluded on these pages, stack records group by an approved `categoryKey` with source order preserved, and unapproved or absent categories fall back to the existing flat list.

### Implementation for User Story 4

- [x] T030 [US4] Add `toArchitectureDiagramView` in `src/pages/product/model/presenters.ts`, validating approval, resolved title/description/labels, at least one node, existing edge endpoints, and evidence; return `null` for invalid data.
- [x] T031 [US4] Update `toTechnicalGroups` in `src/pages/product/model/presenters.ts` to exclude `challenge` from the rendered page view and group stack records by approved `categoryKey` while preserving source order and the ungrouped fallback.
- [x] T032 [US4] Update `resolveProductionPageView` in `src/pages/product/model/pageView.ts` to expose the resolved `architecture` diagram and the filtered Technical groups.
- [x] T033 [P] [US4] Update `src/pages/product/ui/sections/ProductFeatures.tsx` to use an adaptive grid that fits the actual card count and never stretches one or two cards into a fake complete row; keep the shared `CapabilityCard` and optional textual status.
- [x] T034 [P] [US4] Create `src/pages/product/ui/sections/ArchitectureDiagram.tsx` as a semantic `<figure>` with visible title/caption, HTML/CSS node and relationship rendering using existing tokens, decorative connectors hidden from assistive technology, and a readable text alternative.
- [x] T035 [US4] Update `src/pages/product/ui/sections/ProductTechnical.tsx` to render categorized stack groups, the architecture narrative, and the optional `ArchitectureDiagram`; never render a Challenge block.
- [x] T036 [P] [US4] Update `src/pages/product/ui/sections/ProductProcess.tsx` to render an ordered editorial sequence with an `<ol>`, a stage number derived from the ordered source position (not a fabricated methodology label), stage title/body, and the existing artifact link.
- [x] T037 [US4] Update `src/pages/product/ui/ProductPage.tsx` to pass `view.architecture` into `ProductTechnical` without adding product-id branching.

**Checkpoint**: Capabilities, Technical, diagram, and process sections are each independently testable and omit cleanly when content is absent.

---

## Phase 6: User Story 5 — Truthful Project Links and Sibling Navigation (Priority: P2)

**Goal**: Use descriptive link labels independent of link kind, keep independent Source/Live Demo gating, and present bidirectional "Explore Walplay"/"Explore Walday" sibling actions.

**Independent Test**: Render source-only, demo-only, both, and neither; verify production hides unavailable links entirely and preview example rows remain non-interactive. Render each product and verify the sibling action reads "Explore Walplay" or "Explore Walday" and remains gated in production.

### Tests for User Story 5

- [x] T038 [P] [US5] Extend `src/pages/product/ui/sections/ProductLinks.test.tsx` for descriptive display labels, kind tags independent of the label, hidden unavailable links, and marked non-interactive preview rows with no `href`.
- [x] T039 [P] [US5] Create `src/pages/product/ui/sections/ProductSiblingNav.test.tsx` for the "Explore Walplay"/"Explore Walday" labels, natural Spanish equivalents via the preview catalogue, the resolved sibling `href` targeting the other preview in the current locale, bidirectional movement between the Walday and Walplay previews, keyboard operation, and the shared button treatment.
- [x] T040 [P] [US5] Extend `src/test/production-gating.contract.test.tsx` for independent Source/Demo enablement and for hiding unapproved, unverified, empty-`href`, or unpublished sibling destinations.
- [x] T041 [P] [US5] Extend `src/pages/product/model/presenters.test.ts` for `displayLabelKey` taking precedence when approved and falling back to `labelKey` when absent.

### Implementation for User Story 5

- [x] T042 [US5] Update `toProjectLinkViews` and `toProductionLinkRows` in `src/pages/product/model/presenters.ts` to use the approved `displayLabelKey` when present and otherwise preserve the existing `labelKey` behavior.
- [x] T043 [US5] Update `toSiblingLink` in `src/pages/product/model/pageView.ts` and the preview sibling composition in `src/preview/model/previewProductPage.ts` to build `Explore {product}` from `product.siblingExplorePrefix` and the sibling name; keep production publication gating unchanged.

**Checkpoint**: Links and sibling navigation are independently testable and never expose fake or unavailable destinations.

---

## Phase 7: User Story 1 — Complete Development Review Surface (Priority: P1)

**Goal**: Make the refined composition reviewable for Walday and Walplay in English and Spanish with clearly marked provisional content, distinct diagrams, one unified gallery, and all refined regions present.

**Independent Test**: Enter Development Review Mode, open each product preview in both languages, inspect every refined region, exercise the gallery/lightbox with pointer and keyboard, and repeat at 375, 768, 1024, 1280, and 1440 px.

**Dependency note**: This is an integration story. It composes the sections delivered by US2–US5, so it is sequenced after them even though it shares Priority P1.

### Tests for User Story 1

- [x] T044 [P] [US1] Extend `src/preview/PreviewProductPage.test.tsx` for both products and both locales: editorial introduction, Overview, one gallery with no duplicate sequence, Features & Capabilities, Technology/Architecture with distinct diagrams, ordered process, non-interactive link examples, Explore sibling action, and review-only markers.
- [x] T045 [P] [US1] Extend `src/preview/preview-isolation.contract.test.ts` to prove preview content, provisional diagrams, preview labels, and preview assets never enter production modules or the production build.
- [x] T046 [P] [US1] Extend `src/test/accessibility.test.tsx` for each preview in both locales: one H1, logical heading order, diagram text alternative, icon accessible names, and no duplicate gallery landmarks.
- [x] T047 [P] [US1] Extend `src/test/responsive.contract.test.tsx` for 375, 768, 1024, 1280, and 1440 px with no horizontal overflow, clipped content, or broken lightbox/diagram layout.
- [x] T048 [P] [US1] Extend `src/test/bilingual-routing.test.tsx` and `src/shared/i18n/messages.test.ts` for English/Spanish parity of the refined labels and controls, including natural provisional preview Spanish and no raw keys.
- [x] T049 [P] [US1] Extend `src/test/prerender.contract.test.ts` to prove routes, URL pairs, canonical, `hreflang`, prerender entries, and preview `noindex` metadata are unchanged.
- [x] T050 [P] [US1] Extend `src/pages/product/ui/ProductPage.test.tsx` with a full refined fixture proving the region order, one gallery, no duplicate carousel, and clean omission of missing optional regions.

### Implementation for User Story 1

- [x] T051 [US1] Extend `src/preview/model/previewProductContent.ts` with refined provisional data: editorial description, four distinct screenshots, no resolved sequence, Features & Capabilities heading, technology categories, a distinct architecture diagram per product, ordered process stages, and descriptive example link labels.
- [x] T052 [US1] Update `src/preview/model/previewProductPage.ts` to resolve the main description into the existing `description` field, `architecture`, empty `sequences`, descriptive link labels, the sibling label already produced by T043, and the refined preview markers from `previewProductContent.ts`.
- [x] T053 [US1] Update `src/preview/ui/PreviewProductPage.tsx` only if the resolved view shape requires it; keep the shared `ProductPage` and the persistent preview banner unchanged.

**Checkpoint**: Walday and Walplay previews are complete, distinct, bilingual, and reviewable at every supported width; production remains fail-closed.

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Validate the complete delta and capture real evidence without changing scope.

- [x] T054 Run every canonical gate on the final implementation: `npm run lint`, `npm run format:check`, `npm run typecheck`, `npm run test`, and `npm run build`; fix failures without lowering coverage or bypassing hooks, per `package.json` and `specs/008-wal-product-detail-visual-refinement/quickstart.md`.
- [ ] T055 Perform the manual verification in `specs/008-wal-product-detail-visual-refinement/quickstart.md`: keyboard-only gallery/lightbox, focus return, touch, reduced motion, 200% zoom, and responsive behavior at all supported widths.
- [ ] T056 Capture real browser evidence for both previews and both locales at 375, 768, 1024, 1280, and 1440 px following the capture list in `specs/008-wal-product-detail-visual-refinement/quickstart.md`; do not use design references, mockups, or fabricated captures.
- [x] T057 Confirm no route, URL pair, prerender entry, metadata strategy, publication gate, Home Page, Wal Ecosystem card, Walfolio case-study, dependency, or design token changed using `src/test/prerender.contract.test.ts`, `src/test/routing.contract.test.ts`, and `src/test/production-gating.contract.test.tsx`; update only the Spec 008 contract tests if an approved wording adjustment is required.
- [x] T058 [P] Extend `src/pages/product/model/publication.test.ts` to prove the optional `editorialDescription`, `architectureDiagram`, `categoryKey`, and `displayLabelKey` fields do not alter `isMinimumPublishableSetApproved`, that a product with zero approved screenshots remains unpublished, and that the four-image composition is not a publication requirement.

> **Pending owner evidence**: T055 (manual keyboard/focus/touch/reduced-motion/200% zoom/responsive verification) and T056 (real browser captures at every supported width) require a human-operated real browser and capture tooling. Automated structural, axe, focus-return, and keyboard tests were run, but these two manual/browser-evidence tasks remain unchecked and must be completed before release. No captures were fabricated.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: starts immediately; T003 and T005 depend on T002.
- **Foundational (Phase 2)**: depends on Phase 1; blocks every user story.
- **US2 Introduction (Phase 3)**: depends on Phase 2; can start in parallel with US3 because they mostly touch different files, except shared presenter/page files noted below.
- **US3 Gallery (Phase 4)**: depends on Phase 2; can start in parallel with US2.
- **US4 Capabilities/Technical/Process (Phase 5)**: depends on US2 because it also modifies `presenters.ts` and `ProductPage.tsx`.
- **US5 Links/Sibling (Phase 6)**: depends on US4 because it modifies `presenters.ts` and `pageView.ts`.
- **US1 Preview Integration (Phase 7)**: depends on US2–US5; it composes their sections.
- **Polish (Phase 8)**: depends on every story; T058 may run in parallel with T054–T057.

### User Story Dependencies

- **US2 (P1)**: independent after Foundational; no dependency on US3–US5.
- **US3 (P1)**: independent after Foundational; no dependency on US2.
- **US4 (P2)**: uses the introduction's Challenge placement and shared presenters, so it follows US2.
- **US5 (P2)**: follows US4 because both touch the resolved technical/link view pipeline.
- **US1 (P1)**: integration story; follows US2–US5 by design.

### Within Each User Story

- Tests are written first and must fail before implementation.
- Model/resolver tasks precede UI tasks that consume them.
- Shared-file tasks are sequential; tests on separate files may run in parallel.
- Each story ends at its checkpoint and is independently verifiable with fixtures or preview data.

### Parallel Opportunities

- `T002`, `T004`, and the independent test files in Phases 3–6 can run in parallel.
- After Foundational, US2 and US3 can run in parallel.
- In US3, `T023` and `T024` can proceed while `T021`/`T022` are implemented.
- In US4, `T033`, `T034`, and `T036` touch different files and can run in parallel once their tests exist.
- In US5, `T042` and `T043` touch different files and can run in parallel.
- In US1, the contract test tasks `T044`–`T050` can run in parallel once the preview data/resolver tasks are in place.

---

## Parallel Example: User Story 3

```bash
# Tests for User Story 3 (different files):
Task: "Extend src/features/product-gallery/model/gallery.test.ts"
Task: "Extend src/features/product-gallery/ui/ProductGallery.test.tsx"
Task: "Extend src/features/product-gallery/ui/ImageLightbox.test.tsx"
Task: "Extend src/test/target-size.contract.test.ts"

# Independent implementation files:
Task: "Update src/features/product-gallery/ui/ImageLightbox.tsx"
Task: "Add dialog scroll containment to src/app/styles/global.css"
```

## Parallel Example: User Story 4

```bash
# Tests for User Story 4 (different files):
Task: "Extend src/pages/product/ui/sections/ProductFeatures.test.tsx"
Task: "Extend src/pages/product/ui/sections/ProductTechnical.test.tsx"
Task: "Extend src/pages/product/ui/sections/ProductProcess.test.tsx"
Task: "Create src/pages/product/ui/sections/ArchitectureDiagram.test.tsx"

# Independent UI files:
Task: "Update src/pages/product/ui/sections/ProductFeatures.tsx"
Task: "Create src/pages/product/ui/sections/ArchitectureDiagram.tsx"
Task: "Update src/pages/product/ui/sections/ProductProcess.tsx"
```

---

## Implementation Strategy

### MVP First (US2 + US3)

1. Complete Phase 1: Setup.
2. Complete Phase 2: Foundational.
3. Complete Phase 3 (US2) and Phase 4 (US3), which are the two independent P1 presentation increments.
4. **STOP and VALIDATE**: run the targeted introduction and gallery/lightbox tests, then the full canonical gates.
5. The refined introduction and gallery are demoable from fixtures and the existing preview shell.

### Incremental Delivery

1. Setup + Foundational → additive model, labels, icons, and fixtures ready.
2. US2 → editorial introduction verified.
3. US3 → unified gallery and lightbox verified.
4. US4 → capabilities, technology/architecture, and process verified.
5. US5 → links and sibling navigation verified.
6. US1 → complete Walday and Walplay review surface verified in both locales and at all supported widths.
7. Polish → canonical gates, manual accessibility checks, and real visual evidence.

### Notes

- Do not edit `docs/product-overview.md`, `docs/design/*`, the constitution, Specs 003 or 007, or any existing contract unless a separate approved decision requires it.
- Reuse `ProductPageView.description` and `IntroductionView.description` for the resolved main description; do not add a duplicate `mainDescription` view field.
- New structural product labels remain English fallbacks until owner-approved Spanish is supplied. Fallback does not satisfy release parity, and both products stay unpublished until that Spanish exists.
- Do not add an icon, diagram, gallery, or carousel dependency.
- Do not make four screenshots a publication minimum; at least one real approved screenshot remains required.
- Do not render Technical Challenge on these pages; retain the type and records for compatibility.
- Do not expose preview content, preview diagrams, or preview links in production.
- Commit only after explicit user authorization and only the files for the task at hand.

## Correction Pass — 2026-12-04

Owner-requested correction of the Technical Implementation section before merge.

- [x] C-T01 Review the existing Technical section and identify the layout, technology-treatment, and diagram-quality gaps.
- [x] C-T02 Render Technology and Architecture as two balanced columns from `md` upward, with Technology left and Architecture right, stacking Technology first below `md`; render a single full-width column when only one block exists.
- [x] C-T03 Present technology as concise category labels plus a restrained text list; remove badge/pill treatment for individual technologies.
- [x] C-T04 Replace the box-plus-edge-list diagram with a dependency-layered HTML/CSS flow whose directional connectors and labels come only from real edges; handle cycles with a single readable layer.
- [x] C-T05 Keep provisional Walday and Walplay preview flows distinct and mark them review-only; ensure natural English and Spanish narratives/labels.
- [x] C-T06 Add/update component and responsive tests; run lint, format, typecheck, the full test suite, and the build.
- [x] C-T07 Verify real browser geometry at 375, 768, 1024, 1280, and 1440 px for both products and Spanish: two columns side by side on desktop/tablet, stacked with Technology first on mobile, no horizontal overflow, diagram fitting its column.
- [x] C-T08 Update the related Spec 008 documents (spec, plan, data model, contracts, quickstart, tasks) to record AM-16/C-13/A-011/C-14 and the corrected presentation.
- [ ] C-T09 Verify the diagrams against each product's actual application source and replace provisional flows with approved architecture evidence.

> **C-T09 is blocked, not skipped.** This repository contains no Walday or Walplay application source, module inventory, dependency manifest, or approved architecture record. Spec 003 A-002, Spec 008 A-003/A-011, C-11/C-14, and Section 17 record these as owner-supplied content dependencies. Preview diagrams remain review-only; production omits the diagram and section under FR-044. Supplying the product source or approved architecture evidence is required to close C-T09.

### Lightbox viewport correction

- [x] C-T10 Size the viewer to the dynamic viewport height minus a small equal gap above and below, and remove internal dialog scrolling; use a header / bounded image area / optional caption layout.
- [x] C-T11 Scale the active image with `object-fit: contain` against the bounded image area, preserving aspect ratio and the media radius so the full image is visible on short and landscape viewports.
- [x] C-T12 Overlay previous/next on the image area at the left/right, vertically centered, keeping close in the header; retain named controls, focus, targets, and disabled boundaries.
- [x] C-T13 Add component and real-browser coverage for 375×500 and 844×390 portrait screenshots, no internal scroll, full-image fit, and overlay controls; update the related Spec 008 documents (AM-17/C-15, plan, research, contract, quickstart).
