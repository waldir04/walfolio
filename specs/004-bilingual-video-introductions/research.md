# Phase 0 Research: Bilingual Video Introductions

**Feature**: `004-bilingual-video-introductions` | **Date**: 2026-11-30 | **Spec**:
[spec.md](./spec.md) | **Plan**: [plan.md](./plan.md)

## Scope and method

The implemented Spec 002/003 application was inspected first: `src/app`, `src/pages/home`,
`src/pages/product`, `src/features/language-switcher`, `src/features/site-navigation`,
`src/shared/ui`, `src/shared/i18n`, `src/test`, `src/app/styles`, `vite.config.ts`,
`vitest.config.ts`, `package.json`, the constitution, and the video decisions D-003–D-006 plus ADR
0003. For each choice the question was: what is the **simplest maintainable** mechanism that
satisfies the spec without adding a dependency, inventing content, bypassing tokens, or resolving a
deferred decision?

Modern platform guidance was consulted for lazy media loading
(`lazy-load-video-and-audio`, retrieved 2026-11-30). Its key finding:
`<video poster>` is fetched eagerly even with `preload="none"`, and native
`loading="lazy"` on media is not yet available in Firefox or Safari. That rules out relying on
native media lazy loading for FR-042/FR-043; an `IntersectionObserver` poster gate is required.

### Resolved unknowns

The Technical Context contains **no technical NEEDS CLARIFICATION** item. The following are not
technical unknowns; they are owner/governance gates and are handled as explicit release blockers:

| Item | Status | Handling |
| --- | --- | --- |
| English and Spanish videos, posters (OD-10, VOQ-02/03/06) | Committed, not delivered | Pending asset record; section omitted |
| Approved section copy, labels, error text, accessible names (publication gate 8) | Open | Pending copy record; no catalogue keys with invented text |
| Formal accessibility target (OD-06) | Resolved by D-014: WCAG 2.2 AA internal target; no public claim | E6 baseline applies; known caption limitation disclosed |
| Hosting, MIME types, base path (DEF-03) | Deferred | `import.meta.env.BASE_URL`-based source; `video/mp4` verified at hosting selection |
| Visual reference for a video section | None; D-005 Proposed | No Airfolio claim; Proposed evidence at five widths |
| Router / i18n library / SSG | Deferred | Existing in-memory locale and static MPA; no library |

---

## R1. Player: native `<video>` with native controls

**Decision**: Render a single native `<video>` element with the `controls` attribute and a direct
`src` to one MP4 per language. Do not build custom controls and do not add a player library or
third-party embed.

**Rationale**: Native controls already provide play/pause and progress/seek, expose state to
assistive technology in the browser's own language, are keyboard operable, and cannot trap focus.
Volume/mute is available where the platform exposes it; some mobile browsers delegate volume to
hardware, which manual evidence records. Native controls are the smallest mechanism that meets
FR-021–FR-026, use zero dependencies (Principle XIII), and match ADR 0003's single-file-per-language
decision. A direct `src` (rather than `<source>` children) makes the media element's `error` event
the single failure signal and avoids a fallback source the ADR explicitly does not require.

**Alternatives considered**:

- Custom controls: duplicate platform behavior, add state and focus management, and create a
  caption-control surface the MVP must not show.
- Video.js / Plyr / Media Chrome: new dependencies, bundle cost, and unapproved technology.
- External embed (YouTube/Vimeo): prohibited by OD-03 and FR-046/056.
- `<source>` plus fallback: unnecessary under ADR 0003 and complicates error detection.

**Risks**: Native control accessibility and caption-affordance UI differ by browser. Manual keyboard
and screen-reader verification is required, and any active caption affordance in a target browser is
a release defect requiring a decision, not an improvised custom player.

---

## R2. Loading: `preload="none"` plus an IntersectionObserver poster gate

**Decision**: Every player uses `preload="none"`, integer `width`/`height`, and an aspect-ratio
frame. The `poster` attribute is set **only** after an `IntersectionObserver` reports that the frame
is near the viewport. The media `src` is present, but `preload="none"` instructs the browser not to
request media data before an explicit play action; the target browsers are verified by measurement.
No native `loading` attribute is emitted: its media support is limited, React's typings do not expose
it on `<video>`, and the observer already owns the deferral. If `IntersectionObserver` is unavailable,
the poster is allowed immediately (fail open); media bytes remain protected by `preload="none"`.

**Rationale**: The spec requires zero video/caption bytes on first load and lazy poster loading below
the fold. Platform guidance confirms the poster is fetched eagerly even with `preload="none"`, so a
poster attribute from first render would violate FR-042/FR-043. Native `loading="lazy"` on media is
limited availability (Chrome/Edge only at the guide's date), so it cannot be the sole mechanism.
`IntersectionObserver` is Baseline widely available and needs no dependency. It also gives explicit
control over the "approaches the viewport" threshold (`rootMargin` around 200 px) used by AC-012.

**Alternatives considered**:

- `poster` from first render: violates the lazy-poster requirement.
- Native `loading="lazy"` alone: ignored by Firefox/Safari; poster loads eagerly there.
- Separate lazy `<img>` overlay: obscures native controls or needs custom play overlay and extra
  interaction state.
- Deferring the whole `<video>` element: risks a missing player for keyboard users and adds a
  mounting transition for no benefit.
- `preload="metadata"`: issues range requests and contradicts zero-bytes-before-interaction.

**Risks**: The threshold must be verified in a real browser; jsdom does not perform intersection, so
tests stub the observer. Failure to observe must not leave the frame without a poster forever;
the hook fails open if the API is missing.

---

## R3. Language state: one element instance keyed by language and attempt

**Decision**: Hold `language` in feature state, initialized **once** from the active site locale.
Use one `<video>` element keyed by `` `${language}-${attempt}` ``. Selecting the other language
remounts the element, which stops any playback and presents the new version paused at the beginning.
Reselecting the active language returns early and changes nothing. A retry increments `attempt` and
clears that language's error. Errors are tracked per language.

**Rationale**: A keyed remount is the simplest way to guarantee "stop, start at the beginning,
paused" without calling `pause()`/`currentTime = 0` and racing metadata loading. One element avoids
two simultaneous media elements and any temptation to share progress. The initializer runs once, so
a later site-language change does not override a manual choice, while a reload recreates the
component and re-initializes from the locale (FR-011, AC-021). Per-language errors keep the working
version usable when the other fails (FR-018, edge cases).

**Alternatives considered**:

- Single element with `src` swapping without a key: may retain position/state and needs imperative
  reset logic.
- Two elements with CSS hiding: doubles media elements and risks background loading/audio.
- Controlled radio group as the only state: still needs a video remount and error state; buttons with
  `aria-pressed` match the existing language-switcher vocabulary.
- Context/global store: unnecessary for one section; state belongs near the player.

**Risks**: A remount is a deliberate state reset, not a navigation. Tests must assert reselect is a
no-op and that an in-flight error for one language does not block the other.

---

## R4. Runtime error and recovery

**Decision**: On the media element's `error` event, replace only the player area with a
`role="alert"` panel. The panel shows the localized error message naming the affected version by its
own-language label, a retry button, and a button to switch to the other language. No spinner is
shown; the limitation notice remains below. A retry clears that version's error and remounts the
player. A failed poster is never substituted: the frame keeps its neutral token background and the
visible version label, since native poster failures may not emit an event.

**Rationale**: FR-048–FR-054 require a truthful, announced, keyboard-reachable, non-dead-end failure.
`role="alert"` provides announcement without moving focus; the two actions give a recovery path.
Replacing only the player preserves the section, heading, language choices, and notice, so the other
version remains selectable. No error state claims future availability.

**Alternatives considered**:

- Infinite spinner: explicitly prohibited.
- Removing the whole section at runtime: violates FR-052 (only build-time absence removes it).
- Toast: transient and not keyboard/AT-reachable as the primary error surface.
- Automatic fallback to the other language: would change the visitor's explicit choice; offer it
  instead of forcing it.

**Risks**: Focus may be lost if the error occurs while focus is inside native controls. The alert is
announced and the recovery buttons follow; manual verification records the behavior.

---

## R5. Publication gate: typed pending/approved records plus a contract check

**Decision**: Model each version as a typed asset record with `pending | approved` approval. Model
section copy the same way. A pure resolver returns a fully resolved view only when **both** versions
are approved, both files and posters are declared, and copy is approved; otherwise it returns
`omitted`. `HomePage` renders the section only for a resolved view. A Vitest contract test validates
every approved record: video and poster files exist and are non-empty under `public/`, the poster's
own approval is `approved`, poster dimensions are positive integers, aspect ratio is present and
consistent with those dimensions, rights note is present, and the pair is complete. Fixtures live in
`src/test/fixtures/` and are used only by tests.

**Rationale**: This is the existing Spec 002/003 pattern (typed pending records, no invented
content), extended with the video-specific gate. It keeps production output honest today and makes
the section appear in one place when the owner flips approval. The test is the required "validation
check" (FR-059) and runs in the canonical `test` gate; a missing file or incomplete pair fails the
check. No build plugin or runtime manifest fetch is needed. Public assets are copied verbatim by
Vite and version-controlled, satisfying FR-057 without imports or hashing.

**Alternatives considered**:

- Runtime `fetch` of a manifest: adds a request, a failure mode, and a fake-loading state.
- Vite plugin that mutates build input: more machinery than the one-section scope justifies.
- Importing media from `src/assets`: a missing file fails the whole build rather than omitting the
  section, and hashed URLs complicate owner replacement.
- Rendering a "video unavailable" band: explicitly unauthorized (VOQ-13).
- Deriving approval from file presence alone: file presence is not owner approval and could publish
  unreviewed media; approval must be explicit.

**Risks**: A developer could mark a record approved without running the test; the publication gate
requires a passing check and review. Public paths depend on the hosting base path; sources are built
from `import.meta.env.BASE_URL`, and hosting remains DEF-03.

---

## R6. Copy and i18n

**Decision**: Reuse the approved `common.languages.en` / `common.languages.es` labels. Add a
`video.*` catalogue block **only** when the owner approves the section heading, supporting copy,
group label, player-name template, limitation notice, error template, retry label, and other-version
label. Until then the copy record is `pending` with null keys and the section is omitted. Templates
use a single `{language}` placeholder resolved with the version's own-language label at composition
time. Error and interface copy follow the active site locale; the affected version is named with its
own-language label. No generated or machine-translated text is authored.

**Rationale**: Principle VII requires externalized text, descriptive keys, full English/Spanish
parity (D-010), a fallback only as defect handling, and no hardcoded copy. The spec forbids inventing
labels before approval. A pending copy record keeps the
implementation ready without violating either rule. Placeholder interpolation is a few lines in the
feature resolver; it is not a general i18n library and does not resolve DEF-15.

**Alternatives considered**:

- Adding English copy from the spec/Product Overview: still unapproved user-facing copy; the spec
  says labels remain open.
- Hardcoded fixture strings in production: prohibited by the copy contract.
- Full i18n library: DEF-15 is deferred and unnecessary for one section.
- Per-language full error sentences duplicated in code: worse fallback behavior and harder audit.
- A generic message-formatting system: speculative for the current need.

**Risks**: When copy is approved, the catalogue, copy record, and tests must change together; the
resolver test should fail loudly if an approved record references a missing key. Spanish copy
expansion is a visual-validation item.

---

## R7. Placement and composition

**Decision**: Insert the section between the Ecosystem and Contact sections in `HomePage`. Add a
conditional `video` region to `pageSections` at order 7 (Contact becomes 8, Footer 9), with
`headingLevel: 2`, `headingKey: null` until copy is approved, `navLabelKey: null`, `surface: 'light'`,
and `topBoundary: 'straight'`. Do **not** add it to `contentSectionIds`, `headerNavSectionIds`,
`fragmentTargetIds`, or the header/footer navigation. The section id is `video` only when rendered.

**Rationale**: D-004 fixes the position and forbids a navigation entry. A light straight band between
the white Ecosystem band and the diagonal navy Contact band preserves the existing rhythm without a
new visual identity. Keeping the conditional region out of the always-present fragment/nav lists
means omission leaves no broken anchor or empty band (FR-006). The actual order is also enforced by
the JSX composition and an integration test.

**Alternatives considered**:

- Add to the header navigation: prohibited by D-004.
- Add to `contentSectionIds`: would make omission look like a missing fragment and break nav
  contracts.
- A navy cinema band: conflicts with the reference rhythm and D-005.
- A separate route/page: out of scope; this is one landing-page section.

**Risks**: The surface choice is a Proposed adaptation, not a reference measurement; visual evidence
must be labeled Proposed.

---

## R8. Accessibility and the caption limitation

**Decision**: Use a labelled `role="group"` for the two language buttons, `aria-pressed` for the
active choice, and a visible check/shape marker in addition to color. Give the `<video>` an
accessible name that identifies the section and the selected version, and associate the limitation
notice with `aria-describedby`. Keep focus on the chosen language button. No caption track or
caption UI is authored. Manual keyboard, screen-reader, zoom/high-contrast, and reduced-motion checks
are release evidence.

**Rationale**: This satisfies FR-009–FR-016 and FR-021–FR-030 with native semantics and the existing
language-switcher vocabulary. `aria-pressed` plus a visible marker avoids color-only meaning. A
visible notice and `aria-describedby` discharge the disclosure requirement without claiming
captions. No new animation is added, so reduced motion needs no special animation code; playback is
user-initiated.

**Alternatives considered**:

- Native radio group: valid, but needs custom styling for the design vocabulary and still needs a
  video remount; buttons match the existing switcher.
- `role="tablist"`: wrong semantics for choosing a media variant, and tab panels imply a different
  interaction model.
- Caption toggle stub: prohibited by FR-029 and D-003.
- Moving focus to the player on language change: FR-016 asks focus to stay on the control; remount
  would also lose focus.

**Risks**: Browser-native controls are not fully styleable. Authored controls meet the 44 × 44 px
baseline; native-control target size and volume availability are verified manually and recorded. If
the native control surface cannot meet the target baseline or omits a required function in a target
browser, that is a release defect requiring an approved decision, not a silent waiver or an
unreviewed custom player.

---

## R9. Testing strategy

**Decision**: Test observable behavior with Vitest/RTL:

1. **Resolver/gate** — pending asset or copy yields `omitted`; incomplete pair yields `omitted`; an
   approved fixture yields a resolved view; approved production records pass file, dimension,
   rights, and pair checks.
2. **Language state** — initial locale mapping; manual choice survives a later locale change; no
   storage calls; reselect is a no-op; switching remounts paused and resets position; per-language
   error isolation.
3. **Control** — group and button names, `aria-pressed`, visible active marker, keyboard activation,
   focus stays on the button.
4. **Player** — `controls`, `preload="none"`, integer dimensions, no poster before
   intersection, poster after intersection, no `<track>` when `captionTrack={null}`, accessible name,
   described-by notice; a fixture track can be attached for each language and removed without a
   frame change (SC-015).
5. **Error** — synthetic `error` event shows an alert naming the version, offers retry and the other
   version, retry remounts, no spinner.
6. **Section/order/omission** — heading/control/player/notice order; no section in the current page;
   composed fixture sits between Ecosystem and Contact; no navigation entry or broken anchor.
7. **A11y/contracts** — axe over the section and page; target-size and no-raw-value contracts include
   the new components; no conformance claim; fixtures not imported by production.

**Rationale**: These map directly to the spec's acceptance criteria and the constitution's
zero-warning/testing requirements. Tests do not perform network calls; media failure is simulated by
an event, and intersection by a stub.

**Alternatives considered**:

- Real media playback / browser E2E: no E2E tool is approved (DEF-19), and real media is not
  available.
- Snapshot tests: weak for behavior and accessibility.
- Testing implementation details (state names): brittle and against Principle VIII.

**Risks**: jsdom does not implement media playback; property/attribute and event tests are the
observable contract. Manual browser checks cover actual playback and native control behavior.

---

## R10. Measurement and evidence

**Decision**: Measure first load in the production build with DevTools Network: zero media/caption
bytes and no third-party requests before interaction; record when the poster is fetched relative to
scroll. Capture screenshots/recordings at 375, 768, 1024, 1280, and 1440 px, labeled Proposed. Run
keyboard-only and screen-reader journeys and record the caption limitation. No numeric budget or
Lighthouse gate is added (DEF-19 remains open).

**Rationale**: FR-047 and AC-020 require measurement and evidence without inventing budgets; the
constitution requires real implementation captures and forbids mockup evidence. Adding a
performance gate would exceed approved CI scope.

**Risks**: Hosting is deferred, so measurements are local/preview measurements; this limitation is
recorded in release evidence.
