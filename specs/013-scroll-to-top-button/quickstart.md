# Quickstart Validation: Global Scroll to Top Button

**Feature**: `013-scroll-to-top-button` | **Date**: 2026-12-09

This guide proves the feature end to end. It describes how to run the automated checks and how to
perform the manual browser validation that jsdom cannot cover. It does not contain implementation
code; see [contracts/scroll-to-top.contract.md](./contracts/scroll-to-top.contract.md) for the
observable contract and [data-model.md](./data-model.md) for the derived state.

## 1. Prerequisites

- Node.js 26 LTS (`.nvmrc`), npm, and the installed repository dependencies.
- A modern browser with native `<dialog>` support and a mobile emulator or a notched device for
  safe-area checks.
- Access to the development server, normally `npm run dev`.

## 2. Automated validation

From the repository root:

```bash
npm run lint
npm run format:check
npm run typecheck
npm test
npm run build
```

Expected outcomes:

| Command | Expected result |
| --- | --- |
| `npm run lint` | No errors and no warnings. |
| `npm run format:check` | No formatting differences. |
| `npm run typecheck` | No type errors under the strict project configuration. |
| `npm test` | All Vitest suites pass, coverage thresholds hold, no unexpected console output or unhandled rejections. |
| `npm run build` | Vite build, prerender, and dist checks pass. The prerendered pages contain exactly one `data-scroll-to-top` element in its hidden state. |

Targeted runs:

```bash
npx vitest run src/features/scroll-to-top
npx vitest run src/test/scroll-to-top.contract.test.ts
npx vitest run src/test/accessibility.test.tsx
```

Expected targeted results:

- Threshold behavior is hidden below one `innerHeight`, visible at or above it, and hidden again on
  return.
- A short document never becomes visible.
- Direct load below the threshold renders visible without an extra scroll.
- Resize, `pageshow`, and `popstate` re-evaluate the state.
- Smooth, reduced-motion, and fallback activation paths are covered.
- English and Spanish names are correct; an in-memory locale change updates the name without
  changing visibility or producing a duplicate.
- Hidden state is `inert`, `aria-hidden`, and `tabIndex=-1`; visible state is a single tab stop.
- Activation moves focus to the `#main-content` heading and does not move the scroll position on
  show/hide.
- The control appears once in `App` and never in a page component.
- The target-size, safe-area, and axe checks pass.

## 3. Manual browser validation

Start the development server:

```bash
npm run dev
```

Use the browser's device toolbar for the width checks and its rendering emulation for
`prefers-reduced-motion`. Load the pages directly rather than only navigating from Home.

### 3.1 Pages and locales

| Page | English URL | Spanish URL |
| --- | --- | --- |
| Home | `/` | `/es/` |
| Walday detail | `/products/walday` | `/es/products/walday` |
| Walplay detail | `/products/walplay` | `/es/products/walplay` |

The not-found page is a short-page check: `/#/does-not-exist` is not a route; use the built 404
document or the development equivalent. Confirm it never shows the control because it cannot scroll
one viewport.

### 3.2 Visibility and activation matrix

For each page and locale:

1. Load at the top. Confirm the control is not visible, cannot be reached with Tab, and is not
   announced by the screen reader.
2. Scroll down less than one viewport. Confirm it is still hidden.
3. Scroll to one viewport or more. Confirm it appears in the bottom-right and does not shift page
   content.
4. Activate it with the mouse, then with touch, then with keyboard Enter and Space. Confirm the page
   returns to its beginning with exactly one activation and the control hides.
5. Return below the threshold by scrolling partially down. Confirm it hides without a reload.
6. Focus the control with Tab, then scroll back to the top using the keyboard while it remains
   focused. Confirm focus moves to the beginning of page content and is not lost.

### 3.3 Widths and safe areas

Repeat the visible-state checks at 375, 768, 1024, 1280, and 1440 px. At each width confirm:

- The full 44 × 44 px target is inside the viewport.
- The control is clear of the bottom and right unsafe areas on a notched device.
- It does not cover the header navigation, language selector, mobile menu trigger, footer links or
  legal text, gallery controls, lightbox controls, or anchor targets.
- The single-instance rule holds at every width.

Tablet and mobile placements are Proposed, not verified reference designs. Record any overlap and
adjust within existing tokens; do not claim pixel fidelity for those widths.

### 3.4 Reduced motion

Enable `prefers-reduced-motion: reduce` in the browser or operating system, reload a long page,
scroll below the threshold, and activate the control. Confirm the page returns to the top without
smooth animation. Disable the preference and confirm the return is smooth. In both cases the control
hides and focus lands at the beginning of page content.

### 3.5 Navigation, history, and restoration

1. Open Home, then Walday, then Walplay through internal links. On each destination, confirm the
   control reflects that page's own scroll position and no stale state carries over.
2. Scroll down on one page, use browser Back, then Forward. Confirm the control matches the restored
   position.
3. Restore a page from the browser's back/forward cache by navigating away and back. Confirm the
   control re-evaluates even if no scroll event is visible.
4. Resize the window and rotate a mobile emulator. Confirm the threshold follows the new viewport
   height.

### 3.6 Overlays and existing behavior

- Open the mobile menu. Confirm the control is behind the overlay, is not reachable, and does not
  interfere with the dialog or its focus management. Close it and confirm the control matches the
  restored scroll position.
- Open an image lightbox on Walday or Walplay. Confirm the control is behind the top-layer viewer,
  gallery navigation and zoom still work, and scroll locking and restoration are unchanged.
- Use the skip link and in-page anchors. Confirm their focus behavior is unchanged.
- Switch language using the language selector. Confirm the destination page shows the translated
  accessible name.

## 4. Evidence to capture

For the implementation record, capture real browser evidence (no mockups or design references):

- Home, Walday, and Walplay, English and Spanish, with the control visible at the same scroll depth.
- Desktop (1440 and 1280), tablet (1024 and 768), and mobile (375) placements.
- Reduced-motion activation before/after, or a short recording.
- Keyboard focus on the control and the post-activation focus destination.
- Mobile menu open and lightbox open with the control behind the overlay.
- Safe-area placement on a notched device or emulator.

## 5. Completion criteria

The feature is ready for review when:

- All five canonical quality gates pass.
- Targeted feature and contract suites pass with no unexpected console output.
- The manual matrix above is complete for the three pages, both locales, and all five widths.
- Any unavoidable deviation is documented; no mockup is presented as implementation evidence.
- No new dependency, token, router, metadata, content, or unrelated change is present.
