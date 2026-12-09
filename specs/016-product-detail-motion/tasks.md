---

description: "Task list for product detail motion implementation"
---

# Tasks: Product Detail Motion and Visual Polish for Walday and Walplay

**Input**: Design documents from `/specs/016-product-detail-motion/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/product-motion.contract.md, quickstart.md

**Tests**: Required by the specification (FR-044 to FR-047, FR-045, SC-022). Test tasks are listed before the implementation they validate.

**Organization**: Tasks are grouped by user story so each story can be implemented and tested independently.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Different files, no dependency on incomplete work
- **[Story]**: US1-US5 for user-story phases only
- Every task includes an exact repository path

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Confirm the 015 baseline before changing product motion.

- [x] T001 Confirm branch `feat/016-product-detail-motion` and the spec 015 baseline by running `npm run lint`, `npm run format:check`, `npm run typecheck`, `npm run test`, and `npm run build` as listed in `specs/016-product-detail-motion/quickstart.md`; record the baseline and stop if any gate fails.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Extend the existing motion vocabulary, item/group components, and hero playback once, so every product story reuses them.

**⚠️ CRITICAL**: No product-page story work starts until this phase is complete.

- [x] T002 Add `'gallery'` to `ProductSectionId` and `'fade-translate'` to `RecipeVariant` in `src/features/section-motion/model/motionTypes.ts`; keep the existing `RecipeKind`, `RevealSectionKey`, and export names intact.
- [x] T003 [P] Add failing unit tests in `src/features/section-motion/model/heroGroups.test.ts` for `productHeroGroupIndices`: actions/title are always 0/1; metadata is 2 only when description/challenge/audience content exists; portrait follows present groups; absent groups return `null`; maximum index is 3 with no empty step (FR-018, SC-001).
- [x] T004 Implement `ProductHeroPresence`, `ProductHeroIndices`, and `productHeroGroupIndices` in `src/features/section-motion/model/heroGroups.ts` and export them from `src/features/section-motion/index.ts`.
- [x] T005 [P] Add failing tests in `src/features/section-motion/model/heroPlayback.test.tsx` for `useHeroPlayback`: fresh load arms once then completes; disabled provider, reduced motion, history restore, and any non-empty hash suppress playback; rerender/locale change never re-arms; a reduced-motion change completes any pending state (FR-018, FR-029, FR-034).
- [x] T006 Extract the mount decision from `src/features/section-motion/ui/HeroReveal.tsx` into `src/features/section-motion/model/heroPlayback.ts`; refactor `HeroReveal` to consume it without changing Home markup, variants, or Home tests.
- [x] T007 [P] Extend `src/features/section-motion/ui/RevealItem.test.tsx` for `variant="fade-translate"` hidden `opacity: 0` + `y: 24` with no `scale`, `as="li"`/`as="div"`, `className`, `hoverLift` (`data-hover-lift="true"` and `motion-hover-lift`), and instant/reduced-motion zero delay (FR-012, FR-020).
- [x] T008 Extend `src/features/section-motion/ui/RevealItem.tsx` with the `fade-translate` variant and the `as`, `className`, and `hoverLift` props from `contracts/product-motion.contract.md` §3; keep `entrance`/`fade-scale` and index clamping unchanged.
- [x] T009 [P] Extend `src/features/section-motion/ui/RevealBoundary.test.tsx` to require `recipe="stagger"` to nest exactly one presentation-only variant container with no `data-motion`, observer, state, or layout property while the outer boundary keeps its 015 opacity/24 px/0.98 entrance (FR-011, FR-022).
- [x] T010 Update `src/features/section-motion/ui/RevealBoundary.tsx` to expose `hidden`/`visible` variants and render the stagger-only nested variant container for `recipe="stagger"`; preserve one `useSectionReveal` observer and the 015 entrance values.
- [x] T011 [P] Add failing tests in `src/features/section-motion/ui/HeroSequence.test.tsx` for `HeroSequence`/`HeroGroup`: `data-motion-section="top"`, `data-motion-recipe="hero"`, indexed groups, portrait `fade-scale` with no translate, zero `IntersectionObserver` targets, first render visible, and once-only playback (FR-018).
- [x] T012 Implement `src/features/section-motion/ui/HeroSequence.tsx` and `HeroGroup.tsx` (layout-agnostic, using `heroPlayback`) and export them plus their prop types from `src/features/section-motion/index.ts`; add no observer and no layout property.

**Checkpoint**: The shared API supports product hero groups, `fade-translate` items, and item orchestration inside one 015 boundary.

---

## Phase 3: User Story 1 - Restrained, product-shaped polish (Priority: P1) 🎯 MVP

**Goal**: Hero, gallery, features, technical/architecture, and process follow the 016 choreography without a second boundary, observer, or section fade.

**Independent Test**: Load Walday and Walplay in EN/ES, verify the hero groups and every region's choreography, caps, and final geometry against `contracts/product-motion.contract.md` §4-§5.

### Tests for User Story 1

- [x] T013 [P] [US1] Extend `src/pages/product/ui/sections/ProductHero.test.tsx` to assert the 016 group wrappers/indices and collapsed absent groups while keeping one H1, semantic structure, and content unchanged (FR-018, SC-021).
- [x] T014 [P] [US1] Extend `src/features/product-gallery/ui/ProductGallery.test.tsx` to assert the primary and secondary figures are wrapped in `fade-translate` `RevealItem`s with running indices 0..n, `data-hover-lift` appears only on gallery items, one `<li>` remains per secondary figure, and `:scope > li` counts are unchanged (FR-020).
- [x] T015 [P] [US1] Extend `src/pages/product/ui/sections/ProductFeatures.test.tsx` to assert `recipe="stagger"`, one `fade-translate` item per capability card with a running index, and unchanged `li`, group, and heading semantics (FR-022).
- [x] T016 [P] [US1] Extend `src/pages/product/ui/sections/ProductProcess.test.tsx` to assert `recipe="stagger"`, one `fade-translate` item per process step, intro content outside item wrappers, and unchanged `ol`/`li`/heading order (FR-022).
- [x] T017 [P] [US1] Extend `src/pages/product/ui/sections/ProductTechnical.test.tsx` and `ArchitectureDiagram.test.tsx` to assert `recipe="stagger"`, inner node content wrapped in `fade-translate` items with a running index, unchanged outer `<li data-architecture-node>` parentage and 4/5 node counts, and no connector/SVG changes (FR-021).
- [x] T018 [P] [US1] Amend `src/pages/product/ui/ProductPage.motion.test.tsx` to expect the `top` hero sequence plus exactly seven boundaries (`overview`, `gallery`, `features`, `technical`, `process`, `links`, `sibling`), `stagger` only for gallery/features/technical/process, no items on overview/links/sibling, and identical EN/ES keys (FR-019, FR-023, FR-033).

### Implementation for User Story 1

- [x] T019 [P] [US1] Wrap `src/pages/product/ui/sections/ProductHero.tsx` content in `HeroSequence`/`HeroGroup` using `productHeroGroupIndices`: back link group 0, title+status 1, description+challenge+audience 2, portrait 3 with `fade-scale`; preserve all existing markup, headings, captions, and conditional omission.
- [x] T020 [P] [US1] Wrap the `SectionHeader` and `ProductGallery` in `src/pages/product/ui/sections/ProductGallerySection.tsx` in one `RevealGroup sectionKey="gallery" recipe="stagger"`; render no boundary when `view === null` and add no second section fade (FR-020, FR-046).
- [x] T021 [P] [US1] In `src/features/product-gallery/ui/ProductGallery.tsx`, wrap the primary figure and each secondary `<figure>` inside its existing `<li>` with `RevealItem variant="fade-translate"`, running indices from 0, and `hoverLift`; do not replace `<li>` and do not animate the `<img>` bitmap.
- [x] T022 [P] [US1] In `src/pages/product/ui/sections/ProductFeatures.tsx`, set `recipe="stagger"` and wrap each `CapabilityCard` inside its existing `<li>` with `RevealItem variant="fade-translate"` using a running index across groups; keep labels, headings, and grid classes unchanged.
- [x] T023 [P] [US1] In `src/pages/product/ui/sections/ProductProcess.tsx`, set `recipe="stagger"` and wrap each process step's inner content inside its existing `<li>` with `RevealItem variant="fade-translate"` using a running index; leave the intro and `<ol>` structure outside item wrappers.
- [x] T024 [P] [US1] In `src/pages/product/ui/sections/ProductTechnical.tsx` set the existing boundary to `recipe="stagger"`, and in `ArchitectureDiagram.tsx` wrap each node's inner card content inside its existing `<li data-architecture-node>` with a running-index `RevealItem variant="fade-translate"` across layers; do not touch connectors, SVG icons, node parentage, or the text alternative.
- [x] T025 [P] [US1] Amend `src/test/section-motion.contract.test.tsx` product SSR expectations to allow `top` and `gallery`, require seven product boundaries, keep hidden-style assertions for boundaries/items/hero groups, and retain import-boundary and no-product-id checks (FR-044, FR-046, FR-047).
- [x] T026 [P] [US1] Add `src/test/product-motion.contract.test.tsx` covering hero groups/suppression, `fade-translate` no-scale items, 4-batch caps and 200 ms spread, gallery/features/technical/process item counts, one boundary per region, no items on links/sibling, hover attributes only on gallery, and no product-id branch (FR-045 to FR-047).
- [x] T027 [US1] Run `src/test/product-motion.contract.test.tsx`, `src/test/section-motion.contract.test.tsx`, and the product section tests; fix regressions while preserving existing content, structure, and accessibility assertions.

**Checkpoint**: All in-scope product regions animate with the approved choreography and remain fully readable.

---

## Phase 4: User Story 2 - Simple, accessible lightbox transitions (Priority: P1)

**Goal**: The gallery lightbox content fades in on open while native close, focus return, navigation, zoom, and scrolling remain unchanged.

**Independent Test**: Open, navigate, zoom, and close the lightbox from several screenshots; verify the open fade, immediate close, exact-opener focus return, and preserved behaviors.

### Tests for User Story 2

- [x] T028 [P] [US2] Extend `src/features/product-gallery/ui/ImageLightbox.test.tsx` to assert `data-lightbox-content="true"` on `.lightbox-layout`, image changes do not remount the image area, close closes immediately with exact-opener focus return, and zoom/scroll/navigation behavior is unchanged (FR-024 to FR-027).
- [x] T029 [P] [US2] Extend `src/test/styles.contract.test.ts` to assert the lightbox fade animates only opacity, reuses `--motion-reveal-duration`/`--motion-easing-standard`, is scoped to `dialog[open] [data-lightbox-content]`, and is disabled for reduced motion and print; assert no translate, backdrop, dual-layer, or slide rule was added.

### Implementation for User Story 2

- [x] T030 [US2] Add `data-lightbox-content="true"` to the existing `.lightbox-layout` wrapper in `src/features/product-gallery/ui/ImageLightbox.tsx` without inserting any wrapper between the image and `.lightbox-image-area` or changing controls.
- [x] T031 [P] [US2] Add a `lightbox-content-in` opacity-only `@keyframes` rule in `src/app/styles/global.css` scoped to `dialog[open] [data-lightbox-content]`, using the approved duration/easing tokens; disable it under `prefers-reduced-motion: reduce` and `@media print` (FR-024, FR-028).
- [x] T032 [US2] Run `src/features/product-gallery/ui/ImageLightbox.test.tsx`, `src/features/product-gallery/ui/ProductGallery.test.tsx`, and `src/test/styles.contract.test.ts`; fix failures without adding React state, timers, focus, or Escape logic.

**Checkpoint**: Lightbox motion is CSS-only, does not delay close or focus return, and preserves all native behavior.

---

## Phase 5: User Story 3 - Never lose content, replay motion, or wait for a destination (Priority: P1)

**Goal**: Hash loads, history restores, locale switches, rerenders, and scroll returns never hide, re-arm, or replay a region.

**Independent Test**: Reveal every region, scroll away/back, load and refresh each product hash, arrive from Home at a hash, use back/forward, and switch locale; assert immediate visibility and no replay.

### Tests for User Story 3

- [x] T033 [P] [US3] Add hero suppression and no-replay regression tests in `src/features/section-motion/ui/HeroSequence.test.tsx` for hash loads, back/forward restore, reduced motion, rerender, StrictMode, and locale switch; assert the hero never plays and content stays visible (FR-029 to FR-032).
- [x] T034 [P] [US3] Add product-page tests in `src/pages/product/ui/ProductPage.motion.test.tsx` and `src/test/product-motion.contract.test.tsx` for every product/locale: revealed regions stay visible after scroll return, hash destinations paint visible, and EN↔ES switching never re-arms or replays (SC-008, SC-009, SC-014).

### Implementation for User Story 3

- [x] T035 [US3] Review and adjust `src/features/section-motion/model/heroPlayback.ts`, `src/features/section-motion/ui/useSectionReveal.ts`, and `src/pages/product/ui/sections/ProductGallerySection.tsx` so completion/played state survives rerenders and locale changes without new keys, storage, listeners, or timers; keep gallery state keyed only by `sectionKey`.

**Checkpoint**: Once-only behavior holds across navigation, history, locale, and rerenders.

---

## Phase 6: User Story 4 - Reduced motion, no JavaScript, print, and assistive technology (Priority: P1)

**Goal**: All product content is visible and operable without entrance motion, with no focus, reading-order, or accessibility regression.

**Independent Test**: Render both products in both locales with reduced motion, no JavaScript, and print media; inspect focus, landmarks, target sizes, architecture text, gallery fallbacks, and axe results.

### Tests for User Story 4

- [x] T036 [P] [US4] Extend `src/test/section-motion.accessibility.test.tsx` to axe both product pages in both locales with default and reduced motion, including an open lightbox; assert no new critical/serious violations and unchanged headings/landmarks (FR-037, FR-038, SC-016).
- [x] T037 [P] [US4] Add assertions to `src/test/product-motion.contract.test.tsx` over `renderPageForPath` for both products/locales: prerendered HTML has no hidden motion styles on hero groups, boundaries, or items; assert print and reduced-motion CSS also covers `[data-motion-item]`/`[data-hero-group]` (FR-035, FR-036, SC-012, SC-013).
- [x] T038 [P] [US4] Add keyboard/focus tests in `src/pages/product/ui/ProductPage.motion.test.tsx` and `src/features/product-gallery/ui/ImageLightbox.test.tsx` asserting no focus moves, focus indicators remain, reading order/landmarks/target sizes are unchanged, and every lightbox close path returns focus to the exact opener.

### Implementation for User Story 4

- [x] T039 [US4] Extend the reduced-motion and print safety nets in `src/app/styles/global.css` to cover `[data-motion-item]` and `[data-hero-group]` in addition to `[data-motion]`, forcing opacity 1 and no transform without changing layout properties.
- [x] T040 [US4] Run `src/test/section-motion.accessibility.test.tsx`, `src/test/prerender.contract.test.ts`, and `src/test/product-motion.contract.test.tsx`; fix reduced-motion, print, SSR, or focus regressions.

**Checkpoint**: Reduced motion, no-JS, print, keyboard, and screen-reader use are fully safe.

---

## Phase 7: User Story 5 - Keep the product pages fast, stable, and calm (Priority: P2)

**Goal**: Motion uses only opacity/transform, adds exactly one gallery observer, releases observations, and reports measured production deltas without claiming a budget.

**Independent Test**: Measure observer counts, animated properties, layout stability, and production gzip deltas for both product entries, separated into shared and page-specific chunks.

### Tests for User Story 5

- [x] T041 [P] [US5] Add observer/listener accounting tests to `src/test/product-motion.contract.test.tsx` for a full product page: seven boundaries with one observer each, hero zero, gallery exactly one, zero observations after reveal, no per-item/nested observers, and no scroll/resize/orientation listeners or timers (FR-046, FR-052, SC-018).
- [x] T042 [US5] Add a static audit in `src/test/product-motion.contract.test.tsx` and `src/test/styles.contract.test.ts` that motion CSS/TS animates only `opacity`/`transform`, uses no layout properties, and adds no scroll-linked, parallax, blur/filter, rAF, page/view transition, or bitmap animation (FR-015, FR-016, FR-051).

### Implementation for User Story 5

- [x] T043 [US5] After `npm run build`, measure gzip size of the Walday/Walday ES and Walplay/Walplay ES entries plus shared chunks from `dist/assets/` with `zlib.gzipSync`; record separated shared vs page-specific deltas for owner acceptance and claim no budget (FR-049, FR-050).

**Checkpoint**: Performance evidence is measured, no budget is invented, and observer accounting is proven.

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Durable decision record, real quality-gate results, visual validation, and final acceptance.

- [x] T044 [P] Create `docs/decisions/D-022-product-detail-motion.md` recording the product motion choices, the open-only lightbox fade interpretation and required owner acceptance, 015 token reuse, measured gzip values, and rejected alternatives: connector drawing, dual-layer crossfade, directional slide, backdrop animation, custom focus logic, and image-change fade (FR-043).
- [x] T045 Run the `lint`, `format:check`, and `typecheck` scripts defined in `./package.json`; fix only 016-owned files and report the real results (FR-044, SC-022).
- [x] T046 Run the `test` and `build` scripts defined in `./package.json`; confirm coverage thresholds, zero unexpected warnings/unhandled rejections, and successful prerender/check-dist for both products and locales (FR-044, SC-022).
- [x] T047 Perform manual visual validation in a browser at 375, 768, 1024, 1280, and 1440 px for Walday/Walplay in EN/ES per `specs/016-product-detail-motion/quickstart.md`; record screenshots/observations and any deviation, especially layout shift, overflow, clipping, and final geometry (FR-048, SC-015).
- [x] T048 Complete the acceptance checklist in `specs/016-product-detail-motion/quickstart.md`, confirm the owner-acceptance items (lightbox fade interpretation and gzip deltas) remain pending, and report the validation evidence.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies; starts immediately.
- **Foundational (Phase 2)**: Depends on T001; blocks all user stories.
- **User Stories (Phases 3-7)**: Depend on Foundational completion.
  - US1 and US2 can proceed in parallel after Phase 2 by different workers.
  - US3 depends on US1's hero/gallery composition and US2's lightbox composition.
  - US4 depends on US1 and US2.
  - US5 depends on US1, US2, and US4.
- **Polish (Phase 8)**: Depends on all desired stories being complete.

### User Story Dependencies

- **US1 (P1)**: Starts after Phase 2; no dependency on other stories.
- **US2 (P1)**: Starts after Phase 2; independent of US1 except that both render on the same product page.
- **US3 (P1)**: Uses US1's hero/gallery and US2's lightbox; verifies cross-navigation state.
- **US4 (P1)**: Verifies US1 and US2 under reduced motion, no-JS, print, and assistive technology.
- **US5 (P2)**: Verifies performance and observer accounting for US1 and US2.

### Within Each Story

- Tests are written first and must fail before the matching implementation.
- Foundational model helpers and components precede story wrappers.
- One region per task; no task creates a second boundary, observer, or section fade.
- Run the focused story suite before moving to the next priority.

### Parallel Opportunities

- Foundational tests T003, T005, T007, T009, and T011 use different files and can run in parallel after T002.
- Foundational implementations T004, T006, T008, T010, and T012 are separate files.
- US1 tests T013-T018 use different files and can run in parallel.
- US1 implementations T019-T024 use different files and can run in parallel; T025/T026 use different test files.
- US2 tests T028/T029 and implementations T030/T031 are on different files.
- US4 tests T036-T038 use different files.
- US5 test T041 and audit T042 touch different starting points but share the contract test file, so run T041 then T042.

---

## Parallel Example: User Story 1

```bash
# Write the region tests together:
Task: "ProductHero group tests in src/pages/product/ui/sections/ProductHero.test.tsx"
Task: "Gallery item tests in src/features/product-gallery/ui/ProductGallery.test.tsx"
Task: "Features item tests in src/pages/product/ui/sections/ProductFeatures.test.tsx"
Task: "Process item tests in src/pages/product/ui/sections/ProductProcess.test.tsx"

# Implement independent regions together:
Task: "Hero groups in src/pages/product/ui/sections/ProductHero.tsx"
Task: "Gallery boundary in src/pages/product/ui/sections/ProductGallerySection.tsx"
Task: "Gallery item wrappers in src/features/product-gallery/ui/ProductGallery.tsx"
Task: "Features stagger in src/pages/product/ui/sections/ProductFeatures.tsx"
Task: "Process stagger in src/pages/product/ui/sections/ProductProcess.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup.
2. Complete Phase 2: Foundational.
3. Complete Phase 3: User Story 1.
4. **STOP and VALIDATE**: Review the hero, gallery, features, technical, and process choreography in both products and locales.
5. This is a visual MVP only; US2-US4 are required before release because lightbox, once-only behavior, and accessibility are P1.

### Incremental Delivery

1. Setup + Foundational → shared API ready.
2. US1 → product entrance polish.
3. US2 → lightbox open fade with native behavior preserved.
4. US3 → navigation, history, locale, and replay guarantees.
5. US4 → reduced motion, no-JS, print, and accessibility hardening.
6. US5 → performance evidence and gzip measurement.
7. Polish → D-022, quality gates, visual validation, and owner acceptance items.

### Parallel Team Strategy

1. One worker completes Setup + Foundational.
2. After Foundational:
   - Worker A: US1 regions.
   - Worker B: US2 lightbox CSS and tests.
3. After US1 and US2:
   - Worker A: US3 once-only tests and hardening.
   - Worker B: US4 accessibility and degradation.
4. US5 and Polish complete after the P1 stories.

---

## Notes

- [P] marks different-file, independently executable work.
- Every task keeps motion inside `src/features/section-motion/`; product sections import only the public API.
- No task adds a dependency, token, second observer, second section fade, connector drawing, backdrop animation, directional slide, custom focus/Escape logic, or gzip budget.
- Test tasks are mandatory because the specification requires automated evidence for motion, SSR, accessibility, and performance.
- Commit only after owner authorization; tasks do not authorize commits, pushes, or PR creation.
