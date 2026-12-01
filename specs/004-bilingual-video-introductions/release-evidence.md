# Release Evidence: Bilingual Video Introductions

**Feature**: `004-bilingual-video-introductions` | **Branch**: `feat/004-bilingual-video-introductions`
**Recorded**: 2026-11-30 | **Status**: implementation-ready, publication blocked.

This record separates what was actually executed from what remains owner-gated. A green automated
run is not publication approval, and no result below is a WCAG or availability claim.

## 1. Governance references

- D-003: no captions, transcript, or caption control in the MVP.
- D-004: the section sits between Wal Ecosystem and Contact and has no navigation entry.
- D-005: the video-section layout is Proposed, not an Airfolio-verified reference.
- D-006: owner-produced recordings and posters, all rights reserved.
- D-010: full bilingual parity; all section copy and labels require approved English and Spanish.
- ADR 0003: one self-hosted MP4 per language (H.264/AAC) with no fallback source.

## 2. Current publication gate

| Requirement | Status | Evidence |
| --- | --- | --- |
| English MP4 (`public/media/introductions/introduction-en.mp4`) | **Blocked — missing** | No file is present under `public/media/introductions/`. |
| Spanish MP4 (`public/media/introductions/introduction-es.mp4`) | **Blocked — missing** | No file is present under `public/media/introductions/`. |
| English poster | **Blocked — missing** | No poster file or approved poster record. |
| Spanish poster | **Blocked — missing** | No poster file or approved poster record. |
| Approved English/Spanish copy (`video.*` keys) | **Blocked — pending** | `pendingVideoCopy` has null keys; `src/shared/i18n/en.ts` contains no `video` key. Full EN/ES parity is required (D-010). |
| Production asset record approval | **Blocked — pending** | `pendingIntroVideos` keeps both versions pending with null sources and posters. |
| Owner approval of D-003–D-006 / ADR 0003 | **Blocked — release process** | Decisions are recorded; the Feature 004 governing-document amendments still require the documented approval and commit path. |
| Hosting MIME configuration (`video/mp4`, poster MIME) | **Not run — blocked** | Hosting is undecided (DEF-03); no host was available to verify. |
| H.264/AAC confirmation | **Not run — blocked** | No delivered video files exist to inspect. |

Because assets and copy are pending, the resolver returns `omitted` and the production landing page
renders no video section, heading, anchor, placeholder, or empty band.

## 3. Implemented scope

- Publication resolver with ordered omission reasons and no invented fallback content.
- Typed asset and copy records that stay pending; fixtures remain under `src/test/`.
- In-memory language state and per-version error/retry state; no storage, cookie, or URL change.
- Native `<video controls preload="none">` with declared dimensions, a viewport-gated poster, and no
  authored autoplay, repeat, mute, download, caption, or shared-progress control.
- Two native language buttons with `aria-pressed`, a visible non-color marker, retained focus, and
  the 44 px target token.
- Localized limitation notice associated with the player through `aria-describedby`.
- `role="alert"` recovery panel with retry and other-version actions, isolated per version.
- Conditional placement between Ecosystem and Contact with no header, footer, or fragment link.

## 4. Automated quality gates (executed)

All five canonical scripts ran from the repository root on 2026-11-30.

| Script | Result | Notes |
| --- | --- | --- |
| `npm run lint` | **Passed** | `eslint . --max-warnings 0` produced no output. |
| `npm run format:check` | **Passed** | Prettier reported all files formatted. |
| `npm run typecheck` | **Passed** | `tsc -b --pretty false` produced no errors. |
| `npm run test` | **Passed** | 49 test files and 326 tests passed; coverage: 97.52% statements, 91.34% branches, 97.74% functions, 98.08% lines. |
| `npm run build` | **Passed** | Vite built 86 modules to `dist/`. |

The test suite covers the publication gate, every omission reason, language initialization and
manual-choice persistence, reselect no-op, paused remount, per-version error isolation, retry,
poster gating, native player attributes, the future caption-track path, omission from the landing
page, keyboard semantics, target classes, and an axe run over the composed section with no critical
or serious violations. Axe does not measure color contrast in jsdom.

## 5. First-load measurement

**Not measured in a browser.** Production output was inspected directly:

- `grep` over `dist/` found no `media/introductions` reference, no `<video>` element, and no
  `fixture-video` string, because the pending records omit the section.
- The poster fetch point is implemented as an `IntersectionObserver` with a `200px` `rootMargin`;
  the poster attribute is absent until the frame approaches the viewport.
- `preload="none"` prevents media bytes before explicit activation.
- No third-party media, analytics, or tracking endpoint exists in the feature sources.

The zero-media-bytes, zero-third-party-requests, and actual poster-fetch-point checks in a real
browser remain **not run** and must be repeated after publication.

## 6. Manual validation (not run / blocked)

No browser session or device capture was available for this implementation run. No screenshot,
recording, or measurement below is presented as observed evidence.

| Check | Status | Required action after assets/copy are approved |
| --- | --- | --- |
| Visual validation at 375 px | **Not run — blocked** | Capture the published section and label it Proposed section evidence, never publication evidence. |
| Visual validation at 768 px | **Not run — blocked** | Same, including wrapped language choices and notice. |
| Visual validation at 1024 px | **Not run — blocked** | Same. |
| Visual validation at 1280 px | **Not run — blocked** | Same. |
| Visual validation at 1440 px | **Not run — blocked** | Same; 1440 px is the verified landing-page width, not a verified video-section design. |
| Keyboard journey | **Not run — blocked** | Reach the language group, both choices, native controls, and notice in order; confirm focus retention and no trap. |
| Screen-reader announcement | **Not run — blocked** | Confirm the limitation notice description and the recovery alert are announced. |
| Reduced-motion behavior | **Not run — blocked** | Confirm language switching and error display introduce no non-essential motion. |
| Native control target size | **Not run — blocked** | Record per-browser native play/pause/seek targets; any sub-44 px native gap is a release defect requiring an owner decision. |
| Volume and hardware behavior | **Not run — blocked** | Record where a target browser delegates volume to hardware. |
| Browser caption affordance | **Not run — blocked** | If a browser shows an active caption control without a track, treat it as a release defect, not a custom-player shortcut. |
| Spanish label expansion | **Not run — blocked** | Check wrapping and clipping once Spanish copy is approved. |

Visual-evidence placeholders: **none captured**. Do not publish a design reference, mockup, or
fixture render as proof of the implemented section.

## 7. Known limitations and claims

- The introductions have no captions or transcript in the MVP (D-003). The section states this
  limitation and renders no caption control or `<track>` in production.
- No WCAG 2.2 AA or equivalent conformance claim is made; automated axe coverage is not manual
  accessibility evidence.
- Native media controls are browser-owned; their target size and volume behavior vary by platform.
- A download affordance supplied by browser-native media controls is browser behavior, not an
  authored feature (FR-065).

## 8. Replacement and re-approval procedure (FR-060)

If a video, poster, caption track, or transcript is replaced after approval:

1. Record a new approval reference for the replacement video and poster (and caption/transcript when
   present); do not retain an old source or approval reference.
2. Update the asset record path and poster dimensions/aspect ratio in the same approved change.
3. Re-run the asset-record contract test so the filesystem existence, non-empty file, poster
   approval, dimensions, aspect ratio, and first-party path checks activate for the approved record.
4. Re-run the five canonical scripts and repeat the manual keyboard, screen-reader, reduced-motion,
   responsive, and first-load checks.
5. If the copy changes, add the approved `video.*` keys and a new copy approval reference, then
   re-run the copy contract and resolver tests.
6. Do not leave a placeholder, prior recording, or unrelated poster in place while approval is
   pending; the resolver omits the section instead.

## 9. Scope audit (T027)

`git status` and the complete diff were reviewed. The audit found:

- No `package.json` or lockfile change; no dependency added.
- No token or global stylesheet change.
- No router, route, storage, analytics, tracking, backend, or third-party integration added.
- No `public/media/introductions/` file created.
- Production asset and copy records remain `pending`; no approved record exists.
- No production `<track>` or caption UI; `captionTrack={null}` is passed by the page section.
- No `video.*` key in `src/shared/i18n/en.ts` while copy is pending.
- No WCAG, availability, delivery-date, or publication claim was added.
- Only this feature's `tasks.md` and `release-evidence.md` changed under `specs/`; no product,
  design, or constitution document was edited as a side effect.
- No commit, push, or pull request was created.
