---

description: "Task list for Home Section Reveal Animations"
---

# Tasks: Home Section Reveal Animations

**Input**: Design documents from `/specs/014-home-section-reveal-animations/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/home-section-reveal.contract.md, quickstart.md

**Tests**: Required by FR-070 through FR-084. Test tasks are included per user story.

**Organization**: Tasks are grouped by user story. The shared reveal model and boundary are built in
Foundational because every story depends on them; story phases then add their specific tests,
composition, and behavior.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependency on an incomplete task)
- **[Story]**: User story label (US1–US6)
- Every task includes an exact file path

## Path Conventions

- Single React/Vite project at repository root (`src/`, `docs/`, `specs/`)
- Motion import is confined to `src/features/home-section-reveal/`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Dependency, design-token documentation, and global safety CSS.

- [X] T001 Install the owner-approved runtime dependency by running `npm install motion@^15.0.0` and committing the resulting `package.json` and `package-lock.json` changes only (FR-064, R-001)
- [X] T002 [P] Document the owner-approved final motion values in `docs/design/design-system.md`: `motion.reveal-duration` = 500 ms, `motion.reveal-offset` = 24 px, `motion.reveal-threshold` = 20%, and reuse of `motion.easing-standard` = `cubic-bezier(0.2, 0, 0, 1)` (FR-066, FR-067, §6.3). This MUST precede implementation code.
- [X] T003 [P] Add `--motion-reveal-duration: 500ms` and `--motion-reveal-offset: 24px` to `src/app/styles/tokens.css`, retaining `--motion-easing-standard: cubic-bezier(0.2, 0, 0, 1)`, and add print plus `prefers-reduced-motion` safety rules forcing `[data-reveal] { opacity: 1 !important; transform: none !important; }` in `src/app/styles/global.css` (contract §3, §10)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Shared reveal model, preference detection, provider, boundary, and Home composition.

**⚠️ CRITICAL**: No user story work can begin until this phase is complete.

- [X] T004 [P] Create typed constants in `src/features/home-section-reveal/model/revealConstants.ts` with `REVEAL_DURATION_SECONDS = 0.5`, `REVEAL_OFFSET_PX = 24`, `REVEAL_THRESHOLD = 0.2`, and easing `[0.2, 0, 0, 1]` (data-model §5)
- [X] T005 [P] Implement the pure `decideReveal` function in `src/features/home-section-reveal/model/revealDecision.ts` using the first-match order: reduced motion → `idle`; `hash === "#" + sectionId` → `idle`; adjusted rectangle intersects viewport → `idle`; otherwise → `armed`; and add `src/features/home-section-reveal/model/revealDecision.test.ts` (data-model §2, FR-029, FR-033, FR-041)
- [X] T006 [P] Implement `src/features/home-section-reveal/model/usePrefersReducedMotion.ts` with a reactive `matchMedia("(prefers-reduced-motion: reduce)")` read and `change` subscription, plus `src/features/home-section-reveal/model/usePrefersReducedMotion.test.tsx` covering initial state and live changes (FR-041, FR-045)
- [X] T007 Implement `src/features/home-section-reveal/ui/RevealSystem.tsx`: a Home-scoped provider exposing `activeHash` (initialized from `window.location.hash` on the client, `""` on the server, updated on one `hashchange`/`popstate` pair) and `prefersReducedMotion`, wrapping children in `MotionConfig reducedMotion="user"`; create `src/features/home-section-reveal/ui/RevealSystem.test.tsx` for context and subscription behavior (data-model §4, contract §7, §8)
- [X] T008 Implement `src/features/home-section-reveal/ui/RevealBoundary.tsx` as a `motion.div` with `data-reveal="true"`, `data-reveal-section`, and `data-reveal-state="idle" | "armed" | "visible"`; use `useInView(ref, { once: true, amount: 0.2 })`, a client-only `useLayoutEffect` arming decision, derived `hidden`/`duration`/target values, and only `opacity`/`transform` styles (data-model §3, contract §2, §4; FR-012, FR-023, FR-025, FR-027, FR-028)
- [X] T009 Create the public feature API in `src/features/home-section-reveal/index.ts`, exporting `RevealSystem`, `RevealBoundary`, `RevealSectionId`, and the typed constants without exposing Motion internals
- [X] T010 Wrap the eligible `<main>` content in `RevealSystem` inside `src/pages/home/ui/HomePageLayout.tsx`, leaving `HeroSection`, `SiteFooter`, `SiteHeader`, and all non-Home modules untouched (contract §1.4, FR-001, FR-003, FR-004, FR-059)

**Checkpoint**: Shared reveal system exists and can be composed. User story work can now begin.

---

## Phase 3: User Story 1 — See sections arrive gently while scrolling (Priority: P1) 🎯 MVP

**Goal**: Each eligible Home section fades from opacity 0 / `translateY(24px)` to opacity 1 / 0 over 500 ms with the standard easing when it first enters the viewport.

**Independent Test**: Load Home at the top, scroll to each eligible section, and confirm the content starts offset below its final position with reduced opacity and settles at the exact normal layout position without moving surrounding content.

### Tests for User Story 1

- [X] T011 [P] [US1] Add `src/features/home-section-reveal/ui/RevealBoundary.test.tsx` cases for the initial armed state (`opacity:0`, `translateY(24px)`), reveal to `opacity:1` / `translateY(0)` on the first intersection, and `data-reveal-state` transitions (FR-008, FR-009, FR-070, FR-071)
- [X] T012 [P] [US1] Add a test asserting the reveal boundary changes no layout geometry (no margin, padding, width, height, or reserved space) in `src/features/home-section-reveal/ui/RevealBoundary.test.tsx` (FR-010, FR-011, FR-058, FR-071)

### Implementation for User Story 1

- [X] T013 [P] [US1] Wrap the `SectionShell` content of `src/pages/home/ui/sections/SkillsSection.tsx` in `RevealBoundary sectionId="skills"` without changing section props or markup semantics
- [X] T014 [P] [US1] Wrap the `SectionShell` content of `src/pages/home/ui/sections/AboutSection.tsx` in `RevealBoundary sectionId="about"`
- [X] T015 [P] [US1] Wrap the `SectionShell` content of `src/pages/home/ui/sections/ExperienceSection.tsx` in `RevealBoundary sectionId="experience"`
- [X] T016 [P] [US1] Wrap the `SectionShell` content of `src/pages/home/ui/sections/EcosystemSection.tsx` in `RevealBoundary sectionId="ecosystem"`
- [X] T017 [P] [US1] Wrap the `SectionShell` content of `src/pages/home/ui/sections/VideoIntroductionsSection.tsx` in `RevealBoundary sectionId="video"` while preserving the existing `version === undefined` early return (FR-006)
- [X] T018 [P] [US1] Wrap the `SectionShell` content of `src/pages/home/ui/sections/LifeOutsideCodeSection.tsx` in `RevealBoundary sectionId="life"` while preserving its current conditional composition (FR-006)
- [X] T019 [P] [US1] Wrap the `SectionShell` content of `src/pages/home/ui/sections/ContactSection.tsx` in `RevealBoundary sectionId="contact"`
- [X] T020 [US1] Extend `src/pages/home/ui/HomePage.test.tsx` to assert exactly one boundary for each seeded eligible section in order, no boundary for the Hero or Footer, and correct `data-reveal-section` values (FR-001, FR-002, FR-022, §6.2)

**Checkpoint**: User Story 1 is fully functional and independently testable. This is the MVP.

---

## Phase 4: User Story 2 — Never lose content or see a replay (Priority: P1)

**Goal**: Reveal at most once per visit; scrolling away, locale changes, StrictMode, re-renders, and history restoration never hide or replay content.

**Independent Test**: Reveal every section, scroll away and back, change the locale in place, use back/forward, and assert no section is hidden, re-hidden, or replayed.

### Tests for User Story 2

- [X] T021 [P] [US2] Add once-only and no-replay cases to `src/features/home-section-reveal/ui/RevealBoundary.test.tsx`: second intersection does not replay, scroll-away keeps `visible`, and interrupted reveals end fully visible (FR-025, FR-026, FR-028, FR-072, FR-073)
- [X] T022 [P] [US2] Add a React StrictMode test in `src/features/home-section-reveal/ui/RevealBoundary.test.tsx` asserting no duplicate observers, duplicate animations, or replay under double effects (FR-030)
- [X] T023 [P] [US2] Add a locale-rerender test ensuring armed/instant/visible state persists when text changes between English and Spanish, in `src/pages/home/ui/HomePage.reveal-locale.test.tsx` (FR-060, FR-062, FR-063)

### Implementation for User Story 2

- [X] T024 [US2] Ensure `src/features/home-section-reveal/ui/RevealBoundary.tsx` keeps reveal state across re-renders and locale updates, resetting only on document-scope identity changes and never on a content/text change (FR-030, FR-063)

**Checkpoint**: User Stories 1 and 2 work independently.

---

## Phase 5: User Story 3 — Use the page with reduced motion or assistive technology (Priority: P1)

**Goal**: Reduced motion removes the effect entirely, no-JavaScript/SSR stays fully visible, and assistive-technology semantics are unchanged.

**Independent Test**: Render Home with reduced motion, without JavaScript, and under axe; confirm every section is immediately visible, in order, focusable, and free of new critical/serious violations.

### Tests for User Story 3

- [X] T025 [P] [US3] Add reduced-motion cases to `src/features/home-section-reveal/ui/RevealBoundary.test.tsx`: no arming, immediate visible content, no transition, and an active preference change completes any pending reveal instantly (FR-041, FR-042, FR-045, FR-074)
- [X] T026 [P] [US3] Add an SSR/prerender assertion in `src/test/home-section-reveal.contract.test.tsx` that rendered Home HTML contains no `opacity:0`, `translateY(24px)`, `visibility:hidden`, or `display:none` on any `[data-reveal]` boundary (contract §3, FR-044)
- [X] T027 [P] [US3] Extend `src/test/accessibility.test.tsx` with axe coverage of the composed Home page in both default and reduced-motion states, asserting no new critical or serious violations (FR-046, FR-049, FR-051, FR-081)

### Implementation for User Story 3

- [X] T028 [US3] Verify and finalize reduced-motion wiring in `src/features/home-section-reveal/ui/RevealSystem.tsx` and `src/features/home-section-reveal/ui/RevealBoundary.tsx`: reactive preference value, bypassed animation, and immediate visible target; keep focus, reading order, and accessible names untouched (FR-043, FR-047, FR-050)

**Checkpoint**: Accessibility behavior is complete and independently validated.

---

## Phase 6: User Story 4 — Navigate directly to a Home section and land on visible content (Priority: P1)

**Goal**: Any hash destination is immediately visible and usable; the reveal never delays navigation, scrolling, focus, or history.

**Independent Test**: Navigate to `#skills`, `#about`, `#experience`, `#ecosystem`, and `#contact` from Home and from a product detail page; load and refresh each hash URL; switch language after arrival; assert immediate visibility and unchanged focus behavior.

### Tests for User Story 4

- [X] T029 [P] [US4] Add `RevealSystem` tests in `src/features/home-section-reveal/ui/RevealSystem.test.tsx` for initial hash initialization, `hashchange`, `popstate`, and listener cleanup (FR-031, FR-035, FR-039)
- [X] T030 [P] [US4] Add boundary cases in `src/features/home-section-reveal/ui/RevealBoundary.test.tsx` for a hash destination bypassing the armed state and becoming immediately visible without an entrance transition (FR-033, FR-034, FR-040, FR-075)
- [X] T031 [P] [US4] Add Home integration tests in `src/pages/home/ui/HomePage.reveal-navigation.test.tsx` for initial hash load, in-page hash change, and refresh-at-section visibility, asserting no reveal waits for an intersection callback (FR-031, FR-032, FR-077)
- [X] T032 [P] [US4] Add a test that `useAnchorFocus` remains the single owner of scrolling and focus during reveal navigation in `src/pages/home/ui/HomePage.reveal-navigation.test.tsx`, with no added `setTimeout`/fixed delay (FR-037, FR-038, FR-039, FR-076)

**Checkpoint**: Direct navigation never lands on hidden content.

---

## Phase 7: User Story 5 — Experience consistent behavior across languages and conditional sections (Priority: P2)

**Goal**: English and Spanish behave identically; conditional Video Introductions and Life Outside Code introduce no wrapper, placeholder, or timing difference.

**Independent Test**: Render Home in both locales with and without Video Introductions and Life Outside Code, reveal every rendered section, and compare behavior, order, and final layout.

### Tests for User Story 5

- [X] T033 [P] [US5] Add English/Spanish reveal parity assertions in `src/pages/home/ui/HomePage.reveal-locale.test.tsx`: same eligibility, order, timing values, and no language-specific branching (FR-060, FR-061, FR-079)
- [X] T034 [P] [US5] Extend `src/pages/home/ui/HomePage.video.test.tsx` to assert a `video` boundary exists exactly when published and that no boundary, placeholder, wrapper, or reserved space exists when absent (FR-006, FR-078, contract §1.3)
- [X] T035 [P] [US5] Extend `src/pages/home/ui/HomePage.life.test.tsx` to assert a `life` boundary exists exactly when published and that adjacent section order and reveal behavior are unchanged when absent (FR-006, contract §1.3)

**Checkpoint**: Bilingual and conditional behavior is verified.

---

## Phase 8: User Story 6 — Keep the page fast and visually calm (Priority: P2)

**Goal**: Only opacity/transform animate, observers are released, no manual listeners or timers exist, Motion stays feature-scoped, and bundle impact is measured.

**Independent Test**: Measure runtime behavior and bundle impact, verify observer count and cleanup, and review the effect at desktop and mobile widths.

### Tests for User Story 6

- [X] T036 [P] [US6] Add observer-cleanup and resource-budget assertions to `src/test/home-section-reveal.contract.test.tsx`: observed targets return to 0 after all reveals, zero scroll/resize/orientation listeners, and no `setTimeout`/`setInterval` for reveal timing (FR-027, FR-053, FR-080, contract §8)
- [X] T037 [P] [US6] Add a dependency-boundary contract test in `src/test/home-section-reveal.contract.test.tsx` asserting `motion`/`motion/react` is imported only under `src/features/home-section-reveal/` and that `src/shared/ui/SectionShell.tsx`, product pages, chrome, galleries, lightboxes, and navigation modules remain Motion-free (FR-059, FR-068, contract §9)
- [X] T038 [P] [US6] Add a token-equality contract test in `src/test/home-section-reveal.contract.test.tsx` parsing `src/app/styles/tokens.css` and asserting `500ms`, `24px`, `20%`, and `cubic-bezier(0.2, 0, 0, 1)` match `src/features/home-section-reveal/model/revealConstants.ts` (FR-066, FR-067, contract §10)

### Implementation for User Story 6

- [X] T039 [US6] Measure the production Home entry gzip delta against a recorded pre-feature baseline using `npm run build`, distinguish Home from shared/product chunks, and record the actual sizes and result in the evidence section of `specs/014-home-section-reveal-animations/quickstart.md` (FR-054, FR-055, R-009)
- [X] T040 [US6] Review and refine `src/features/home-section-reveal/ui/RevealBoundary.tsx` so only opacity and transform animate, no React state updates occur on every scroll, and each section reveals in one cohesive entrance with no stagger (FR-011, FR-012, FR-013, FR-019, FR-020, FR-021, FR-052, FR-053)

**Checkpoint**: Performance, dependency, and token contracts are proven.

---

## Phase 9: Polish & Cross-Cutting Concerns

**Purpose**: Canonical gates, manual validation, and cleanup across all stories.

- [X] T041 Run `npm run lint` from the repository root and fix any errors or warnings (FR-082)
- [X] T042 Run `npm run format:check` from the repository root and fix any formatting differences (FR-082)
- [X] T043 Run `npm run typecheck` from the repository root and fix all strict-mode type errors (FR-082)
- [X] T044 Run `npm test` from the repository root and ensure all suites pass with zero unexpected warnings, no unhandled rejections, and coverage thresholds intact (FR-082)
- [X] T045 Run `npm run build` from the repository root and confirm Vite build, prerender, and dist checks pass with no hidden reveal state in prerendered Home documents (FR-044, FR-082)
- [X] T046 Execute the manual browser validation in `specs/014-home-section-reveal-animations/quickstart.md` at 375, 768, 1024, 1280, and 1440 px in English and Spanish, covering scroll reveal, reduced motion (including live change), no-JavaScript, direct hash, refresh, cross-page arrival, in-page hash change, back/forward, locale switch, keyboard focus, and print; record actual results (FR-057, FR-084, SC-001–SC-012)
- [X] T047 Remove temporary debugging code, confirm no accidental changes to `docs/product-overview.md`, design documents, the constitution, Home content, or `SectionShell`, and verify the final diff is feature-scoped (FR-005, FR-069)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: Starts immediately. T002 MUST land before any implementation uses the tokens.
- **Foundational (Phase 2)**: Depends on Setup. Blocks all user stories.
- **User Stories (Phase 3–8)**: All depend on Foundational. US2–US6 also depend on the US1 section wiring for end-to-end Home assertions, but their boundary-level tests can be written in parallel once Foundational is complete.
- **Polish (Phase 9)**: Depends on all desired user stories.

### User Story Dependencies

- **US1 (P1)**: Depends only on Foundational. MVP.
- **US2 (P1)**: Depends on Foundational; integration tests depend on US1 wiring.
- **US3 (P1)**: Depends on Foundational; SSR and axe coverage depend on US1 wiring.
- **US4 (P1)**: Depends on Foundational; Home navigation tests depend on US1 wiring.
- **US5 (P2)**: Depends on US1 wiring and the conditional section tasks.
- **US6 (P2)**: Depends on all wiring; bundle measurement runs after the feature is complete.

### Within Each User Story

- Write tests first and confirm they fail before the corresponding implementation adjustment.
- Boundary behavior precedes Home-level integration tests.
- Shared model changes precede composition changes.
- Story complete and independently validated before moving to the next priority.

### Parallel Opportunities

- T002 and T003 are independent documentation/CSS work.
- T004, T005, and T006 operate on different model files.
- T013–T019 modify seven different section files.
- T021–T023 target different test files/concerns.
- T025–T027 target different test files.
- T029–T032 target different files/concerns.
- T033–T035 target different test files.
- T036–T038 are independent contract assertions in one new test file and can be planned together but edited sequentially if needed.

---

## Parallel Example: User Story 1

```bash
# Section wiring, one file each:
Task: "Wrap SkillsSection content in RevealBoundary sectionId=\"skills\""
Task: "Wrap AboutSection content in RevealBoundary sectionId=\"about\""
Task: "Wrap ExperienceSection content in RevealBoundary sectionId=\"experience\""
Task: "Wrap EcosystemSection content in RevealBoundary sectionId=\"ecosystem\""
Task: "Wrap VideoIntroductionsSection content in RevealBoundary sectionId=\"video\""
Task: "Wrap LifeOutsideCodeSection content in RevealBoundary sectionId=\"life\""
Task: "Wrap ContactSection content in RevealBoundary sectionId=\"contact\""
```

## Parallel Example: User Story 3

```bash
Task: "Reduced-motion boundary tests in RevealBoundary.test.tsx"
Task: "SSR hidden-style contract in src/test/home-section-reveal.contract.test.tsx"
Task: "Axe default/reduced coverage in src/test/accessibility.test.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup.
2. Complete Phase 2: Foundational.
3. Complete Phase 3: US1 tests and section wiring.
4. **STOP and VALIDATE**: Test US1 independently in the browser and with the focused Vitest suites.
5. Demo the subtle scroll reveal before adding the remaining guarantees.

### Incremental Delivery

1. Setup + Foundational → shared system ready.
2. US1 → validate the visible effect (MVP).
3. US2 → prove one-time behavior and no replay.
4. US3 → prove reduced motion, no-JavaScript, and accessibility.
5. US4 → prove anchor/hash navigation safety.
6. US5 → prove bilingual and conditional parity.
7. US6 → prove performance, dependency boundary, and bundle cost.
8. Polish → run all canonical gates and manual validation.

---

## Notes

- [P] marks different files with no incomplete dependency.
- Motion may only be imported under `src/features/home-section-reveal/`.
- The Feature's `<section>` landmarks, `SectionShell`, Hero, and Footer remain structurally unchanged.
- Do not report a check as passed unless the command actually ran.
- Commit only with explicit user authorization.
