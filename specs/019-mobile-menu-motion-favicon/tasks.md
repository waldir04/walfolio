---
description: "Task list for Mobile Menu Motion and Wal-Brand Favicon"
---

# Tasks: Mobile Menu Motion and Wal-Brand Favicon

**Input**: Design documents from `/specs/019-mobile-menu-motion-favicon/`

**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/menu-dialog.contract.md`, `contracts/document-head.contract.md`, `quickstart.md`

**Tests**: Required. SC-007 and the plan mandate automated coverage for open, every close path, reduced motion, rapid interruption, bounded fallback, and the duplicate-link invariant.

**Organization**: Tasks are grouped by user story so each story remains independently implementable and testable.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different file, no dependency on incomplete work)
- **[Story]**: `US1`, `US2`, `US3` for user-story phases only
- Every task includes an exact file path

## Path Conventions

Single static React frontend at the repository root: `src/`, `public/`, `scripts/`, and the static HTML shells. No `frontend/` or `backend/` directories.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Confirm the owner-supplied input and the existing quality-gate baseline.

- [X] T001 [P] Verify `public/logo.svg` matches the approved identity in `contracts/document-head.contract.md` (32×32, `viewBox="0 0 32 32"`, `#0B1215` background, `#34D399` W mark, `aria-label="Walfolio"`); leave the file unchanged.
- [X] T002 [P] Confirm the canonical scripts `lint`, `format:check`, `typecheck`, `test`, and `build` exist in `package.json` and run them once to record a green baseline.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Shared motion API, menu timing model, and reduced-motion/print safety that user stories consume.

**⚠️ CRITICAL**: No user-story implementation begins until this phase is complete.

- [X] T003 [P] Export the existing `usePrefersReducedMotion` hook from `src/features/section-motion/index.ts` without changing `src/features/section-motion/model/usePrefersReducedMotion.ts`.
- [X] T004 [P] Add print and reduced-motion safety rules for menu layers in `src/app/styles/global.css`: `[data-menu-layer]` and `[data-menu-item]` render fully visible with no transform/opacity animation in `@media print` and `@media (prefers-reduced-motion: reduce)`; do not alter existing hover-lift rules.
- [X] T005 [P] Create `src/features/site-navigation/model/menuMotion.ts` with the `MenuPhase` union (`'closed' | 'opening' | 'open' | 'closing'`), `CloseIntent` union (`{ kind: 'trigger' } | { kind: 'destination'; href: string } | { kind: 'desktop' } | { kind: 'none' }`), entrance/exit delay derivation, and entrance/exit variant builders using only `MOTION_REVEAL_DURATION_SECONDS` (500 ms), `MOTION_STAGGER_STEP_MS` (50 ms), `MOTION_STAGGER_MAX_ITEMS` (4), `MOTION_STAGGER_MAX_SPREAD_MS` (200 ms), `MOTION_REVEAL_OFFSET_PX` (24 px), `MOTION_REVEAL_SCALE_START` (0.98), and `MOTION_EASING_STANDARD` (`cubic-bezier(0.2, 0, 0, 1)`) imported from `section-motion`; expose the derived completion budget of 750 ms and no new visual literal.
- [X] T006 [P] Create `src/features/site-navigation/model/menuMotion.test.ts` covering the entrance delays (backdrop 0 ms, panel 50 ms, destinations 50 ms + clamped `groupDelay(index)`, contact 250 ms), the reversed exit order, the 4-item clamp, the 750 ms budget, and reduced-motion zeroed durations/delays.
- [X] T007 [P] Export the new phase, close-intent, delay, budget, and variant APIs from `src/features/site-navigation/index.ts`.

**Checkpoint**: Shared motion model and reduced-motion safety are ready; user stories can proceed.

---

## Phase 3: User Story 1 — Mobile menu opens and closes with polished motion (Priority: P1) 🎯 MVP

**Goal**: Add the phased entrance/exit choreography to the native modal menu while preserving native semantics, immediate usability, focus behavior, reduced motion, and deterministic interruption.

**Independent Test**: On a mobile viewport, open and close the menu through the close control, Escape, destination selection, and the desktop breakpoint crossing; verify the choreography, focus target, reduced-motion immediacy, interruption handling, and absence of duplicate links.

### Tests for User Story 1

- [X] T008 [US1] Extend `src/features/site-navigation/ui/MobileNav.test.tsx` with deterministic-timer tests for entrance layers and immediate destination/contact usability, the close control, Escape, destination focus, desktop crossing, and repeated opens; use `vi.useFakeTimers` and the existing native-dialog shim.
- [X] T009 [US1] Extend `src/features/site-navigation/ui/MobileNav.test.tsx` with interruption and robustness cases: close during opening, two close requests producing one lifecycle, bounded fallback when animation completion is not reported, reduced motion with no timer and synchronous state, exactly one exposed close control, and no duplicate links while closed.
- [X] T010 [P] [US1] Extend `src/test/accessibility.test.tsx` to run the existing axe suite with the mobile menu open and assert no new violations.

### Implementation for User Story 1

- [X] T011 [US1] Rewrite `src/features/site-navigation/model/useMenuDialog.ts` as the phased state machine. Expose `phase`, `isOpen` (`phase !== 'closed'`), `dialogOpen`, `closeIntent`, and `contentMounted`; `open()` calls `showModal()` and schedules `opening → open`; every close path enters `closing` exactly once and finalizes at the derived budget by setting `closed`, calling `dialog.close()`, unmounting content, and applying the stored intent exactly once; reduced motion applies open/close synchronously with no timer; a ref guard rejects stale timers; a native `cancel` listener calls `preventDefault()` and routes Escape through `close({ kind: 'trigger' })`; a native `close` listener syncs external closes with `{ kind: 'none' }`; the desktop media-query crossing uses `{ kind: 'desktop' }` and focuses `[data-desktop-nav] a, [data-header-brand]`.
- [X] T012 [P] [US1] Rewrite `src/features/site-navigation/ui/MobileMenuDialog.tsx` so the native `<dialog>` and `::backdrop` are transparent, an internal `aria-hidden` `data-menu-backdrop` layer and an opaque `data-menu-panel` carry the visual surface, and `motion.div`/`motion.li` wrappers (`data-menu-layer`/`data-menu-item`) animate only opacity and transform with the entrance/exit delays from `menuMotion.ts`; keep `data-menu-phase`, the existing `nav > ul > li > a` order, the four labels/destinations, and the contact action after the nav; render content only while `contentMounted`; do not add semantics, focusability, layout styles, or reordering.
- [X] T013 [US1] Update `src/features/site-navigation/ui/MobileNav.tsx` to consume `menu.phase` and `menu.contentMounted`: the header trigger is `aria-expanded` while `phase !== 'closed'`, is `aria-hidden="true"` with `tabIndex={-1}` while not closed, and the dialog passes the phase/content state without duplicating the close control.

**Checkpoint**: User Story 1 is independently functional and testable; this is the MVP.

---

## Phase 4: User Story 2 — Browser identity on every published page (Priority: P2)

**Goal**: Serve the approved Wal mark and theme color on every published English/Spanish document, including both not-found documents.

**Independent Test**: Load each of the eight published documents, confirm the tab icon resolves from `/logo.svg`, the theme color is `#0B1215`, the 404 documents stay `noindex`, and no failed or unapproved icon request occurs.

### Implementation for User Story 2

- [X] T014 [P] [US2] Add exactly one `<link rel="icon" href="/logo.svg" type="image/svg+xml" />` and one `<meta name="theme-color" content="#0B1215" />` to `index.html` and `404.html`.
- [X] T015 [P] [US2] Add the same two tags to `es/index.html` and `es/404.html`.
- [X] T016 [P] [US2] Add the same two tags to `products/walday/index.html` and `products/walplay/index.html`.
- [X] T017 [P] [US2] Add the same two tags to `es/products/walday/index.html` and `es/products/walplay/index.html`.
- [X] T018 [US2] Extend `scripts/check-dist.mjs` to fail when `dist/logo.svg` is missing, when a required document lacks exactly one approved icon link or one `#0B1215` theme-color meta, or when an unapproved icon variant (apple-touch, mask, manifest, or raster icon) appears; keep the existing published-document, language, prerender, and preview-exclusion checks.
- [X] T019 [P] [US2] Update `src/test/document.test.ts`: replace the "no favicon" assertion with the exact approved icon and theme-color tags, and keep the existing no-other-metadata/no-raster/no-analytics assertions except for the now-approved `/logo.svg` reference.
- [X] T020 [P] [US2] Create `src/test/favicon.contract.test.ts` reading all eight published shells plus `public/logo.svg`; assert the asset identity, exactly one approved icon and theme-color per document, the unchanged `noindex` 404 metadata, and the absence of apple-touch, mask, manifest, or raster icon references.
- [X] T021 [P] [US2] Extend `src/test/prerender.contract.test.ts` to assert `injectPrerenderedHtml` preserves pre-existing favicon and theme-color tags in the shell and does not duplicate them.

**Checkpoint**: User Story 2 works independently of the menu; every published document exposes the approved identity.

---

## Phase 5: User Story 3 — Desktop hover and focus affordance (Priority: P3)

**Goal**: Add the already-approved restrained desktop hover/focus lift without changing layout, focus visibility, or the verified reference.

**Independent Test**: At 1440 px, hover and keyboard-focus the desktop navigation links; confirm the 4 px transform-only lift, an unchanged focus-visible outline, no layout shift, and suppression under reduced motion or touch-only input.

### Implementation for User Story 3

- [X] T022 [P] [US3] Apply `HOVER_LIFT_CLASS` from `@/features/section-motion` to each desktop navigation link in `src/widgets/site-chrome/ui/SiteHeader.tsx`; do not change the link markup, labels, destinations, target sizes, or focus-visible styles.
- [X] T023 [P] [US3] Update `src/test/navigation-links.contract.test.tsx` to assert that desktop navigation links carry the approved hover-lift contract and that the header order, destinations, and single Contact CTA remain unchanged.

**Checkpoint**: Desktop affordance is delivered within approved tokens, or omitted and documented at review if it cannot meet the verified reference.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Final verification, evidence, and governance checks across all stories.

- [X] T024 [P] Run the full canonical checks (`npm run lint`, `npm run format:check`, `npm run typecheck`, `npm run test`, `npm run build`) and record the real results, including the post-build `scripts/check-dist.mjs` output.
- [X] T025 Perform manual validation from `quickstart.md` at 390 px, 768 px, and 1440 px for every open/close path, reduced motion, print preview, rapid interruption, focus visibility, and horizontal overflow; capture screenshots or a recording from the running implementation and note any width that could not be checked.
- [X] T026 Measure the bundle-size delta between the pre-feature and post-feature `dist/` output, confirm no dependency was added in `package.json`/`package-lock.json`, and report the measured delta to the owner.
- [X] T027 Confirm the implementation made no edits to `docs/design/design-system.md`, `docs/design/implementation-decisions.md`, `docs/product-overview.md`, or `.specify/memory/constitution.md`; verify OI-01 and OI-13 remain open and no design status was silently changed.
- [X] T028 [P] Review the final diff for `src/features/site-navigation/`, `src/features/section-motion/`, `src/widgets/site-chrome/`, `src/app/styles/global.css`, the static shells, and `scripts/check-dist.mjs`; remove dead code, confirm zero unexpected warnings/unhandled rejections, and ensure no unrelated changes are staged.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies; can start immediately.
- **Foundational (Phase 2)**: Depends on Setup; blocks all user stories.
- **User Stories (Phases 3–5)**: Depend on Foundational.
  - US1, US2, and US3 touch mostly disjoint files and may proceed in parallel after Phase 2.
  - Sequential order if staffed by one developer: US1 → US2 → US3.
- **Polish (Phase 6)**: Depends on all desired stories being complete.

### User Story Dependencies

- **US1 (P1)**: Depends only on Phase 2 (`menuMotion.ts`, reduced-motion export, CSS safety). No dependency on US2 or US3.
- **US2 (P2)**: Depends only on Setup and the owner-supplied `public/logo.svg`. No dependency on US1 or US3.
- **US3 (P3)**: Depends only on the existing `section-motion` hover API. No dependency on US1 or US2, though it is lowest priority.

### Within Each User Story

- Tests are written first and must fail before the implementation they cover.
- `menuMotion.ts` before `useMenuDialog.ts` and `MobileMenuDialog.tsx`.
- State machine and dialog before `MobileNav.tsx` trigger integration.
- HTML shell tags before `scripts/check-dist.mjs` and the favicon contract tests.
- Desktop class change before the navigation contract assertion.

### Parallel Opportunities

- T001 and T002 (Setup) can run together.
- T003, T004, and T005 can run together; T006 and T007 can run together after T005.
- T008 → T009 (same test file, sequential); T010 can run alongside them. T011 and T012 can run together; T013 follows both.
- T014–T017 (all shell edits) can run together; T019, T020, and T021 can run together after the shells are tagged.
- T022 and T023 can run together.
- T024, T026, T027, and T028 can run in parallel; T025 depends on the build from T024.

---

## Parallel Example: User Story 1

```bash
# Write the failing tests first:
Task: "T008: MobileNav.test.tsx entrance, close-path, and focus cases"
Task: "T009: MobileNav.test.tsx interruption, fallback, and reduced-motion cases"
Task: "T010: accessibility.test.tsx open-menu axe run"

# After the motion model exists, build the state machine and dialog together:
Task: "T011: useMenuDialog.ts phase machine and close intents"
Task: "T012: MobileMenuDialog.tsx animated backdrop/panel/destinations/contact"

# Then integrate the phase-aware trigger:
Task: "T013: MobileNav.tsx trigger and dialog phase contract"
```

## Parallel Example: User Story 2

```bash
# Tag every shell in parallel:
Task: "Add favicon/theme tags to index.html and 404.html"
Task: "Add favicon/theme tags to es/index.html and es/404.html"
Task: "Add favicon/theme tags to the English product shells"
Task: "Add favicon/theme tags to the Spanish product shells"

# Then write the verification layer in parallel:
Task: "Extend scripts/check-dist.mjs"
Task: "Update src/test/document.test.ts"
Task: "Create src/test/favicon.contract.test.ts"
Task: "Extend src/test/prerender.contract.test.ts"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup.
2. Complete Phase 2: Foundational.
3. Complete Phase 3: User Story 1.
4. **STOP and VALIDATE**: run US1 tests and manually verify every close path, reduced motion, and interruption at 390 px and 768 px.
5. Deliver the MVP if accepted.

### Incremental Delivery

1. Setup + Foundational → shared motion model ready.
2. US1 → menu motion MVP, independently validated.
3. US2 → browser identity on all published documents, independently validated.
4. US3 → restrained desktop affordance, validated or omitted and documented.
5. Polish → canonical checks, evidence, bundle delta, and governance confirmation.

### Parallel Team Strategy

With multiple developers after Phase 2:

- Developer A: US1 (`site-navigation` model and UI).
- Developer B: US2 (static shells, `check-dist.mjs`, favicon tests).
- Developer C: US3 (`SiteHeader.tsx`, navigation contract test).
- Integration owner: Phase 6 validation and evidence.

---

## Notes

- `[P]` tasks touch different files and have no incomplete dependency.
- `[Story]` labels preserve traceability to `spec.md`.
- Motion values are imported, never hard-coded; the 750 ms completion budget is derived, not a new token.
- Tests use fake timers and the existing native-dialog shim; no real elapsed time.
- Do not mark OI-01 or OI-13 resolved and do not edit design or product documents.
- No commit, tag, push, or PR is created unless the owner explicitly authorizes it.
