# Contract: Lightbox Zoom Parity

**Feature**: `011-product-detail-consistency`  
**Covers**: FR-040–FR-055, AC-010–AC-014  
**Implementation**: existing `src/features/product-gallery/ui/ImageLightbox.tsx`, selected by
`GalleryView.presentation`.

## Mode selection

| Product | `galleryPresentation` | Expected mode |
| --- | --- | --- |
| Walday | `width-scroll-zoom` | Width-fit, internal scroll, 100/200/300% zoom |
| Walplay | `width-scroll-zoom` | Unchanged |
| Preview | `fit` | Unchanged |

No product id branch is added inside the viewer. The mode remains data-driven.

## Dialog and naming

- The viewer remains a native `<dialog>` opened with `showModal()`.
- Dialog accessible name is the localized `galleryViewerLabel`.
- Close, previous, next, enlarge, return-to-fit, and scroll-region controls each have localized
  accessible names.
- Focus is contained by the native modal dialog.
- Escape closes the dialog.
- The browser's dialog dismissal path is supported.
- On every close path, focus returns to the exact opener.
- Background scrolling is locked while open and the saved scroll position is restored on close.

## Image presentation

- At fit, the image uses 100% of the scroll-region width.
- Zoom levels are exactly 100%, 200%, and 300%.
- The original aspect ratio is preserved at every level.
- The image is never stretched, squashed, cropped, or forced into a fixed height.
- At 200% and 300%, the image may exceed the region width; it remains scrollable.
- Tailwind Preflight's `max-width` cap is not allowed to neutralize zoom.
- The image keeps declared dimensions and aspect ratio.
- The enlarge control advances one level and is disabled at 300%.
- The return-to-fit control returns the image to 100% and remains available when zoomed.
- Zoom resets to 100% when the displayed image changes.
- Zoom resets when the viewer closes and reopens.

## Scrolling

- A screenshot taller than the viewer scrolls inside a focusable image region.
- The page behind the viewer does not scroll in its place.
- Left and Right Arrow navigate images while the dialog is open.
- Up/Down Arrow, Page Up/Page Down, Home, and End scroll the focused image region.
- Scrolling keys do not navigate images.
- At 300%, horizontal and vertical scrolling reach every part of the image as needed.
- Viewer controls remain reachable at every zoom level.
- Touch scrolling and touch activation work on mobile.

## State and locale

- Position, caption, and alt text remain visually available and programmatically announced.
- Locale changes update labels, alt text, captions, and locale-specific sources consistently.
- The viewer's open state follows the existing approved locale-switch behavior.
- Reduced-motion preferences suppress transitions without removing zoom, scrolling, focus, or
  close behavior.
- The viewer remains operable at 375, 768, 1024, 1280, and 1440 px.

## Preserved behavior

- Walplay's viewer is not redesigned, restyled, relocated, or changed.
- No new interaction dependency is added.
- No gallery layout, order, caption, primary/secondary role, locale-specific image selection, or
  Walplay Masonry composition changes.
- The gallery's `fit` mode remains available for preview and future use.

## Test obligations

- Assert Walday production resolves `width-scroll-zoom`.
- Assert the Walday dialog exposes zoom controls and the scroll region.
- Cycle 100 → 200 → 300 → fit; assert widths and disabled enlarge at 300.
- Navigate to another image and assert zoom resets to 100.
- Assert scroll-region keyboard scrolling without image navigation.
- Assert background lock/restore and focus return for Walday.
- Assert Walplay's existing viewer and Masonry contracts remain unchanged.
- Run axe on the open Walday zoom dialog.
