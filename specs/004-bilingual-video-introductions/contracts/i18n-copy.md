# Contract: Copy and Internationalization

**Feature**: `004-bilingual-video-introductions` | **Status**: Copy approval pending

All user-facing text is externalized in `src/shared/i18n/en.ts` and resolved through the existing
`getMessage`/`resolveMessages` fallback chain. The section adds **no** hardcoded copy and no raw
translation key.

## 1. Reused approved labels

| Use | Key | Value |
| --- | --- | --- |
| English choice / version label | `common.languages.en` | `English` |
| Spanish choice / version label | `common.languages.es` | `Español` |

These labels are already approved and remain the own-language names in both interface languages.

## 2. Reserved `video.*` keys

Keys are added to the English catalogue only when the owner approves the copy. The production copy
record stays `pending` with null keys until then; an approved record must reference keys that resolve.

| Key | Purpose | Placeholder |
| --- | --- | --- |
| `video.heading` | Section H2 | none |
| `video.supporting` | Optional short supporting copy | none |
| `video.languageGroup` | Accessible name for the language-choice group | none |
| `video.playerName` | Accessible name for the player | `{language}` |
| `video.versionLabel` | Optional visible prefix before the own-language version label | none |
| `video.captionNotice` | Visible + described limitation notice | none |
| `video.errorMessage` | Runtime failure message | `{language}` |
| `video.retry` | Retry action | none |
| `video.otherVersion` | Action to switch to the other version | none |

Rules:

- `{language}` is replaced at composition time with the affected version's own-language label. No
  other placeholder syntax is introduced.
- A missing or blank key is a programming error for an approved record; the resolver returns
  `omitted` rather than rendering a raw key or empty string.
- Spanish overrides are required for publication under full bilingual parity (D-010) and are added
  only when approved. Any missing Spanish key falls back to English per the existing resolver only as
  a defect safeguard; no Spanish text is machine-translated or invented.
- The MVP has no caption, transcript, or download labels; do not reserve UI for them.

## 3. Language behavior

| Text | Language |
| --- | --- |
| Heading, supporting copy, group label, player name, limitation notice, error message, retry and other-version actions | Active site interface language |
| Affected version inside the error message | The version's own-language label (`English` or `Español`) |
| Language-choice buttons | Own-language label, independent of interface language |
| Document `lang` | Remains the site locale; changing the video version does not change it |

- An error message is not duplicated bilingually; it is written once in the interface language and
  names the affected version in its own language.
- The video-language control changes media only. It does not change the page language, URL, metadata,
  or document `lang`.
- No preference is persisted; reloading re-initializes the video language from the site locale.

## 4. Approval status

The production copy record is a discriminated `pending | approved` record (see `data-model.md`).
`pending` means:

- The section is omitted, not filled with provisional copy.
- No `video.*` key is added to `en.ts` with invented text; a copy-contract test asserts the pending
  catalogue contains none.
- Tests use fixture copy under `src/test/fixtures/`.

`approved` requires:

- A non-empty approval reference.
- Every required key present in English.
- Every required key present in approved, naturally written Spanish under full parity (D-010); an
  English fallback is a defect safeguard, not an accepted substitute.
- A passing copy contract and catalogue resolution test.

## 5. Honesty and claims

- No copy may claim captions exist, imply a delivery date, or say "coming soon".
- No copy may claim WCAG 2.2 AA or equivalent conformance.
- No generated biography, description of the video content, or transcript text is authored.
- Error copy states only that the selected version could not be loaded/played and offers recovery.
- No keyword stuffing, invented metrics, testimonials, or product claims.
