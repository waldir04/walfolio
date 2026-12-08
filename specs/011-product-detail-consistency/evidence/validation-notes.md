# Validation notes — spec 011

Date: 2026-12-07

## Automated checks

- `npm run test`: 92 files, 708 tests passed. No unexpected console warnings, console errors, or unhandled rejections (enforced per test by `src/test/setup.ts`).
- `npm run lint`: passed with `--max-warnings 0`.
- `npm run format:check`: passed.
- `npm run typecheck`: passed.
- `npm run build`: passed, including the post-build published-document check (8 documents, no preview output).
- Axe runs in `src/test/accessibility.test.tsx` cover both product pages in both locales, including the open Walday and Walplay lightboxes.

## Responsive validation

Checked with headless Chrome through the DevTools Protocol at 375, 768, 1024, 1280, and 1440 px, for Walday and Walplay in English and Spanish. All 20 combinations reported `scrollWidth === clientWidth` and no element extending beyond the viewport.

Screenshots under `specs/011-product-detail-consistency/evidence/` are real captures from `npm run dev`; the `-375-full` and `-1440-full` files are full-page captures, while the other width files are viewport captures.

## Checked in this environment

- Link cards expose one native link, a composed accessible name, and an `aria-describedby` description in both locales.
- Zoom controls are native buttons; zoom levels cycle 1/2/3 and reset on image change and reopen.
- Background scroll is locked while the lightbox is open and restored on close, with focus returned to the opener.
- Ecosystem and process copy retain their paragraph breaks.
- Card grid reflows without horizontal overflow at all listed widths.

## Not manually checked

The following assistive-technology and manual interaction combinations were not exercised in this environment and must not be treated as verified:

- Screen-reader announcement of card names/descriptions on VoiceOver, NVDA, or TalkBack.
- Real touch pinch/zoom gestures and touch-target feel on a physical device.
- Reduced-motion preference rendering.
- 200% text-only zoom and viewport-resize/device-rotation with the lightbox open.
- Physical keyboard-only traversal on macOS/Windows with a real browser chrome.

No claim of WCAG conformance or pixel fidelity for Proposed responsive layouts is made from these checks.
