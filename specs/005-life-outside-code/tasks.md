---

description: "Task list for Life Outside Code implementation"
---

# Tasks: Life Outside Code

**Input**: Design documents from `/specs/005-life-outside-code/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/life-outside-code.md, quickstart.md

**Tests**: Included. FR-067 and the plan require resolver, component, composition, contract, i18n, and accessibility coverage.

**Organization**: Tasks are grouped by user story. US1 is the text-only MVP; US2 adds the optional
single image. Tests are written before the implementation they verify and must fail first.

## Path Conventions

Single-project frontend. Paths below are repository-root paths under `src/` and `specs/`.

---

## Phase 1: Setup

**Purpose**: Confirm the working baseline before changing files.

- [X] T001 Confirm `feat/005-life-outside-code` is the active branch, Node 26 is active per `.nvmrc`, dependencies are installed, and the canonical scripts in `package.json` are unchanged.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Approved bilingual copy and test fixtures required by every user story.

**⚠️ CRITICAL**: No user story work can begin until this phase is complete.

- [X] T002 [P] Add `life.heading` = `Life Outside Code` and `life.body` = `Meet Zelda, my little companion. I adopted her on September 19, when she was just three months old. Since then, she's become part of my everyday life, bringing curiosity, playful moments, and plenty of personality to my days.` to `src/shared/i18n/en.ts`.
- [X] T003 [P] Add `life.heading` = `La vida fuera del código` and `life.body` = `Ella es Zelda, mi pequeña compañera. La adopté el 19 de septiembre, cuando tenía apenas tres meses. Desde entonces, se ha convertido en parte de mi día a día, llenándolo de curiosidad, momentos divertidos y mucha personalidad.` to the `es` resource in `src/shared/i18n/es.ts`.
- [X] T004 Update `src/test/copy.contract.test.ts`: replace the `export const es ... = {}` assertion with a narrow allow-list that permits exactly the `life.heading` and `life.body` Spanish leaves and rejects any other Spanish; keep the filler, hardcoded-copy, fixture, and media-path guards. Also update the now-stale "intentionally empty until the owner approves Spanish copy (OD-01)" comment in `src/shared/i18n/es.ts` so it describes the approved section copy rather than claiming the resource is empty.
- [X] T005 [P] Create `src/test/fixtures/lifeOutsideCode.ts` with `approvedLifeContent`, `pendingLifeContent`, `withdrawnLifeContent`, `absentLifeImage`, `approvedLifeImage`, a text-only `fixtureLifeSectionView`, and an image-bearing fixture view; use real `resolveMessages('en'/'es')` copy and a test-only `life.imageAlt` override for the approved-image fixture. Keep the fixture objects structurally typed (no imports from the feature slice) so they compile before T009/T019 land; the image fields are asserted against `LifeImageRecord` once T019 exists.

**Checkpoint**: EN/ES copy resolves, the Spanish contract permits only the approved keys, and fixtures exist.

---

## Phase 3: User Story 1 — Human side without losing the professional thread (Priority: P1) 🎯 MVP

**Goal**: Publish a compact, approved, text-only section between Video Introductions and Contact.

**Independent Test**: Render the page with the approved record and confirm one H2 and the approved note appear after Video Introductions (or Wal Ecosystem when video is absent) and before Contact; set the record to `pending` and confirm the section disappears without leaving a gap or anchor.

### Tests for User Story 1

> Write these first and confirm they fail before implementation.

- [X] T006 [P] [US1] Write resolver tests in `src/features/life-outside-code/model/resolveLifeSection.test.ts` for `approved` + resolvable keys → `published`; `pending` → `content-pending`, `withdrawn` → `content-withdrawn`, approved with a null/blank approval reference → `approval-reference-missing`, missing key → `copy-key-missing`, and blank key → `copy-blank`. The resolver must never throw for a missing or blank key.
- [X] T007 [P] [US1] Write section tests in `src/pages/home/ui/sections/LifeOutsideCodeSection.test.tsx` for `<section id="life" aria-labelledby="life-heading">`, exactly one H2 with `id="life-heading"`, the approved heading and body, and no link, button, CTA, caption, or media frame.
- [X] T008 [P] [US1] Write composition tests in `src/pages/home/ui/HomePage.life.test.tsx` for placement after Video Introductions and before Contact, after Wal Ecosystem when video is omitted, and full omission when the content record is not `approved`.

### Implementation for User Story 1

- [X] T009 [P] [US1] Create `LifeContentRecord` (`id: 'life-content'`, `status: 'approved' | 'pending' | 'withdrawn'`, `approvalReference: string | null`, `headingKey: 'life.heading'`, `bodyKey: 'life.body'`, `approvedFacts` limited to `September 19 (no year)` and `Three months old at adoption`), `LifeSectionView`, `LifeSectionAvailability`, and the production `approvedLifeContent` record with `approvalReference: 'D-007'` in `src/features/life-outside-code/model/lifeContent.ts`.
- [X] T010 [US1] Implement the pure `resolveLifeSection({ content, messages })` in `src/features/life-outside-code/model/resolveLifeSection.ts`; publish only for `approved` with a non-empty approval reference and non-empty resolved `life.heading`/`life.body`; never return raw keys or blank copy.
- [X] T011 [US1] Create the public barrel `src/features/life-outside-code/index.ts` exporting the record, resolver, and types; export no fixtures.
- [X] T012 [US1] Create `src/pages/home/ui/sections/LifeOutsideCodeSection.tsx` using `SectionShell` (`id="life"`, `labelledBy="life-heading"`, `surface="light"`, `topBoundary="straight"`) and `SectionHeader` (`headingId="life-heading"`, `variant="split"`); render the body as one paragraph with existing type/spacing tokens and no CTA, caption, motion, or navigation.
- [X] T013 [US1] Extend `src/pages/home/model/sections.ts`: add `life` to `SectionId`; widen `PageSection.order` to `1..10`; insert `life` at order 8 with `headingLevel: 2`, `headingKey: 'life.heading'`, `navLabelKey: null`, `surface: 'light'`, `topBoundary: 'straight'`, `releaseBlockedBy: []`; move Contact to 9 and Footer to 10; keep `life` out of `ContentSectionId`, `contentSectionIds`, `headerNavSectionIds`, and `fragmentTargetIds`.
- [X] T014 [US1] Update `src/pages/home/model/sections.test.ts` for exactly ten sections, the new order, the seven level-2 sections (`skills`, `about`, `experience`, `ecosystem`, `video`, `life`, `contact`), and explicit assertions that `life` is not a fragment target or header navigation entry. Also update the hardcoded `expect(pageSections).toHaveLength(9)` and "all nine sections" wording in `src/pages/home/model/content.test.ts` to the ten-section composition.
- [X] T015 [US1] Compose the section in `src/pages/home/ui/HomePage.tsx`: resolve `approvedLifeContent` with the active messages and render `<LifeOutsideCodeSection view={...} />` only when `status === 'published'`, after the conditional video section and before Contact. T020 extends the resolver input with the image record; keep this call site in sync when that signature changes (import `absentLifeImage` from the feature barrel).
- [X] T016 [US1] Update `src/pages/home/ui/HomePage.test.tsx` for ten `pageSections`, the published `life` band between Ecosystem and Contact, seven `main > section` elements when video is omitted, and the unchanged fragment-target set of six.

**Checkpoint**: US1 works independently as a text-only section in the correct order and omits cleanly.

---

## Phase 4: User Story 2 — Appropriate personal photo at any device size (Priority: P2)

**Goal**: Render zero or one approved image without layout shift, overflow, distortion, or a placeholder.

**Independent Test**: Render with the absent image record and confirm no media frame; render with the approved fixture and confirm one lazy-loaded image with approved alt text, preserved aspect ratio, and no second media slot.

### Tests for User Story 2

- [X] T017 [P] [US2] Write image resolver tests in `src/features/life-outside-code/model/resolveLifeSection.image.test.ts` for `absent`/`pending`/`withdrawn` image → published text-only, complete `approved` image → included, and incomplete `approved` image (missing source, dimensions, rights, alt, or required consent) → dropped without omitting the section.
- [X] T018 [P] [US2] Write section image tests in `src/pages/home/ui/sections/LifeOutsideCodeSection.image.test.tsx` for no `<img>` and no `[data-pending-asset]` without an image, and one `<img>` with the approved `src`/`alt`, `loading="lazy"`, and preserved aspect ratio with an approved image. Also assert the failure path required by FR-033: after an image error the section keeps its layout, exposes the alt text or a neutral state, and renders no substitute, stock, or fabricated image.

### Implementation for User Story 2

- [X] T019 [US2] Add `LifeImageRecord` exactly per `contracts/life-outside-code.md` §2 (`id: 'life-zelda-photo'`, `status`, `src`, `altKey`, `width`, `height`, `aspectRatio`, `rights`, `thirdPartyConsent`, `approvalReference`), the production `absentLifeImage` record, and `image: AssetView | null` on `LifeSectionView` in `src/features/life-outside-code/model/lifeContent.ts`. The single image is meaningful by definition (no decorative variant); `altKey` stays `null` in production and `life.imageAlt` is added to the catalogs only when a real photograph is approved. The approved source must be a modern format (AVIF/WebP) and its approval must record that it contains no text requiring translation (FR-029, FR-031).
- [X] T020 [US2] Extend `resolveLifeSection` in `src/features/life-outside-code/model/resolveLifeSection.ts` to include an image only when `status === 'approved'` with a real source, positive integer dimensions, non-empty aspect ratio and rights, resolvable approved alt text, and `thirdPartyConsent` of `recorded` or `not-applicable`; otherwise return `image: null` and keep the section published. Map the record to `AssetView` (`{ id, role: 'meaningful', source: 'approved', src, alt: getMessage(messages, altKey), aspectRatio, context: 'life' }`) instead of returning the raw record, and update the `HomePage.tsx` call site to pass the image record.
- [X] T021 [US2] Export `LifeImageRecord`, the production `absentLifeImage` record, and the extended view type from `src/features/life-outside-code/index.ts`. Do not export `approvedLifeImage` or any other fixture from the barrel; fixtures stay in `src/test/fixtures`.
- [X] T022 [US2] Render the optional image in `src/pages/home/ui/sections/LifeOutsideCodeSection.tsx` with `AssetSlot` (`loading="lazy"`, declared aspect ratio, `radius.media` through the primitive) only when `view.image !== null`; use a single column without an image and a `desktop:grid-cols-2` media/content split with an image, stacking on tablet/mobile with no fixed heights and no empty frame.

**Checkpoint**: Both image states work; the no-image variant leaves no slot, and the approved image is the only image.

---

## Phase 5: User Story 3 — Assistive technology and either site language (Priority: P3)

**Goal**: Keep the section accessible, semantic, and fully externalized in English and Spanish.

**Independent Test**: Run axe on the section and the full page, confirm one H2 and zero critical/serious violations, then render in Spanish and confirm the approved Spanish heading and note appear without hardcoded copy or reload.

### Tests for User Story 3

- [X] T023 [P] [US3] Add section accessibility tests in `src/pages/home/ui/sections/LifeOutsideCodeSection.a11y.test.tsx` using `runAxe`: zero critical/serious violations, one named `region`, one H2, logical heading order, no interactive controls or keyboard traps, and no color-only or motion-dependent meaning.
- [X] T024 [P] [US3] Add locale tests in `src/pages/home/ui/HomePage.life.locale.test.tsx`: `initialLocale: 'es'` renders the approved Spanish heading/body and `document.documentElement.lang === 'es'`; switching locale updates the section without a remount of the page or hardcoded English copy.
- [X] T025 [P] [US3] Extend `src/test/accessibility.test.tsx` to assert the published `#life` band has one H2 and still yields zero axe violations on the complete page.
- [X] T026 [P] [US3] Extend `src/shared/i18n/messages.test.ts` to assert both `life.*` keys resolve to the approved values in EN and ES, that the Spanish resource actually authors both keys (not just falls back), that a blank/missing Spanish `life.body` falls back to English only as a runtime defect and never as an approval or publication path, and that each body is within the approved 70-word limit (FR-012, FR-057, SC-001, SC-013).

**Checkpoint**: The section is keyboard- and screen-reader-safe and renders the approved copy in both locales.

---

## Phase 6: User Story 4 — Keep the section easy to remove (Priority: P4)

**Goal**: Prove the section is optional and removal leaves navigation, anchors, order, and build intact.

**Independent Test**: Remove the composition entry and the record; confirm no `#life` anchor or header/footer entry exists and the remaining page and gates are unchanged.

### Implementation for User Story 4

- [X] T027 [P] [US4] Add `src/test/life-section.contract.test.ts` asserting `life` is absent from `ContentSectionId`/`contentSectionIds`/`headerNavSectionIds`/`fragmentTargetIds`, the rendered app has no `a[href="#life"]`, production content is `approved` with `D-007`, the production image is `absent`, the resolver publishes text-only, and `#life` contains no `[data-pending-asset]`, `PendingContent`, or development marker.
- [X] T028 [US4] Perform the total-retirement check on a scratch copy of the branch: remove the `LifeOutsideCodeSection` composition entry from `HomePage.tsx`, remove the `life` entry from `pageSections` in `sections.ts`, delete the life-only test files, and update the three count assertions (`sections.test.ts`, `content.test.ts`, `HomePage.test.tsx`) to the nine-section composition. Run `npm run test` and `npm run build`, confirm no gap, empty band, broken divider, dead anchor, or navigation change, then restore every file exactly (for example with `git checkout --`). Do not run the suite with only the composition entry removed: the ten-section assertions from T014/T016 would fail and that is expected, not a layout defect. Record the video-present and video-absent sequences in the running app.

**Checkpoint**: The section can be removed without touching unrelated layout or chrome.

---

## Final Phase: Polish & Cross-Cutting Concerns

- [X] T029 [P] Add release-marker assertions to `src/test/copy.contract.test.ts`: production `src/features/life-outside-code/**` contains no fixture import, no `PendingContent`, no `/media/life` placeholder path, and no second image record.
- [X] T030 Visual validation at 375, 768, 1024, 1280, and 1440 px in EN and ES, with the absent image and (when a file exists) the approved image, following `specs/005-life-outside-code/quickstart.md` Scenarios 1, 2, 3, 4, and 6; capture real running-implementation evidence and label the layout Proposed, not Airfolio-verified.
- [X] T031 Manual keyboard and screen-reader pass per `specs/005-life-outside-code/quickstart.md` Scenario 7: one H2 announced, logical reading order, no trap, approved alt text, no color-only meaning; record unvalidated combinations as not checked.
- [X] T032 Run the canonical scripts declared in `package.json` — `lint`, `format:check`, `typecheck`, `test`, and `build`; require zero unexpected warnings, zero unhandled rejections, and coverage at or above the existing thresholds. Also perform a Lighthouse or equivalent measurement of the landing page (Principle IX) if a runner is available; if not, record it as not measured rather than claiming a performance result.
- [X] T033 Verify `package.json` and the lockfile are unchanged, no third-party/analytics/tracking request was added, metadata and routes are unchanged, and no header/footer navigation entry references `life`.
- [X] T034 Document the validation outcome and any unavoidable deviation in the pull-request description, following the evidence rules in `specs/005-life-outside-code/quickstart.md`; confirm the approved note adds material beyond About Me (FR-020) rather than restating the professional narrative. Do not edit `docs/product-overview.md`, `docs/design/*`, or the constitution: D-007, D-008, and D-009 record the approved scope, placement, and layout, the constitution's DEF-13 row is amended (version 1.0.3), and DEF-09/OD-05 is resolved for order and mapping by D-013 (2026-12-02) with per-section visual fidelity still Proposed. Any further change to those documents requires separate owner authorization.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: no dependencies.
- **Foundational (Phase 2)**: depends on Setup; blocks every user story.
- **US1 (Phase 3)**: depends on Foundational; no story dependency.
- **US2 (Phase 4)**: depends on US1 types, resolver, component, and barrel.
- **US3 (Phase 5)**: depends on US1 and US2 fixtures; test-only additions, no production component change expected.
- **US4 (Phase 6)**: depends on US1 composition and US2 absent-image behavior.
- **Polish**: depends on all desired stories.

### User Story Dependencies

- **US1**: independent after Foundational; MVP.
- **US2**: extends US1; can run as soon as T022 is complete.
- **US3**: verifies US1/US2; can run in parallel with US4 once the section renders.
- **US4**: verifies removability; should run after US2 so the production image state is final.

### Within Each Story

- Tests before implementation; confirm the new tests fail.
- Types before resolver; resolver before barrel and component.
- Section metadata before composition; composition before page-level assertions.
- Story complete before starting the next priority when working sequentially.

### Parallel Opportunities

- T002, T003, and T005 are different files and can run together; T004 depends on T003.
- T006, T007, and T008 can be written together after fixtures exist.
- T009 can run with the US1 test-writing tasks; T010 follows T009; T012/T013/T015 are different files and can be sequenced independently once types land.
- T017 and T018 can be written together; T019–T022 follow in dependency order.
- T023, T024, T025, and T026 are independent test files and can run together.
- T027 is independent; T028 must be last in US4.
- T029, T030, T031 are independent; T032 and T033 follow implementation completion.
- T014 now also touches `content.test.ts`; schedule it with the `sections.ts` metadata change so the count assertions move together.
- T028 depends on T014 and T016 because the retirement check must update the same count assertions it temporarily reverses.

---

## Parallel Example: User Story 1

```bash
# After Foundational, write the three US1 test files together:
T006 resolveLifeSection.test.ts
T007 LifeOutsideCodeSection.test.tsx
T008 HomePage.life.test.tsx

# Then implement in dependency order:
T009 lifeContent.ts -> T010 resolveLifeSection.ts -> T011 index.ts
T012 LifeOutsideCodeSection.tsx
T013 sections.ts -> T014 sections.test.ts
T015 HomePage.tsx -> T016 HomePage.test.tsx
```

## Parallel Example: User Story 3

```bash
T023 LifeOutsideCodeSection.a11y.test.tsx
T024 HomePage.life.locale.test.tsx
T025 accessibility.test.tsx
T026 messages.test.ts
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Setup and Foundational.
2. Complete US1: content record, resolver, section, metadata, composition.
3. Run focused US1 tests and verify the section is text-only, in the recorded order, and omits cleanly.
4. This is the shippable MVP because the image is optional per D-007.

### Incremental Delivery

1. US1 → text-only section in production order.
2. US2 → optional photograph without changing the text-only path.
3. US3 → accessibility and bilingual verification.
4. US4 → removal proof and no-navigation contract.
5. Polish → visual, keyboard, gates, privacy, and evidence.

### Notes

- Tests are behavioral and use Vitest/RTL/axe, matching the existing suite.
- No new dependency, route, metadata, navigation entry, backend, analytics, or design token is introduced.
- Do not claim public WCAG conformance; WCAG 2.2 AA is the internal target (D-014). Full English/Spanish parity is required by D-010; do not
  claim parity for sections whose content is not approved.
- Visual evidence must come from the running implementation; label responsive results Proposed.
