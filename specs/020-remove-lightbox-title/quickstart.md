# Quickstart Validation: Remove Lightbox Alt-Derived Title

**Feature**: `020-remove-lightbox-title`  
**Purpose**: Prove end to end that the open viewer no longer shows the image `alt` as visible text
while every required caption, accessible name, control, and behavior remains intact.

## Prerequisites

- Repository checked out on `feat/020-remove-lightbox-title`.
- Dependencies installed (`npm install`).
- Node.js tooling per the approved version.
- A production build or dev server for real-browser visual checks.

## Automated Checks

Run from the repository root. Every command must pass before the task is complete.

```bash
npm run lint
npm run format:check
npm run typecheck
npm test
npm run build
```

Expected:

- Zero lint warnings, formatting clean, no type errors.
- All Vitest suites pass with no unexpected `console.warn`/`console.error` and no unhandled
  rejections.
- The build completes, including prerender and dist checks.
- Open-lightbox `axe` checks report no violations.

## Targeted Test Scenarios

Use the colocated and contract suites; add assertions as needed for LT-1 through LT-10 in
[`contracts/lightbox-viewer.md`](./contracts/lightbox-viewer.md).

```bash
npx vitest run src/features/product-gallery/ui/ImageLightbox.test.tsx
npx vitest run src/features/product-gallery/ui/ProductGallery.test.tsx
npx vitest run src/test/walday-gallery.contract.test.tsx
npx vitest run src/test/walplay-gallery.contract.test.tsx
npx vitest run src/test/accessibility.test.tsx
```

Expected for each product and locale:

- The open viewer does not expose the `alt` value as visible text.
- `getByRole('img', { name: <localized alt> })` still resolves the image.
- The caption text is present.
- The position label is present and announced.
- The dialog is found by its existing localized name.
- Walplay exposes zoom controls and a focusable scroll region; Walday does not.

## Manual Validation Matrix

Run the implementation and check each combination. Record what was actually checked; do not mark
unchecked widths as passed.

| Product | Locale | Widths |
| --- | --- | --- |
| Walday | English | 375×667, 768×900, 1024×900, 1280×900, 1440×900 |
| Walday | Spanish | 375×667 and 1440×900 |
| Walplay | English | 375×667, 768×900, 1024×900, 1280×900, 1440×900 |
| Walplay | Spanish | 375×667 and 1440×900 |

For every open image, confirm:

1. The header shows the position label and controls; no alt-derived title or empty text block.
2. The image still exposes its `alt` (inspect the image or use assistive technology).
3. The caption below the image is unchanged and locale-correct.
4. The gallery grid still shows `figcaption` captions.

## Interaction Scenarios

With the viewer open:

1. **Locale switch**: switch EN ↔ ES; the viewer stays open, the image and localized text update,
   and no title appears.
2. **Navigation**: previous/next move through the images; boundaries disable rather than wrap.
3. **Zoom (Walplay)**: 100 → 200 → 300; enlarge disables at 300; return-to-fit restores 100%; zoom
   resets when navigating.
4. **Long captures**: scroll the focused image region; confirm two-axis scroll at zoom and that
   return-to-fit restores the initial view.
5. **Dismissal**: Escape and the close control both close the viewer; focus returns to the exact
   opener; background scroll position is restored.
6. **Reduced motion**: with `prefers-reduced-motion`, transitions are suppressed and every control
   remains usable.

## Visual Evidence

Capture real implementation screenshots for the open viewer, not mockups:

- Walday EN and ES at 375×667 and 1440×900.
- Walplay EN and ES at 375×667 and 1440×900, including one long capture at 100% and 300%.

Visual validation compares the smaller header against the approved reference/adaptations and
records the removal as the intended fix, not a redesign. Any deviation is documented.

## Exit Criteria

- All automated checks pass.
- LT-1 through LT-10 are covered and pass.
- The manual matrix is complete for the checked widths; unchecked widths are reported as not
  checked.
- No token, dependency, copy, caption, `alt`, source, dimension, aspect ratio, publication,
  metadata, or indexability change is present in the diff.
