---
description: "Task list for: Card Interaction, Visual Hierarchy, Hero Action Symmetry, and Content Structure Refinement"
---

# Tasks: Card Interaction, Visual Hierarchy, Hero Action Symmetry, and Content Structure Refinement

**Input**: Design documents from `/specs/017-card-interaction-and-layout-polish/`

**Prerequisites**: `plan.md` (required), `spec.md` (user stories), `research.md`, `data-model.md`, `contracts/card-interaction-layout.contract.md`, `quickstart.md`

**Tests**: Requested. `plan.md` (Testing) and `research.md` (R9) require amended DOM contract tests and a new audience parser test. Write tests first where noted and confirm they fail before implementation.

**Organization**: Tasks are grouped by user story so each story is independently implementable and testable. Paths assume the existing FSD-lite single-project layout at the repository root.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependency on an incomplete task)
- **[Story]**: User story label (US1–US8) for story-phase tasks only
- Every task includes an exact file path

## Path Conventions

- Source: `src/`
- Tests: colocated `*.test.ts(x)` and cross-cutting `src/test/*.contract.test.ts(x)`
- Decisions: `docs/decisions/`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Cross-cutting artifacts needed before story work

- [X] T001 Create `docs/decisions/D-023-card-interaction-and-layout-polish.md` recording the D-022 hover-scope amendment (Feature card lift, process-step group lift, architecture-node shadow emphasis, Ecosystem directional arrow) and the Proposed hierarchy, badge, and Hero-pair decisions that require owner approval; reference `specs/017-card-interaction-and-layout-polish/plan.md` and `contracts/card-interaction-layout.contract.md`.
- [X] T002 [P] Add a decorative `ArrowRightIcon` to `src/shared/ui/icons.tsx`, following the existing `baseProps` pattern (`aria-hidden`, `focusable="false"`, 24×24 Lucide-style geometry).

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Shared interaction vocabulary reused by US1 and US6

**⚠️ CRITICAL**: Complete before US1 and US6 implementation.

- [X] T003 Add the new hover contracts to `src/features/section-motion/ui/hoverLift.ts`: `HOVER_GROUP_LIFT_CLASS` (`motion-hover-lift-group`), `HOVER_GROUP_LIFT_TARGET_CLASS` (`motion-hover-lift-target`), `hoverLiftGroup` (class + `data-hover-lift-group="true"`), `HOVER_SHADOW_CLASS` (`motion-hover-shadow`), `hoverShadow` (`data-hover-shadow="true"`), and the Ecosystem link/arrow class constants; keep the existing `HOVER_LIFT_CLASS`/`hoverLift` unchanged.
- [X] T004 Export the new hover contracts from `src/features/section-motion/index.ts` (depends on T003).
- [X] T005 [P] Add pointer-only and reduced-motion CSS to `src/app/styles/global.css` for `.motion-hover-lift-group`/`.motion-hover-lift-target` (inner content lifts, no rule movement) and `.motion-hover-shadow` (no translate, `shadow-small` emphasis), gated by `@media (hover: hover) and (pointer: fine)` and cancelled under `@media (prefers-reduced-motion: reduce)`.

**Checkpoint**: Hover vocabulary and CSS guards exist; US1 and US6 can build on them.

---

## Phase 3: User Story 1 - Consistent pointer hover on product-detail content cards (Priority: P1) 🎯 MVP

**Goal**: Feature cards, architecture nodes, and process steps respond subtly to pointer hover without becoming focusable, clickable, or link-cursored.

**Independent Test**: Hover each Feature card, node, and process step in a pointer browser; confirm a subtle response, default cursor, no navigation, fixed process left rule, intact connectors/emphasis, no sticky state on touch, no movement under reduced motion, and no new tab stops.

### Tests for User Story 1

- [X] T006 [P] [US1] Extend `src/test/product-motion.contract.test.tsx`: replace the "hover lift only on gallery wrappers" assertion with the 017 region allow-list, and assert `[data-hover-lift]` on Feature cards, `[data-hover-lift-group]` + `motion-hover-lift-target` on process steps, `[data-hover-shadow]` on architecture nodes, that no static target is focusable/an anchor, and that `global.css` contains the pointer/reduced-motion guards.
- [X] T007 [P] [US1] Amend `src/pages/product/ui/sections/ProductFeatures.test.tsx` to assert each Feature card wrapper exposes the hover-lift hook.
- [X] T008 [P] [US1] Amend `src/pages/product/ui/sections/ProductProcess.test.tsx` to assert the `<li>` carries `data-hover-lift-group`, the inner content carries `motion-hover-lift-target`, and the left-rule border classes remain on the `<li>`.
- [X] T009 [P] [US1] Amend `src/pages/product/ui/sections/ArchitectureDiagram.test.tsx` to assert each node carries `data-hover-shadow`, the emphasized first-layer node keeps its emphasis classes, and no node is focusable or a link.

### Implementation for User Story 1

- [X] T010 [P] [US1] Update `src/pages/product/ui/sections/ProductFeatures.tsx` to pass `hoverLift` to the `RevealItem` wrapping each `CapabilityCard`.
- [X] T011 [P] [US1] Update `src/pages/product/ui/sections/ProductProcess.tsx` to add `data-hover-lift-group="true"` to the step `<li>` (left rule stays on the `<li>`) and `motion-hover-lift-target` to the inner `RevealItem` className.
- [X] T012 [P] [US1] Update `src/pages/product/ui/sections/ArchitectureDiagram.tsx` to add `data-hover-shadow="true"` to the `NodeCard` `<li>` without any translation.

**Checkpoint**: US1 hover behaviors work independently and are covered by contract tests.

---

## Phase 4: User Story 2 - Read Who It's For as a proper list (Priority: P1)

**Goal**: Render the audience block as lead paragraph(s), a five-item unordered list, and a closing paragraph with no literal `- ` markers.

**Independent Test**: In both products and locales, confirm a lead paragraph, five list items, and a closing paragraph with no `- ` text and exposed list semantics; confirm an absent audience omits the heading and block.

### Tests for User Story 2

- [X] T013 [P] [US2] Create `src/shared/lib/audience.test.ts` covering paragraph/list segmentation, marker stripping, five-item count for each published product/locale, trimming, and empty/`null` producing no segments.
- [X] T014 [P] [US2] Amend `src/pages/product/ui/sections/ProductHero.test.tsx` to assert `<p>` lead, one five-item `<ul>`, trailing `<p>`, no rendered text starting with `- `, and unchanged omission when `audience` is `null`.

### Implementation for User Story 2

- [X] T015 [US2] Create `src/shared/lib/audience.ts` exporting the `AudienceSegment` union (`{ kind: 'paragraph'; text }` | `{ kind: 'list'; items }`) and a pure parser: split on `/\r?\n(?:[ \t]*\r?\n)+/`, trim/drop empties, treat a block whose every non-empty line matches `^-\s+` as a list (marker removed, items trimmed), otherwise a paragraph.
- [X] T016 [US2] Update `src/pages/product/ui/sections/ProductHero.tsx` to render parsed segments in order (`<p>` and `<ul><li>`), move `max-w-(--layout-faq-measure)` to the block wrapper, keep the heading, gap, and conditional omission (depends on T015).

**Checkpoint**: US2 renders a semantic, five-item audience list in both locales.

---

## Phase 5: User Story 3 - Keep expand/collapse motion smooth and accessible (Priority: P1)

**Goal**: Protect the existing disclosure animation, chevron synchronization, focus rings, reduced-motion immediacy, and rapid-toggle consistency while later hierarchy work changes surfaces.

**Independent Test**: Expand/collapse every employer, project, and achievement at desktop/tablet/mobile; confirm smooth open/close, synchronized chevron, no clip/jump/sibling shift, immediate reduced-motion state, visible unclipped focus rings, and consistent final state after rapid toggling.

### Tests for User Story 3 (regression guards; animation source intentionally unchanged)

- [X] T017 [P] [US3] Amend `src/shared/ui/Disclosure.test.tsx` to lock the animated panel contract: `grid-template-rows` transition, opacity class, chevron `data-disclosure-chevron` rotation, `aria-expanded`/`aria-controls`, collapsed `inert`/`aria-hidden`, and `motion-reduce:transition-none`.
- [X] T018 [US3] Add nested-open and rapid-toggle regression coverage to `src/pages/home/ui/sections/ExperienceSection.test.tsx`: opening a project inside an open employer, sibling disclosure independence, chevron sync, and consistent final state with no duplicated/lost content.

**Checkpoint**: Disclosure animation and accessibility are guarded before US7 changes surfaces; do not alter the animation approach in `src/shared/ui/Disclosure.tsx`.

---

## Phase 6: User Story 4 - Aligned card heights in the same row (Priority: P2)

**Goal**: Capability cards in the same row share a height, grow with content, and bottom-align trailing metadata, with no fixed heights.

**Independent Test**: In each Home Skills row and each product Feature state group at tablet/desktop, confirm shared top/bottom edges, aligned trailing metadata, no clipping when Spanish copy expands, natural mobile heights, and no implied row for single-card groups.

### Tests for User Story 4

- [X] T019 [P] [US4] Amend `src/pages/product/ui/sections/ProductFeatures.test.tsx` to assert `h-full` on `<li>`, wrapper, and article, and that trailing metadata is the article's last child.
- [X] T020 [P] [US4] Amend `src/pages/home/ui/sections/SkillsSection.test.tsx` to assert the card grid has no `items-start`, `h-full` on `<li>`/wrapper, and the trailing metadata policy.

### Implementation for User Story 4

- [X] T021 [US4] Update `src/shared/ui/CapabilityCard.tsx` to `flex h-full flex-col`, make the description `flex-1`, and move the status tag and technology tags into one bottom-aligned `mt-(--space-4)` trailing metadata block as the last child; keep all copy and props unchanged.
- [X] T022 [P] [US4] Update `src/pages/product/ui/sections/ProductFeatures.tsx` to apply `h-full` to the group `<li>` and the `RevealItem` wrapper.
- [X] T023 [P] [US4] Update `src/pages/home/ui/sections/SkillsSection.tsx` to remove the `items-start` override and apply `h-full` to the `<li>` and `RevealItem` wrapper.

**Checkpoint**: US4 equal-height rows work without fixed heights or truncation.

---

## Phase 7: User Story 5 - Scan technologies as recognizable tags (Priority: P2)

**Goal**: Each Technology entry renders as a distinct badge within its category group, in approved order and text.

**Independent Test**: On both products, confirm every Technology entry is a separate badge under its category label, wraps at 375 px without overflow/truncation, remains announced as list items, and Architecture headings/bodies are unchanged.

### Tests for User Story 5

- [X] T024 [P] [US5] Amend `src/pages/product/ui/sections/ProductTechnical.test.tsx` to assert one `<li>` badge per comma-separated segment in source order, `flex flex-wrap`/`break-words` wrapping classes, preserved category labels, and that Architecture items are not badge-converted.

### Implementation for User Story 5

- [X] T025 [US5] Update `src/pages/product/ui/sections/ProductTechnical.tsx` so `kind === 'stack'` items split their label on `,`, trim, drop empties, and render each segment as a badge `<li>` inside a wrapping `<ul>` (keep list semantics and order); leave Architecture headings/bodies unchanged (depends on T002 not required; no new icon).

**Checkpoint**: US5 Technology badges render and wrap correctly.

---

## Phase 8: User Story 6 - Recognize the Explore project action (Priority: P2)

**Goal**: The Explore project link becomes the card footer action with a trailing directional arrow that moves only on its own hover/focus, while the link stays the only interactive control.

**Independent Test**: On Home, confirm the published card shows one footer-aligned, underlined link with a trailing arrow; the arrow shifts on link hover/focus only; clicking the image/title/body does nothing; pending cards keep their non-interactive state; images are unchanged.

### Tests for User Story 6

- [X] T026 [P] [US6] Amend `src/shared/ui/ProductCard.test.tsx` to assert the published card has exactly one `<a>` with `mt-auto`/footer alignment, underline, a decorative `aria-hidden` arrow hook, and that the pending card has no link, arrow, or cursor styling.
- [X] T027 [P] [US6] Amend `src/test/ecosystem.contract.test.tsx` to assert each published card contains exactly one interactive navigation control and the image/title/body/empty space are not links.

### Implementation for User Story 6

- [X] T028 [US6] Update `src/shared/ui/ProductCard.tsx` to move the published link to the footer (`mt-auto pt-(--space-4)`), add the underline treatment and trailing `ArrowRightIcon` with the arrow hook, and leave the pending branch unchanged.
- [X] T029 [US6] Add the directional-arrow CSS to `src/app/styles/global.css`: shift only on `.ecosystem-explore-link:hover` under `(hover: hover) and (pointer: fine)` and on `:focus-visible`, using `--space-1`/motion tokens; remove the shift and transition under `prefers-reduced-motion: reduce`.

**Checkpoint**: US6 footer action and arrow work with the approved access model unchanged.

---

## Phase 9: User Story 7 - Scan Professional Experience as a clear hierarchy (Priority: P2)

**Goal**: Distinguish employer, client-project, and achievement levels via surface, border, indent, typography, elevation, and a non-color active state, without changing copy or the disclosure interaction.

**Independent Test**: At 375/768/1440 px, expand Globant and a project; confirm three distinguishable levels in grayscale, scannable collapsed dates, readable prose measure, subtle active state on open roots, unclipped nested focus rings, and unchanged copy/interaction.

### Tests for User Story 7

- [X] T030 [P] [US7] Amend `src/shared/ui/Disclosure.test.tsx` to assert `data-disclosure-root="true"`, `data-expanded` mirroring state, and that `activeClassName` is present only while expanded.
- [X] T031 [P] [US7] Amend `src/pages/home/ui/sections/ExperienceSection.test.tsx` to assert employer/project/achievement surface/border/indent/heading-level classes, the metadata row with tabular dates, and `max-w-(--layout-faq-measure)` on expanded prose.

### Implementation for User Story 7

- [X] T032 [US7] Update `src/shared/ui/Disclosure.tsx` to add a root `data-disclosure-root="true"` and `data-expanded` hook plus an optional `activeClassName` (appended only while expanded) without changing the animation, chevron, `inert`, or aria behavior.
- [X] T033 [P] [US7] Update `src/pages/home/ui/sections/experience/EmployerCard.tsx`: white surface + hairline border + larger padding, organization as an eyebrow, role as H3, a wrapping metadata row with tabular date range, the active ring/shadow via `activeClassName`, and prose measure on description paragraphs.
- [X] T034 [P] [US7] Update `src/pages/home/ui/sections/experience/ProjectCard.tsx`: `bg-surface-subtle` + hairline border + logical start indent, H4 client, active ring/shadow via `activeClassName`, and prose measure on context/responsibility paragraphs.
- [X] T035 [P] [US7] Update `src/pages/home/ui/sections/experience/AchievementItem.tsx`: transparent surface, top hairline separator, start indent, H5 title; no active surface state.

**Checkpoint**: US7 hierarchy is distinct in grayscale and preserves the US3 animation contract.

---

## Phase 10: User Story 8 - See the two Hero actions as a balanced pair (Priority: P2)

**Goal**: Both Hero actions share equal rendered width and height at every resolution while keeping their distinct variants and anchor semantics.

**Independent Test**: At 375/640/768/1024/1280/1440 px in EN/ES, measure both actions stacked and inline; confirm equal width/height, no truncation, no size change on interaction, and equal-or-stacked at 200% zoom.

### Tests for User Story 8

- [X] T036 [P] [US8] Amend `src/pages/home/ui/sections/HeroSection.test.tsx` to assert the action pair uses a grid with equal tracks/`auto-rows-fr`, a content-sized wrapper capped to `100%`, both `ButtonLink`s are `w-full justify-center text-center`, and labels/order/hrefs/variants are unchanged.

### Implementation for User Story 8

- [X] T037 [US8] Update `src/pages/home/ui/sections/HeroSection.tsx` to replace the flex action row with `grid w-full auto-rows-fr grid-cols-1 gap-(--space-3)` and, from `sm`, a content-sized wrapper (`sm:w-max sm:max-w-full sm:grid-cols-[repeat(2,minmax(0,1fr))]`); pass `w-full justify-center text-center` to both `ButtonLink`s with no hover/focus size utilities.

**Checkpoint**: US8 action pair is symmetric while stacked and side by side.

---

## Phase 11: Polish & Cross-Cutting Concerns

**Purpose**: Cleanup and validation across all stories

- [X] T038 [P] Update stale in-code doc comments to match the new behavior: `src/shared/ui/CapabilityCard.tsx` (no longer "height follows content / no equal height forced") and `src/pages/product/ui/sections/ProductTechnical.tsx` (no longer "lists names without badges").
- [X] T039 [P] Run the focused automated evidence command in `quickstart.md` §2 and confirm audience, badge, hover-hook, equal-height, ecosystem-link, experience, Hero-pair, and CSS-guard expectations.
- [X] T040 Run the full quality gates from `quickstart.md` §1 (`npm run lint`, `npm run format:check`, `npm run typecheck`, `npm run test`, `npm run build`) and record the real results; do not claim an unavailable or failed check as passing.
- [ ] T041 [P] Perform manual visual and responsive validation per `quickstart.md` §4 at 375/640/768/1024/1280/1440 px in EN/ES (hover/touch/reduced motion, equal heights, audience list, badges, Explore link, experience hierarchy, Hero pair) and capture implementation screenshots/recordings; label Proposed states as provisional.
- [ ] T042 [P] Run accessibility/regression checks: axe helper, reduced-motion, touch sticky-hover, keyboard focus-ring clipping, print, pending products, absent audience, and no-JS/prerender; confirm no new dependency, token, route, or content change.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — starts immediately.
- **Foundational (Phase 2)**: Depends on Setup — blocks US1 and US6 implementation.
- **User Stories (Phases 3–10)**: Depend on Foundational where noted; US2–US5, US7, US8 have no dependency on US1.
- **Polish (Phase 11)**: Depends on all target stories being complete.

### User Story Dependencies

- **US1 (P1)**: Needs T003–T005. No dependency on other stories.
- **US2 (P1)**: Independent (new parser + ProductHero).
- **US3 (P1)**: Tests only; must be completed before US7 and re-validated after US7.
- **US4 (P2)**: Independent; edits `CapabilityCard` plus US1-touched sections, so sequence after US1 to avoid same-file conflicts.
- **US5 (P2)**: Independent.
- **US6 (P2)**: Needs T002 and T003–T004; owns its own CSS task T029.
- **US7 (P2)**: Depends on US3 tests; introduces the `Disclosure` `activeClassName`/data hooks consumed by all three experience cards.
- **US8 (P2)**: Independent.

### Within Each User Story

- Tests (T006–T009, T013–T014, T017–T018, T019–T020, T024, T026–T027, T030–T031, T036) are written first and must fail before the corresponding implementation.
- Models/helpers before consumers (`audience.ts` before `ProductHero.tsx`; `hoverLift.ts` before consumers; `Disclosure.tsx` before experience cards).
- Shared primitives before section composition (`CapabilityCard` before its consumers).
- Story complete and validated before moving to the next priority.

### Parallel Opportunities

- Setup: T002 parallel with T001.
- Foundational: T003 → T004; T005 parallel with T003.
- US1: T006–T009 parallel; T010–T012 parallel after tests.
- US2: T013–T014 parallel; T015 → T016.
- US3: T017 parallel with T018.
- US4: T019–T020 parallel; T022–T023 parallel after T021.
- US5: T024 then T025.
- US6: T026–T027 parallel; T028 → T029.
- US7: T030–T031 parallel; T032 → T033/T034/T035 (latter three parallel).
- US8: T036 → T037.
- Polish: T038–T039 parallel; T041–T042 parallel after T040 passes.

---

## Parallel Example: User Story 1

```bash
# Tests first (parallel):
Task: "Extend src/test/product-motion.contract.test.tsx for the 017 hover allow-list"
Task: "Amend src/pages/product/ui/sections/ProductFeatures.test.tsx"
Task: "Amend src/pages/product/ui/sections/ProductProcess.test.tsx"
Task: "Amend src/pages/product/ui/sections/ArchitectureDiagram.test.tsx"

# Then implementation (parallel, different files):
Task: "Add hoverLift to ProductFeatures.tsx RevealItem"
Task: "Add group hooks to ProductProcess.tsx"
Task: "Add shadow hook to ArchitectureDiagram.tsx NodeCard"
```

## Parallel Example: User Story 7

```bash
# After T032 (Disclosure data hooks/activeClassName):
Task: "Rework EmployerCard.tsx hierarchy and active state"
Task: "Rework ProjectCard.tsx surface/indent and active state"
Task: "Rework AchievementItem.tsx separator/indent"
```

---

## Implementation Strategy

### MVP First (User Story 1 only)

1. Complete Phase 1 (Setup) and Phase 2 (Foundational).
2. Complete Phase 3 (US1) and run its contract tests.
3. **STOP and VALIDATE**: hover Feature cards, nodes, and process steps at 1280 px with pointer, touch, and reduced motion.
4. Demo the pointer-hover refinement.

### Incremental Delivery

1. Setup + Foundational → interaction vocabulary ready.
2. US1 → validate → deliver hover cohesion.
3. US2 → validate → deliver semantic audience list.
4. US3 → guard animation → deliver motion/accessibility safety net.
5. US4 → US5 → US6 → US7 → US8 in priority order, validating each independently.
6. Polish → gates, manual visual/responsive evidence, accessibility regression.

### Notes

- [P] tasks touch different files and have no dependency on an incomplete task.
- Tests must fail before the corresponding implementation; do not weaken existing contracts to pass.
- Do not add dependencies, tokens, routes, or copy; the ADR (T001) records the D-022 amendment.
- Commit and PR actions require explicit owner authorization; T040 reports quality-gate results only.
