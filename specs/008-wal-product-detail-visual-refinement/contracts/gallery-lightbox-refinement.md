# Contract: Gallery and Lightbox Refinement

**Feature**: `specs/008-wal-product-detail-visual-refinement/` | **Date**: 2026-12-04

This contract refines the existing Spec 007 gallery and native-dialog lightbox for Walday and Walplay. It preserves generic `GallerySequence` capability for future use but does not render a sequence on these pages.

## Gallery composition

Input: resolved `GalleryView` with `primary`, `secondary`, `sequences`.

For these two pages:

- `sequences` is empty.
- All presented screenshots belong to one unified gallery.
- The lightbox image set is the ordered, de-duplicated set of `primary` plus `secondary`.
- The preferred four-image composition is one large primary screenshot followed by three smaller screenshots beneath it.
- Fewer screenshots adapt without duplicating, fabricating, substituting, or reusing an image to fill an empty slot.
- One screenshot renders primary-only.
- Zero screenshots omit the gallery in production.
- More than four approved screenshots require owner selection of the four used in this composition or a future extension; no second gallery or duplicated image.

Presentation rules:

| Available unique screenshots | Required presentation |
| --- | --- |
| 0 | No gallery region in production. |
| 1 | Primary-only composition; no empty secondary grid. |
| 2–3 | Adaptive composition; no empty slot or fabricated image. |
| 4 | One large primary plus three smaller secondary screenshots beneath it. |
| More than 4 | Owner-selected four or a future approved extension; no duplicate/second gallery. |

- Use CSS Grid/intrinsic tracks and existing spacing/media tokens.
- Desktop: primary full-width or visually dominant; three secondary screenshots beneath in a readable row.
- Tablet/mobile: reflow without horizontal overflow; primary remains dominant; secondary images remain readable.
- Preserve aspect ratio, dimensions or aspect ratio, and no unreadable cropping.
- Primary image: eager and `fetchpriority="high"` as the likely LCP candidate. Secondary images: `loading="lazy"`.
- Do not combine `fetchpriority="high"` with `loading="lazy"` on the same image.
- Preserve `srcSet`/`sizes` where available.
- A failed image preserves its aspect-ratio frame; no stock, fabricated, or misleading substitute.

## Lightbox interaction

- Native `<dialog>` opened with `showModal()`.
- The viewer is sized to the dynamic viewport height minus a small token-driven gap, with equal breathing room above and below, and never exceeds the device height.
- The viewer MUST NOT scroll internally. The header and optional caption take natural height; the bounded image area absorbs the remaining height.
- The active image uses `object-fit: contain` with `max-width`/`max-height` inside the image area, preserves its intrinsic aspect ratio, keeps the media radius, and is fully visible.
- Do not size the image against the viewport directly; size it against the bounded image area so short and landscape viewports do not clip it.
- Do not add `role="dialog"`, `aria-modal`, a manual focus trap, `inert` toggling, or an unconditional Escape handler.
- Escape closes through native dialog behavior.
- Selecting any screenshot opens the viewer at that screenshot.
- The viewer exposes every screenshot presented in the unified gallery.
- Previous/next controls navigate the ordered set; first/last disable at the boundary; no circular navigation.
- A visible position indicator reads "Screenshot n / total" and updates on every navigation.
- A visually hidden live region announces the current image and position on change; do not rely only on the visual indicator.
- Closing returns to the original page composition with the gallery unchanged.
- Focus returns to the exact screenshot control that opened the viewer. Keep the existing opener/focus-return behavior as a deterministic complement to native dialog behavior.
- Focus is contained while open by the native modal; do not implement a manual trap.
- Left Arrow and Right Arrow navigate previous/next only while the viewer is open. Prevent their default action in the viewer; do not intercept them when closed.
- Do not hijack page scrolling when the viewer is closed.

## Controls

- Icon-only visual presentation: `chevron-left` previous, `chevron-right` next, `x` close.
- Previous and next controls overlay the image area at the left and right sides, vertically centered, so they do not consume image width.
- The close control remains in the viewer header.
- Overlay controls use a contrasting surface/border/shadow against the image and keep the shared focus treatment.
- Inline SVG with Lucide-style geometry and a 24×24 viewBox. No icon dependency.
- Decorative SVGs use `aria-hidden="true"`; the native `<button>` carries the accessible name.
- Accessible names in English and Spanish:
  - Previous screenshot / Captura anterior
  - Next screenshot / Captura siguiente
  - Close screenshot viewer / Cerrar visor de capturas
- No visible text in the icon-only controls.
- Every control meets the documented minimum target area (44 px) with padding/min-size.
- Visible `:focus-visible` outline using the shared focus treatment.
- Hover, focus, and disabled states are visibly distinct; disabled state remains understandable and does not rely on color alone.
- Controls maintain sufficient contrast against the dialog surface.
- Touch interaction works without hover; do not require swipe gestures.

## Scroll containment

The viewer itself MUST NOT scroll. Apply containment to the dialog and image area, not to the page:

- Size the dialog with the dynamic viewport height minus a small token-driven gap (`calc(100dvh - 2 * var(--space-4))`), center it with equal space above and below, and contain its content with a dedicated CSS class.
- Use a header / bounded image area / optional caption layout. The image area is the flexible row and shrinks first.
- The image is `object-fit: contain` with `max-width: 100%` and `max-height: 100%` against the bounded image area, not the raw viewport.
- Do not use `overflow: auto`/`overflow: scroll` inside the dialog, and do not lock `html`/`body` overflow.
- Verify the dialog has no internal scrollbar and the image fits at 375×500 and landscape 844×390 with a portrait screenshot.

Apply the native modal scroll-containment pattern for the page behind it:

```css
dialog:modal {
  overscroll-behavior: contain;
}

dialog::backdrop {
  overflow: hidden;
  overscroll-behavior: contain;
}
```

- Do not lock scrolling with `overflow: hidden` or `position: fixed` on `html`/`body`.
- Treat non-scrollable-container support as progressive enhancement; the dialog remains usable where it is not enforced.

## Responsive and reduced motion

- Usable at 375, 768, 1024, 1280, and 1440 px, including short heights such as 375×500 and landscape 844×390.
- Usable when opened or resized while open.
- The viewer height never exceeds the viewport, keeps a small equal gap above and below, never scrolls internally, and the full image remains visible with its media radius.
- Portrait and landscape screenshots both scale with `object-contain`; no image is cropped to fit.
- Overlay previous/next remain reachable and do not cover the close control.
- No horizontal scrolling, clipped controls, or unreadable images.
- Respect `prefers-reduced-motion`; no essential transition or animation.
- 200% text zoom does not clip the position indicator or controls.

## Alternative text and honesty

- Every meaningful screenshot has accurate alternative text.
- Optional captions describe what is shown without implying unavailable functionality.
- Production screenshots are real, approved captures; personal/private data is redacted or removed.
- Preview may use clearly marked provisional assets and descriptions.
- The lightbox never displays fabricated image data.

## Validation evidence

Automated:

- One gallery, no duplicate sequence/carousel.
- Four-image and fewer-image composition.
- Primary/secondary loading and dimensions.
- Lightbox open, visible position, previous/next boundaries, no wrap.
- Left/Right Arrow, Escape, focus containment/return.
- Viewer dialog capped to the viewport height with no internal scroll; image constrained with contain sizing and media radius; previous/next overlaid on the image area.
- Icon accessible names and target sizes.
- Reduced-motion source contract.
- Failed-image frame preservation.
- axe checks for the page and open lightbox.

Manual:

- Keyboard-only open/navigate/close at all supported widths.
- Touch operation at mobile width.
- Viewport resize/rotation with the viewer open.
- Scroll containment over the backdrop; no internal dialog scroll.
- Portrait and landscape screenshots fully visible at 375×500 and 844×390; overlay previous/next reachable without reducing image width.
- 200% text zoom and narrow reflow.
