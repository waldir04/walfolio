# Contract: Seven-Screenshot Gallery and Updated Lightbox

**Feature**: `010-walplay-detail-content`  
**Scope**: `src/pages/product/model/{content,presenters,pageView}.ts`, `src/features/product-gallery/**`

---

## 1. Gallery Data

- One unified gallery for both locales and both products; no second gallery, mobile-only gallery, or carousel.
- Seven approved Walplay screenshots per locale, in this order:

| # | Filename | Role | Loading | Capture class |
| --- | --- | --- | --- | --- |
| 1 | `home.png` | primary | eager | full-page |
| 2 | `browse.png` | secondary | lazy | full-page |
| 3 | `search.png` | secondary | lazy | full-page |
| 4 | `saved.png` | secondary | lazy | full-page |
| 5 | `settings.png` | secondary | lazy | full-page (short) |
| 6 | `details.png` | secondary | lazy | full-page |
| 7 | `details_trailer.png` | secondary | lazy | viewport-sized |

- Sources: `/projects/walplay/en/<file>` and `/projects/walplay/es/<file>`.
- Each record MUST set an approved `approval`, non-empty `rights`, `personalDataRedacted: true`, and both `altKey` and `captionKey`; the resolver drops records missing any of these, so an incomplete record renders no gallery item.
- No gallery sequence/carousel is supplied.
- Each image keeps its measured dimensions and aspect ratio; no stretch, crop, distortion, or normalization.
- `home.png` remains the featured primary image. The six supporting screenshots use a responsive Masonry composition (Revision 1.1), not equal-height grid rows:
  - one column on mobile, two on tablet, three on desktop, using the existing spacing tokens;
  - natural aspect ratios and declared dimensions, with no crop, stretch, distortion, or forced equal-height container;
  - preserved DOM order and captions (`browse`, `search`, `saved`, `settings`, `details`, `details_trailer`);
  - `break-inside-avoid` so a screenshot is never split across columns;
  - no horizontal overflow, unexpected overlap, or excessive vertical whitespace.
- Masonry is implemented with CSS multi-column layout and no new dependency. The existing asymmetric composition wrapper and primary image are preserved.
- Walday has three supporting screenshots and keeps its existing responsive grid; Masonry MUST NOT be applied to Walday.
- The primary image reserves dimensions and is eager/high priority; supporting images are lazy and do not block the initial render.

### Locale resolution

```text
resolveScreenshotSrc(item, locale) =
  item.srcByLocale === undefined ? item.src : (item.srcByLocale[locale] ?? null)
```

- Walplay records define explicit `srcByLocale.en` and `srcByLocale.es`.
- A missing active-locale entry resolves to `null`; it NEVER falls back to `src` or the other locale.
- The resolved `src`, `width`, `height`, and `aspectRatio` all correspond to the active locale.
- The gallery and lightbox consume the same resolved source and order.

---

## 2. Captions and Alt Text

- Every screenshot has a visible localized caption in the gallery and lightbox.
- Every screenshot has localized alt text describing the actual interface, not a generic repetition.
- Captions and alt text resolve from the active catalogue and are authored from the approved descriptions; they are owner-reviewed before publication.
- A missing alt key makes the item non-renderable; a missing caption omits only the caption.

---

## 3. Presentation Mode

`LightboxPresentation` is data-driven per product:

| Product | Mode | Behaviour |
| --- | --- | --- |
| Walday | `'fit'` | Complete image scaled to fit the viewport; no internal scroll; no zoom; unchanged. |
| Walplay | `'width-scroll-zoom'` | Initial width-fit; vertical scroll inside the viewer; 100/200/300% zoom; return-to-fit. |

- No component branches on product id.
- `ProductGallery` passes the mode from `GalleryView.presentation` to `ImageLightbox`.

---

## 4. Walplay Lightbox Behaviour

### Initial presentation

- The dialog opens with the selected image centered and fitted to the available **width**, preserving aspect ratio.
- Long full-page captures are legible at the initial scale and are not shrunk to the full viewport height.
- The image area is the scroll container; vertical overflow scrolls inside the dialog.
- The background page remains scroll-locked; no background scrolling occurs.
- A short full-page (`settings.png`) or viewport-sized image that fits is displayed completely without unnecessary vertical scrolling.

### Zoom

- Zoom levels are 100% (initial width-fit), 200%, and 300%.
- The enlarge control advances one level and is disabled at 300%.
- The return-to-fit control restores 100%.
- Enlarged images preserve aspect ratio and scroll vertically and horizontally when they exceed the viewer.
- Zoom is per image: navigating to another screenshot resets it to 100%.
- Zoomed content remains reachable; return-to-fit always restores the initial view.
- Zoomed content never overflows the device in a way that traps the user.

### Controls and accessibility

- Close, previous, next, enlarge, and return-to-fit controls have accessible names and minimum target sizes.
- The position indicator is visible and announced.
- Left/Right Arrow navigates images.
- Up/Down Arrow, Page Up/Page Down, Home, and End scroll the focused image region; the scrollable region is keyboard-focusable.
- The scroll keys do not navigate images.
- Focus stays contained while open, the dialog exposes an accessible name, and focus returns to the exact opener on close.
- Escape and modal/top-layer behaviour come from the native `<dialog>`.
- The viewer works at desktop and mobile widths and remains operable when resized or rotated while open.
- Motion respects `prefers-reduced-motion`; no essential interaction depends on motion.

### Background scroll

- Background scrolling is prevented while open.
- The previous scroll position is restored on close.
- SSR/build guards browser-only APIs.

### Locale change while open

- An in-memory locale change keeps the viewer open, updates the image and all localized text, and clamps the index only if the new set is shorter.
- Production language links perform a full page load; they are not required to preserve an open viewer.

---

## 5. Missing Assets

- A missing localized screenshot record source is omitted from runtime rendering; the composition remains valid.
- No cross-locale fallback and no placeholder.
- Build/test validation fails and names the exact missing path, e.g. `public/projects/walplay/es/saved.png`.
- A recorded file that fails to load keeps the existing aspect-ratio-preserving failure state; no substitute image appears.

---

## 6. Walday Preservation and Assessment

- Walday keeps four screenshots, the same order, `'fit'` mode, full-image fit, no internal scroll, and no zoom controls.
- Walday keeps its existing responsive grid composition; Masonry MUST NOT be applied to Walday in this feature.
- Walday lightbox tests must continue to pass; new regression coverage asserts the `'fit'` structure and absence of zoom controls.
- No Walday content, dimensions, captions, alt text, or gallery composition changes.
- Evaluate Walday's current gallery whitespace and report whether a future Masonry adjustment would provide a meaningful improvement. Any such change is out of scope here and requires separate approval.

---

## 7. Acceptance Checks

| ID | Check |
| --- | --- |
| GL-1 | EN renders 7 EN sources in order; ES renders 7 ES sources in order. |
| GL-2 | `home` is primary/eager; the other six are secondary/lazy. |
| GL-3 | Every image has locale-correct src, dimensions, aspect ratio, alt, and caption. |
| GL-4 | Long captures open at width-fit and scroll vertically inside the viewer with the page locked. |
| GL-5 | Short full-page (`settings.png`) and viewport-sized captures display completely when they fit. |
| GL-6 | Zoom cycles 100→200→300, disables at 300, scrolls both axes, and returns to 100. |
| GL-7 | Zoom resets per image on navigation. |
| GL-8 | Keyboard navigation, scroll-region focus, close, focus return, and position announcement work. |
| GL-9 | A missing locale asset fails validation with its exact path and never renders a fallback. |
| GL-10 | Walday still renders four images in `'fit'` mode with no zoom controls and its existing grid composition. |
| GL-12 | Walplay's six supporting screenshots render in responsive Masonry columns with natural aspect ratios, preserved order/captions, no distortion, and no horizontal overflow. |
| GL-11 | An in-memory locale change while the viewer is open updates the image and localized text without losing the viewer; the index is clamped only if the new set is shorter. |

---

## 8. Non-Goals

- No new gallery, lightbox, zoom, or carousel library.
- No image regeneration, cropping, replacement, or new format.
- No second gallery or mobile-only gallery.
- No redesign of the existing lightbox controls; no Walday composition change; no Masonry library or new dependency.
