# D-009: Life Outside Code Layout

| Field | Value |
| --- | --- |
| Status | Accepted as Proposed (not Airfolio-verified) |
| Date | 2026-12-01 |
| Owner | Walfolio owner |
| Related | `specs/005-life-outside-code/spec.md`, D-007, D-008, OI-12, OI-19 |

## Context

No Airfolio reference exists for Life Outside Code. Spec 005 FR-036 requires an explicitly approved
Proposed extension before implementation and forbids presenting an invented layout as verified
reference design. The owner approved the composition on 2026-12-01.

## Decisions

1. **Structure** — one compact band: section heading, short approved note, and an optional single
   image. No call to action and no additional caption unless this layout requires one.
2. **Desktop** — a compact media/content split within `layout.container`; the image occupies the media
   side at `radius.media`; the text side uses the existing section-heading pattern and typography
   scale. If no image is approved, the section collapses to a single compact column with no reserved
   media slot and no empty frame.
3. **Tablet** — the split stacks when it would compress the copy; no fixed heights.
4. **Mobile** — single column; the image spans the content width inside the gutters; the text wraps
   without clipping or horizontal overflow.
5. **Image treatment** — preserve the intrinsic aspect ratio at every width, reserve the image space
   to avoid layout shift, lazy-load below the fold, and use approved locale-specific alternative text.
   Never stretch, distort, or crop in a way that misrepresents the subject.
6. **Visual subordination** — reuse the approved semantic tokens for color, type, spacing, radii, and
   borders; no new colors, gradients, shadows, type styles, or decorative shapes. The band must not
   read as a full-bleed accent band or merge into the navy Contact band.
7. **Accessibility** — one semantic section with one section-level heading; logical reading order; no
   keyboard trap; no motion; decorative elements hidden from assistive technology.

## Status and limits

- The layout is **Proposed**, approved for implementation. It is not a verified Airfolio design.
- OI-12 keeps the optional image and its alternative text open; OI-19 keeps responsive visual
  validation open at 375, 768, 1024, 1280, and 1440 px.
- Validation must confirm no clipping, overlap, or horizontal overflow with the approved Spanish copy
  and with the no-image variant.
- Any future composition change reopens this decision.
