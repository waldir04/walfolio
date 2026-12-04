# Contract: Gallery and Lightbox Locale Behavior

**Feature**: `009-walday-production-content`  
**Scope**: `src/features/product-gallery`, `src/pages/product/model/presenters.ts`, `src/pages/product/model/content.ts`

---

## 1. Gallery Data

- One unified gallery, no separate language gallery and no mobile-only gallery.
- Four approved screenshots per locale:
  `home` (primary, eager), `tasks`, `commitments`, `settings` (secondary, lazy).
- Order is fixed: Home → Tasks → Commitments → Settings.
- `home` is the primary image; the other three are secondary.
- No gallery sequence/carousel is supplied for Walday.
- Screenshots keep original aspect ratio and are not stretched, distorted, or unnecessarily cropped.

### Sources

| Locale | Base path |
| --- | --- |
| English | `/projects/walday/en/` |
| Spanish | `/projects/walday/es/` |

Filenames: `home.png`, `tasks.png`, `commitments.png`, `settings.png`.

### Locale resolution

```text
resolveScreenshotSrc(item, locale) =
  item.srcByLocale === undefined ? item.src : (item.srcByLocale[locale] ?? null)
```

The resolved `src`, `width`, `height`, and `aspectRatio` must correspond to the active locale. The gallery and lightbox must use the same resolved source and order.

`src` is a monolingual source for preview, Walplay, and old fixtures that do not provide a locale map. When a record defines `srcByLocale`, the resolver MUST use the exact active-locale entry and MUST NOT fall back to `src` (which may hold the English path) or to another locale. Walday records define explicit `srcByLocale.en` and `srcByLocale.es` entries, so a missing active-locale entry is omitted. The asset-presence test must assert the explicit per-locale entries, not only a resolved URL.

---

## 2. Captions and Alt Text

- Each screenshot has a visible, localized caption in both the gallery and the lightbox.
- Each screenshot has localized alt text describing the actual interface shown, not a generic repetition.
- Caption and alt text both resolve from the active catalogue.
- A missing caption omits the caption only; a missing alt key makes the item non-renderable.

---

## 3. Gallery Composition

- Four renderable images use the existing one-primary-plus-three-secondary asymmetric composition.
- Fewer than four renderable images keep the existing adaptive composition valid; no empty slots, no duplicated images to fill slots.
- A failed runtime image keeps its aspect-ratio frame and shows no substitute image.

---

## 4. Lightbox Behavior

### Sizing and visibility

- The lightbox displays the complete image scaled proportionally to fit the available width and height.
- The image is centered in the available area after controls, navigation, captions, and viewport spacing.
- No crop, stretch, distortion, or internal scroll container.
- No vertical or horizontal scrolling is required to see the whole image.
- Tall full-page captures scale down until the complete image fits.
- The lightbox remains usable and contained at 375, 768, 1024, 1280, and 1440 px widths (validation heights per spec: 375×667, 768×900, 1024×900, 1280×900, 1440×900).

### Controls and accessibility

- Close control has an accessible name and minimum target size.
- Previous/next use the same locale sources and order as the gallery.
- Position indicator is visible and announced.
- Keyboard: open, previous/next, ArrowLeft/ArrowRight, and close; boundaries disable rather than wrap.
- Focus returns to the exact control that opened the viewer on close.
- Escape, focus containment, and top-layer behavior come from the native modal `<dialog>`.
- Reduced-motion preference is preserved.

### Background scroll

- Background page scrolling is prevented while the lightbox is open.
- The prior scroll position is restored on close.
- Restoring scroll and focus must not produce a visible jump.
- SSR/build must guard browser-only APIs.

### Locale change while open

When the active locale changes in memory while the lightbox is open (for example through a programmatic or test locale change):

- The lightbox stays open.
- The new locale's image appears at the same valid index.
- Alt text, caption, control labels, and the position indicator update to the new locale.
- If the new set is shorter, the index clamps to the last available image.
- No mismatched locale or stale out-of-range index is shown.

The production language switcher uses paired-URL links and therefore performs a full page load; it is not expected to preserve an open lightbox. The open-lightbox behavior applies to in-memory locale changes and is validated with a test harness, not new UI.

---

## 5. Missing Assets

- A missing localized screenshot record source is omitted from runtime rendering while the adaptive composition remains valid.
- The implementation MUST NOT fall back to the other locale's asset.
- The implementation MUST NOT substitute a placeholder.
- Build or test validation MUST fail and name the exact missing asset path, e.g. `public/projects/walday/es/tasks.png`.
- A file that exists in the record but is unreadable/fails to load at runtime keeps the existing aspect-ratio-preserving failure state. Runtime omission applies to an absent or non-renderable locale source; it does not attempt to detect a missing file after load.

---

## 6. Acceptance Checks

| ID | Check |
| --- | --- |
| GL-1 | English renders 4 English sources in order; Spanish renders 4 Spanish sources in the same order. |
| GL-2 | Each image has locale-correct src, dimensions, aspect ratio, alt, and caption. |
| GL-3 | Lightbox shows the complete image at all five widths with no internal scroll/crop/distortion. |
| GL-4 | Scroll is locked while open and restored on close. |
| GL-5 | Focus returns to the opener; keyboard navigation and boundaries work. |
| GL-6 | Locale change while open keeps the viewer open at the same valid index and updates all text. |
| GL-7 | A missing locale asset fails validation with its exact path and never renders a fallback. |
| GL-8 | Walday records define explicit EN and ES sources; when a locale map exists, a missing locale entry resolves to null and never to `src` or another locale. |

---

## 7. Non-Goals

- No new gallery component, carousel library, lightbox library, or second gallery.
- No new motion pattern.
- No change to the existing composition or navigation model beyond the support behavior above.
