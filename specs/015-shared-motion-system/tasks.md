---

description: "Task list for Shared Motion System and Home Visual Polish"
---

# Tasks: Shared Motion System and Home Visual Polish

**Input**: Design documents from `/specs/015-shared-motion-system/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/shared-motion.contract.md, quickstart.md

**Tests**: The specification explicitly requires automated tests (FR-066–FR-072) and manual visual
validation (FR-073–FR-076). Test tasks are therefore included and are mandatory.

**Organization**: Tasks are grouped by user story. The feature promotes spec 014's
`home-section-reveal` feature to a page-agnostic `section-motion` feature; 014's completed tasks are
not edited.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (US1–US5)
- Include exact file paths in descriptions

## Path Conventions

Single React/Vite project at the repository root: `src/app`, `src/pages`, `src/features`,
`src/shared`, `src/widgets`, `src/entities`, `src/test`, `docs`, `specs`.

---

## Phase 1: Setup

**Purpose**: Confirm the branch and promote the 014 feature to the page-agnostic feature name.

- [X] T001 Confirm the current branch is `feat/015-shared-motion-system` and record the baseline result of the canonical scripts in `package.json` (`npm run lint`, `npm run format:check`, `npm run typecheck`, `npm run test`) before any change
- [X] T002 Move `src/features/home-section-reveal/` to `src/features/section-motion/` with `git mv` (including `ui/RevealBoundary.test.tsx`, `ui/RevealSystem.test.tsx`, `model/revealDecision.test.ts`, `model/usePrefersReducedMotion.test.tsx`), and update import paths in `src/pages/home/ui/HomePageLayout.tsx`, every `src/pages/home/ui/sections/*.tsx` importing it, and `src/test/home-section-reveal.contract.test.tsx`; keep behavior and `data-reveal` markup unchanged so the baseline suite stays green

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Token governance, shared types, pure policy/choreography, provider, and CSS safety nets
that every user story consumes.

**⚠️ CRITICAL**: No user-story work can begin until this phase is complete.

- [X] T003 Document the approved motion tokens in `docs/design/design-system.md` §9: `motion.reveal-duration` (500 ms, retained), `motion.reveal-offset` (24 px, retained), `motion.reveal-threshold` (20%, ratio only), `motion.reveal-scale-start` (0.98), `motion.stagger-step` (50 ms), `motion.stagger-max-items` (4), `motion.stagger-max-spread` (200 ms), `motion.hover-lift` (4 px); state that `motion.easing-standard` (`cubic-bezier(0.2, 0, 0, 1)`) is reused; mark statuses Approved/Owner-approved per FR-059
- [X] T004 Add the matching semantic custom properties to `src/app/styles/tokens.css`: `--motion-reveal-scale-start: 0.98`, `--motion-stagger-step: 50ms`, `--motion-stagger-max-items: 4`, `--motion-stagger-max-spread: 200ms`, `--motion-hover-lift: 4px`; retain `--motion-reveal-duration: 500ms`, `--motion-reveal-offset: 24px`, `--motion-easing-standard`, and `--motion-duration-fast` (FR-060)
- [X] T005 [P] Create typed token constants in `src/features/section-motion/model/motionConstants.ts`: `MOTION_REVEAL_DURATION_SECONDS = 0.5`, `MOTION_REVEAL_OFFSET_PX = 24`, `MOTION_REVEAL_THRESHOLD = 0.2`, `MOTION_REVEAL_SCALE_START = 0.98`, `MOTION_STAGGER_STEP_MS = 50`, `MOTION_STAGGER_MAX_ITEMS = 4`, `MOTION_STAGGER_MAX_SPREAD_MS = 200`, `MOTION_HOVER_LIFT_PX = 4`, `MOTION_EASING_STANDARD: [number, number, number, number] = [0.2, 0, 0, 1]`; no arbitrary values elsewhere (FR-021)
- [X] T006 [P] Create the shared types in `src/features/section-motion/model/motionTypes.ts`: `MotionEffectKind = 'entrance' | 'scale' | 'crossfade' | 'hover-lift'` (closed vocabulary, crossfade unused), `RevealTrigger = 'scroll' | 'mount'`, `HomeSectionId = 'skills' | 'about' | 'experience' | 'ecosystem' | 'video' | 'life' | 'contact'`, `ProductSectionId = 'overview' | 'features' | 'technical' | 'process' | 'links' | 'sibling'`, `RevealSectionKey = HomeSectionId | ProductSectionId | 'top'`, `RevealState = 'idle' | 'armed' | 'revealing' | 'visible' | 'excluded'`, `RevealDecision = 'visible' | 'armed' | 'excluded'`, and the `RevealDecisionInput` shape from data-model.md (`trigger`, `sectionKey`, `hash`, `prefersReducedMotion`, `historyRestore`, `alreadyRevealed`, `geometry: { top, height, targetTop, viewportHeight }`); use only strict types, no `any` or assertions (FR-002, FR-013)
- [X] T007 [P] Generalize the pure policy in `src/features/section-motion/model/revealDecision.ts` with first-match order: reduced motion → `visible`; `alreadyRevealed` → `visible`; hash equal to the section anchor → `visible`; `historyRestore` → `visible`; `trigger === 'mount'` → `armed` only for `sectionKey === 'top'`, otherwise `excluded`; section intersecting the post-destination viewport (`adjustedTop < viewportHeight && adjustedBottom > 0`) → `visible`; otherwise `armed`; implement the unit tests in `src/features/section-motion/model/revealDecision.test.ts` for every branch and boundary (20% threshold, zero-height viewport, above/below fold, non-Hero mount) and keep the function total and side-effect free (FR-041–FR-045, FR-050)
- [X] T008 [P] Create the pure stagger helper `src/features/section-motion/model/choreography.ts`: map an item index to a delay group using `MOTION_STAGGER_STEP_MS`, cap at `MOTION_STAGGER_MAX_ITEMS`, clamp every index ≥ `maxItems - 1` to the final group so the total spread never exceeds `MOTION_STAGGER_MAX_SPREAD_MS`; add `src/features/section-motion/model/choreography.test.ts` proving the 4-item cap, 50 ms step, ≤200 ms spread, and that extra items join the final batch (FR-016, FR-017, SC-012)
- [X] T009 [P] Create `src/features/section-motion/model/useHistoryRestore.ts` detecting `performance.getEntriesByType('navigation')[0]?.type === 'back_forward'` safely under SSR, plus a unit test in `src/features/section-motion/model/useHistoryRestore.test.tsx`; no storage, no timers (FR-044)
- [X] T010 Keep `src/features/section-motion/model/usePrefersReducedMotion.ts` as the single reactive `matchMedia('(prefers-reduced-motion: reduce)')` subscription (reused by the provider); verify it updates on preference change via `src/features/section-motion/model/usePrefersReducedMotion.test.tsx` and add no second listener (FR-051)
- [X] T011 Rename `src/features/section-motion/ui/RevealSystem.tsx` to `SectionMotionProvider.tsx`; keep the context scope, `hashchange`/`popstate` subscription, reactive reduced motion, history-restore state, and `MotionConfig reducedMotion="user"`; export `useSectionMotion` with an inert fallback outside the provider; migrate `RevealSystem.test.tsx` to `src/features/section-motion/ui/SectionMotionProvider.test.tsx` (FR-002, FR-041–FR-048)
- [X] T012 [P] Extend the CSS safety nets in `src/app/styles/global.css` to target `[data-motion]` (keeping `[data-reveal]` during the transition): under `prefers-reduced-motion: reduce` and `@media print`, force `opacity: 1 !important; transform: none !important;`; add the tokenized hover-lift rule in `@media (hover: hover) and (pointer: fine)` using `translateY(calc(var(--motion-hover-lift) * -1))`, `var(--motion-easing-standard)`, and `var(--motion-duration-fast)`, and keep it suppressed under reduced motion (FR-020, FR-050, FR-053)
- [X] T013 [P] Add a controllable `matchMedia` double in `src/test/matchMedia.ts` that installs a fake media query list, allows toggling `matches`, dispatches `change` listeners, and restores the original; use it for reduced-motion and hover-capability tests; leave `src/test/intersectionObserver.ts` unchanged
- [X] T014 Replace the public API in `src/features/section-motion/index.ts` to export the foundational contract only: token constants, pure `decideReveal`/`groupDelay`, types, `SectionMotionProvider`, and `useSectionMotion`; remove the stale `RevealSystem`/`RevealBoundary` 014 exports once consumers move; component exports are added in T020 (FR-001, FR-003, FR-077)

**Checkpoint**: Token docs, CSS tokens, typed constants, pure policy/choreography, provider, and CSS safety nets exist; no user story has been wired yet.

---

## Phase 3: User Story 1 — Polished, coherent Home choreography (Priority: P1) 🎯 MVP

**Goal**: Deliver the shared entrance vocabulary, capped parent-orchestrated stagger, hover lift,
the Hero mount sequence, and the approved Home recipe per section.

**Independent Test**: Load Home in English at the top, review the Hero sequence, scroll through every
eligible section, and confirm each recipe matches spec §6.1, stays within the complexity budget
(≤4 effects, ≤4 staggered items, ≤200 ms spread), and ends in the normal layout position.

### Implementation for User Story 1

- [X] T015 [US1] Rewrite `src/features/section-motion/ui/RevealBoundary.tsx` as the shared section-level boundary: a single `motion.div` with `data-motion="true"`, `data-motion-section`, `data-motion-recipe`, and `data-motion-state`; props `sectionKey`, `recipe` (`'section' | 'pair' | 'stagger'`), and optional `instant`; base entrance animates opacity 0→1, translateY 24 px→0, scale 0.98→1 over 500 ms with `MOTION_EASING_STANDARD`; one `useInView` trigger at `amount: MOTION_REVEAL_THRESHOLD`, once-only; final state is `transform: none`, opacity 1; no layout-affecting properties (FR-007–FR-012, FR-014)
- [X] T016 [P] [US1] Implement `src/features/section-motion/ui/RevealGroup.tsx`: one boundary with a single visibility trigger and a Motion variant container that orchestrates children with `staggerChildren`/`delayChildren` computed from `choreography.ts`; accept `sectionKey`, `recipe`, `hoverLift`, and `children`; propagate only opacity/transform variants (FR-007, FR-016, FR-017)
- [X] T017 [P] [US1] Implement `src/features/section-motion/ui/RevealItem.tsx`: a presentation-only `motion.div` that inherits the parent's entrance variant (opacity/translateY/scale), adds no heading, landmark, list item, focusable element, or layout property, and clamps its index to the final delay group (FR-005, FR-006, FR-017)
- [X] T018 [P] [US1] Implement `src/features/section-motion/ui/hoverLift.ts` exposing the pointer-only class/attribute contract (`data-hover-lift="true"`, `motion-hover-lift` class) consumed by the CSS rule from T012; no JS pointer detection, no Motion hover state, no information conveyed by hover alone (FR-020, SC-019)
- [X] T019 [US1] Implement `src/features/section-motion/ui/HeroReveal.tsx`: mount-time exception rendering visible on the server/first client render, arming only after a client-only layout effect when there is no section hash, no reduced motion, no history restore, and no prior play; at most four groups (heading; body; action group including GitHub when present; portrait) with no empty stagger steps; portrait uses fade/scale only, no translation; a `played` ref/state prevents re-arming on locale changes, rerenders, or hydration retries; expose `data-motion="true"`, `data-motion-section="top"`, and `data-motion-recipe="hero"` on the mounted group (FR-011, FR-023, FR-024, FR-033)
- [X] T020 [US1] Extend `src/features/section-motion/index.ts` to export `RevealBoundary`, `RevealGroup`, `RevealItem`, `HeroReveal`, and `hoverLift` after T015–T019 exist; this public API is the only import path for `src/pages/home` and `src/pages/product` (FR-001, contract §11)
- [X] T021 [US1] Add unit tests for the new components in `src/features/section-motion/ui/RevealBoundary.test.tsx`, `RevealGroup.test.tsx`, `RevealItem.test.tsx`, and `HeroReveal.test.tsx`: arming, reveal, once-only, state attributes, final transform none, four-group Hero limit, GitHub-present/absent adaptation, portrait without translate, and no replay from rerender (FR-023–FR-024, FR-067)
- [X] T022 [P] [US1] Wire the Hero in `src/pages/home/ui/sections/HeroSection.tsx`: replace the plain content with `HeroReveal` groups for heading, body copy, the action group, and the portrait; the portrait uses fade/scale, the action group stays one group with or without the GitHub link; no motion on any other Hero element (FR-023, FR-024, §6.1)
- [X] T023 [P] [US1] Wire Skills in `src/pages/home/ui/sections/SkillsSection.tsx`: `RevealGroup` with recipe `stagger` for at most four capability cards plus `RevealItem`, extra cards join the final batch, and `hoverLift` on capability cards only; Development Tools stays inside the section boundary without per-item observation (FR-025, §6.1)
- [X] T024 [P] [US1] Wire About in `src/pages/home/ui/sections/AboutSection.tsx`: recipe `pair` with a coordinated copy/photo reveal; the photo uses fade/scale only; no extra state, no per-paragraph motion (FR-026, FR-015)
- [X] T025 [P] [US1] Wire Professional Experience in `src/pages/home/ui/sections/ExperienceSection.tsx`: recipe `stagger` over employer cards with a maximum of four staggered batches, remaining cards in the final batch; disclosure/accordion behavior and component untouched (FR-027, FR-017)
- [X] T026 [P] [US1] Wire the Wal Ecosystem in `src/pages/home/ui/sections/EcosystemSection.tsx`: recipe `stagger` over the two product cards with `hoverLift` on cards; no per-card observer (FR-028, §6.1)
- [X] T027 [P] [US1] Wire Video Introductions in `src/pages/home/ui/sections/VideoIntroductionsSection.tsx`: section-level `RevealBoundary` only; player, poster, and language selector are not wrapped, observed, or restyled (FR-029, FR-032)
- [X] T028 [P] [US1] Wire Life Outside Code in `src/pages/home/ui/sections/LifeOutsideCodeSection.tsx`: recipe `pair` with coordinated copy/image reveal; the image uses fade/scale; the image-failure fallback keeps the same behavior; no wrapper when the section is absent (FR-030, FR-049)
- [X] T029 [P] [US1] Wire Contact in `src/pages/home/ui/sections/ContactSection.tsx`: short `stagger` of the two to three action items, no per-item observer, no motion on page chrome (FR-031)
- [X] T030 [US1] Verify Home chrome exclusion in `src/pages/home/ui/HomePageLayout.tsx` and the header/footer/skip-link/scroll-to-top components: no boundary, observer, or animation is added outside `main` content; the provider scope stays inside `main` (FR-032)
- [X] T031 [US1] Create `src/pages/home/ui/HomePage.motion.test.tsx` covering each Home section recipe, the Hero groups, the four-item/200 ms cap, two-part reveals, hover-lift presence on Skills/Ecosystem only, conditional Video/Life, and the exclusion of header, footer, skip link, scroll-to-top, video player, poster, and language selector (FR-067, SC-001, SC-012)
- [X] T032 [US1] Migrate and extend the 014 suite from `src/test/home-section-reveal.contract.test.tsx` to `src/test/section-motion.contract.test.tsx`: assert one `[data-motion]` entry for the Hero mount group plus one for every rendered content section (six in default fixtures; Video and Life add their own only when published), no hidden `opacity: 0`/`translateY(24px)`/`scale(0.98)`/`visibility:hidden`/`display:none` styles, and the `data-motion-section`/`data-motion-recipe` values per section (FR-052, SC-005)
- [X] T033 [US1] Add the token parity contract test in `src/test/section-motion.tokens.test.ts`: parse `src/app/styles/tokens.css` and `docs/design/design-system.md`, compare every documented token with `motionConstants.ts` (including 500 ms, 24 px, 0.2, 0.98, 50 ms, 4, 200 ms, 4 px, and the easing), and fail on drift (FR-061, FR-072, SC-017)

**Checkpoint**: Home Hero and all seven eligible sections use the shared contract and approved
recipes; the 014 contract suite has been migrated; User Story 1 is independently demonstrable.

---

## Phase 4: User Story 2 — Never lose content, replay motion, or wait for a destination (Priority: P1)

**Goal**: Ensure one-time state, immediate destination visibility, refresh/history safety, and
locale in-place updates.

**Independent Test**: Reveal every section, scroll away and back, load and refresh each Home hash,
arrive from a product page at `/#section`, use back/forward, and switch locale; assert immediate
visibility and no replay.

### Implementation for User Story 2

- [X] T034 [US2] Integrate destination protection into `src/features/section-motion/ui/RevealBoundary.tsx`: when the active hash equals `#${sectionKey}`, bypass the armed state and render immediately visible with no entrance; when an in-page hash change targets the boundary, force the final visible state; the motion system never scrolls, focuses, delays navigation, or adds a timeout (FR-041, FR-042, FR-045, FR-046)
- [X] T035 [US2] Consume history restore in `src/features/section-motion/ui/RevealBoundary.tsx` and `HeroReveal.tsx` via `useSectionMotion`/`useHistoryRestore`; previously revealed content stays visible and the Hero does not replay on `back_forward` (FR-044)
- [X] T036 [US2] Guarantee once-only state in `src/features/section-motion/ui/RevealBoundary.tsx`: after the first reveal, release the observation, never re-arm on scroll return, StrictMode double effects, rerender, locale change, or conditional-section change; a section entering and leaving before completion still ends visible (FR-009, FR-010, FR-079)
- [X] T037 [US2] Add behavior tests in `src/features/section-motion/ui/RevealBoundary.test.tsx` and `SectionMotionProvider.test.tsx` for hash destination, in-page hash change, popstate/history restore, scroll-away return, StrictMode, and rerender; assert `data-motion-state="visible"`, no residual transform, and no replay (FR-041–FR-045, SC-003, SC-007, SC-008)
- [X] T038 [US2] Migrate and extend `src/pages/home/ui/HomePage.reveal-navigation.test.tsx` to `src/pages/home/ui/HomePage.motion-navigation.test.tsx`: destination immediate visibility, refresh-at-section behavior (as far as jsdom permits), cross-page arrival simulation, and no hash/history mutation by the motion system (FR-043–FR-047)
- [X] T039 [US2] Migrate `src/pages/home/ui/HomePage.reveal-locale.test.tsx` to `src/pages/home/ui/HomePage.motion-locale.test.tsx`: switching English ↔ Spanish preserves eligibility, order, timing, and final state with zero re-arm, hide, or replay in both locales (FR-033, FR-048, SC-009)

**Checkpoint**: Once-only, hash, refresh, back/forward, and locale behavior are covered by automated
tests; US1 functionality remains intact.

---

## Phase 5: User Story 3 — Reduced motion, no JavaScript, and assistive technology (Priority: P1)

**Goal**: Provide full degradation and preserve accessibility in every motion state.

**Independent Test**: Render Home and product pages with reduced motion, without JavaScript, and
with print media; inspect focus, reading order, landmarks, target sizes, and automated
accessibility results.

### Implementation for User Story 3

- [X] T040 [US3] Implement reactive reduced-motion completion in `src/features/section-motion/ui/RevealBoundary.tsx`, `RevealGroup.tsx`, and `HeroReveal.tsx`: with reduced motion active, never arm, apply no stagger, scale, translation, or entrance transition; a preference change after load immediately completes any pending entrance to the final state; rely on the provider's single reactive subscription (FR-050, FR-051, SC-004)
- [X] T041 [US3] Verify server and first-client-render visibility in `src/features/section-motion/ui/SectionMotionProvider.tsx` and the motion components: hidden state appears only after the client mount decision and only for eligible below-fold, non-destination sections; the first client render matches the server-visible output; no no-JS dependency (FR-052, SC-005)
- [X] T042 [US3] Implement no-JS/hydration-failure and print assertions in `src/test/section-motion.contract.test.tsx` and `src/test/styles.contract.test.ts`: prerendered Home and product HTML contains no hidden motion styles, and both reduced-motion and print rules force `[data-motion]` to `opacity: 1` and `transform: none` (FR-052, FR-053, SC-006)
- [X] T043 [US3] Add accessibility tests in `src/test/section-motion.accessibility.test.tsx`: axe over Home and product pages in default and reduced-motion states; assert zero new critical/serious violations, unchanged heading order, landmarks, accessible names, focus order, focus visibility, reading order, and target sizes; assert focus is never moved/hidden by a reveal (FR-054–FR-058, SC-016)
- [X] T044 [US3] Add component tests in `src/features/section-motion/ui/RevealBoundary.test.tsx` proving content stays in the accessibility tree while armed/offset and that `data-motion` wrappers add no `role`, `tabindex`, landmark, or semantic element (FR-055, contract §2)

**Checkpoint**: Reduced motion, no-JS/prerender, print, focus, and automated accessibility behavior
are verified without changing US1/US2 outcomes.

---

## Phase 6: User Story 4 — Consistent section-level motion on product pages (Priority: P2)

**Goal**: Adopt the shared section entrance on the six eligible product sections only, with no
product-specific motion and no product-identifier branching.

**Independent Test**: Load Walday and Walplay in English and Spanish, reveal every eligible product
section, and confirm section-level entrances, preserved interactions, and no product-id branching.

### Implementation for User Story 4

- [X] T045 [US4] Wrap product `main` content in `src/pages/product/ui/ProductPage.tsx` with `SectionMotionProvider`; keep `ProductHero` and `ProductGallerySection` outside any boundary; resolve no motion state from `productId` (FR-034–FR-039)
- [X] T046 [P] [US4] Wrap `src/pages/product/ui/sections/ProductOverview.tsx` content in a section-level `RevealBoundary` with `sectionKey="overview"` and recipe `section` inside `SectionShell`
- [X] T047 [P] [US4] Wrap `src/pages/product/ui/sections/ProductFeatures.tsx` content in a section-level `RevealBoundary` with `sectionKey="features"`; no item-level choreography or hover lift for product content
- [X] T048 [P] [US4] Wrap `src/pages/product/ui/sections/ProductTechnical.tsx` content in a section-level `RevealBoundary` with `sectionKey="technical"`; do not observe or animate `ArchitectureDiagram` (FR-035, §6.2)
- [X] T049 [P] [US4] Wrap `src/pages/product/ui/sections/ProductProcess.tsx` content in a section-level `RevealBoundary` with `sectionKey="process"`; no per-stage motion
- [X] T050 [P] [US4] Wrap `src/pages/product/ui/sections/ProductLinks.tsx` content in a section-level `RevealBoundary` with `sectionKey="links"`; preserve card/link behavior and focus handling
- [X] T051 [P] [US4] Wrap `src/pages/product/ui/sections/ProductSiblingNav.tsx` content in a section-level `RevealBoundary` with `sectionKey="sibling"`; conditional ecosystem/link rendering keeps no wrapper or placeholder when absent (FR-040)
- [X] T052 [US4] Create `src/pages/product/ui/ProductPage.motion.test.tsx`: exactly six `[data-motion]` section boundaries, section recipe only, no item wrappers, no product-id branch, identical eligibility/order for Walday and Walplay in both locales, `ProductHero` and `ProductGallerySection` receive no motion attributes (FR-034–FR-040, SC-014, SC-015)
- [X] T053 [US4] Extend `src/test/section-motion.contract.test.tsx` with a source-level product test: the adoption map/eligibility contains no product-identifier field or branch, and product sections import only the feature public API, never `motion/react` (FR-004, FR-037, FR-039)

**Checkpoint**: Walday and Walplay show section-level entrance on the six eligible sections with no
product-specific motion; product interactions remain unchanged.

---

## Phase 7: User Story 5 — Fast, stable, visually calm (Priority: P2)

**Goal**: Prove observer discipline, listener/timer discipline, layout stability, dependency
isolation, and measure production bytes without claiming an unapproved budget.

**Independent Test**: Measure observer behavior, layout stability, and production gzip deltas for
Home and product entries, separating shared from page-specific chunks.

### Implementation for User Story 5

- [X] T054 [US5] Add observer/listener/timer contract tests in `src/test/section-motion.contract.test.tsx`: at most one reveal observer per eligible section, zero nested/per-item observers, observed-target count returns to 0 after all reveals, no manual scroll/resize/orientation listeners, and no `setTimeout`/`setInterval` for motion (FR-007–FR-009, FR-079, SC-011)
- [X] T055 [US5] Add dependency-boundary tests in `src/test/section-motion.contract.test.tsx`: `motion`/`motion/react` imports exist only under `src/features/section-motion/`; `src/shared/ui/SectionShell.tsx`, site chrome, galleries, lightboxes, navigation, and the not-found page stay Motion-free; non-adopting entries import no motion code (FR-077, FR-078, SC-018)
- [X] T056 [US5] Add final-geometry tests in `src/features/section-motion/ui/RevealBoundary.test.tsx`: only opacity/transform are animated; after reveal the computed transform is `none`, opacity is 1, and no margin/padding/height/position change is applied by the wrapper; confirm the group's final state matches the non-animated layout (FR-012, FR-080, SC-013)
- [X] T057 [US5] Run `npm run build`, measure the gzip delta for the Home entry and each product entry with shared and page-specific chunks separated (e.g. compare `dist/assets` chunk sizes with `gzip -c`), record the table in the PR evidence and in a measurement section of `docs/decisions/D-021-shared-motion-system.md` (created or completed in T058), and state explicitly that no gzip budget is approved (FR-074, FR-075, SC-018)

**Checkpoint**: Resource discipline and bundle evidence are recorded; no performance claim exceeds
what was measured.

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Decision record, open-item updates, visual validation, and canonical gates.

- [X] T058 [P] Create `docs/decisions/D-021-shared-motion-system.md` recording the shared motion system, the complexity budget, the chosen values, the supersession of the named 014 requirements (§1.4), and the rejected heavier alternatives: parallax, scroll-linked animation, blur/filter entrances, 3D, and view transitions (FR-062, FR-064)
- [X] T059 [P] Update the relevant open item in `docs/design/implementation-decisions.md` (including OI-01) to reflect the resolved motion values and remaining limitations; do not change unrelated open decisions (FR-063, FR-065)
- [X] T060 [P] Audit `docs/design/design-system.md` §9, `src/app/styles/tokens.css`, and `src/features/section-motion/model/motionConstants.ts` against each other after implementation; correct any drift and confirm `motion.reveal-threshold` is documented as ratio-only (FR-059–FR-061)
- [ ] T061 Run the visual validation in both locales at 375, 768, 1024, 1280, and 1440 px for Home, Walday, and Walplay: confirm no unexpected overflow, clipping, or layout shift attributable to motion, and that the effect is subtle, coherent, and restrained; record captures and the width/locale matrix in the PR evidence (FR-073, FR-076, SC-010)
- [ ] T062 Perform the manual browser scenarios from `specs/015-shared-motion-system/quickstart.md`: reduced motion (including live change), JavaScript disabled, direct hash load, refresh at a section, cross-page `/#section` arrival, in-page hash change, back/forward, locale switch, Hero on fresh load/hash/history restore, and keyboard focus order; record real outcomes (FR-066, FR-069)
- [X] T063 Remove stale 014 naming and dead code: confirm no `home-section-reveal` path, `RevealSystem`, `data-reveal`, or duplicated Home motion logic remains in `src/`; keep 014's spec/tasks/history untouched under `specs/014-home-section-reveal-animations/`
- [X] T064 Run the canonical gates `npm run lint`, `npm run format:check`, `npm run typecheck`, `npm run test`, and `npm run build`; fix failures and record the real results, including zero unexpected warnings/unhandled rejections and green existing accessibility, responsive, prerender, gallery, architecture, and production-gating suites (FR-066, SC-021)
- [X] T065 Verify with `git diff --name-only` that `docs/product-overview.md`, `.specify/memory/constitution.md`, and unrelated design decisions are unchanged by this feature; report any accidental change (FR-065)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: Starts immediately; T002 blocks every later task because paths change.
- **Foundational (Phase 2)**: Depends on Setup; blocks all user stories.
- **User Story 1 (Phase 3)**: Depends on Foundational; delivers the component vocabulary and Home recipes.
- **User Story 2 (Phase 4)**: Depends on US1's `RevealBoundary`/`HeroReveal` (destination and once-only integration).
- **User Story 3 (Phase 5)**: Depends on US1 components; independent of US2 except shared files.
- **User Story 4 (Phase 6)**: Depends on Foundational; shares `RevealBoundary` from US1, so schedule after US1 in practice.
- **User Story 5 (Phase 7)**: Depends on US1 and US4 for the full set of boundaries and entries.
- **Polish (Phase 8)**: Depends on all delivered stories.

### User Story Dependencies

- **US1 (P1)**: No story dependencies after Foundational.
- **US2 (P1)**: Depends on US1 components; no dependency on US3–US5.
- **US3 (P1)**: Depends on US1 components; no dependency on US2 or US4.
- **US4 (P2)**: Depends on the shared boundary from US1; no dependency on US2/US3.
- **US5 (P2)**: Depends on US1 + US4 for complete coverage; bundle measurement needs US4.

### Within Each User Story

- Pure model and tokens precede UI.
- Components precede section/page wiring.
- Implementation precedes the story's contract/behavior tests.
- Story checkpoint must be validated before moving on.

### Parallel Opportunities

- T005–T009, T012–T013 in Foundational are separate files.
- US1: T016–T018 components are parallel; section wiring T022–T029 is parallel across files after T015–T020 exist; T021 and T031–T033 test files are parallel.
- US4: T046–T051 product section wrappers are parallel; T052–T053 tests are parallel.
- Polish: T058–T060 are parallel documentation tasks.

---

## Parallel Example: User Story 1

```bash
# After T015–T019 components exist, wire independent sections together:
Task: "Wire Skills stagger in src/pages/home/ui/sections/SkillsSection.tsx"
Task: "Wire About pair in src/pages/home/ui/sections/AboutSection.tsx"
Task: "Wire Experience stagger in src/pages/home/ui/sections/ExperienceSection.tsx"
Task: "Wire Ecosystem stagger in src/pages/home/ui/sections/EcosystemSection.tsx"
Task: "Wire Video section-only boundary in src/pages/home/ui/sections/VideoIntroductionsSection.tsx"
Task: "Wire Life pair in src/pages/home/ui/sections/LifeOutsideCodeSection.tsx"
Task: "Wire Contact stagger in src/pages/home/ui/sections/ContactSection.tsx"
```

## Parallel Example: User Story 4

```bash
Task: "Wrap ProductOverview in src/pages/product/ui/sections/ProductOverview.tsx"
Task: "Wrap ProductFeatures in src/pages/product/ui/sections/ProductFeatures.tsx"
Task: "Wrap ProductTechnical in src/pages/product/ui/sections/ProductTechnical.tsx"
Task: "Wrap ProductProcess in src/pages/product/ui/sections/ProductProcess.tsx"
Task: "Wrap ProductLinks in src/pages/product/ui/sections/ProductLinks.tsx"
Task: "Wrap ProductSiblingNav in src/pages/product/ui/sections/ProductSiblingNav.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup (rename and baseline).
2. Complete Phase 2: Foundational (tokens, types, pure model, provider, CSS safety nets).
3. Complete Phase 3: User Story 1 (components + Home recipes + migrated contract suite).
4. **STOP and VALIDATE**: Run the Home choreography scenario and `npm run test`.
5. Demo the Home motion polish before product adoption and measurement.

### Incremental Delivery

1. Setup + Foundational → shared contract foundation.
2. US1 → Home choreography (MVP).
3. US2 → destination/history/locale safety.
4. US3 → reduced-motion/no-JS/print/accessibility proof.
5. US4 → product section adoption.
6. US5 → resource and bundle evidence.
7. Polish → ADR, OI-01, visual validation, canonical gates.

### Notes

- Tests are mandatory in this feature (FR-066–FR-072), but they verify observable behavior only; do
  not snapshot Motion internals.
- Do not add a dependency, timer, scroll listener, or per-item observer to satisfy a task.
- Do not claim a gzip budget; T057 records measurement and defers acceptance to the owner.
- Do not edit spec 014's tasks/history or the constitution/product overview.
