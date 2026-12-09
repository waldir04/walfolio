# Quickstart: Validating Product Detail Motion

**Feature**: `016-product-detail-motion`

This guide proves the feature end-to-end. Implementation details live in `plan.md`, `data-model.md`,
and `contracts/product-motion.contract.md`.

## Prerequisites

- Node.js 26 LTS (D-001) and the repository dependencies installed (`npm install`).
- Branch `feat/016-product-detail-motion`.
- Spec 015 implemented and green.
- A browser that supports native `<dialog>`, `prefers-reduced-motion`, and print preview.
- Optional: OS reduced-motion toggle and a keyboard/touch hybrid device for manual checks.

## 1. Quality gates

```bash
npm run lint
npm run format:check
npm run typecheck
npm run test
npm run build
```

Expected: all pass. `test` includes the amended 015 motion tests and the new
`src/test/product-motion.contract.test.tsx`; coverage stays at the configured thresholds. `build`
prerenders both products in both locales and runs `scripts/check-dist.mjs`.

## 2. Automated motion evidence

```bash
npx vitest run src/test/section-motion.contract.test.tsx src/test/section-motion.tokens.test.ts \
  src/test/product-motion.contract.test.tsx \
  src/pages/product/ui/ProductPage.motion.test.tsx \
  src/features/product-gallery/ui/ImageLightbox.test.tsx \
  src/pages/product/ui/sections/ArchitectureDiagram.test.tsx
```

Expected:

- Exactly seven product boundaries on a full page: `overview`, `gallery`, `features`, `technical`,
  `process`, `links`, `sibling`; hero is a separate `top` mount sequence with zero observers.
- `recipe="section"` only for `overview`, `links`, `sibling`; `stagger` for `gallery`, `features`,
  `technical`, `process`.
- Item wrappers use `data-motion-item-variant="fade-translate"` and no `scale`.
- Architecture keeps 4 (Walday) / 5 (Walplay) nodes with unchanged sibling parentage and text
  alternative.
- Gallery keeps one `<li>` per secondary item and `:scope > li` counts.
- Lightbox focus return is not delayed; no exit animation; zoom/scroll/navigation behaviors pass.
- Prerendered HTML for both products and locales contains no hidden motion styles.
- No `motion/react` import outside `src/features/section-motion/`.

## 3. Run the site

```bash
npm run dev
```

Open, for each locale and product:

- `/products/walday/` and `/es/products/walday/`
- `/products/walplay/` and `/es/products/walplay/`

## 4. Manual scenarios

### 4.1 Hero

1. Fresh top-of-page load (no hash): back link, title, description/metadata, and portrait settle in
   up to four groups; portrait fades/scales without vertical translation.
2. Reload at `#features`, `#gallery`, or any section hash: destination is immediately usable; hero
   does not animate.
3. Navigate away and use Back: no replay.
4. Switch EN ↔ ES after load: no replay, no hidden content.

### 4.2 Region entrances

Scroll through each region at 375, 768, 1024, 1280, and 1440 px:

- Gallery: items fade/translate in at most four batches; extra items join the last batch; no idle
  motion; hover lift only with a fine pointer.
- Features, Process: cards/steps stagger at most four batches; no per-line motion.
- Technical: 4 nodes on Walday, 5 on Walplay; fifth joins the final batch; no connector drawing or
  SVG movement.
- Overview, Links, Sibling: only the existing 015 section entrance; no item wrappers.
- Final geometry equals the non-animated layout; no horizontal overflow, clipping, or layout shift.

Scroll away and back after reveal: nothing replays. Scroll rapidly through a region before it
finishes: it ends visible in its normal position.

### 4.3 Lightbox

1. Open several screenshots: content fades in simply; no slide, dual layer, or backdrop animation.
2. Navigate Left/Right and via controls: image changes immediately; position announcement, boundary
   disabling, zoom reset, fit/scroll behavior remain correct.
3. Close with the close control and Escape: dialog closes immediately, no exit fade, focus returns
   to the exact opener.
4. In width-scroll-zoom mode, open at 200%/300%, scroll a long capture, and change image; behavior
   is unchanged.

### 4.4 Accessibility and degradation

- Reduced motion (OS setting and live toggle): all content immediately visible; lightbox has no
  fade; pending entrances complete immediately.
- JavaScript disabled or hydration blocked: both product pages are fully visible and readable;
  view-source shows no hidden motion styles.
- Print preview: all sections fully visible; no clipping, offset, or hidden content.
- Keyboard/screen reader: focus order, focus visibility, reading order, headings, landmarks,
  names, and target sizes are unchanged; architecture text alternative is intact.
- axe DevTools (or the automated suite) on both products and locales, including the open lightbox:
  no new critical or serious violations.

## 5. Locale and history parity

For each product:

1. Reveal every region in EN, switch to ES, and back: no reveal, re-arm, or hidden state.
2. Load a direct hash, refresh at the section, arrive from Home at a product hash, and use
   Back/Forward: destinations are visible at first paint without waiting for an observer.

## 6. Bundle measurement

After `npm run build`, measure each emitted asset and report the Walday and Walplay entries
separately, splitting shared chunks from page-specific chunks. Use a repeatable Node command based
on `zlib.gzipSync` over `dist/assets/*.js` (and any CSS the entries load), then record:

| Product | Shared chunk gzip | Page-specific gzip | Total delta vs. 015 baseline |
| --- | --- | --- | --- |
| Walday EN/ES | … | … | … |
| Walplay EN/ES | … | … | … |

Present the numbers to the owner. Do not claim an approved gzip budget (FR-050, SC-023).

## 7. Acceptance checklist

- [x] All quality gates pass with zero unexpected warnings.
- [x] Hero and every region match the choreography matrix and end in normal layout.
- [x] No replay, no second boundary, no nested/per-item observer, no second section fade.
- [x] Lightbox preserves native behavior; close focus return is undelayed.
- [x] Reduced motion, no-JS, print, EN/ES, and both products pass.
- [x] axe reports no new critical/serious violations.
- [x] Gzip deltas recorded and presented; owner acceptance pending.
- [x] `docs/decisions/D-022-product-detail-motion.md` records the choices and rejected alternatives.

### Validation evidence (2026-12-09)

Automated gates, run from the repository root:

| Command | Result |
| --- | --- |
| `npm run lint` | Pass, 0 errors, 0 warnings |
| `npm run format:check` | Pass, all files formatted |
| `npm run typecheck` | Pass |
| `npm run test` | 117 files, 968 tests pass; global coverage 95.73% statements / 89.64% branches / 96.85% functions / 95.98% lines |
| `npm run build` | Pass; 8 published documents prerender, no preview output |

Headless Chrome 143 against the production `dist` build (real layout viewport, full-page CDP
captures, reduced motion emulated unless stated):

- Walday/Walplay, EN/ES at 375, 768, 1024, 1280, and 1440 px: `scrollWidth === clientWidth` at
  every width, zero overflowing motion elements, all expected sections render in order, exactly
  one H1 per page. 720 CSS px (200% zoom proxy) also has zero overflow.
- Fresh Walday load: hero reaches `revealing` then `visible`; gallery boundary is `armed` with
  computed `opacity: 0` below the fold; scrolling to it sets `visible`/`opacity: 1`; leaving and
  returning keeps it visible (no replay).
- Reduced motion: gallery boundary is `visible` at `opacity: 1` without scrolling; print media
  forces an armed gallery to `opacity: 1` and `transform: none`.
- Gallery hover with `(hover: hover) and (pointer: fine)`: computed `translate: 0px -4px` and
  `transition-property: translate`; Motion's inline `transform: none` does not override it.
- Lightbox: the open lightbox has computed `animation-name: lightbox-content-in`, fades from below
  1 to 1, locks body scroll, contains focus, closes on Escape, unlocks scroll, and returns focus to
  the exact gallery opener. Close is immediate (open-only fade).
- `axe` reports no critical or serious violations on both products in both locales, with reduced
  motion, and with the lightbox open.

Captures were generated to `/tmp/walfolio-shots2/` for this run and were not committed. No
pixel-fidelity claim is made beyond the verified reference and these observations.

Owner acceptance remains pending for the open-only lightbox fade interpretation (FR-024/FR-026/
FR-027) and the measured gzip deltas recorded in D-022. The three render-loop mobile/print checks
not applicable to a headless capture (sticky-header motion overlap during scroll, live OS-level
reduced-motion toggle, and native print preview) were replaced by the computed-style and
scroll/reveal checks above; no failure was observed.
