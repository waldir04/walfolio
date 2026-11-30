# Contract: Video Asset Record and Publication Gate

**Feature**: `004-bilingual-video-introductions` | **Status**: Active gate

The asset record is the repository-maintained evidence that an owner-approved video and poster exist
for each language. It is not a runtime API and nothing is fetched to read it.

## 1. Location and naming

```text
public/media/introductions/
├── introduction-en.mp4     # one MP4, H.264 video + AAC audio (ADR 0003)
├── introduction-en.jpg     # owner-supplied, text-free, aspect-matched poster
├── introduction-es.mp4
└── introduction-es.jpg
```

- Files are version-controlled and served first-party from the site's own static hosting.
- No third-party platform, embed, CDN, or media API is used (OD-03, FR-046).
- Extraction names are the default; the record stores the authoritative path, so a different
  extension is allowed only when it remains a supported MP4/poster format and the record is updated.
- The build source is composed from `import.meta.env.BASE_URL` so a future hosting base path does not
  silently break the paths. The record stores site-root-relative paths (`/media/...`) without the
  base prefix; a small helper adds the base once at render time. `video/mp4` and the poster MIME type
  must be served correctly by the host (DEF-03 release item).
- The folder is empty until delivery. An empty folder publishes nothing.

## 2. Record shape

The production record lives in `src/features/video-introductions/model/introVideos.ts` and is typed
as `IntroVideoRecord` (see `data-model.md`). For every language it declares:

| Field | Required for approval | Notes |
| --- | --- | --- |
| `language` | yes | `en` or `es`, unique |
| `labelKey` | yes | Resolves to the own-language label |
| `videoSrc` | yes | Public path to the MP4 |
| `videoFormat` | yes | `video/mp4` |
| `poster` | yes | `src`, positive integer `width`/`height`, `aspectRatio`, `hasLocalizedText`, approval |
| `rights` | yes | D-006 note: owner-produced; all rights reserved |
| `captionTrack` | no | Must be `null` in the MVP (D-003) |
| `transcript` | no | Must be `null` in the MVP (D-003) |
| `durationSeconds` | no | Metadata only; never displayed or compared |
| `approval` | yes | `approved` requires a non-empty approval reference |

## 3. Publication gate

The section is publishable only when **all** of the following are true:

1. Both `en` and `es` records are `approved` with non-empty approval references.
2. Both `videoSrc` values are non-empty MP4 paths; both files exist and are non-empty.
3. Both posters exist, are approved, are text-free or have a matching localized poster per language,
   and declare positive integer dimensions and an aspect ratio consistent with those dimensions;
   the poster is aspect-matched to its video and reserves the frame.
4. Both rights notes are present and reflect D-006 (or a newer recorded position).
5. The copy record is `approved` and all required catalogue keys resolve (see `i18n-copy.md`).
6. The spec's §2.4 publication gate items are satisfied, including approved labels and the recorded
   caption limitation.

If any item is missing, the resolver returns `omitted` and the section is not rendered. There is no
partial player, disabled player, placeholder, fake thumbnail, "coming soon" copy, or one-language
section.

## 4. Validation check

A Vitest contract test (`introVideos.test.ts`) is the canonical check (FR-059). It must:

- Assert exactly the `en` and `es` entries and no duplicates.
- For every approved production record, resolve `videoSrc`/poster `src` against `public/` and assert
  the file exists and has non-zero size (Node `fs`, test-only).
- Assert each poster has its own `approved` approval, positive integer dimensions, and a present
  `aspectRatio` consistent with those dimensions.
- Assert the rights note is non-empty for every approved version.
- Assert each approved video declares `videoFormat: 'video/mp4'` and a first-party site-root path.
- Assert the pair resolves only when both versions are complete; one approved language yields
  `omitted`.
- Assert `captionTrack` and `transcript` are `null` in the production record.
- Assert a pending copy record or a missing key yields `omitted`.
- Use the test fixture for approved-view rendering; fixtures are exempt from the filesystem check
  because they are not production assets.

A failing check blocks the canonical `test` gate and therefore release. It must never be silenced,
skipped, or downgraded to a warning.

## 5. Fixtures

- Located under `src/test/fixtures/`.
- Clearly marked as fixture data (ids such as `fixture-video-en`, approval reference
  `fixture-only`).
- Never imported by a production module; a copy-contract test enforces this.
- Never copied to `public/` or `dist/`; not referenced by the production record.
- May use fake in-memory paths for rendering; tests simulate media `error` and
  `IntersectionObserver`, so no binary or network is required.
- Any temporary local edit used for visual validation is reverted before the change is submitted.

## 6. Replacement and rights

Changing a video requires:

- A new approval for the video, its poster, the asset record, and any future caption/transcript; the
  replacement is confirmed as MP4 H.264/AAC (ADR 0003) before the record is marked approved.
- Re-checking that the poster remains text-free or localized, aspect-matched, and rights-compatible.
- Removing stale poster, caption, or transcript fields; they must not remain attached to the new
  video.
- Re-running the validation check and visual validation.

The record is the evidence of record for D-006; no visible credit line is added.

## 7. Prohibited content

- Generated or synthetic video, voice, poster, caption, subtitle, transcript, or biography.
- Stock or unrelated imagery presented as the introduction.
- Third-party music/footage without a recorded licence and credit decision.
- An authored download control, link, or feature. A browser-native media download affordance is
  browser behavior, not an authored feature (FR-065).
- Analytics, tracking, telemetry, advertising, or profiling.
- An external platform embed under the current decision.
