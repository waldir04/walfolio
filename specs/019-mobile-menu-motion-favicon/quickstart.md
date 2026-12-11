# Quickstart Validation: Mobile Menu Motion and Wal-Brand Favicon

Validation guide for the implemented feature. It references the contracts and data model instead of
duplicating them. Run every command from the repository root.

## Prerequisites

- Node.js 26 LTS (`.nvmrc`) and installed dependencies.
- Playwright or a browser with device emulation for the mobile/tablet widths.
- `public/logo.svg` present (owner-supplied canonical mark).
- No new dependency is required; `npm install` is unchanged.

## Automated checks

```bash
npm run lint
npm run format:check
npm run typecheck
npm run test
npm run build
```

Expected outcomes:

- All checks pass with no unexpected warnings or unhandled rejections.
- `npm run test` covers the menu model/UI contracts and the favicon/document contracts.
- `npm run build` completes prerendering and the post-build check, including `dist/logo.svg` and the
  head tags on every published document.

## Run and validate the menu

```bash
npm run dev
```

Open `http://localhost:5173/` at the mobile width (390 px), the tablet width (768 px), and the
desktop reference width (1440 px).

### US1 — Mobile menu motion (P1)

1. At 390 px, activate the menu trigger.
   - Expected: the backdrop, panel, destinations, and contact action enter in the approved order
     using only opacity/transform; no layout shift or horizontal scrollbar appears.
   - Tap or keyboard-activate a destination immediately; it must respond without waiting for the
     entrance to finish.
2. Open, then close with the X control. Escape. Select a destination. Each path must run the same
   reverse exit, dismiss only after it completes, and apply the correct focus target from the
   [menu dialog contract](./contracts/menu-dialog.contract.md).
3. Open, request close before the entrance finishes, then request close again. The menu settles to
   `closed` with no stuck-open, invisible, or partially mounted state.
4. Repeat at 768 px and with an internally scrolling short viewport; content must not clip or
   overflow horizontally.
5. Switch the viewport from mobile to 1440 px while the menu is open. The menu exits and focus moves
   to the desktop navigation; no modal or trapped focus remains.
6. Confirm no entrance animation occurs on first page load or before the first open.

### Reduced motion and print

- Enable the OS/browser reduced-motion preference and repeat open/close by every path: state changes
  immediately, no animation, no delayed close.
- Print preview while the menu is open: no animated transform/opacity remains and no close is
  delayed.

### US2 — Favicon (P2)

1. At `/`, `/es/`, `/products/walday`, `/es/products/walday`, `/products/walplay`,
   `/es/products/walplay`, and the 404 pages, inspect the tab icon and theme color.
   - Expected: the Wal mark from `public/logo.svg` and `#0B1215` theme color on every document.
2. Confirm no failed `/logo.svg` request in the network panel, including from `/es/` and nested
   product URLs.
3. Confirm the 404 documents remain `noindex` and still show the favicon.
4. Confirm no apple-touch, mask, manifest, or raster icon request exists.

### US3 — Desktop hover/focus (P3)

1. At 1440 px, hover desktop navigation links: the approved 4 px lift (transform only) is visible and
   subtle; surrounding layout does not move.
2. Tab through the navigation: the focus-visible outline remains visible and no layout shift occurs.
3. With reduced motion or a touch-only device, the lift is suppressed.
4. If review cannot accept the lift within the approved tokens/reference, the links remain unchanged
   and the omission is recorded.

## Bundle delta

Compare `dist/` (or the Vite build report) before and after the feature. The expected delta is only
the new menu model/UI code and static head tags; the `motion` runtime is already loaded. Report the
measured delta (SC-006).

## Evidence

- Capture screenshots or a short recording from the running implementation for the open entrance,
  one close path, reduced motion, 390/768/1440 px, and the browser tab icon in both locales.
- Do not present design references, mockups, or preview shells as evidence of implemented
  functionality.
- Manual keyboard and focus verification is required; automated axe checks do not replace it.
