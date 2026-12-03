---

description: "Task list for Home Page Refinement implementation"
---

# Tasks: Home Page Refinement

**Input**: Design documents from `/specs/006-home-page-refinement/`

**Prerequisites**: `plan.md` (required), `spec.md` (required), `research.md`, `data-model.md`,
`contracts/`, `quickstart.md`

**Tests**: Included. The plan and spec require behavior tests, contract tests, axe checks, the
console/rejection guard, and coverage thresholds. Test tasks precede their implementation tasks.

**Organization**: Tasks are grouped by user story. US1 and US2 are both P1; US3–US5 are P2; US6 is
P3. Stories share `HomePage.tsx`, `previewContent.ts`, and i18n catalogues, so implement the P1
stories first and coordinate edits to those shared files.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependency on an incomplete task)
- **[Story]**: User story label for story-phase tasks only
- Every task includes an exact file path

## Path Conventions

Single frontend application at repository root: `src/`, `docs/`, `specs/`. No backend, API, CMS,
or new dependency.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Branch, baseline verification, supersession record, the Proposed motion token, and
test-only/production primitives required before any story work.

- [ ] T001 Create and check out the approved specification branch `feat/006-home-page-refinement`
  from the current `develop` state before editing any source file (repository root; no source path)
- [ ] T001a Record the supersession of Spec 002 FR-013/FR-014/FR-021/FR-046/FR-053 and Spec 004's
  both-language publication gate in `docs/decisions/D-015-home-page-refinement.md` or as
  supersession notes in those specifications, before editing behavior; T078 completes the full ADR
- [ ] T002 Run the canonical baseline `lint`, `format:check`, `typecheck`, `test`, and `build`
  scripts in `package.json` and record their real pre-change results
- [ ] T003 Add the Proposed `motion.duration-fast` token to the Motion and Interaction section of
  `docs/design/design-system.md`, marked Proposed and subject to OI-01/owner approval
- [ ] T004 Add the matching `--motion-duration-fast` custom property in `src/app/styles/tokens.css`
  and suppress it under `prefers-reduced-motion: reduce`
- [ ] T005 [P] Add a test-only jsdom `<dialog>` shim in `src/test/dialog.ts` that toggles `open` and
  dispatches `close`/`cancel`, and import it from `src/test/setup.ts`; production code must not
  import it
- [ ] T006 [P] Write `src/shared/ui/Disclosure.test.tsx` covering an independent button with
  `aria-expanded`, `aria-controls`, collapsed panel removal from the accessibility tree and tab
  order, keyboard activation, and reduced-motion-safe transition classes
- [ ] T007 Implement the reusable disclosure primitive in `src/shared/ui/Disclosure.tsx` with a
  native `<button>`, `aria-expanded`, `aria-controls`, an independently controlled panel, and the
  `--motion-duration-fast` transition

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Shared content model, presenters, labels, navigation, and Hero composition. No user
story is complete until this phase is done.

**⚠️ CRITICAL**: No user story phase can start until this phase is complete.

- [ ] T008 Extend `src/pages/home/model/content.ts` with `EmployerEntry`, `ProjectEntry`,
  `AchievementEntry`, and `ProductDetailAction` types. Preserve these data-model constraints:
  `approved` requires a non-empty, trimmed `approvalReference`; a `pending` record is never treated
  as approved even when fields are non-null; `null` means “not yet supplied by the owner”, never a
  guessed value; production omits pending content
- [ ] T009 Add validation to `src/pages/home/model/content.ts` for exactly four employers —
  Globant, Scotiabank Colpatria, Domicilios.com, Joonik — with Globant as the only employer carrying
  project sub-levels and exactly five approved Globant engagements: Aeroméxico, Pluto TV, Disney
  Parks, Royal Caribbean, Sportian; each achievement belongs to exactly one project; capabilities
  must number five or six; dates use the existing `assertValidRange` helper
- [ ] T010 Extend `src/pages/home/model/presenters.ts` with employer, project, and achievement view
  models. Keep association intact, omit pending child facts in production, and never merge,
  reorder across projects, or share achievements
- [ ] T011 Add English structural keys to `src/shared/i18n/en.ts` for the menu dialog name, overlay
  language selector group, close control, expand/collapse controls, “Coming soon”, pending state,
  the three D-012 availability states (In development, Functional prototype, Available), and the
  Hero actions toward Wal Ecosystem and Professional Experience. Add no unapproved body copy
- [ ] T012 Add the Spanish equivalents of the new structural control labels to
  `src/shared/i18n/es.ts`, including the approved D-012 labels (En desarrollo, Prototipo funcional,
  Disponible); do not machine-translate pending body copy
- [ ] T013 Update `src/shared/i18n/translation-inventory.test.ts` and
  `src/test/copy.contract.test.ts` so the Spanish catalogue permits the new structural control
  leaves, asserts the exact D-012 English/Spanish state labels, and still rejects unauthorized
  Spanish body copy
- [ ] T014 [P] Update navigation tests first in `src/pages/home/model/navigation.test.ts`,
  `src/widgets/site-chrome/model/chrome-navigation.test.ts`, and
  `src/pages/home/model/sections.test.ts` to expect Contact removed from the header list, one
  Contact CTA, and Hero targets `#ecosystem` (primary) and `#experience` (secondary)
- [ ] T015 Remove Contact from the header destination list in
  `src/widgets/site-chrome/model/chrome-navigation.ts`, keep one `headerContact` CTA, and remove
  `contact` from `headerNavSectionIds` plus its `navLabelKey` in
  `src/pages/home/model/sections.ts`
- [ ] T016 Rewire the Hero targets in `src/pages/home/model/navigation.ts` to `#ecosystem` and
  `#experience`, and resolve their new labels without inventing Hero body copy
- [ ] T017 Update `src/pages/home/ui/sections/HeroSection.tsx` to keep the two-column composition,
  render the personal photograph above the abstract resource, hide decorative visuals from
  assistive technology, and expose distinguishable primary/secondary actions

**Checkpoint**: Shared model, labels, navigation, motion token, dialog shim, and disclosure
primitive are ready.

---

## Phase 3: User Story 1 — Navigate the home page on a phone (Priority: P1) 🎯 MVP

**Goal**: Replace the inline mobile disclosure with an accessible, full-screen native `<dialog>`
menu containing navigation, the single Contact action, one EN/ES selector, and a close control;
hide the header language control while open; keep one desktop Contact CTA.

**Independent Test**: At 375, 768, and 1024 px, open the menu, verify the overlay contents
including the single Contact action, close by close control, Escape, and destination selection,
confirm focus return and background inertness, switch language inside the overlay, and confirm no
duplicate language or Contact control.

### Tests for User Story 1

- [ ] T018 [P] [US1] Replace `src/features/site-navigation/ui/MobileNav.test.tsx` with tests for
  the native dialog trigger, `aria-expanded`/`aria-controls`, dialog accessible name, vertical
  navigation, the single Contact action inside the overlay, one language selector, close control,
  Escape close, destination close with focus moved to the destination section start, focus return
  when closing without navigation, hidden header language control, and closing when the viewport
  crosses to the desktop breakpoint
- [ ] T019 [P] [US1] Add an axe test for the open overlay in `src/test/accessibility.test.tsx`;
  native top-layer inertness is confirmed by manual validation, not by jsdom. Also add the new
  `MobileMenuDialog.tsx` controls to `src/test/target-size.contract.test.ts`

### Implementation for User Story 1

- [ ] T020 [P] [US1] Implement native dialog open/close state in
  `src/features/site-navigation/model/useMenuDialog.ts` using `showModal()`, `close()`, Escape,
  destination-close with focus at the destination section start, cross-breakpoint close, and focus
  return; do not add a manual focus trap or manual `inert`
- [ ] T021 [P] [US1] Create `src/features/site-navigation/ui/MobileMenuDialog.tsx` with a native
  `<dialog>`, `aria-labelledby`, vertical section destinations, the single Contact CTA, one
  `LanguageSwitcher`, and a close button
- [ ] T022 [US1] Replace the inline disclosure in
  `src/features/site-navigation/ui/MobileNav.tsx` with a trigger below the 1280 px desktop
  breakpoint plus the dialog from T021; keep the desktop inline navigation and one desktop Contact
  CTA, and move the same Contact CTA into the overlay below the breakpoint
- [ ] T023 [US1] Lift the menu open state in `src/widgets/site-chrome/ui/SiteHeader.tsx` and hide
  its `LanguageSwitcher` while the overlay is open; the overlay selector is the only language
  control at that time
- [ ] T024 [US1] Add `dialog:modal` and `dialog::backdrop` scroll containment in
  `src/app/styles/global.css` using `overscroll-behavior`; do not mutate root `html`/`body`
  overflow or position
- [ ] T025 [US1] Update `src/features/site-navigation/index.ts` exports and wire the new menu labels
  and dialog in `src/pages/home/ui/HomePage.tsx`
- [ ] T026 [US1] Update the review graph in `src/preview/model/previewContent.ts` to supply the new
  menu labels and dialog without importing production approval state
- [ ] T027 [US1] Update `src/pages/home/ui/HomePage.test.tsx` and
  `src/test/navigation-links.contract.test.tsx` for one Contact entry, dialog destinations, no
  duplicate language control while open, and the skip link remaining the first focusable element
  targeting `#main-content`

**Checkpoint**: US1 is independently testable at all sub-desktop widths.

---

## Phase 4: User Story 2 — Explore professional experience by employer, project, and achievement (Priority: P1)

**Goal**: Rebuild Professional Experience as an independent three-level employer → project →
achievement disclosure hierarchy with an abstract/typographic right column.

**Independent Test**: With approved experience fixtures, expand Globant, expand two projects,
expand achievements in different projects, expand a third project, and confirm independence,
association, keyboard operation, `aria-expanded`, and reduced-motion behavior.

### Tests for User Story 2

- [ ] T028 [P] [US2] Add approved experience fixtures in
  `src/test/fixtures/experience.ts` with four employers, five Globant engagements, and achievements
  tied to exactly one project
- [ ] T029 [P] [US2] Rewrite `src/pages/home/ui/sections/ExperienceSection.test.tsx` for collapsed
  employer facts, independent employer/project/achievement expansion, non-Globant role-only cards,
  keyboard order, `aria-expanded`, no photo in the right column, reduced motion, and a site-locale
  switch while panels are open leaving the structure usable. Add the shared `Disclosure.tsx` and
  the experience card controls to `src/test/target-size.contract.test.ts`
- [ ] T030 [P] [US2] Extend `src/pages/home/model/presenters.test.ts` for employer/project/
  achievement association and omission of pending facts

### Implementation for User Story 2

- [ ] T031 [P] [US2] Create `src/pages/home/ui/sections/experience/EmployerCard.tsx` using the
  shared disclosure; keep organization, role title, and approved dates visible while collapsed
- [ ] T032 [P] [US2] Create `src/pages/home/ui/sections/experience/ProjectCard.tsx` with an
  independent disclosure and approved client/context/period/technologies/responsibilities fields
- [ ] T033 [P] [US2] Create `src/pages/home/ui/sections/experience/AchievementItem.tsx` with its own
  disclosure so one achievement never closes another
- [ ] T034 [US2] Rewrite `src/pages/home/ui/sections/ExperienceSection.tsx` as the three-level
  hierarchy using T031–T033, and replace the supporting photograph with an `aria-hidden` abstract
  or typographic composition
- [ ] T035 [US2] Wire employer views into `src/pages/home/ui/HomePage.tsx` and remove the
  experience photo slot from the production resolver
- [ ] T036 [US2] Update `src/preview/model/previewContent.ts` and
  `src/preview/model/previewCopy.ts` with placeholder employers, projects, and achievements for
  review-mode layout inspection
- [ ] T037 [US2] Extend `src/test/accessibility.test.tsx` for the expanded experience hierarchy and
  sequential heading levels

**Checkpoint**: US2 is independently testable with fixtures and exposes no invented professional
facts.

---

## Phase 5: User Story 3 — Understand capabilities and background without inflated claims (Priority: P2)

**Goal**: Support five or six capability cards without proficiency measures, and a two-column
About Me that complements the Hero and fails closed.

**Independent Test**: Render five and six capability cards in both locales, confirm no percentage,
level, rating, or bar, confirm About has photograph left and title/description right, and confirm
pending About copy is omitted in production.

### Tests for User Story 3

- [ ] T038 [P] [US3] Update `src/pages/home/ui/sections/SkillsSection.test.tsx` for five and six
  cards, no empty/duplicated cards, and absence of percentage, level, rating, or skill bar
- [ ] T039 [P] [US3] Update `src/pages/home/ui/sections/AboutSection.test.tsx` for the two-column
  composition, Hero-complementing copy, and omission of pending body copy in production
- [ ] T040 [P] [US3] Add approved capability fixtures with five or six entries in
  `src/test/fixtures/capabilities.ts`

### Implementation for User Story 3

- [ ] T041 [US3] Update `src/pages/home/ui/sections/SkillsSection.tsx` to lay out five and six cards
  without redesign and to render pending markers only when explicitly supplied by review mode
- [ ] T042 [US3] Update `src/pages/home/ui/sections/AboutSection.tsx` to omit a pending body instead
  of rendering `PendingContent` in production, keeping photograph left and heading/text right
- [ ] T043 [US3] Update `src/pages/home/model/content.test.ts` for the five-to-six capability
  constraint and no invented cards
- [ ] T044 [US3] Wire capability and About views in `src/pages/home/ui/HomePage.tsx`, passing no
  production pending markers
- [ ] T045 [US3] Update `src/preview/model/previewCopy.ts` to supply five or six clearly provisional
  capability cards for review
- [ ] T046 [US3] Extend `src/test/accessibility.test.tsx` for the five/six-card Skills variants and
  the About composition

**Checkpoint**: US3 is independently testable and contains no proficiency claims.

---

## Phase 6: User Story 4 — Explore the Wal ecosystem honestly (Priority: P2)

**Goal**: Render exactly two product cards with a visible Explore project action that is a real
internal link when published and a disabled, localized coming-soon non-link when unpublished.

**Independent Test**: Render Walday and Walplay in both locales, confirm exactly two cards, approved
state wording only, no external application link, and a visible `aria-disabled` coming-soon control
with no `href` while detail pages are unpublished.

### Tests for User Story 4

- [ ] T047 [P] [US4] Add `src/shared/ui/ProductCard.test.tsx` for the published internal link and
  the pending non-link with `aria-disabled="true"`, no `href`, and the localized coming-soon label
- [ ] T048 [P] [US4] Update `src/pages/home/ui/sections/EcosystemSection.test.tsx` for exactly two
  cards, no third/future card, mobile stacking, and the pending detail action

### Implementation for User Story 4

- [ ] T049 [US4] Update `src/shared/ui/ProductCard.tsx` to render the `ProductDetailAction`
  discriminated union: `published` as an internal `<a href>`; `pending` as a visible non-link with
  `aria-disabled`, no `href`, and the coming-soon label
- [ ] T050 [US4] Extend `src/pages/home/model/presenters.ts` so product views always keep the
  product name and required action while omitting unapproved description/state in production
- [ ] T051 [US4] Update `src/pages/home/ui/sections/EcosystemSection.tsx` to render the two cards
  even when their description/state are pending, and to omit review markers in production
- [ ] T052 [US4] Wire product detail actions in `src/pages/home/ui/HomePage.tsx`
- [ ] T053 [US4] Update `src/preview/model/previewContent.ts` and
  `src/preview/model/previewCopy.ts` with review-only product placeholders, the neutral pending
  state marker, and the coming-soon action
- [ ] T054 [P] [US4] Add `src/test/ecosystem.contract.test.tsx` asserting no external product
  application link, no dead action, exactly two cards, and matching EN/ES availability vocabulary
- [ ] T055 [US4] Extend `src/test/accessibility.test.tsx` for the ecosystem cards and disabled
  action semantics

**Checkpoint**: US4 is independently testable and never presents an unapproved state or dead link.

---

## Phase 7: User Story 5 — Watch an introduction in an available language (Priority: P2)

**Goal**: Replace the both-languages publication gate with a general flag plus independent EN/ES
flags and per-language approved assets; production omits unviable languages and hides the section
when none remain.

**Independent Test**: Exercise all four enablement combinations, plus production omission of an
enabled language with unapproved assets, and confirm the selector appears only with two viable
languages.

### Tests for User Story 5

- [ ] T056 [P] [US5] Add `src/features/video-introductions/model/videoConfig.test.ts` covering the
  general flag, independent EN/ES flags, and the four enablement combinations
- [ ] T057 [P] [US5] Update `src/test/fixtures/videoIntroductions.ts` with approved per-language
  fixtures for one-language and two-language viability cases
- [ ] T058 [P] [US5] Update `src/features/video-introductions/model/sectionContent.test.ts` for
  production omission of unapproved enabled languages and hiding when none remain
- [ ] T059 [P] [US5] Update `src/pages/home/ui/HomePage.video.test.tsx` for single-language sections,
  no selector with one language, and locale-independent availability

### Implementation for User Story 5

- [ ] T060 [US5] Create `src/features/video-introductions/model/videoConfig.ts` with one general
  `enabled` flag, independent `en`/`es` enablement flags, per-language approved asset records, and
  an owner approval reference; availability must not be inferred from a URL or file presence
- [ ] T061 [US5] Refactor `src/features/video-introductions/model/sectionContent.ts` to resolve
  zero, one, or two viable languages from the configuration and to omit the section when none are
  viable
- [ ] T062 [US5] Update `src/features/video-introductions/ui/VideoLanguageControl.tsx` and
  `src/pages/home/ui/sections/VideoIntroductionsSection.tsx` so a single viable language renders no
  selector and two viable languages offer only those languages
- [ ] T063 [US5] Export the new configuration and types from
  `src/features/video-introductions/index.ts`
- [ ] T064 [US5] Wire the configuration-driven resolver in `src/pages/home/ui/HomePage.tsx`
- [ ] T065 [US5] Update `src/preview/model/previewContent.ts` for the review-mode video matrix and
  clearly provisional placeholders only when enabled
- [ ] T066 [US5] Update `src/test/copy.contract.test.ts` so production still contains no invented
  video copy or provisional media paths
- [ ] T067 [US5] Extend `src/test/accessibility.test.tsx` for the single-language video section and
  the two-language selector

**Checkpoint**: US5 is independently testable for all four combinations without touching the site
locale.

---

## Phase 8: User Story 6 — Read a personal note and make contact (Priority: P3)

**Goal**: Preserve the D-007 Life content, keep the Contact heading/invitation while hiding
unapproved actions, and keep Footer contact links aligned with Contact.

**Independent Test**: In both locales, confirm the Life note has September 19 and “just three
months” with no year and no additional hobbies, Contact has no form, pending destinations render no
action, and Contact/Footer use the same approved destinations.

### Tests for User Story 6

- [ ] T068 [P] [US6] Update `src/pages/home/ui/sections/ContactSection.test.tsx` for heading
  preservation, an approved invitation when present, heading-only rendering when the invitation is
  also pending, no action when destinations are pending, and no form
- [ ] T069 [P] [US6] Update `src/widgets/site-chrome/ui/SiteFooter.test.tsx` for omitted pending
  line, Contact/Footer destination parity, and a legal line that renders only with approved wording
- [ ] T070 [P] [US6] Update `src/pages/home/ui/sections/LifeOutsideCodeSection.test.tsx` to assert
  the D-007 dates, no year, no additional hobbies, and no call to action
- [ ] T071 [P] [US6] Add `src/test/contact.contract.test.tsx` asserting Contact and Footer resolve
  the same approved destinations, no placeholder link, and external destinations declare and
  announce their new-context behavior

### Implementation for User Story 6

- [ ] T072 [US6] Update `src/pages/home/ui/sections/ContactSection.tsx` to render the heading only
  when the invitation copy is pending, and to omit all actions when no destination is approved
  instead of rendering a pending marker
- [ ] T073 [US6] Update `src/widgets/site-chrome/ui/SiteFooter.tsx` to omit a pending line and
  reuse the same approved destination records as Contact
- [ ] T074 [US6] Wire Contact and Footer views in `src/pages/home/ui/HomePage.tsx` with pending
  destinations omitted in production
- [ ] T075 [US6] Update `src/preview/model/previewContent.ts` and
  `src/preview/model/previewCopy.ts` with clearly marked provisional contact/footer content
- [ ] T076 [US6] Verify `src/features/life-outside-code/**` keeps the approved D-007 copy and image
  approval gate unchanged; adjust only if a test exposes a regression
- [ ] T077 [US6] Extend `src/test/accessibility.test.tsx` for the Life, Contact, and Footer regions

**Checkpoint**: US6 is independently testable and publishes no invented contact destination.

---

## Phase 9: Polish & Cross-Cutting Concerns

**Purpose**: Final contracts, documentation, quality gates, and real validation evidence.

- [ ] T078 Complete the durable decision record in
  `docs/decisions/D-015-home-page-refinement.md` covering the native `<dialog>` overlay, the
  configuration-owned video enablement, and production fail-closed/review separation; finalize the
  supersession entry recorded in T001a
- [ ] T079 Add `src/test/production-gating.contract.test.tsx` asserting production modules never
  import preview modules or fixtures and never render review-only pending markers as final content
- [ ] T080 Update `src/preview/preview-isolation.contract.test.ts` for the new preview-only
  experience, ecosystem, and video placeholders
- [ ] T081 Run `npm run lint`, `npm run format:check`, `npm run typecheck`, `npm run test`, and
  `npm run build` from `package.json`; fix all real failures without lowering coverage thresholds
- [ ] T082 Execute every scenario in `specs/006-home-page-refinement/quickstart.md` at 375, 768,
  1024, 1280, and 1440 px and record the actual results, widths, keyboard/focus notes, and any
  unavoidable deviation
- [ ] T083 Capture real implementation evidence for the open/closed mobile overlay, the expanded
  experience hierarchy, the pending ecosystem action, and each video combination; do not present
  design references or mockups as evidence

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: Starts immediately; T001a must precede any behavior edit; T003–T004 must
  precede T007 because the disclosure uses the motion token.
- **Foundational (Phase 2)**: Depends on Setup; blocks every user story.
- **User Stories (Phases 3–8)**: Depend on Foundational. Stories are logically independent, but
  `HomePage.tsx`, `previewContent.ts`, and the catalogues are shared files, so schedule the P1
  stories first and serialize edits to those shared files.
- **Polish (Phase 9)**: Depends on all selected stories.

### User Story Dependencies

- **US1 (P1)**: No story dependency; recommended MVP.
- **US2 (P1)**: No logical dependency on US1; can start after Foundational. Coordinate
  `HomePage.tsx` edits.
- **US3 (P2)**: Independent after Foundational.
- **US4 (P2)**: Independent after Foundational; uses the product publication gate.
- **US5 (P2)**: Independent after Foundational.
- **US6 (P3)**: Independent after Foundational; depends on the approval-gated contact records.

### Within Each User Story

- Tests and fixtures first; verify they fail for the intended reason.
- Shared primitives and model changes before section components.
- Section component before `HomePage.tsx` and preview wiring.
- Accessibility and contract updates before the checkpoint.

### Parallel Opportunities

- Setup: T005, T006 can run alongside T003/T004 after T001.
- Foundational: T014 test work is independent of T008–T013; T008–T010 share model files and must be
  sequential.
- US1: T018, T019, T020, T021 can run in parallel before T022.
- US2: T028, T029, T030, T031, T032, T033 can run in parallel; T034 follows the card components.
- US3: T038, T039, T040 can run in parallel.
- US4: T047 and T048 can run in parallel; T049 follows the action contract.
- US5: T056, T057, T058, T059 can run in parallel; T061 follows T060.
- US6: T068, T069, T070, T071 can run in parallel.
- Different stories can be assigned to different developers once Foundational completes, provided
  `HomePage.tsx`, `previewContent.ts`, and i18n edits are sequenced.

---

## Parallel Example: User Story 1

```text
Task T018: Rewrite MobileNav dialog tests
Task T019: Add overlay axe test
Task T020: Implement useMenuDialog
Task T021: Create MobileMenuDialog
```

## Parallel Example: User Story 2

```text
Task T028: Add experience fixtures
Task T029: Rewrite ExperienceSection tests
Task T030: Extend presenter tests
Task T031: Create EmployerCard
Task T032: Create ProjectCard
Task T033: Create AchievementItem
```

## Parallel Example: User Story 5

```text
Task T056: Video configuration matrix tests
Task T057: Update video fixtures
Task T058: Update sectionContent tests
Task T059: Update HomePage video tests
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup.
2. Complete Phase 2: Foundational.
3. Complete Phase 3: US1 mobile overlay.
4. Stop and validate the overlay independently at 375/768/1024 px.
5. Demo if ready; content and assets remain pending and the page is not releasable.

### Incremental Delivery

1. Setup + Foundational → shared model, labels, navigation, motion, disclosure ready.
2. US1 → accessible mobile overlay is independently usable (MVP).
3. US2 → professional experience hierarchy is independently testable.
4. US3 → capability and About refinements.
5. US4 → honest ecosystem action and state handling.
6. US5 → configuration-driven video availability.
7. US6 → Life/Contact/Footer honesty and parity.
8. Polish → contracts, ADR, gates, and real visual evidence.

### Parallel Team Strategy

1. One owner completes Setup + Foundational because model, labels, and navigation are shared.
2. After Foundational:
   - Developer A: US1 then US3.
   - Developer B: US2 then US6.
   - Developer C: US4 then US5.
3. Sequence all edits to `HomePage.tsx`, `previewContent.ts`, and `previewCopy.ts`; each story
   integrates through those files.

---

## Notes

- [P] marks different files with no dependency on an incomplete task.
- Every changed behavior has a behavior test or contract test; tests must fail before
  implementation.
- Production must never render review-only placeholders as final content.
- Pending content, professional facts, product states, imagery, video assets, and destinations are
  never invented.
- Release remains blocked by PC-01…PC-13, OI-15, and the deferred rendering/hosting decisions even
  when every task and quality gate passes.
- Do not commit, push, or open a Pull Request without explicit authorization.
