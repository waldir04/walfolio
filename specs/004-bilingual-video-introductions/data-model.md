# Phase 1 Data Model: Bilingual Video Introductions

**Feature**: `004-bilingual-video-introductions` | **Date**: 2026-11-30 | **Spec**:
[spec.md](./spec.md) | **Plan**: [plan.md](./plan.md)

This feature has no backend, database, or persisted state. The "model" is the typed, version-
controlled asset and copy records authored in the repository, the pure resolver that decides whether
the section may render, and the in-memory interaction state of the section. All records are
read-only at runtime.

---

## 1. Value types

### `Locale`

`'en' | 'es'` — reused from `src/shared/i18n/messages.ts`. It is both the site interface locale and
the video version key. No other language is represented.

### `Approval`

A discriminated union reused in shape from the existing content model:

```ts
type PendingApproval = {
  readonly status: 'pending';
  readonly approvalReference: null;
  readonly notes: string;
};

type ApprovedApproval = {
  readonly status: 'approved';
  readonly approvalReference: string;
  readonly notes: string | null;
};

type Approval = PendingApproval | ApprovedApproval;
```

Invariant: `approved` requires a non-empty `approvalReference`; file presence or a committed file
does not itself constitute approval.

### `IntroVideoAsset`

One owner-approved recording for one language.

| Field | Type | Required | Rules |
| --- | --- | --- | --- |
| `language` | `Locale` | yes | Unique within the record |
| `labelKey` | `TranslationKey` | yes | Resolves to the own-language label (`common.languages.en` / `.es`) |
| `videoSrc` | `string \| null` | approved | Repository-relative public path to one MP4 (H.264/AAC, ADR 0003) |
| `videoFormat` | `'video/mp4'` | approved | Matches ADR 0003 |
| `poster` | `PosterAsset \| null` | approved | See below |
| `rights` | `string` | yes | D-006: `owner-produced; all rights reserved` (or a later recorded position) |
| `captionTrack` | `CaptionTrack \| null` | no | Reserved for the future WebVTT enhancement (D-003); must be `null` in the MVP |
| `transcript` | `Transcript \| null` | no | Reserved for the future transcript enhancement; must be `null` in the MVP |
| `durationSeconds` | `number \| null` | no | Metadata only; never displayed and never compared across versions |
| `approval` | `Approval` | yes | Only `approved` with all required fields can publish |

### `PosterAsset`

| Field | Type | Required | Rules |
| --- | --- | --- | --- |
| `src` | `string` | yes | Public path to an owner-supplied image |
| `width` | `number` | yes | Positive integer intrinsic width |
| `height` | `number` | yes | Positive integer intrinsic height |
| `aspectRatio` | `string` | yes | Consistent with the declared `width / height`; used to reserve the aspect-matched video frame |
| `hasLocalizedText` | `boolean` | yes | `true` requires a matching localized poster per language |
| `approval` | `Approval` | yes | Poster is re-approved when the video is replaced |

The poster must be text-free unless each language has a matching localized poster (FR-040). A
fabricated, stock, or generated poster is invalid (FR-039).

### `CaptionTrack` (future, not rendered)

| Field | Type | Rules |
| --- | --- | --- |
| `src` | `string` | WebVTT |
| `language` | `Locale` | Correctly language-identified |
| `completeness` | `'complete'` | No machine-generated or machine-translated text |
| `approval` | `Approval` | Owner-approved |

The MVP record MUST keep this `null` and MUST NOT render a `<track>` or caption control (FR-029).

### `Transcript` (future, not rendered)

| Field | Type | Rules |
| --- | --- | --- |
| `content` | `string` | Owner-approved, complete, correctly language-identified |
| `format` | `'plain-text' \| 'html'` | HTML is sanitized or authored as plain text |
| `approval` | `Approval` | Owner-approved |

The MVP record MUST keep this `null`.

### `IntroVideoRecord`

```ts
type IntroVideoRecord = Readonly<Record<Locale, IntroVideoAsset>>;
```

Invariants:

- Exactly two entries, `en` and `es`; no duplicate languages.
- The pair is **valid** only when both entries are approved, both `videoSrc` values are non-empty,
  both posters are present and approved, both posters declare positive dimensions and aspect ratio,
  and both rights notes are non-empty.
- One valid language alone is never publishable (FR-004).
- Reserved caption/transcript fields are not part of MVP validity (D-003).

### `VideoSectionCopy`

A separate discriminated record so copy approval cannot be bypassed by an approved video.

```ts
type PendingVideoCopy = {
  readonly status: 'pending';
  readonly approvalReference: null;
  readonly headingKey: null;
  readonly supportingKey: null;
  readonly languageGroupKey: null;
  readonly playerNameKey: null;
  readonly captionNoticeKey: null;
  readonly errorMessageKey: null;
  readonly retryLabelKey: null;
  readonly otherVersionLabelKey: null;
  readonly versionLabelPrefixKey: null;
};

type ApprovedVideoCopy = {
  readonly status: 'approved';
  readonly approvalReference: string;
  readonly headingKey: TranslationKey;
  readonly supportingKey: TranslationKey | null;
  readonly languageGroupKey: TranslationKey;
  readonly playerNameKey: TranslationKey;       // contains {language}
  readonly captionNoticeKey: TranslationKey;
  readonly errorMessageKey: TranslationKey;     // contains {language}
  readonly retryLabelKey: TranslationKey;
  readonly otherVersionLabelKey: TranslationKey;
  readonly versionLabelPrefixKey: TranslationKey | null; // optional visible prefix
};

type VideoSectionCopy = PendingVideoCopy | ApprovedVideoCopy;
```

Invariant: an approved record must reference catalogue keys that resolve in English and Spanish under
full bilingual parity (D-010); a missing Spanish key is a defect and falls back to English only as a
safeguard. Keys are added to `src/shared/i18n/en.ts` and their approved Spanish overrides to
`src/shared/i18n/es.ts` in the same approved change; the pending record references no catalogue key.

### `VideoSectionView` (resolved, renderable)

Produced by the resolver; contains only strings and approved asset paths, so UI components never call
translation or approval logic.

```ts
type VideoVersionView = {
  readonly language: Locale;
  readonly label: string;          // own-language label, e.g. "English"
  readonly videoSrc: string;
  readonly videoFormat: 'video/mp4';
  readonly poster: {
    readonly src: string;
    readonly width: number;
    readonly height: number;
    readonly aspectRatio: string;
  };
  readonly playerName: string;     // localized name including label
  readonly errorMessage: string;   // interface language, names the version
};

type VideoSectionView = {
  readonly heading: string;
  readonly supporting: string | null;
  readonly languageGroupLabel: string;
  readonly versionLabelPrefix: string | null;
  readonly captionNotice: string;
  readonly retryLabel: string;
  readonly otherVersionLabel: string;
  readonly versions: Readonly<Record<Locale, VideoVersionView>>;
};
```

---

## 2. Section availability

```ts
type SectionAvailability =
  | { readonly status: 'omitted'; readonly reason: OmissionReason }
  | { readonly status: 'published'; readonly view: VideoSectionView };

type OmissionReason =
  | 'assets-pending'
  | 'invalid-pair'
  | 'poster-missing'
  | 'poster-unapproved'
  | 'rights-missing'
  | 'copy-pending'
  | 'copy-key-missing'
  | 'media-file-missing';
```

Resolution rules, in order (the first applicable reason is returned):

1. If either version's approval is `pending`, or either video source is missing, return
   `omitted` with `assets-pending`. No heading, wrapper, placeholder, fake player, empty band, or
   anchor is rendered.
2. If the pair is invalid (one language only, duplicate language, or missing dimensions/aspect),
   return `omitted` with `invalid-pair`.
3. If either poster is missing, return `poster-missing`; if a poster exists but its own approval is
   not `approved`, return `poster-unapproved`. The poster's own approval is required; file presence
   or a committed image is not approval.
4. If a rights note is missing/blank, return `rights-missing`.
5. If copy is `pending` or any approved key is missing/blank, return `copy-pending` or
   `copy-key-missing`.
6. If an approved record points to a missing/empty file, the contract check fails the `test` gate and
   the release is blocked. At build time the resolver treats such a source as `media-file-missing`
   only when it can know; the authoritative check is the contract test.
7. Otherwise return `published` with a fully resolved `VideoSectionView`.

`runtime-error` is not a build availability state. Once published, a media or poster load failure is
component state inside the present section (FR-052).

---

## 3. Interaction state

Owned by `useVideoIntroductions`:

| Field | Type | Initialization | Rules |
| --- | --- | --- | --- |
| `language` | `Locale` | Active site locale once; English fallback if not `en`/`es` | Manual choice lasts for the current page view; not persisted; later site-locale changes do not override it |
| `errors` | `Readonly<Record<Locale, boolean>>` | `{ en: false, es: false }` | Set for the affected version only; cleared for that version on retry |
| `attempt` | `number` | `0` | Incremented on retry; participates in the media element key |

Derived:

- `activeVersion = view.versions[language]`.
- `playerKey = `${language}-${attempt}``.
- `showError = errors[language]`.

Transitions:

| Event | Effect |
| --- | --- |
| Mount / reload | `language` initialized from site locale; no playback; no media request |
| Select other language | Set `language`; key changes; previous element unmounts/stops; new element paused at start |
| Select active language | No-op; no restart, no stop, no focus change |
| Site locale changes after mount | No effect on `language` |
| Media `error` | `errors[language] = true`; alert panel replaces player only |
| Retry | `errors[language] = false`; `attempt += 1`; media remounts |
| Select other version from error panel | Set `language`; the other version renders (its own error state, if any, applies) |
| Poster load failure | The frame keeps its neutral token background; the visible version label remains; no fabricated or substitute image is shown; section remains |
| Page reload | All state resets; language re-initialized from locale; nothing restored |

---

## 4. Relationships

```text
IntroVideoRecord 1 ── 2 IntroVideoAsset (en, es)
IntroVideoAsset  1 ── 0..1 PosterAsset
IntroVideoAsset  1 ── 0..1 CaptionTrack   (future, MVP null)
IntroVideoAsset  1 ── 0..1 Transcript     (future, MVP null)
VideoSectionCopy 1 ── 1 VideoSectionView  (when approved)
IntroVideoRecord + VideoSectionCopy ── resolver ── SectionAvailability
SectionAvailability(published) ── 1 VideoIntroductionsSection
```

---

## 5. Validation and tests

- **Record shape**: exactly `en` and `es`; unique languages; required fields present.
- **Approval**: approved requires a non-empty reference; pending never resolves.
- **Pair validity**: both videos, both posters (including each poster's own approval), dimensions,
  aspect ratio, rights, and copy must all be valid; one language is insufficient.
- **Files**: for every approved production record, the resolver test checks that the public video and
  poster files exist and are non-empty, and that the poster approval is `approved`. Test fixtures do
  not run the filesystem check.
- **No captions/transcript in MVP**: the production record keeps both `null`; production passes
  `captionTrack={null}`, so the player renders no `<track>` or caption control. A fixture track is
  rendered only by the SC-015 future-path test.
- **No shared timeline**: no field or view exposes a combined duration, shared progress, or equal-
  length assumption. `durationSeconds` is metadata only and never rendered.
- **Replacement**: changing `videoSrc` or `poster.src` requires a new approval reference for the
  video, poster, and, when present, caption/transcript; old fields must not remain attached. The
  asset-record contract test asserts that every approved record has a non-empty approval reference,
  and release review verifies the replacement/re-approval procedure recorded in T024 because the
  model cannot infer asset history from the current snapshot.
- **Fixtures**: `src/test/fixtures/videoIntroductions.ts` supplies an approved fake record and copy;
  a copy-contract test asserts production modules do not import it.
