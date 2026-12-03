---
description: "Refinement task list for Home Page Refinement"
---

# Tasks: Home Page Refinement — 2026-12-03 Refinements

**Input**: Design documents from `/specs/006-home-page-refinement/`

**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/`,
`quickstart.md`

**Tests**: Included. The specification and plan require behavior tests, contract tests, axe checks,
the console/rejection guard, and coverage thresholds. Test tasks precede their implementation tasks.

**Organization**: Tasks are grouped by user story. The baseline implementation from the initial
cycle already exists. These tasks cover the approved 2026-12-03 refinements and the regression
verification required before merge. US3–US6 are verification-first: change them only if a test
exposes a regression against the updated specification.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependency on an incomplete task)
- **[Story]**: User story label for story-phase tasks only
- Every task includes an exact file path

## Path Conventions

Single frontend application at repository root: `src/`, `docs/`, `specs/`. No backend, API, CMS, new
dependency, icon package, or animation library.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Verify the branch and baseline, add the verified flag artwork, and add the shared
labels and token prerequisites used by the refinements.

- [X] T001 Verify the current branch is `feat/006-home-page-refinement` and inspect the working tree
  before editing; do not create a branch, commit, push, or open a Pull Request (repository root)
- [X] T002 Run `lint`, `format:check`, `typecheck`, `test`, and `build` from `package.json` and record
  the real pre-change results in `specs/006-home-page-refinement/validation.md`
- [X] T003 [P] Add the verified official United States flag SVG (50 stars, 13 stripes) in
  `src/features/language-switcher/ui/flags/UnitedStatesFlag.tsx` with a native viewBox and
  `aria-hidden="true"`
- [X] T004 [P] Add the verified civil Spain flag SVG (red-yellow-red, no coat of arms) in
  `src/features/language-switcher/ui/flags/SpainFlag.tsx` with a native viewBox and
  `aria-hidden="true"`
- [X] T005 [P] Record the flag source, exact source URL, provenance, license, and native aspect
  ratios in `src/features/language-switcher/ui/flags/README.md`; use a public-domain or equivalently
  licensed official-source SVG
- [X] T006 Confirm the Proposed `motion.duration-fast` and `motion.easing-standard` tokens exist in
  `docs/design/design-system.md` and the matching CSS custom properties in
  `src/app/styles/tokens.css`, including the `prefers-reduced-motion: reduce` zero-duration override
- [X] T007 Add the new structural keys to `src/shared/i18n/en.ts`: `common.viewDetails`,
  `common.hideDetails`, `header.menuOpen`, `header.menuClose`, the language group name, the active
  language label, and the full language names; keep existing keys compatible
- [X] T008 [P] Add the natural Spanish equivalents to `src/shared/i18n/es.ts`, including
  `Ver detalles` and `Ocultar detalles`, without machine-translating pending body copy
- [X] T009 Update `src/shared/i18n/translation-inventory.test.ts` and
  `src/test/copy.contract.test.ts` so the new structural labels are permitted in Spanish and
  unauthorized Spanish body copy is still rejected

---

## Phase 2: Foundational (Shared Model and Hero Composition)

**Purpose**: Shared language-option types and the Hero composition changes that are not owned by a
single navigation story.

**⚠️ CRITICAL**: No user story phase can start until this phase is complete.

- [X] T010 Add `FlagAsset` and `LanguageOption` types and validation in
  `src/features/language-switcher/model/languageOptions.ts`. Preserve these constraints:
  `country: 'us' | 'es'`; `variant: 'national' | 'civil'`; a recorded `sourceRef` and `license`;
  a numeric native `aspectRatio`; exactly one active option; flags are UI elements, not
  approval-gated content assets. All existing approval constraints remain in force: `approved`
  requires a non-empty, trimmed `approvalReference`; `pending` is never treated as approved; `null`
  means “not yet supplied by the owner”; production omits pending content
- [X] T011 Add `src/features/language-switcher/model/languageOptions.test.ts` covering the two
  options, exactly one active option, the US national variant, the Spanish civil variant, and the
  recorded source/license fields
- [X] T012 Remove the secondary Hero brush from `src/pages/home/model/content.ts`,
  `src/pages/home/model/presenters.ts`, `src/pages/home/ui/HomePage.tsx`, and
  `src/preview/model/previewContent.ts`; keep the portrait as the only Hero visual
- [X] T013 Update `src/pages/home/ui/sections/HeroSection.tsx` to remove the `brush` prop and slot,
  preserve the two-column desktop composition, and stack the two actions at equal width on mobile
  with natural wrapping
- [X] T014 Update `src/pages/home/ui/sections/HeroSection.test.tsx` for exactly one Hero visual, no
  brush slot, absent Contact action, both actions remaining anchors with their approved `href`
  values, distinguishable primary/secondary actions, mobile equal-width classes, and long Spanish
  labels wrapping without clipping or horizontal overflow
- [X] T015 Update `src/pages/home/model/presenters.test.ts` and
  `src/pages/home/model/content.test.ts` for the removed brush asset and unchanged pending-portrait
  behavior

**Checkpoint**: Shared language types and the single-image Hero are ready; no user story starts
before this phase.

---

## Phase 3: User Story 1 — Navigate the home page on a phone (Priority: P1) 🎯 MVP

**Goal**: Refine the mobile header and overlay: hamburger/X trigger, language selector immediately
left of the trigger at all non-desktop widths, official flag-plus-code options, no bottom close
button, no duplicate language selector, and larger overlay navigation typography.

**Independent Test**: At 375, 768, and 1024 px, verify the hamburger/X trigger, the selector placed
immediately left of it, both official flags with `EN`/`ES` codes and accessible names, one visible
language selector while open, no bottom close button, close by trigger/Escape/destination, focus
return, and the larger overlay typography without overflow on a short viewport.

### Tests for User Story 1

- [X] T016 [P] [US1] Rewrite `src/features/site-navigation/ui/MobileNav.test.tsx` for the hamburger/X
  trigger, changing accessible name, `aria-expanded`/`aria-controls`, unchanged visible trigger
  position, open top bar, exactly one exposed trigger and one language selector, underlying header
  inert, no duplicate brand, no bottom close button, close by trigger/Escape/destination, focus
  return, and cross-breakpoint close
- [X] T017 [P] [US1] Update `src/features/language-switcher/ui/LanguageSwitcher.test.tsx` for the
  United States and civil Spain flag components, visible `EN`/`ES` codes, full accessible names,
  exactly one active option, and no reliance on flag imagery or color alone
- [X] T018 [P] [US1] Update `src/test/accessibility.test.tsx` for the open overlay, the flag-plus-code
  selector, the hamburger/X trigger accessible name, exactly one exposed trigger and selector, the
  inert underlying header, and the absence of a duplicate brand
- [X] T019 [P] [US1] Update `src/test/target-size.contract.test.ts` for the trigger, flag options, and
  overlay controls at the approved minimum effective area
- [X] T020 [P] [US1] Update `src/pages/home/ui/HomePage.test.tsx` and
  `src/test/navigation-links.contract.test.tsx` for one Contact entry, no duplicate language
  selector, selector-beside-trigger order at non-desktop widths, the skip link remaining first, and
  unchanged desktop header distribution at 1280/1440 px with no trigger and one Contact CTA

### Implementation for User Story 1

- [X] T021 [US1] Create `src/features/site-navigation/ui/MenuTriggerIcon.tsx` rendering the hamburger
  and X states with inline SVG/CSS and `aria-hidden="true"`; animate only the icon, not the layout
- [X] T022 [US1] Update `src/features/site-navigation/ui/MobileNav.tsx` to use the icon trigger in the
  upper-right, expose `Open menu`/`Close menu`, keep the same position in both states, and remove the
  text trigger
- [X] T023 [US1] Update `src/features/site-navigation/ui/MobileMenuDialog.tsx` to render the open-state
  top bar with only the flag-plus-code language selector and the X trigger at the same control
  positions; do not duplicate the brand. Render vertical navigation and the single Contact CTA;
  remove the bottom close button and the overlay language selector. The underlying header must be
  inert so exactly one trigger and one selector are exposed.
- [X] T024 [US1] Update `src/features/site-navigation/model/useMenuDialog.ts` for the trigger/close
  state, focus return to the header trigger, Escape and destination close paths, and the existing
  cross-breakpoint close; keep native modal semantics and add no manual focus trap or `inert`
- [X] T025 [US1] Update `src/widgets/site-chrome/ui/SiteHeader.tsx` so the language selector sits
  immediately left of the trigger at every non-desktop width, both controls stay aligned, desktop
  placement/distribution is unchanged, and there is no horizontal overflow at 375 px
- [X] T026 [US1] Update `src/features/language-switcher/ui/LanguageSwitcher.tsx` to render the
  `UnitedStatesFlag`/`SpainFlag` components with visible `EN`/`ES` codes, full accessible names, and
  the active state; keep both options visible, render them in the 32 px × 16 px `space-6` × `space-4`
  slot, and do not crop or distort the flags
- [X] T027 [US1] Apply the larger overlay navigation typography and spacing in
  `src/features/site-navigation/ui/MobileMenuDialog.tsx` using `type.text-lg` as the initial target
  and the existing spacing scale; verify the computed size is 17.6–19.2 px and keep desktop
  navigation typography unchanged
- [X] T028 [US1] Ensure the overlay content scrolls on short viewport heights while the top bar stays
  available; update `src/app/styles/global.css` only as needed and do not mutate root `html`/`body`
  overflow or position
- [X] T029 [US1] Update `src/features/site-navigation/index.ts` exports, `src/shared/i18n` consumers,
  `src/pages/home/ui/HomePage.tsx`, and `src/preview/model/previewContent.ts` for the new menu
  labels and flag selector wiring
- [X] T030 [US1] Update `src/preview/model/previewCopy.ts` only if the review-mode menu or language
  labels need clarification; do not add production body copy

**Checkpoint**: US1 is independently testable at all sub-desktop widths with one visible language
selector and one close control.

---

## Phase 4: User Story 2 — Explore professional experience by employer, project, and achievement (Priority: P1)

**Goal**: Replace the `+`/`−` text controls with chevron-plus-text controls and implement the
consistent expansion/collapse motion at all three levels.

**Independent Test**: With approved experience fixtures, verify every employer, project, and
achievement shows a downward chevron with `View details` when collapsed and an upward chevron with
`Hide details` when expanded; expand/collapse animates height/layout, opacity, and chevron rotation;
reduced motion is instantaneous; independent states and keyboard operation still work.

### Tests for User Story 2

- [X] T031 [P] [US2] Update `src/shared/ui/Disclosure.test.tsx` for the chevron direction, visible
  `View details`/`Hide details` labels, `aria-expanded`, `aria-controls`, panel removal while
  collapsed, no text-only `+`/`−`, the duration/easing token classes, and no focus-ring clipping
- [X] T032 [P] [US2] Update `src/pages/home/ui/sections/ExperienceSection.test.tsx` for the same
  chevron-plus-text treatment at employer, project, and achievement levels, independent expansion,
  keyboard order, and reduced-motion behavior
- [X] T033 [P] [US2] Update `src/test/accessibility.test.tsx` for the expanded experience hierarchy and
  the new control names
- [X] T034 [P] [US2] Update `src/test/target-size.contract.test.ts` for the full disclosure button
  target
- [X] T035 [P] [US2] Add a regression test in `src/pages/home/ui/sections/ExperienceSection.test.tsx`
  for expanding two projects, expanding a third, and confirming the first two remain open after the
  control change

### Implementation for User Story 2

- [X] T036 [US2] Update `src/shared/ui/Disclosure.tsx` to render an inline-SVG chevron plus contextual
  text, rotate the chevron with the state, and animate content height/layout and opacity in both
  directions using `--motion-duration-fast` and `--motion-easing-standard`; keep the panel out of the
  tab order and accessibility tree while collapsed and do not clip focus rings
- [X] T037 [US2] Update
  `src/pages/home/ui/sections/experience/EmployerCard.tsx`,
  `src/pages/home/ui/sections/experience/ProjectCard.tsx`, and
  `src/pages/home/ui/sections/experience/AchievementItem.tsx` to pass the localized
  `View details`/`Hide details` labels and the controlled-content name
- [X] T038 [US2] Update `src/app/styles/global.css` and `src/app/styles/tokens.css` only as needed for
  the height/layout, opacity, and chevron-rotation transition; add and use `--motion-easing-standard`
  together with `--motion-duration-fast`, and suppress the transition under
  `prefers-reduced-motion: reduce`
- [X] T039 [US2] Update `src/pages/home/ui/sections/ExperienceSection.tsx` to use the refined
  disclosure behavior and keep the abstract/typographic right column with no personal photograph
- [X] T040 [US2] Update `src/pages/home/ui/HomePage.tsx`, `src/preview/model/previewContent.ts`, and
  `src/preview/model/previewCopy.ts` only if the new control labels or motion need review-mode data
- [X] T041 [US2] Confirm `package.json` and `src/shared/ui/Disclosure.tsx` add no animation library
  or dependency and no arbitrary duration bypasses the motion token

**Checkpoint**: US2 is independently testable with all three levels using the approved controls and
motion.

---

## Phase 5: User Story 3 — Understand capabilities and background without inflated claims (Priority: P2)

**Goal**: Verify that the existing Skills and About behavior still satisfies the updated
specification; change only if a regression is exposed.

**Independent Test**: Render five and six capability cards in both locales, confirm no percentage,
level, rating, or bar, confirm About has photograph left and title/description right, and confirm
pending About copy is omitted in production.

- [X] T042 [P] [US3] Verify `src/pages/home/ui/sections/SkillsSection.test.tsx` still covers five and
  six cards, no empty/duplicated cards, and no percentage, level, rating, or skill bar
- [X] T043 [P] [US3] Verify `src/pages/home/ui/sections/AboutSection.test.tsx` still covers the
  two-column composition, Hero-complementing copy, and omission of pending body copy in production
- [X] T044 [US3] Verify `src/pages/home/ui/HomePage.tsx` and `src/preview/model/previewCopy.ts` pass no
  production pending markers for Skills/About; fix only real regressions

**Checkpoint**: US3 remains independently testable and contains no proficiency claims.

---

## Phase 6: User Story 4 — Explore the Wal ecosystem honestly (Priority: P2)

**Goal**: Verify the existing ecosystem behavior still satisfies the updated specification; change
only if a regression is exposed.

**Independent Test**: Render Walday and Walplay in both locales, confirm exactly two cards, approved
state wording only, no external application link, and a visible `aria-disabled` coming-soon control
with no `href` while detail pages are unpublished.

- [X] T045 [P] [US4] Verify `src/shared/ui/ProductCard.test.tsx` and
  `src/pages/home/ui/sections/EcosystemSection.test.tsx` still cover the published internal link and
  the pending non-link with `aria-disabled="true"`, no `href`, and the localized coming-soon label
- [X] T046 [P] [US4] Verify `src/test/ecosystem.contract.test.tsx` still asserts exactly two cards, no
  external application link, no dead action, and matching EN/ES availability vocabulary
- [X] T047 [US4] Verify `src/pages/home/ui/HomePage.tsx` and `src/preview/model/previewContent.ts`
  still keep review markers out of production; fix only real regressions

**Checkpoint**: US4 remains independently testable and never presents an unapproved state or dead
link.

---

## Phase 7: User Story 5 — Watch an introduction in an available language (Priority: P2)

**Goal**: Verify the existing configuration-driven video behavior still satisfies the updated
specification; change only if a regression is exposed.

**Independent Test**: Exercise all four enablement combinations, production omission of an enabled
language with unapproved assets, and the selector appearing only with two viable languages.

- [X] T048 [P] [US5] Verify `src/features/video-introductions/model/videoConfig.test.ts` and
  `src/features/video-introductions/model/sectionContent.test.ts` still cover the general flag,
  independent EN/ES flags, and the four enablement combinations
- [X] T049 [P] [US5] Verify `src/pages/home/ui/HomePage.video.test.tsx` still covers single-language
  sections, no selector with one language, and locale-independent availability
- [X] T050 [US5] Verify production omission/hiding and no placeholders-as-real-video in
  `src/features/video-introductions/model/sectionContent.ts` and
  `src/pages/home/ui/HomePage.video.test.tsx`; fix only real regressions

**Checkpoint**: US5 remains independently testable for all four combinations without touching the
site locale.

---

## Phase 8: User Story 6 — Read a personal note and make contact (Priority: P3)

**Goal**: Verify the existing Life, Contact, and Footer behavior still satisfies the updated
specification; change only if a regression is exposed.

**Independent Test**: In both locales, confirm the Life note has September 19 and “just three
months” with no year and no additional hobbies, Contact has no form, pending destinations render no
action, and Contact/Footer use the same approved destinations.

- [X] T051 [P] [US6] Verify `src/pages/home/ui/sections/ContactSection.test.tsx` still covers heading
  preservation, approved invitation, heading-only rendering, no action when destinations are pending,
  and no form
- [X] T052 [P] [US6] Verify `src/widgets/site-chrome/ui/SiteFooter.test.tsx` still covers Contact/Footer
  destination parity and approved-only legal wording
- [X] T053 [P] [US6] Verify `src/pages/home/ui/sections/LifeOutsideCodeSection.test.tsx` still covers
  the D-007 dates, no year, no additional hobbies, and no call to action
- [X] T054 [US6] Verify `src/test/contact.contract.test.tsx` still asserts matching Contact/Footer
  destinations, no placeholder link, and announced new-context behavior; fix only real regressions

**Checkpoint**: US6 remains independently testable and publishes no invented contact destination.

---

## Phase 9: Polish & Cross-Cutting Concerns

**Purpose**: Documentation alignment, visual fidelity validation, quality gates, and real evidence.

- [X] T055 Update `docs/decisions/D-015-home-page-refinement.md` with the approved 2026-12-03
  refinements and supersessions: hamburger/X trigger, open-state top bar with the selector and X
  trigger only, no duplicate brand, official flag-plus-code options in the 32×16 slot, single-image
  Hero, equal-width mobile actions, chevron controls, and the duration/easing disclosure motion
- [X] T056 Update `docs/design/implementation-decisions.md` to align the mobile language-selector
  placement and official flag presentation with `spec.md`; do not change unrelated design decisions
- [X] T057 Update `specs/006-home-page-refinement/validation.md` after the refinement checks, including
  the real command results, widths, and any unavoidable deviation
- [X] T058 Run `npm run lint`, `npm run format:check`, `npm run typecheck`, `npm run test`, and
  `npm run build` from `package.json`, including the existing composition, content-integrity,
  accessibility, and production-gating suites; fix all real failures without lowering coverage
  thresholds
- [X] T059 Execute every scenario in `specs/006-home-page-refinement/quickstart.md` at 375, 768, 1024,
  1280, and 1440 px and record the actual results, widths, keyboard/focus notes, the measured
  computed overlay navigation size (17.6–19.2 px), one exposed trigger/selector with no duplicate
  brand, Hero anchors/wrapping, desktop header distribution, and any unavoidable deviation
- [X] T060 Visually validate `UnitedStatesFlag.tsx` and `SpainFlag.tsx` at the actual selector size
  against the verified source in `src/features/language-switcher/ui/flags/README.md`; confirm the US
  50-star/13-stripe geometry, the civil Spain flag without the coat of arms, the 32 px × 16 px slot,
  native aspect ratio, no crop, no distortion, and that the recorded source/license match the artwork
- [X] T061 Capture real implementation evidence for the mobile header controls, the open overlay, the
  single-image Hero, the expanded experience hierarchy, and the affected desktop layouts in
  `specs/006-home-page-refinement/evidence/`; do not present design references or mockups as evidence
- [X] T062 Final consistency check across `specs/006-home-page-refinement/spec.md`,
  `specs/006-home-page-refinement/plan.md`, and `specs/006-home-page-refinement/tasks.md`: confirm no
  task introduced scope beyond the specification and plan, no new dependency, no icon or animation
  library, no public WCAG claim, and no pending content presented as final

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: Starts immediately. T003–T005 (flags and provenance) precede T026. T006–T009
  precede the menu and disclosure labels.
- **Foundational (Phase 2)**: Depends on Setup. Blocks all user stories.
- **User Story 1 (Phase 3)**: Depends on Foundational. Recommended MVP.
- **User Story 2 (Phase 4)**: Depends on Foundational. Can proceed in parallel with US1, but both
  touch `src/pages/home/ui/HomePage.tsx` and `src/shared/i18n`.
- **User Stories 3–6 (Phases 5–8)**: Verification-only after Foundational. They do not block the
  refinement stories and need no changes unless a regression is found.
- **Polish (Phase 9)**: Depends on all selected stories.

### User Story Dependencies

- **US1 (P1)**: No story dependency; recommended MVP.
- **US2 (P1)**: No logical dependency on US1; coordinate edits to `HomePage.tsx` and i18n.
- **US3 (P2)**: Independent verification.
- **US4 (P2)**: Independent verification.
- **US5 (P2)**: Independent verification.
- **US6 (P3)**: Independent verification.

### Within Each User Story

- Tests and fixtures first; verify they fail for the intended reason.
- Shared primitives and model changes before section components.
- Section component before `HomePage.tsx` and preview wiring.
- Accessibility and contract updates before the checkpoint.

### Parallel Opportunities

- Setup: T003, T004, T005, and T008 can run in parallel after T001.
- Foundational: T010–T011 (language model/tests) and T012–T015 (Hero model/tests) can run in
  parallel; serialize edits to shared model files.
- US1: T016–T020 (tests) can run in parallel; T021–T022 (trigger) and T025–T026 (header/language)
  can run in parallel; T023–T024 follow the trigger contract.
- US2: T031–T035 (tests) can run in parallel; T036 (disclosure) precedes T037 and T039; T038
  (styles) can run alongside T036 if the class contract is fixed.
- US3–US6: All verification tasks marked [P] can run in parallel.
- Polish: T060 and T061 can run in parallel after T058/T059; documentation tasks T055–T057 can run in
  parallel.

---

## Parallel Example: User Story 1

```text
Task T016: Rewrite MobileNav hamburger/X and overlay tests
Task T017: Update LanguageSwitcher flag-plus-code tests
Task T018: Update overlay accessibility tests
Task T019: Update target-size contract tests
Task T020: Update navigation and HomePage contract tests
```

## Parallel Example: User Story 2

```text
Task T031: Update Disclosure tests
Task T032: Update ExperienceSection tests
Task T033: Update experience accessibility tests
Task T034: Update disclosure target-size tests
Task T035: Add independent-expansion regression test
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup.
2. Complete Phase 2: Foundational.
3. Complete Phase 3: US1 header, language selector, trigger, and overlay.
4. Stop and validate US1 independently at 375/768/1024 px, including the short-viewport overlay.
5. Demo if ready; content and assets remain pending and the page is not releasable.

### Incremental Delivery

1. Setup + Foundational → shared flag assets, labels, language model, and single-image Hero ready.
2. US1 → refined mobile header and overlay is independently usable (MVP).
3. US2 → refined experience controls and motion are independently testable.
4. US3–US6 → regression verification only; fix only real regressions.
5. Polish → documentation, visual fidelity, gates, and real evidence.

### Parallel Team Strategy

1. One owner completes Setup + Foundational because flags, labels, and shared models are shared.
2. After Foundational:
   - Developer A: US1 header, language selector, trigger, and overlay.
   - Developer B: US2 disclosure controls and motion.
   - Developer C: US3–US6 regression verification and Polish documentation.
3. Sequence all edits to `HomePage.tsx`, `previewContent.ts`, `previewCopy.ts`, and the i18n
   catalogues.

---

## Notes

- [P] marks different files with no dependency on an incomplete task.
- Every changed behavior has a behavior test or contract test; tests must fail before
  implementation.
- The flags use verified official SVG geometry, preserve native aspect ratio, and are never cropped
  or distorted.
- Production must never render review-only placeholders as final content.
- Pending content, professional facts, product states, imagery, video assets, and destinations are
  never invented.
- Release remains blocked by PC-01…PC-13, OI-15, and the deferred rendering/hosting decisions even
  when every task and quality gate passes.
- Do not commit, push, or open a Pull Request without explicit authorization.
