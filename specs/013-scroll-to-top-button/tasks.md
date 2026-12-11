---

description: "Task list for Global Scroll to Top Button"
---

# Tasks: Global Scroll to Top Button

**Input**: Design documents from `/specs/013-scroll-to-top-button/`

**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: The specification (§5.10) explicitly mandates automated coverage, so test tasks are included. Write each story's tests first and confirm they fail before implementing that story.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing. The shared scroll-visibility store is the only foundational blocker; everything else lands in the story that owns it.

**Path Conventions**: Single React/Vite application at the repository root (`src/`). Tests are colocated with the modules or live in `src/test/` as noted. Imports use the existing `@/` alias.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies on incomplete tasks)
- **[Story]**: Which user story this task belongs to (US1–US6)
- Exact file paths are included in every task

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Scaffold the new feature slice and add the shared icon asset. No behavior yet.

- [X] T001 Create the feature slice scaffold with a public API file `src/features/scroll-to-top/index.ts` that re-exports the model (`useScrollVisibility`, `scrollToTop`) and the UI (`ScrollToTopButton`); the referenced modules are created in later tasks.
- [X] T002 [P] Add `ArrowUpIcon` to `src/shared/ui/icons.tsx` following the existing 24×24 Lucide-style decorative geometry (`aria-hidden` and `focusable="false"` behavior consistent with the other icons); it must not carry an accessible name.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: The single shared visibility mechanism consumed by the component and all stories.

**⚠️ CRITICAL**: US1–US6 depend on this store. Do not start story work until it is complete.

- [X] T003 Implement `src/features/scroll-to-top/model/scrollVisibility.ts` as a per-mount external store (`useSyncExternalStore` compatible) that reads `ScrollPosition.offset = window.scrollY` (fallback `window.pageYOffset`) and `viewportHeight = window.innerHeight`, derives `ScrollVisibility = 'hidden' | 'visible'` with the exact rule "visible when `offset >= viewportHeight`, hidden when `offset < viewportHeight`", subscribes to `scroll` as a passive listener, returns a memoized boolean/`ScrollVisibility` snapshot so re-renders occur only when the result changes, returns `hidden` as the `getServerSnapshot` without touching `window`, and removes every listener on unsubscribe. No storage, timers, URL parsing, or page branching.

**Checkpoint**: Foundation ready — the visibility mechanism exists and is safe on the server.

---

## Phase 3: User Story 1 — Return to the top from any long Walfolio page (Priority: P1) 🎯 MVP

**Goal**: One shared floating control, composed once by `App`, that returns the current document to its top in one activation on Home, Walday, Walplay, and any future page.

**Independent Test**: Render `App` with Home, Walday, and Walplay page elements, set the scroll position at or beyond one viewport, activate the control, and confirm each page calls native scrolling to `top: 0`; assert exactly one control per rendered document and that activating it hides it once the scroll position returns below the threshold.

### Tests for User Story 1 ⚠️

> Write these first and confirm they fail before T006–T009.

- [X] T004 [P] [US1] Add activation and single-instance tests in `src/features/scroll-to-top/ui/ScrollToTopButton.test.tsx`: at `scrollY >= innerHeight` on Home, a Walday-style product page, and a Walplay-style product page, clicking the control calls `window.scrollTo` toward `top: 0` exactly once and does not throw when the scroll position returns to the top; assert `getAllByRole('button', { name: /scroll to top/i })` has length 1.
- [X] T005 [P] [US1] Extend `src/app/App.test.tsx` to assert that `App` renders exactly one element with `data-scroll-to-top="true"` for the default Home page, a supplied product page element, a supplied arbitrary page element, and `NotFoundPage`, and that no page component renders its own copy.

### Implementation for User Story 1

- [X] T006 [P] [US1] Implement `src/features/scroll-to-top/model/scrollToTop.ts`: call `window.scrollTo({ top: 0, behavior: 'smooth' })` by default (safe default when `matchMedia` is unavailable) and fall back to `window.scrollTo(0, 0)` if the option-object form is unavailable; it must not use a scrolling library, modify scroll restoration, or change focus.
- [X] T007 [US1] Implement `src/features/scroll-to-top/ui/ScrollToTopButton.tsx` as a native `<button type="button" data-scroll-to-top="true">` that reads visibility from T003, reads its accessible name from the catalogue via `useMessages()` (`messages.common.scrollToTop`, never hardcoded), renders `ArrowUpIcon` as a decorative SVG, and calls `scrollToTop()` on activation. Style it only with existing tokens: circular (`--radius-circle`), white surface, navy icon/border, existing shadow, hover/active surface tokens, and the global `:focus-visible` outline; include `min-h-(--layout-target-min)` and `min-w-(--layout-target-min)`.
- [X] T008 [US1] Fix the public API in `src/features/scroll-to-top/index.ts` so it exports exactly the component and model functions created in T003, T006, and T007 with explicit types.
- [X] T009 [US1] Compose exactly one `<ScrollToTopButton />` inside `LocaleProvider` in `src/app/App.tsx`, after `{page ?? <HomePage />}`, so every rendered page inherits it and no page component imports it.
- [X] T010 [P] [US1] Create `src/test/scroll-to-top.contract.test.ts` asserting: `App.tsx` composes exactly one `ScrollToTopButton` inside `LocaleProvider`; no file under `src/pages/**`, `src/widgets/**`, or `src/features/**` other than the feature slice imports it; the component contains `data-scroll-to-top="true"`, the catalogue key `common.scrollToTop`, `ArrowUpIcon`, the target-size token, and no URL/path branching.
- [X] T011 [US1] Run `npx vitest run src/features/scroll-to-top` and `npx vitest run src/app/App.test.tsx`, then fix failures without weakening assertions or adding console output.

**Checkpoint**: A single shared control returns each page to the top and is inherited by every page through `App`.

---

## Phase 4: User Story 2 — See the control only after meaningful scrolling (Priority: P1)

**Goal**: The control is hidden at the top, appears at or beyond one viewport, hides again below it, never appears on short documents, and never shifts layout.

**Independent Test**: With deterministic `window.scrollY` and `window.innerHeight`, assert hidden at the top, hidden below the threshold, visible at exactly one viewport and above, hidden after returning, hidden on a document whose maximum scroll is under one viewport, and that the hidden control is inert, `aria-hidden`, and out of the tab order.

### Tests for User Story 2 ⚠️

> Write these first and confirm they fail before T014–T015.

- [X] T012 [P] [US2] Add `src/features/scroll-to-top/model/scrollVisibility.test.ts` covering the exact boundary (`scrollY = innerHeight - 1` hidden, `scrollY = innerHeight` visible), transitions in both directions, `window.scrollY` fallback to `window.pageYOffset`, short documents (maximum scroll less than one viewport) never becoming visible, direct load already below the threshold resolving visible without an extra scroll, and `getServerSnapshot` returning hidden with no `window` access.
- [X] T013 [P] [US2] Add hidden/visible DOM-state tests in `src/features/scroll-to-top/ui/ScrollToTopButton.test.tsx`: hidden state has `inert`, `aria-hidden="true"`, `tabIndex={-1}`, `opacity-0`, `pointer-events-none`, is absent from the accessibility tree, and produces no document-flow space; visible state removes `inert`/`aria-hidden`, is focusable once, and exposes the name; dispatching `scroll` at each boundary updates the state without a reload.

### Implementation for User Story 2

- [X] T014 [US2] Update `ScrollToTopButton.tsx` to always mount the button and toggle the full hidden presentation required by the contract: `inert`, `aria-hidden="true"`, `tabIndex={-1}`, `pointer-events-none`, and `opacity-0` versus `opacity-100`, with a token transition (`duration-(--motion-duration-fast)`, `ease-(--motion-easing-standard)`, `motion-reduce:transition-none`); the control must remain fixed/out of flow so no surrounding content moves.
- [X] T015 [US2] Add `resize` and `orientationchange` handling to `src/features/scroll-to-top/model/scrollVisibility.ts` so the viewport-relative threshold is re-read from the new `window.innerHeight`, and confirm a notification is not emitted when the derived result is unchanged.

**Checkpoint**: Visibility matches the document position exactly, short pages stay clean, and no layout shift occurs.

---

## Phase 5: User Story 3 — Operate the control accessibly and with reduced motion (Priority: P1)

**Goal**: A keyboard or motion-sensitive visitor can reach, understand, and activate the control; activation moves focus to page content; reduced motion is honored; the control never interferes with dialogs.

**Independent Test**: On Home and a product page, Tab reaches the control once with a focus indicator, Enter and Space activate it, focus lands on the `#main-content` heading with `preventScroll`, hiding a focused control transfers focus, and reduced motion switches the scroll behavior from smooth to auto.

### Tests for User Story 3 ⚠️

> Write these first and confirm they fail before T019–T021.

- [X] T016 [P] [US3] Add `src/features/scroll-to-top/model/scrollToTop.test.ts` covering: default smooth behavior; `prefers-reduced-motion: reduce` selecting `'auto'`; `matchMedia` unavailable selecting smooth; option-object scrolling unavailable falling back to `window.scrollTo(0, 0)`; and no scroll-library or timer usage.
- [X] T017 [P] [US3] Add keyboard, focus, and focus-recovery tests in `src/features/scroll-to-top/ui/ScrollToTopButton.test.tsx`: Tab reaches the control exactly once when visible, Enter and Space activate it, focus lands on the first `h1`/`h2`/`h3`/`[data-focus-target]` inside `#main-content` (or `#main-content`) with `tabindex="-1"` and `preventScroll: true`, and focus moves to the same target when the control hides while focused; hidden state is never reachable by Tab.
- [X] T018 [P] [US3] Extend `src/test/accessibility.test.tsx` with visible-state axe scans for Home, Walday, and Walplay asserting zero violations, a single accessible button name, and a decorative icon.

### Implementation for User Story 3

- [X] T019 [P] [US3] Extract `focusElementById` from `src/features/site-navigation/model/useAnchorFocus.ts` into `src/shared/lib/focusTarget.ts` with explicit types, move `focusAnchorTarget` there or re-export it, and update `useAnchorFocus.ts` to import the helper without changing anchor or skip-link behavior.
- [X] T020 [US3] Implement focus transfer in `ScrollToTopButton.tsx`: after activation, focus the page-start target inside `#main-content` via the shared helper with `preventScroll: true`; when visibility turns hidden while the control holds focus, move focus to the same target. Do not steal focus on load and do not add a keyboard trap or custom tab sequence.
- [X] T021 [US3] Add reduced-motion selection to `scrollToTop.ts` using `window.matchMedia('(prefers-reduced-motion: reduce)').matches` evaluated at activation time, choosing `'auto'` when true and `'smooth'` otherwise.

**Checkpoint**: The control meets the internal WCAG 2.2 AA bar, respects reduced motion, and leaves focus in a usable place.

---

## Phase 6: User Story 4 — Trust the control across navigation and history (Priority: P1)

**Goal**: Direct loads, internal navigation, back/forward, bfcache restoration, and future client-side transitions always reflect the current document's scroll position with no stale state or duplicates.

**Independent Test**: Dispatch `pageshow` (including `persisted: true`), `popstate`, and `resize` with controlled scroll values and assert the control re-derives from the restored position; assert a fresh mount starts from its own position, subscriptions are removed on unmount, and repeated renders/locale changes never add a second control.

### Tests for User Story 4 ⚠️

> Write these first and confirm they fail before T024.

- [X] T022 [P] [US4] Extend `src/features/scroll-to-top/model/scrollVisibility.test.ts` with `pageshow` (including bfcache `persisted`), `popstate`, direct-load-below-threshold, and no-scroll-while-restored cases, plus listener cleanup assertions (`removeEventListener` for `scroll`, `resize`, `orientationchange`, `pageshow`, `popstate`) and a single-store-per-mount isolation check.
- [X] T023 [P] [US4] Add an integration assertion in `src/app/App.test.tsx` that re-rendering `App` with a different page, locale, or viewport never produces a second `data-scroll-to-top` element and that the control reflects the current page's scroll position after the new page settles.

### Implementation for User Story 4

- [X] T024 [US4] Add `pageshow` (including bfcache restoration, where no scroll event fires) and `popstate` listeners to `src/features/scroll-to-top/model/scrollVisibility.ts`, each re-deriving the snapshot through the same code path, without parsing the URL or branching on route/page identity.

**Checkpoint**: State stays correct across loads, navigation, history traversal, and cache restoration.

---

## Phase 7: User Story 5 — Understand the control in the active language (Priority: P2)

**Goal**: The accessible name is "Scroll to top" in English and "Volver al inicio" in Spanish, sourced from the catalogue, updating on in-memory locale changes.

**Independent Test**: Render the control under an English and a Spanish `LocaleProvider` and assert the accessible name; switch locale in memory and assert the name updates without changing visibility or duplicating the control; confirm the Spanish key is in the approved inventory and absent from the fallback inventory.

### Tests for User Story 5 ⚠️

> Write these first and confirm they fail before T026–T028.

- [X] T025 [P] [US5] Add bilingual and locale-change tests in `src/features/scroll-to-top/ui/ScrollToTopButton.test.tsx`: English name "Scroll to top", Spanish name "Volver al inicio", in-memory locale change updating the name while preserving visibility and single-instance, and a source assertion that the label resolves through `messages.common.scrollToTop` rather than a literal.

### Implementation for User Story 5

- [X] T026 [P] [US5] Add `common.scrollToTop: 'Scroll to top'` to the `common` block in `src/shared/i18n/en.ts`.
- [X] T027 [US5] Add `common.scrollToTop: 'Volver al inicio'` to the `common` block in `src/shared/i18n/es.ts` and add `'common.scrollToTop'` to `approvedSpanishStructuralKeys`; do not add editorial copy.
- [X] T028 [US5] Update `src/shared/i18n/translation-inventory.test.ts` so the approved-key expectation includes `common.scrollToTop` and the Spanish fallback inventory snapshot no longer lists it.

**Checkpoint**: Both locales are correct and the catalogue remains the single source of the label.

---

## Phase 8: User Story 6 — Use the control at any supported width on every page (Priority: P2)

**Goal**: The control is fixed bottom-right, at least 44 px, clear of safe-area insets, below modal top layers, and never overlaps navigation, footer, gallery, lightbox, or anchor targets at supported widths.

**Independent Test**: Source-contract tests confirm token-only spacing with safe-area `env()` values and a stacking order below the skip link; render checks at 375, 768, 1024, 1280, and 1440 px confirm the same single placement; manual browser validation confirms reachability and no overlap.

### Tests for User Story 6 ⚠️

> Write these first and confirm they fail before T031–T032.

- [X] T029 [P] [US6] Add `src/features/scroll-to-top/ui/ScrollToTopButton.tsx` to `src/test/target-size.contract.test.ts` and assert it consumes `min-h-(--layout-target-min)` and `min-w-(--layout-target-min)`; keep the existing entries passing.
- [X] T030 [P] [US6] Extend `src/test/styles.contract.test.ts` to assert the `.scroll-to-top` component class uses existing token spacing (`var(--space-…)`) plus `env(safe-area-inset-bottom)` and `env(safe-area-inset-right)`, a fixed position, no document-flow space, a stacking value below the skip link's `z-50`, and no raw visual values or arbitrary utilities.

### Implementation for User Story 6

- [X] T031 [US6] Add the `.scroll-to-top` component class to `src/app/styles/global.css` under `@layer components` with `position: fixed`, `inset-block-end: calc(var(--space-5) + env(safe-area-inset-bottom, 0px))`, `inset-inline-end: calc(var(--space-5) + env(safe-area-inset-right, 0px))`, and a stacking value below the skip link (`z-40`); document it as Proposed responsive behavior. Apply the class to the button in `ScrollToTopButton.tsx` and remove any conflicting placement utilities.
- [X] T032 [US6] Verify the control remains behind native `<dialog>` top layers (no manual layering that would raise it), does not reserve flow space, and that all appearance values still come from existing tokens.

**Checkpoint**: Placement is safe, reachable, and token-governed at every supported width.

---

## Phase 9: Polish & Cross-Cutting Concerns

**Purpose**: Prove the feature and the repository gates.

- [X] T033 [P] Run the canonical gates from the repository root — `npm run lint`, `npm run format:check`, `npm run typecheck`, `npm test`, `npm run build` — and fix any failure without suppressing warnings, lowering coverage, or adding dependencies. Skip and report any script that is unavailable rather than inventing a result.
- [X] T034 [P] Confirm `package.json`, `package-lock.json`, `src/app/styles/tokens.css`, and page metadata/content are unchanged, proving no new dependency, token, router, or content; verify the built/prerendered pages contain exactly one hidden `data-scroll-to-top` element each.
- [ ] T035 Perform the manual browser validation matrix from `specs/013-scroll-to-top-button/quickstart.md` §3: Home, Walday, and Walplay in English and Spanish at 375, 768, 1024, 1280, and 1440 px; direct loads, internal navigation, back/forward and bfcache; keyboard-only and touch activation; reduced motion; open mobile menu and lightbox; notched-device safe areas. Capture real implementation evidence and document any deviation without claiming unverified pixel fidelity.
- [X] T036 Re-read `specs/013-scroll-to-top-button/checklists/` and `contracts/scroll-to-top.contract.md` and confirm every automated and manual obligation is met; record any remaining gap explicitly. Do not commit, push, or open a Pull Request without explicit owner authorization.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — start immediately.
- **Foundational (Phase 2)**: Depends on Setup — BLOCKS all user stories.
- **User Story 1 (Phase 3)**: Depends on Foundational.
- **User Story 2 (Phase 4)**: Depends on Foundational; consumes the component from US1, so run after US1.
- **User Story 3 (Phase 5)**: Depends on Foundational and US1; adds focus/reduced-motion to the shared component.
- **User Story 4 (Phase 6)**: Depends on Foundational and US1; extends the store and App-level assertions.
- **User Story 5 (Phase 7)**: Depends on US1; catalogue-only and independently testable.
- **User Story 6 (Phase 8)**: Depends on US1; placement/contract work on the shared component.
- **Polish (Phase 9)**: Depends on all desired stories.

### User Story Dependencies

- **US1 (P1)**: After Foundational — no story dependencies.
- **US2 (P1)**: After US1 — visibility presentation is layered onto the same component; still independently testable.
- **US3 (P1)**: After US1 — independent of US2; focus and reduced motion are separable.
- **US4 (P1)**: After US1 — independent of US2/US3; listener and state correctness only.
- **US5 (P2)**: After US1 — independent of US2–US4; label and catalogue only.
- **US6 (P2)**: After US1 — independent of US2–US5; placement and contracts only.

### Within Each User Story

- Write tests first and confirm they fail before the implementation tasks in the same story.
- Model/helper changes before component wiring; component wiring before contract tests.
- Keep the store the single visibility authority; never add a second scroll listener.

### Parallel Opportunities

- T001 and T002 (scaffold and icon).
- US1 tests T004 and T005; T006 can proceed alongside T007 only after T003 exists (same story ordering still applies).
- US2 tests T012 and T013.
- US3 tests T016, T017, T018; T019 (helper extraction) is independent of T020/T021.
- US4 tests T022 and T023.
- US5 T026 and T027 in parallel; T028 after both.
- US6 tests T029 and T030.
- T033 and T034 in Polish.
- US5 and US6 can run in parallel once US1 is complete, as can US2, US3, and US4 across separate developers because they touch different files except the shared component (coordinate `ScrollToTopButton.tsx` edits).

---

## Parallel Example: User Story 3

```bash
# Tests first (different files):
Task: "scrollToTop.test.ts reduced-motion, smooth, and fallback coverage"
Task: "ScrollToTopButton.test.tsx keyboard, focus destination, and focus recovery"
Task: "accessibility.test.tsx visible-state axe scans on Home, Walday, Walplay"

# Then implementation:
Task: "Extract focusElementById to src/shared/lib/focusTarget.ts"
Task: "Focus transfer and hide-while-focused recovery in ScrollToTopButton.tsx"
Task: "Reduced-motion selection in scrollToTop.ts"
```

## Parallel Example: User Story 5 and User Story 6

```bash
# US5 catalogue work:
Task: "Add common.scrollToTop to en.ts and es.ts with approvedSpanishStructuralKeys"
Task: "Update translation-inventory.test.ts snapshots"

# US6 placement work:
Task: "Add .scroll-to-top safe-area class to global.css"
Task: "Extend styles.contract.test.ts and target-size.contract.test.ts"
```

---

## Implementation Strategy

### MVP First (User Story 1)

1. Complete Phase 1: Setup.
2. Complete Phase 2: Foundational (the shared visibility store).
3. Complete Phase 3: User Story 1 — shared control, App composition, activation, single instance.
4. **STOP and VALIDATE**: Activate the control below one viewport on Home and both product pages; confirm one control per document.
5. Do not ship before US2–US4: they are also P1 and cover visibility correctness, accessibility/focus, and history restoration.

### Incremental Delivery

1. Setup + Foundational → slice scaffold, icon, visibility store.
2. US1 → returns to the top from every page (MVP increment).
3. US2 → exact threshold and hidden-state semantics.
4. US3 → keyboard, focus transfer, reduced motion, axe.
5. US4 → direct loads, history, bfcache, no duplicates.
6. US5 → bilingual accessible name.
7. US6 → safe-area and responsive placement contracts.
8. Polish → canonical gates, prerender check, manual browser matrix, evidence.

### Parallel Team Strategy

1. Team completes Setup + Foundational.
2. After US1, split US2, US3, and US4, then US5 and US6; serialize edits to `ScrollToTopButton.tsx` and the store file to avoid conflicts.

---

## Notes

- [P] tasks touch different files and have no dependency on incomplete tasks.
- Every task cites a concrete repository path; the feature stays inside `src/features/scroll-to-top`, with one composition edit in `src/app/App.tsx` and one shared helper in `src/shared/lib/focusTarget.ts`.
- Automated tests must remain warning-free; mock `window.scrollTo` wherever activation is exercised.
- Do not add a dependency, token, router, animation library, or page-level copy of the control.
- No commit, push, or Pull Request is part of these tasks; those require explicit owner authorization per `AGENTS.md`.

## Implementation Record (2026-12-09)

- T001–T034 and T036 are complete. `npm run lint`, `npm run format:check`, `npm run typecheck`,
  `npm test` (779 tests, 95.63% statements / 89.27% branches), and `npm run build` pass.
- The six prerendered published documents contain exactly one hidden `data-scroll-to-top` control
  each with `aria-hidden="true"`, `tabindex="-1"`, and `inert`. The 404 shells are intentionally not
  prerendered by `scripts/prerender.ts`; `App` composes the control client-side there, and the
  short page never crosses the threshold.
- **T035 remains open.** No browser automation framework or approved driver exists in this
  repository, so the manual visual, keyboard, touch, reduced-motion, history/bfcache, overlay, and
  notched-device matrix in `quickstart.md` §3 was not executed. It still requires a human-run browser
  pass with real evidence. No screenshots or fidelity claims are made here.
