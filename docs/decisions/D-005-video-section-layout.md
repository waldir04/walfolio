# D-005: Video Section Layout

| Field | Value |
| --- | --- |
| Status | Accepted as Proposed (not Airfolio-verified) |
| Date | 2026-11-30 |
| Owner | Walfolio owner |
| Related | `specs/004-bilingual-video-introductions/spec.md`, D-003, D-004, OI-11, OI-13 |

## Context

No Airfolio reference exists for a video section. OI-11 requires the section to use an explicitly
Proposed extension pattern and forbids presenting an invented layout as verified reference design.
Owner approval of a Proposed layout was a publication and visual-implementation blocker.

## Decisions

1. **Structure** — single content column: section heading, short supporting copy, language choices,
   player, then the caption-limitation notice. No sidebar, no full-bleed band, no new visual
   identity.
2. **Language placement** — the two language choices sit above the player at every width.
3. **Media treatment** — the player and poster use the existing media radius, surface, border, and
   restrained elevation tokens. The frame introduces no new colors, gradients, or decorative
   motifs.
4. **Responsive behavior** — the column uses the available content width and stacks at tablet and
   mobile; aspect ratio is preserved; no horizontal scrolling; the notice stacks below the player;
   controls and standalone links keep the 44 × 44 px effective target.
5. **Limitation notice** — the caption-limitation notice is visible below the player and may be
   presented in the same content column without a separate band.

## Status and limits

- The layout is **Proposed**, approved for implementation. It is not a verified Airfolio design.
- OI-11 remains open for visual validation at 375, 768, 1024, 1280, and 1440 px. Evidence must be
  labeled Proposed and must not be compared to a non-existent reference.
- Visual validation must confirm no clipping, overlap, or horizontal overflow with Spanish labels,
  error messages, and the limitation notice.
- No custom video controls are introduced unless the approved player provides equivalent accessible
  behavior.

## Consequences

- The section preserves the landing page's band rhythm and diagonal transitions at the D-004
  position.
- The visual specification and responsive table in the feature spec are the working description of
  this layout.
- Any change to the structure, language placement, or notice placement requires a new owner decision.
