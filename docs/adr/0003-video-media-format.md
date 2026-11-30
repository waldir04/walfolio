# ADR 0003: Video Media Format

| Field   | Value                                                      |
| ------- | ---------------------------------------------------------- |
| Status  | Accepted (owner decision 2026-11-30)                       |
| Date    | 2026-11-30                                                 |
| Feature | `specs/004-bilingual-video-introductions/`                 |
| Related | Constitution Principles IX, XIII, XV; D-003, OD-03, DEF-03 |

## Context

The video introductions are self-hosted static media (OD-03). The player and target browsers must
support the delivered format, and no numeric performance budget is defined. A format that needs a
fallback source doubles the stored and delivered asset set.

## Decision

Each language version is delivered as one MP4 file using H.264 video and AAC audio. No WebM or other
fallback source is required while MP4 remains supported by the target browsers and the approved
player. The owner supplies the encoded file; the project does not transcode or produce media.

## Consequences

- One media file per language, plus one poster, is the complete asset set.
- The asset record names the format and source for each version.
- If a future browser-support requirement cannot be met by MP4 H.264/AAC, a fallback MUST be added
  through a new decision; the player integration must not silently fail.
- Captions are not part of this decision; they remain future WebVTT enhancements (D-003).
