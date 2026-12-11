# D-003: Video Introductions Ship Without Captions

| Field | Value |
| --- | --- |
| Status | Accepted (owner decision) |
| Date | 2026-11-30 |
| Owner | Walfolio owner |
| Related | `specs/004-bilingual-video-introductions/spec.md`, OD-03, OD-06, OD-10, E6, C1, OI-11, OI-13 |

## Context

`docs/product-overview.md` made subtitles a precondition for the video introductions: E6 listed
"subtitles on any published video", C1 described the section as "including subtitles", and OD-10
required videos and subtitles at build time. No caption files exist, and the owner decided on
2026-11-30 to include the bilingual video introductions in the initial Walfolio release while
caption assets are not yet available.

This decision supersedes the caption and subtitle preconditions in those entries. It does not
change the constitution: Principle VI requires accessible controls, keyboard operation, focus,
names, and no color-only meaning, all of which remain required; Principle XI requires honest
content, which is satisfied by disclosing the limitation instead of implying captions exist.
Principle VI's prohibition on claiming WCAG 2.2 AA conformance remains in force.

## Decisions

1. **Both videos are in the initial release.** The Spanish and English introduction videos are part
   of the release, subject to the owner-supplied, owner-approved video assets existing.
2. **WebVTT captions are a future enhancement.** Captions are not an MVP publication requirement
   and their absence MUST NOT block publication or cause the section to be omitted.
3. **Transcripts are a future enhancement.** No transcript is required or presented in the MVP.
4. **MVP accessibility scope.** The initial implementation provides accessible playback controls,
   keyboard operation, visible focus, clear language identification, no autoplay, meaningful
   accessible names, and appropriate media labeling.
5. **Known limitation and no conformance claim.** The absence of captions is documented as a known
   accessibility limitation and a future improvement, visibly disclosed in the video section.
   No WCAG 2.2 AA or equivalent conformance is claimed for the video experience while captions are
   unavailable.
6. **Extensibility.** The player integration keeps room for an owner-approved WebVTT track per
   language so captions can be added later without redesigning the section.
7. **No invented media.** No video, caption, subtitle, or transcript may be invented. Implementation
   may proceed with clearly marked test fixtures before the real videos exist; publication requires
   the approved video assets, and fixtures MUST NOT appear in the published section.

## Superseded governing text

- `docs/product-overview.md` E6: the "subtitles on any published video" clause.
- `docs/product-overview.md` C1: the "including subtitles" and subtitles-availability precondition.
- `docs/product-overview.md` OD-10: the subtitle format and subtitle-availability requirement.
- `docs/design/implementation-decisions.md` OI-11 and the video rows keyed to subtitles.

OD-03 is recorded separately: self-hosted media files served from the site's own static hosting
(owner decision, 2026-11-30).

## Consequences

- The Product Overview and the OI-11 register are amended on the same date to match this decision.
- The release evidence MUST include the caption-limitation notice, the documented limitation, and
  the explicit absence of a conformance claim.
- The specification keeps future caption and transcript requirements, marked as post-MVP, so
  enabling them later does not require re-specifying the section.
- If captions or transcripts are added later, they must be owner-supplied or owner-approved, never
  machine-generated or machine-translated, and the acceptance criteria for them become active.
