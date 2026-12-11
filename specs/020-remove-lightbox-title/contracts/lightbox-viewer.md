# Contract: Lightbox Viewer Without Alt-Derived Title

**Feature**: `020-remove-lightbox-title`  
**Scope**: `src/features/product-gallery/ui/ImageLightbox.tsx` and its tests  
**Relationship to prior contracts**: This contract is a narrowing clarification of
`specs/010-walplay-detail-content/contracts/gallery-lightbox.md` sections 2 and 4. It does not
weaken any existing clause. The caption remains required and visible; the `alt` remains required on
the image; no clause required the `alt` to be visible as a heading.

## 1. Viewer Structure

The open viewer contains, top to bottom:

1. A header with the visible position label and the controls (close always; enlarge and
   return-to-fit for Walplay). It contains no alt-derived title, heading, or substitute text.
2. The image area, containing the image with its localized `alt` attribute. In
   `width-scroll-zoom` mode it is a focusable scroll region; in `fit` mode the complete image is
   scaled to fit.
3. The approved caption when one exists. The caption is the only visible descriptive text.

The header MUST NOT collapse or leave an empty text block at any supported width.

## 2. Accessible Name and Description

- The dialog keeps its existing localized accessible name from the viewer label.
- The image exposes the localized `alt` as its accessible name.
- The position label stays visible and is also announced politely.
- Removing the visible title MUST NOT remove, rename, or hide the dialog or the image's accessible
  name.

## 3. Localization

- `alt`, caption, position label, and control labels resolve from the active locale.
- Switching locale while the viewer is open updates them without closing the viewer and without
  reintroducing a title.
- The index is clamped only if the new image set is shorter.

## 4. Preserved Behavior

- Close, previous, next, enlarge, and return-to-fit controls keep their names and minimum targets.
- Left/Right Arrow navigates; the scroll keys scroll the focused image region only.
- Escape and modal/top-layer behavior come from the native dialog.
- Focus stays contained and returns to the exact opener.
- Background scroll is locked and restored.
- Zoom resets per image on navigation.
- Walplay keeps `width-scroll-zoom`; Walday keeps `fit`.

## 5. Gallery Grid

- The grid composition, order, sources, dimensions, aspect ratios, and `figcaption` captions are
  unchanged. This contract changes only the open viewer.

## 6. Acceptance Checks

| ID | Check |
| --- | --- |
| LT-1 | No visible text in the open viewer repeats the image `alt`, for any image of either product in either locale. |
| LT-2 | The opened `<img>` still has a non-empty localized `alt`. |
| LT-3 | The dialog still has its existing accessible name in both locales. |
| LT-4 | The position label is visible, and the header has no empty or collapsed text block at every supported width. |
| LT-5 | The approved caption is visible below the image and unchanged. |
| LT-6 | The gallery grid still renders its captions and unchanged composition. |
| LT-7 | Locale switching while open updates localized text and does not reintroduce the title. |
| LT-8 | Previous/next, zoom cycle, return-to-fit, Escape, close, focus containment, focus return, and scroll lock/restore still work. |
| LT-9 | The open viewer has no critical or serious automated accessibility violations. |
| LT-10 | No image source, dimension, aspect ratio, publication state, metadata, indexability, token, or dependency changes. |

## 7. Non-Goals

- No caption shortening or copy editing.
- No `alt` editing.
- No replacement title, new heading, or header redesign.
- No lightbox layout redesign beyond removing the title.
- No publication, metadata, catalog, or dependency change.
