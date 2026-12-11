# Quickstart: Bilingual Video Introductions

**Feature**: `004-bilingual-video-introductions` | **Spec**: [spec.md](./spec.md) | **Plan**:
[plan.md](./plan.md)

This guide proves the publication gate, language selection, lazy loading, native playback, error
recovery, omission, accessibility, and placement end to end. It is a validation guide, not an
implementation manual; implementation details belong in `tasks.md` and the code.

## Prerequisites

- Node.js 26 LTS pinned in `.nvmrc` (D-001).
- Dependencies installed from the committed lockfile.
- Branch `feat/004-bilingual-video-introductions`.
- For **publication** validation: owner-approved `introduction-en.mp4`, `introduction-es.mp4`, and
  the two posters under `public/media/introductions/`, plus approved English and Spanish copy
  (full parity, D-010) and updated records.
- For **implementation** validation before delivery: the pending records intentionally omit the
  section, and component tests use fixtures. A temporary local fixture switch may be used for visual
  evidence; it must be reverted and never submitted or deployed.

## Setup and quality gates

```bash
npm ci
npm run dev
npm run lint
npm run format:check
npm run typecheck
npm run test
npm run build
npx vite preview
```

Expected: every canonical script exits 0 with zero warnings. `test` reports the unchanged 80%
thresholds and no unexpected console output or unhandled rejection.

## Automated validation scenarios

Run `npm run test`. The suites must demonstrate:

1. **Omission today** — with the production records pending, the landing page has no `#video`
   section, heading, group, player, notice, placeholder, empty band, or navigation entry; the core
   sections still run Ecosystem → Contact.
2. **Publication resolver** — a pending video, pending/missing/unapproved poster, missing rights,
   one-language pair, or pending copy all yield `omitted`; an approved fixture yields a fully
   resolved view.
3. **Asset validation** — every approved production record points to an existing non-empty video and
   poster under `public/`; each poster is approved, has valid dimensions/aspect ratio, and uses an
   approved image format; rights notes exist; one language alone is invalid;
   `captionTrack`/`transcript` are `null`.
4. **Language state** — initial language equals the active site locale (English fallback); a manual
   choice survives a later site-language change; nothing is written to storage; reselecting the
   active language is a no-op; switching remounts paused at the beginning; errors are per-version.
5. **Control** — exactly two choices in English/Español order; group name; `aria-pressed`; visible
   non-color active marker; keyboard activation; focus stays on the button; authored controls meet
   44 px targets; native media-control target size is a manual release check.
6. **Player** — native `controls`; `preload="none"`; integer dimensions; no poster
   before the stubbed intersection and poster after it; no `<track>` when `captionTrack={null}`;
   accessible name includes the language; `aria-describedby` points to the limitation notice. A
   fixture WebVTT track can be attached in a test for each language and removed again without
   changing the frame (SC-015).
7. **Error** — synthetic `error` shows a `role="alert"` naming the version, a retry, and the other
   version; retry remounts; the working version stays selectable; no spinner or blank area.
8. **Placement** — a composed approved fixture renders the section between Ecosystem and Contact in
   the documented order; no header/footer navigation item; no broken anchor when omitted.
9. **A11y and contracts** — axe over the composed section and the page has no critical/serious
   violations; target-size and no-raw-value contracts include the new components; no conformance
   claim; fixtures are not imported by production modules.

## Manual validation scenarios

### A. No autoplay and no early media

1. Open the built page at 1440 px with DevTools Network open and cache disabled.
2. Do not touch the section.
3. Confirm zero video requests, zero caption requests, and zero third-party requests.
4. Scroll toward the section. Confirm only the approved poster is requested, when the frame
   approaches the viewport.
5. Confirm no playback starts on load, scroll, focus, viewport entry, or site-language change.
6. Press play explicitly; confirm the media request starts and only that version plays.

### B. Language selection and playback position

1. Select English, press play, let it advance.
2. Select Español. Confirm English audio stops immediately and the Spanish version is shown paused at
   its beginning.
3. Reselect Español. Confirm nothing restarts or stops.
4. Select English again. Confirm it starts paused at its beginning, not where it stopped.
5. Change the site interface language. Confirm the video choice does **not** change. Reload; confirm
   the video language re-initializes from the site locale.
6. Confirm no duration or shared progress is displayed, and the two versions are never assumed to be
   the same length.

### C. Keyboard and screen reader

At 375, 768, 1024, 1280, and 1440 px:

1. Tab from the preceding section: reach the language group, both choices, the player controls, and
   the limitation notice in that order.
2. Activate each language with Enter/Space; focus remains on the chosen control and the focus ring is
   visible and not clipped.
3. Operate play/pause and seek; operate volume/mute where the native platform exposes it and record
   hardware-volume behavior where it does not; leave the player with Tab/Shift+Tab; confirm no trap
   and record native control target size.
4. With a screen reader, confirm meaningful names for the section heading, group, choices, pressed
   state, player name with language, and the limitation notice; confirm no caption control or claim.
5. Confirm selected state and errors are understandable without color.
6. Enable reduced motion; confirm no non-essential animation and full usability.

### D. Error and poster failure

1. Temporarily block the active MP4 (DevTools request blocking) and load/play.
2. Confirm an announced message in the interface language names the affected version, offers retry
   and the other version, and leaves the limit notice visible.
3. Restore the file and retry; confirm playback is available again.
4. Block the poster. Confirm the frame stays neutral and the visible version label remains; no
   fabricated or substitute image appears.
5. Confirm the other language remains selectable and usable throughout.

### E. Publication gate and omission

1. With any required video or poster missing, unapproved, or removed from the approved record, run
   `npm run test` and `npm run build`.
2. Confirm the validation check fails (blocking release) and the page renders no section.
3. Confirm no heading, placeholder, fake player, empty band, broken anchor, or navigation entry
   remains.
4. With all approved assets and copy present, confirm the check passes and the section appears.

### F. Visual evidence

Capture screenshots or a short recording of the running implementation at 375, 768, 1024, 1280, and
1440 px, including both language states and the error panel. Label every capture **Proposed section
evidence — no Airfolio video reference**. Check Spanish labels/errors for expansion, wrapping, and
clipping; check no horizontal overflow and that focus rings are not clipped. Do not compare to a
non-existent reference design and do not use fixture captures as publication evidence.

## Expected outcomes

- No section is rendered until the owner-approved assets and copy exist.
- When published: two clear language choices, native keyboard-operable playback, zero autoplay, zero
  third-party requests, lazy poster, zero media bytes before activation, honest error recovery, and a
  visible localized caption limitation notice.
- The five canonical gates pass; no WCAG conformance is claimed; the caption limitation is recorded
  in release evidence.
