# Contract: Screenshot Gallery and Lightbox

**Feature**: `specs/007-wal-product-detail-pages/` | **Date**: 2026-12-03

## Gallery composition

Input: `GalleryView` (see `data-model.md`).

| Available content | Required presentation |
| --- | --- |
| One primary only | Prominent primary figure; no empty secondary grid |
| Primary + independent secondary screens | Prominent primary followed by a responsive grid of independent figures |
| Primary + one related sequence | Primary, then a clearly labeled sequence with visible previous/next controls |
| Primary + grid + sequence | Primary, independent grid, and labeled sequence; composition may differ per product |
| No renderable screenshots | Region omitted entirely in production |

Rules:
- The primary screenshot is visually prominent and has an accessible description.
- Independent screens are comparable without a forced sequence.
- A carousel is used only for a genuinely related sequence, never for a set of unrelated screens.
- Gallery shape adapts to approved content; a fixed image count is not required.
- Gallery layout is readable at 375, 768, 1024, 1280, and 1440 px and at 200 % text zoom.
- Images preserve aspect ratio, declare width/height or aspect ratio, and cause no horizontal
  overflow or unreadable cropping.
- Raster images use responsive `srcSet`/`sizes` or sized derivatives so a small viewport is not
  served an oversized original.
- Below-the-fold images use `loading="lazy"`; the primary may use `loading="eager"`.
- Decorative images/icons are hidden from assistive technology; meaningful screenshots have
  accurate alt text and optional captions.
- A failed load preserves the aspect-ratio frame and renders no stock image, fabricated interface,
  substitute, or misleading placeholder.

## Gallery controls

- Every control is a native button or link with a meaningful accessible name.
- Every control meets the documented 44 px minimum target area and shows the shared visible focus
  treatment.
- Gallery controls are keyboard operable in a logical order with no keyboard trap.
- Sequence controls identify the sequence and expose the current item position programmatically.

## Enlarged viewer (lightbox)

Implementation: native `<dialog>` opened with `showModal()`; the same platform pattern as the
mobile menu.

Required behavior:
- Opens from the primary or any gallery screenshot and displays an enlarged version.
- Exposes a visible accessible name and a visible close control with a meaningful name.
- Shows the selected image's accessible description; a visually hidden live region announces the
  current image and position when it changes.
- When multiple images are available, provides previous and next controls with keyboard
  equivalents and visible names.
- Wraps or disables navigation predictably at the first/last image.
- Escape closes the viewer.
- Focus is contained while open.
- Focus returns to the control that opened the viewer on close.
- Works when opened at mobile width, when the viewport is resized, or when the device rotates.
- Respects `prefers-reduced-motion`; no essential motion is required to understand or operate it.
- Contains no fabricated image data and no unredacted personal data in production.

## Preview behavior

Preview uses the same gallery and lightbox components with preview assets and provisional
descriptions. Preview assets are aspect-correct representative visuals, clearly marked as
preview-only, and never presented as evidence of finished functionality. Preview always exercises
the primary, grid, sequence, and lightbox interactions.

## Acceptance evidence

Automated:
- Primary/secondary/sequence presence and omission.
- Grid versus carousel selection.
- Lightbox open, accessible name, previous/next, Escape, focus containment, focus return.
- Reduced-motion source contract.
- Failed-image frame preservation.
- axe checks for the page and open lightbox.

Manual:
- Keyboard-only open/navigate/close at all supported widths.
- Viewport resize and device rotation with the lightbox open.
- First/last image boundary behavior.
- 200 % text zoom and narrow reflow.
