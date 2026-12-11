---
description: 'Task list for Bilingual Video Introductions'
---

# Tasks: Bilingual Video Introductions

**Feature**: `004-bilingual-video-introductions` | **Branch**:
`feat/004-bilingual-video-introductions`
**Input**: Design documents from `/specs/004-bilingual-video-introductions/`
**Prerequisites**: [plan.md](./plan.md), [spec.md](./spec.md), [research.md](./research.md),
[data-model.md](./data-model.md), [contracts/](./contracts/), [quickstart.md](./quickstart.md)

**Decision alignment (2026-12-01)**: OD-01 is resolved to full bilingual parity by D-010. Completed
tasks below that treat Spanish copy as optional or English fallback as an accepted publication state
record work performed before this decision. They do not satisfy D-010. Follow-up approved Spanish
copy, labels, accessible names, error messages, metadata, and tests are required and remain subject
to owner review; this documentation task creates no implementation task and authorizes no content.

**Tests**: Required. The constitution and the spec's acceptance criteria require automated coverage
of the publication gate, language state and playback position, the native player, lazy poster
loading, error recovery, omission, accessibility, and the existing zero-warning/coverage guard.
Each implementation task includes its colocated test work.

**Organization**: Tasks are grouped by user story so each story is independently buildable and
testable after the shared foundation. Story priority is US1 (P1), US2 (P2), US3 (P3), US4 (P4).

**Publication rule**: The owner has not delivered the videos, posters, or approved copy. Production
asset and copy records stay `pending`, so the section is omitted. Do not add
`public/media/introductions/*` files, do not add invented `video.*` catalogue entries, and do not
mark any record `approved`. Fixtures live only under `src/test/`. A green test run is not release
approval.

**Scope rule**: No new dependency, router, i18n library, token, route, storage, analytics, backend,
or governing-document edit is permitted. Reuse `SectionShell`, `SectionHeader`, `Container`, the
existing tokens, the in-memory locale, and the native `<video>` element only.

## Path Conventions

Single frontend application at the repository root. Source under `src/`, colocated tests as
`*.test.ts`/`*.test.tsx`, cross-cutting tests and fixtures under `src/test/`, feature documentation
under `specs/004-bilingual-video-introductions/`.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Create the feature slice boundary and shared test instrumentation. No user-facing
behavior and no asset/copy approval is added here.

- [X] T001 Create the `src/features/video-introductions/` slice directories (`model/`, `ui/`) and a
      documented public API barrel at `src/features/video-introductions/index.ts` containing only an
      `export {};` placeholder plus a JSDoc note that UI/model exports are added as the slice is
      built. Do not create `public/media/introductions/` or any media asset yet.
- [X] T002 [P] Create a reusable IntersectionObserver test double at
      `src/test/intersectionObserver.ts` with install, trigger, and restore helpers compatible with
      Vitest, so `useNearViewport`, `VideoPlayer`, and section tests share one controllable stub
      and leak no global state between tests.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Typed publication records, fixture data, the pure resolver, and the two state hooks
that every story consumes.

**CRITICAL**: No user story work can begin until this phase is complete.

- [X] T003 Implement the asset model in `src/features/video-introductions/model/introVideos.ts`:
      `Approval` where `approved` requires a non-empty `approvalReference`; `PosterAsset` with its
      own `approval`, positive integer `width`/`height`, `aspectRatio`, and `hasLocalizedText`;
      future-only `CaptionTrack` and `Transcript`; `IntroVideoAsset`; and `IntroVideoRecord` with
      exactly `en` and `es` entries. Export `pendingIntroVideos` for both languages with the
      own-language `labelKey` (`common.languages.en`/`.es`), `approval: { status: 'pending',
      approvalReference: null, notes: ... }`, `videoSrc: null`, `videoFormat: 'video/mp4'`,
      `poster: null`, D-006 rights note `owner-produced; all rights reserved`, `captionTrack: null`,
      `transcript: null`, and `durationSeconds: null` (metadata only, never displayed). Add
      `toPublicAssetSrc` that prefixes `import.meta.env.BASE_URL` exactly once. Add record-shape,
      non-empty-video-approval-reference, poster-approval, pending-gate, null-future-field, and
      base-path tests in `src/features/video-introductions/model/introVideos.test.ts`. Include a
      module JSDoc citing D-003–D-006 and ADR 0003.
- [X] T004 Implement the copy record types in
      `src/features/video-introductions/model/sectionContent.ts`: `PendingVideoCopy` with null
      `headingKey`, `supportingKey`, `languageGroupKey`, `playerNameKey`, `captionNoticeKey`,
      `errorMessageKey`, `retryLabelKey`, `otherVersionLabelKey`, and `versionLabelPrefixKey`; an
      `ApprovedVideoCopy` variant with a non-empty approval reference, required `video.*` keys, and
      optional `supportingKey`/`versionLabelPrefixKey`; export `pendingVideoCopy`. Add shape and
      pending-copy tests in `src/features/video-introductions/model/sectionContent.test.ts`. Do not
      add `video.*` keys to `src/shared/i18n/en.ts`.
- [X] T005 Create clearly marked approved fixtures at `src/test/fixtures/videoIntroductions.ts`: an
      `en`/`es` fixture record with ids such as `fixture-video-en`, video and poster approval
      references `fixture-only`, fake site-root paths, positive poster dimensions and aspect ratios,
      D-006 rights notes, and null `captionTrack`/`transcript`; a fixture approved `CaptionTrack`
      for the SC-015 future-path test; a fixture `VideoSectionCopy`; and a fixture message catalogue
      built by spreading `src/shared/i18n/en.ts` with fixture-only `video.fixture.*` keys plus
      fixture-only Spanish overrides for the error-language test.
      Fixtures must never be imported by production modules and must not reference real files
      under `public/`.
- [X] T006 Implement the publication resolver `resolveVideoSection({ record, copy, messages })` in
      `src/features/video-introductions/model/sectionContent.ts`. Evaluate omission reasons in this
      order and return the first applicable one: `assets-pending`, `invalid-pair`, `poster-missing`,
      `poster-unapproved`, `rights-missing`, `copy-pending`, `copy-key-missing`,
      `media-file-missing`. Return `published` with the resolved `VideoSectionView` only when both
      language records are approved with non-empty references, both `videoSrc` values are present,
      both posters exist with their own `approved` state and positive dimensions/aspect ratio, both
      rights notes are non-empty, every required copy key resolves, and every optional non-null key
      resolves. Interpolate only the `{language}` placeholder with the affected version's
      own-language label; treat a missing or blank key as `copy-key-missing`, not a thrown error. The
      `media-file-missing` reason covers a source known to be unavailable; the authoritative
      filesystem check remains the contract test in T018. Tests in `sectionContent.test.ts` must
      cover every omission reason, including an unapproved poster, the approved fixture view,
      placeholder interpolation, and the absence of a shared duration/progress field. Do not expose
      `durationSeconds` in any view.
- [X] T007 [P] Implement `useVideoIntroductions({ initialLanguage })` in
      `src/features/video-introductions/model/useVideoIntroductions.ts`. Hold `language`,
      per-language `errors`, and an `attempt` counter; initialize `language` once from the initial
      site locale; make `selectLanguage` a no-op when unchanged; return a `playerKey` of
      `${language}-${attempt}`; expose per-version error reporting, retry (clear that version's
      error and increment `attempt`), and show-error state. Persist nothing to
      `localStorage`/`sessionStorage`/cookies/URL, and ignore later `initialLanguage` changes. Add
      tests in `useVideoIntroductions.test.tsx` for locale initialization, manual-choice survival
      after a locale rerender, reselect no-op, language switch key change, per-language error
      isolation, and retry remount.
- [X] T008 [P] Implement `useNearViewport` in
      `src/features/video-introductions/ui/useNearViewport.ts`. Return `{ ref, nearViewport }`,
      create an `IntersectionObserver` with a `200px` `rootMargin`, report `true` after the first
      intersection, fail open when the API is unavailable, and disconnect on unmount. Add tests in
      `useNearViewport.test.tsx` using T002 for no-poster-before-intersection,
      poster-after-intersection, missing-API fallback, and disconnect cleanup.

**Checkpoint**: Records, fixtures, resolver, and hooks are ready. No production section is visible
yet because both production records remain pending.

---

## Phase 3: User Story 1 — Watch the introduction in the preferred language (Priority: P1) MVP

**Goal**: When the publication gate resolves, render the section between Wal Ecosystem and Contact
with two clear language choices and a native player whose selected version is shown paused at its
beginning, never automatically.

**Independent Test**: Render the section with the approved fixture view, confirm both choices are
visible, select each in turn, and confirm the matching version, own-language label, and poster are
shown paused at the beginning with no automatic playback. Reselecting the active language must be a
no-op.

### Implementation for User Story 1

- [X] T009 [P] [US1] Extend `src/pages/home/model/sections.ts`: add `'video'` to `SectionId`, widen
      `order` to `1 | … | 9`, allow `headingKey` to be `TranslationKey | null`, insert a `video`
      region at order 7 with `headingLevel: 2`, `headingKey: null`, `navLabelKey: null`,
      `surface: 'light'`, and `topBoundary: 'straight'`, then move Contact to 8 and Footer to 9.
      Keep `contentSectionIds`, `headerNavSectionIds`, and `fragmentTargetIds` unchanged so
      omission leaves no anchor or navigation entry. Update
      `src/pages/home/model/sections.test.ts` for nine ordered sections, the video exclusion from
      nav/fragment lists, unchanged diagonal boundaries, and the unchanged five nav labels. Also
      update `src/pages/home/model/content.ts` so `computeReleaseReady` expects nine sections
      (preferably derived from `pageSections.length`) and `releaseReady` passes the same count, and
      update `src/pages/home/model/content.test.ts` so the fully approved fixture returns true with
      nine sections and a mismatched count (for example 8 or 7) returns false. `contentSectionIds`
      remains the six content sections.
- [X] T010 [P] [US1] Implement `src/features/video-introductions/ui/VideoLanguageControl.tsx` with
      one labelled `role="group"`, exactly two native `<button type="button">` choices in English
      then Español order, visible own-language labels passed from the resolved view,
      `aria-pressed` only on the active choice, and a visible non-color active marker (for example
      an `aria-hidden` check glyph). Keep focus on the activated button, never move focus to the
      player, apply `min-h-(--layout-target-min)` and `min-w-(--layout-target-min)` plus padding,
      and use only existing tokens. Add `VideoLanguageControl.test.tsx` covering names, order,
      pressed state, marker, focus retention, and target classes.
- [X] T011 [P] [US1] Implement `src/features/video-introductions/ui/VideoPlayer.tsx` for one
      resolved `VideoVersionView`: a frame with the poster's aspect ratio, a neutral token surface,
      media radius/shadow, and a native `<video controls preload="none" width={poster.width}
      height={poster.height} src={videoSrc} aria-label={playerName}>`. The section owns the visible
      selected-version label; do not duplicate it inside the player. Accept an optional typed
      `captionTrack?: CaptionTrack | null` prop; production always passes `captionTrack={null}`, so
      no `<track>` or caption control is rendered in the MVP. When a fixture supplies a track for
      SC-015, render `<track kind="captions" src={...} srclang={language}>` without changing the
      frame or replacing the player. Do not emit `autoplay`, `loop`, `muted`,
      `loading`, `<source>`, a download control, or a shared progress/duration display. Wire the T008
      observer so the `poster` attribute is absent until `nearViewport` is true. Add
      `VideoPlayer.test.tsx` for native controls, dimensions, accessible name, no `<track>`/caption
      UI when the prop is null, fixture-track rendering when supplied, and no autoplay attributes.
- [X] T012 [US1] Implement the page section at
      `src/pages/home/ui/sections/VideoIntroductionsSection.tsx` using `SectionShell id="video"`,
      `labelledBy="video-heading"`, `surface="light"`, `topBoundary="straight"`,
      `SectionHeader headingId="video-heading" variant="split"` with the resolved H2/supporting
      copy, `VideoLanguageControl`, a visible selected-version label, and `VideoPlayer` with
      `captionTrack={null}` in production. Call
      `useVideoIntroductions({ initialLanguage: useLocale().locale })` so the language initializes
      from the active site locale and a manual choice survives later locale changes. Changing
      language must remount the player at its beginning, paused; reselecting must not restart or
      stop. Add `VideoIntroductionsSection.test.tsx` for the single H2 with `id="video-heading"`,
      section order, both choices, selected version label, language switch, paused remount, reselect
      no-op, and zero autoplay on load/focus/viewport.
- [X] T013 [US1] Finalize `src/features/video-introductions/index.ts` exports for the resolver,
      pending records/copy, types, hooks, `VideoLanguageControl`, and `VideoPlayer`. Do not export
      the page section from the feature slice; `VideoIntroductionsSection` stays under
      `src/pages/home/ui/sections/` and imports only the feature public API. Integrate the
      conditional section into `src/pages/home/ui/HomePage.tsx` by calling
      `resolveVideoSection({ record: pendingIntroVideos, copy: pendingVideoCopy, messages })` and
      rendering the section only when the result is `published`, between `EcosystemSection` and
      `ContactSection`. Update `src/pages/home/ui/HomePage.test.tsx` for the pending omission and
      `pageSections` length of 9, and add `src/pages/home/ui/HomePage.video.test.tsx` that mocks the
      feature resolver to return the approved fixture view and asserts the section sits between
      `#ecosystem` and `#contact` with no header/footer navigation entry, one H2, and no heading-level
      skip.

**Checkpoint**: US1 works independently with fixtures. Production still renders no section because
the records are pending.

---

## Phase 4: User Story 2 — Operate the introduction with keyboard or screen reader (Priority: P2)

**Goal**: Keyboard-only and screen-reader visitors can reach the language group, operate the native
player, understand the selected version, hear that captions are unavailable, and leave without a
trap.

**Independent Test**: Complete the keyboard journey at every supported width: reach the language
group, both choices, the player controls, and the limitation notice in order; activate each choice
with focus retained; leave the player without a trap; run axe with no critical or serious
violations.

### Implementation and Tests for User Story 2

- [X] T014 [US2] Add the caption-limitation disclosure to
      `src/pages/home/ui/sections/VideoIntroductionsSection.tsx`: one visible localized paragraph
      with `id="video-caption-notice"` below the player, using `view.captionNotice`, and pass
      `captionNoticeId="video-caption-notice"` to `VideoPlayer` so `aria-describedby` associates it
      with the media element. In production pass `captionTrack={null}` and render no `<track>`,
      caption toggle, caption status, transcript, or "captions available" claim, and do not add any
      conformance claim. Add section/player tests asserting the visible notice, the accessible
      description, and the absence of caption UI in production.
- [X] T015 [US2] Strengthen keyboard and screen-reader tests in
      `src/features/video-introductions/ui/VideoLanguageControl.test.tsx`,
      `src/features/video-introductions/ui/VideoPlayer.test.tsx`, and
      `src/pages/home/ui/sections/VideoIntroductionsSection.test.tsx`: assert the group's
      accessible name, each choice's meaningful name, English-before-Español order,
      `aria-pressed` only on the active choice, the non-color marker, focus remaining on the
      activated button, the player name including the section purpose and selected language, the
      notice description, the absence of a `<track>`/caption control in production, and the absence
      of key handlers or focus-trap code. Do not add custom keyboard behavior to native buttons or
      native media controls.
- [X] T016 [US2] Extend `src/test/accessibility.test.tsx` with an axe run over the composed
      `VideoIntroductionsSection` using the approved fixture view and `src/test/axe.ts`, asserting
      no critical or serious violations. Extend `src/test/target-size.contract.test.ts` to include
      `features/video-introductions/ui/VideoLanguageControl.tsx` in the target-token sources,
      asserting `min-h-(--layout-target-min)` and `min-w-(--layout-target-min)` on the authored
      language choices. Add the SC-015/AC-024
      future-caption extensibility test in `VideoPlayer.test.tsx`: toggle a fixture `CaptionTrack`
      on and off for each language, assert a `<track kind="captions" srclang={language}>` is present
      when supplied and absent with `captionTrack={null}`, and assert the frame structure is
      unchanged both ways. Authored controls meet the 44 px baseline; native
      player control target size and volume behavior remain manual release evidence, and any native
      gap is a release defect rather than a waiver. Do not claim WCAG conformance.

**Checkpoint**: US1 and US2 both work independently; the section is keyboard and screen-reader
operable with the limitation disclosed.

---

## Phase 5: User Story 3 — Load the landing page efficiently and privately (Priority: P3)

**Goal**: A visitor who never interacts downloads no video or caption bytes, requests only the
approved poster when the section approaches the viewport, makes no third-party request, and sees no
non-essential motion.

**Independent Test**: Render the player with the stubbed observer, confirm no `poster` before
intersection and the approved poster after it; confirm `preload="none"`, no autoplay/loop/muted, no
`<track>`, and only site-root-relative first-party media paths. Measure the built page in a browser
for the zero-media-bytes and third-party checks.

### Tests and Verification for User Story 3

- [X] T017 [P] [US3] Expand `src/features/video-introductions/ui/VideoPlayer.test.tsx` using T002:
      assert no `poster` attribute before intersection, the resolved poster after intersection,
      `preload="none"`, no `autoplay`/`loop`/`muted`, no `<track>`/`<source>` when
      `captionTrack={null}`, no play call on mount, no shared progress/duration control, and no
      authored download control or link. A download affordance supplied by browser-native media
      controls is documented as browser behavior (FR-065), not an authored feature. Keep the
      network-byte and third-party checks for the browser measurement in T026; do not claim an
      in-test network measurement.
- [X] T018 [P] [US3] Extend `src/features/video-introductions/model/introVideos.test.ts` with
      first-party asset contract checks: `toPublicAssetSrc` adds the base prefix once; every
      approved record (none in production yet) resolves to one site-root-relative MP4 path with
      `video/mp4` and no external/third-party URL; every approved poster is `approved`, uses an
      approved image format, and declares positive integer dimensions and an aspect ratio; the
      filesystem existence/non-empty check runs only for approved records and is a no-op while the
      production record is pending; no analytics, tracking, or download endpoint exists. Do not
      invent a numeric file-size budget; oversized poster/media review remains release evidence.
- [X] T019 [P] [US3] Extend `src/test/styles.contract.test.ts` so the new
      `features/video-introductions` component sources are covered by the existing
      raw-value/no-arbitrary-utility checks and contain no `animate-`/`transition-`/`motion-`
      utility, no `autoplay`, and no `loop`. Confirm the existing global
      `prefers-reduced-motion: reduce` rule remains untouched and that language switching/error
      display introduces no non-essential animation.

**Checkpoint**: US1–US3 work independently; loading behavior is verifiable without the owner's
media files.

---

## Phase 6: User Story 4 — Encounter honest absence or failure (Priority: P4)

**Goal**: Missing required assets cause total omission, while a published asset that fails at
runtime shows an announced, localized, recoverable error without removing the section or faking a
replacement image.

**Independent Test**: With production records pending, the landing page has no `#video` section,
heading, band, anchor, or navigation entry. With an approved fixture, dispatch a synthetic media
`error`, confirm a `role="alert"` message in the interface language names the affected version by
its own-language label, offers retry and the other version, keeps the limitation notice, and leaves
the other version usable.

### Implementation and Tests for User Story 4

- [X] T020 [US4] Implement runtime error recovery in
      `src/features/video-introductions/ui/VideoPlayer.tsx` and
      `src/pages/home/ui/sections/VideoIntroductionsSection.tsx`: on the native media `error`
      event, replace only the player frame with a `role="alert"` panel containing the localized
      `errorMessage`, a retry native button, and an other-version native button; keep the heading,
      language choices, visible version label, and limitation notice. Wire retry to clear that
      version's error and increment `attempt`, and wire the other-version action to
      `selectLanguage`. An error for one version must not disable the other. A poster failure keeps
      the neutral token frame and visible version label with no fabricated or substitute image.
      The retry and other-version actions use the same 44 px target token and visible focus as the
      language control. Extend `src/test/target-size.contract.test.ts` to include `VideoPlayer.tsx`
      and assert the error-recovery actions consume `(--layout-target-min)`. Add tests in
      `VideoPlayer.test.tsx`/`VideoIntroductionsSection.test.tsx` for the alert, message naming the
      version, retry remount, other-version switch, per-version isolation, notice persistence, no
      spinner/blank state, no replacement image, and authored action target classes.
- [X] T021 [P] [US4] Add publication-gate omission integration coverage in
      `src/pages/home/ui/HomePage.test.tsx`: with `pendingIntroVideos`/`pendingVideoCopy`, assert
      no `#video` element, no `#video-heading`, no video language group, no `<video>`, no notice,
      no empty band, no `#video` navigation entry, and no broken anchor; assert the page rhythm
      closes directly from `#ecosystem` to `#contact` and `main > section` remains 6. Add resolver
      assertions for the remaining omission reasons only if T006 did not already cover them.
- [X] T022 [US4] Add error-language and poster-failure tests in
      `src/pages/home/ui/sections/VideoIntroductionsSection.test.tsx` and
      `src/features/video-introductions/ui/VideoPlayer.test.tsx`: with the Spanish interface
      catalogue, the alert copy is in the interface language while the affected version is named
      with its own-language label (`English` or `Español`); with the poster withheld/failed, the
      frame remains neutral with the visible version label and no `<img>`/substitute image; the
      other language stays selectable throughout.

**Checkpoint**: All four stories are independently functional. Publication still requires the
owner's approved videos, posters, and copy.

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Contract hardening, release documentation, and real quality-gate evidence.

- [X] T023 [P] Extend `src/test/copy.contract.test.ts` to assert no production module references
      `fixture-video`, `fixture-only`, or `src/test/fixtures/videoIntroductions`, no production
      component hardcodes a `/media/introductions/` path outside the asset record, the existing
      Spanish catalogue remains empty of invented copy, and no `video.*` key exists in
      `src/shared/i18n/en.ts` while the copy record is pending. Assert production
      `captionTrack`/`transcript` fields remain `null`. Add no placeholder or invented `video.*`
      copy.
- [X] T024 [P] Create `specs/004-bilingual-video-introductions/release-evidence.md` recording the
      governance references (D-003–D-006, ADR 0003), current status (implementation-ready,
      publication blocked), missing videos/posters/approved copy, the known caption limitation, the
      explicit no-WCAG-conformance position, required manual keyboard/screen-reader/reduced-motion/
      responsive checks, Proposed visual-evidence placeholders, the hosting `video/mp4`/poster MIME
      check, H.264/AAC confirmation, the replacement/re-approval procedure (FR-060), and the
      first-load measurement (zero media bytes, zero third-party requests, poster fetch point).
      Mark every unrun check as not run or blocked; do not invent results.
- [X] T025 Run the five canonical scripts defined in `package.json` from the repository root:
      `npm run lint`, `npm run format:check`, `npm run typecheck`, `npm run test`, and
      `npm run build`. Fix failures in the affected `src/` or
      `specs/004-bilingual-video-introductions/` files without weakening tests, coverage, or
      warnings. Do not add a dependency or change a quality gate. Report the real pass/fail result
      for each script.
- [X] T026 Perform the manual validation in
      `specs/004-bilingual-video-introductions/quickstart.md` sections A–F at 375, 768, 1024, 1280,
      and 1440 px. Record only what was actually observed in
      `specs/004-bilingual-video-introductions/release-evidence.md`; mark publication checks
      blocked while assets/copy are missing. Record the first-load measurement (zero media bytes,
      zero third-party requests, poster fetch point), the native control target-size and
      volume/hardware behavior, and any 44 px native gap as a release defect requiring a decision.
      Any temporary local fixture switch used for layout evidence must be reverted, never committed,
      and its captures labeled Proposed section evidence, never publication evidence.
- [X] T027 Review `git status` and the complete diff, including
      `specs/004-bilingual-video-introductions/release-evidence.md`, and confirm: no
      `package.json`/lockfile change, no dependency, no token/global-style change, no route or
      storage addition, no analytics, no new governing-document edit beyond the D-002/D-003–D-006
      amendment drafts already in the working tree, no `public/media/introductions/` file,
      production records still `pending`, no production `<track>`/caption UI, no `video.*` keys in
      `en.ts` while copy is pending, and no WCAG/publication claim. Record the audit outcome in the
      release evidence. Do not commit.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies; T001 can start immediately and T002 is parallel.
- **Foundational (Phase 2)**: Depends on Setup. T003 starts the record chain; T004 follows T003;
  T005 follows T003/T004; T006 follows T005; T007 and T008 are independent hooks after Setup/T001
  and T002 respectively. This phase blocks all stories.
- **US1 (Phase 3)**: Depends on Foundational. T009/T010/T011 are parallel; T012 depends on
  T009/T010/T011; T013 depends on T012 and T006.
- **US2 (Phase 4)**: Depends on US1. T014 follows T013; T015 follows T014; T016 follows T015
  because both edit `VideoPlayer.test.tsx`.
- **US3 (Phase 5)**: Depends on Foundational and the US1 player. T017 depends on T011/T002; T018
  depends on T003; T019 depends on T012.
- **US4 (Phase 6)**: Depends on US1–US2. T020 depends on T013/T014; T021 is parallel with T020;
  T022 follows T020.
- **Polish (Phase 7)**: T023/T024 can run after implementation; T025 depends on all implementation
  tasks; T026 depends on T024/T025; T027 depends on T026.

### User Story Dependencies

- **US1 (P1)**: After Foundational. No dependency on US2–US4. Delivers the MVP section with
  fixtures.
- **US2 (P2)**: After US1. Adds the disclosure and accessibility contract coverage; does not change
  the US1 playback model.
- **US3 (P3)**: After the US1 player. Adds lazy/loading/no-motion verification; no new dependency.
- **US4 (P4)**: After US1/US2. Adds runtime recovery and omission integration; publication remains
  blocked by owner assets/copy.

### Within Each Story

- Implement the typed model/hook or component, then its colocated test, then integrate.
- Do not start a story before the foundational checkpoint.
- Stop at each checkpoint and validate that story independently before moving to the next priority.

### Parallel Opportunities

- Setup: T002 can run alongside T001.
- Foundational: T007 and T008 can run alongside T003 while T004–T006 proceed in order.
- US1: T009, T010, and T011 use different files and can run together; T012 then T013 are sequential.
- US2: T015 then T016 are sequential after T014 because both edit `VideoPlayer.test.tsx`.
- US3: T017, T018, and T019 use different files and can run together.
- US4: T021 can run alongside T020; T022 follows T020.
- Polish: T023 and T024 are independent; T025–T027 are sequential.

---

## Parallel Example: User Story 1

```bash
# Launch the three independent US1 units together after Phase 2:
Task: "Extend page section model in src/pages/home/model/sections.ts"
Task: "Implement language control in src/features/video-introductions/ui/VideoLanguageControl.tsx"
Task: "Implement native player in src/features/video-introductions/ui/VideoPlayer.tsx"

# Then compose and integrate sequentially:
Task: "Compose src/pages/home/ui/sections/VideoIntroductionsSection.tsx"
Task: "Export the slice and integrate HomePage in src/pages/home/ui/HomePage.tsx"
```

## Parallel Example: User Story 3

```bash
# Launch the three US3 verification units together:
Task: "Expand poster/preload tests in VideoPlayer.test.tsx"
Task: "Add first-party asset tests in introVideos.test.ts"
Task: "Add no-motion/styles coverage in styles.contract.test.ts"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup.
2. Complete Phase 2: Foundational; confirm production records remain pending and no section is
   rendered.
3. Complete Phase 3: US1 with fixtures.
4. **STOP and VALIDATE**: run US1's independent test; confirm both choices, paused version switch,
   reselect no-op, and zero autoplay.
5. Demo the section only as a gated implementation with fixtures; do not publish.

### Incremental Delivery

1. Setup + Foundational → records/hooks ready, section omitted.
2. US1 → language choice and native playback with fixtures.
3. US2 → keyboard/screen-reader disclosure and contract coverage.
4. US3 → lazy/poster/loading/privacy verification.
5. US4 → omission and runtime error recovery.
6. Polish → contracts, release evidence, five gates, manual evidence.

Each story adds value without changing the pending production records or claiming publication.

### Parallel Team Strategy

After Foundational:

- Developer A: US1 model, control, and player.
- Developer B: US2 accessibility coverage after US1 exposes the section.
- Developer C: US3 loading and first-party contracts; US4 omission tests can follow US1.
- Integrate only after each story's independent test passes.

---

## Release Gate (Blocked — Do Not Implement as Part of This Task List)

The following are owner/governance actions, not executable tasks in this list. Publication remains
blocked until they are completed and approved:

- Owner supplies and approves `public/media/introductions/introduction-en.mp4`,
  `introduction-es.mp4`, and the two text-free, aspect-matched posters (H.264/AAC per ADR 0003).
- Owner approves the English and Spanish heading, supporting copy, group label, player-name
  template, limitation notice, error message, retry label, and other-version label; only then add
  the `video.*` keys to `src/shared/i18n/en.ts` and any approved Spanish overrides, and flip
  `pendingVideoCopy` to approved.
- After the files exist, record poster dimensions/aspect ratio and approval, record the D-006
  rights position, flip `pendingIntroVideos` to approved, and rerun `introVideos.test.ts` so the
  file-existence and poster-approval checks activate.
- Confirm the Product Overview/D-002/design-document amendments drafted in the working tree are
  approved and committed through the documented process, verify the host serves `video/mp4` and the
  poster MIME type (DEF-03), and record visual/manual evidence at the five widths.
- Do not add a placeholder, "coming soon" state, fake player, or caption claim while these remain
  open.

---

## Notes

- `[P]` tasks use different files and no incomplete-task dependency.
- `[US1]`–`[US4]` labels map tasks to the spec's priority order; Setup, Foundational, and Polish
  tasks carry no story label.
- Every task includes a concrete path and its verification; tests are colocated unless they are
  cross-cutting contracts.
- Production records stay `pending`; fixtures are test-only and never reach `dist/`.
- Future-only caption/transcript behavior (for example FR-033, FR-034, and FR-036) is not
  implemented in the MVP by D-003; T016 proves the track path without rendering caption UI in
  production.
- Do not commit, push, or open a Pull Request as part of this task list without explicit owner
  authorization.
