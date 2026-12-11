# Quickstart Validation: Walplay Product Detail — Approved Content, Gallery, and Lightbox

**Feature**: `010-walplay-detail-content`

This guide proves the feature end to end after implementation. It references the contracts instead of duplicating their rules:

- [`contracts/walplay-content.md`](./contracts/walplay-content.md)
- [`contracts/gallery-lightbox.md`](./contracts/gallery-lightbox.md)
- [`contracts/architecture-diagram.md`](./contracts/architecture-diagram.md)
- [`contracts/publication-links-ecosystem.md`](./contracts/publication-links-ecosystem.md)
- [`data-model.md`](./data-model.md)

---

## 1. Prerequisites

- Node.js **26 LTS** (`.nvmrc` contains `26`).
- Dependencies installed from the committed lockfile.
- Both locale assets present under `public/projects/walplay/{en,es}/`:
  `home.png`, `browse.png`, `search.png`, `saved.png`, `settings.png`, `details.png`, `details_trailer.png`.

```bash
node --version        # v26.x
npm ci
```

---

## 2. Automated Gates

Run the canonical script contract from the repository root:

```bash
npm run lint
npm run format:check
npm run typecheck
npm test
npm run build
```

Expected: every command exits 0 with no unexpected warnings, failures, or unhandled rejections. Coverage thresholds remain the existing 80% global target.

The feature adds or extends these deterministic checks (names indicative; final names chosen in `tasks.md`):

| Check | Expected |
| --- | --- |
| Walplay content | Ten sections in eight regions; 12 implemented + 2 planned + 1 exploration; exactly three public status labels; process introduction + 4 stages; source-only link; ecosystem copy. |
| Spanish parity | No visible Walplay-page string resolves through English fallback except approved proper nouns and the repository URL. |
| Locale gallery | EN uses 7 EN sources; ES uses 7 ES sources; same order; `home` primary/eager; the rest lazy; localized captions and alt; six supporting images use Masonry, Walday keeps the grid. |
| Asset presence | All 14 PNGs exist with the measured dimensions; a missing file fails naming its exact `public/...` path. |
| Architecture | 5 nodes, 4 relationships, approved directions/labels, full text alternative, no forbidden implication. |
| Links/publication | Source link only; no demo; ecosystem copy without a sibling link; unpublished/`noindex`; no canonical/`hreflang`. |
| Prerender | English and Spanish prerendered Walplay documents contain locale-correct content and no pending marker. |
| Accessibility | Production Walplay pages in both locales have no axe violations, including the open lightbox. |
| Lightbox mode | Walplay width-fit/scroll/zoom structure, zoom cycling and reset, focusable scroll region, scroll lock/restore, focus return. |
| Walday regression | Four images, `'fit'` mode, no internal scroll, no zoom controls; existing tests unchanged. |

jsdom cannot measure rendered pixel fit; browser validation remains mandatory. Scroll lock/restore tests must stub `window.scrollY` and `window.scrollTo` so the zero-warning guard is not broken by jsdom's “Not implemented” console errors.

---

## 3. Local Run

```bash
npm run dev
```

Open the Walplay page:

- English: `http://localhost:5173/products/walplay`
- Spanish: `http://localhost:5173/es/products/walplay`

Optional production-like check:

```bash
npm run build
npm run preview
```

---

## 4. Manual Validation Matrix

Validate **both locales** at **every documented width**:

| Width | Height |
| --- | --- |
| 375 | 667 |
| 768 | 900 |
| 1024 | 900 |
| 1280 | 900 |
| 1440 | 900 |

### 4.1 Content (US1 / US2)

- [ ] All ten approved sections render in the preserved eight-region order.
- [ ] The introduction contains the approved H1, subtitle, body, The Challenge, and Who It's For.
- [ ] Exactly 12 implemented, 2 planned, and 1 future-exploration capability appear; exactly three public status groups.
- [ ] Streaming Availability, Promotional Trailers, and Discovery Recommendations appear under Implemented and are not labelled disabled by default.
- [ ] Planned and exploration items do not read as available and carry the approved qualifiers.
- [ ] All Implemented features are documented as part of the intended production release, with release checks and blockers reported.
- [ ] The technical narrative, stack, persistence, and boundaries match the approved content.
- [ ] The process introduction and four stages appear in order.
- [ ] Source link points to `https://github.com/waldir04/walplay`; no Live Demo.
- [ ] The ecosystem copy renders without a Walday detail link.
- [ ] No pending or placeholder copy.
- [ ] Spanish reads naturally and matches the English scope section by section; brand/technology names and the URL remain untranslated.
- [ ] Switching locale via the language link preserves structure and shows matching content.

### 4.2 Gallery (US3)

- [ ] English gallery shows seven English screenshots in order: Home, Browse, Search, Saved, Settings, Details, Details Trailer.
- [ ] Spanish gallery shows the same seven filenames from the Spanish directory.
- [ ] `home` is the primary image; the other six are supporting.
- [ ] The six supporting screenshots use Masonry: 1 column on mobile, 2 on tablet, 3 on desktop; natural ratios; preserved order/captions; no crop, stretch, or equal-height forcing; no horizontal overflow or unexpected overlap.
- [ ] Walday keeps its existing grid; no Masonry is applied to Walday.
- [ ] Each image shows its localized caption; alt text describes the actual interface.
- [ ] No image is stretched, cropped, or distorted.
- [ ] The primary image loads eagerly; supporting images load lazily.
- [ ] Switching locale updates every source, caption, alt, and lightbox source.

### 4.3 Lightbox — long and viewport screenshots (US4)

- [ ] Open `browse.png` or `details.png`: the image opens centered at width-fit and is legible.
- [ ] Scroll vertically: the image scrolls inside the lightbox while the background page stays locked.
- [ ] Open `settings.png` and `details_trailer.png`: each displays completely when it fits, without unnecessary vertical scrolling.
- [ ] Enlarge: 100% → 200% → 300%; the image preserves aspect ratio and scrolls in both axes.
- [ ] The enlarge control is disabled at 300%.
- [ ] Return-to-fit restores 100%.
- [ ] Navigate to another image while zoomed: the new image opens at 100%.
- [ ] Close: the previous page scroll position is restored and focus returns to the trigger.
- [ ] Keyboard: Left/Right navigates; Up/Down, Page Up/Page Down, Home, and End scroll the focused image region; close is operable; the position indicator is accurate.
- [ ] The viewer stays contained and usable when the viewport is resized or rotated.

### 4.4 Architecture (US6)

- [ ] Exactly five components render: Frontend React SPA, Local Storage, Backend Express API, TMDB, YouTube promotional video integration.
- [ ] Frontend ↔ Local Storage, Frontend ↔ Express API, Express API ↔ TMDB, and Frontend → YouTube render with the approved directions and labels.
- [ ] The text alternative lists the nodes and both directions where applicable.
- [ ] No database, authentication, account sessions, server-side collections, cloud sync, direct credentialed frontend TMDB access, in-app playback, or Live TV is implied.
- [ ] The diagram remains readable at desktop and small widths.

### 4.5 Walday regression (US5 / preservation)

- [ ] Walday still renders its four approved screenshots in the same order and its existing grid composition.
- [ ] Walday's lightbox still fits the complete image with no internal scroll and no zoom controls.
- [ ] Walday content, capability groups, architecture, and links are unchanged.

---

## 5. Missing-Asset Validation

The asset-presence test MUST fail when a localized file is absent and MUST name the exact path. To verify manually without committing a change:

1. Temporarily move one file, e.g. `public/projects/walplay/es/saved.png`.
2. Run `npm test -- walplay` (or the final test file name).
3. Confirm the failure names `public/projects/walplay/es/saved.png`.
4. Restore the file and confirm the suite passes.

At runtime, a missing or non-renderable locale source is omitted and the composition stays valid; it never falls back to the other locale or a placeholder.

---

## 6. Evidence to Capture

- Real browser screenshots/recordings of the English and Spanish Walplay pages at the validated widths.
- The seven-image gallery in both locales, including the Masonry supporting composition at desktop, tablet, and mobile widths.
- A long full-page capture at width-fit, scrolled inside the lightbox, at 200% and 300%, and after return-to-fit.
- The short full-page `settings.png` and the viewport-sized `details_trailer.png` displayed completely.
- Keyboard focus return and scroll restoration.
- The five-component architecture at desktop and small widths.
- The Spanish page showing localized content, captions, controls, and the three localized status labels.

Do not use design references, mockups, or preview assets as evidence of implemented production content. If a width or interaction cannot be checked, record it as not checked.

---

## 7. Expected Non-Results

- Walplay remains **unpublished** and `noindex`; no canonical or `hreflang` is emitted.
- No Live Demo link or Walday detail link appears.
- No feature flag, Walplay application behaviour, dependency, token, route, URL pair, or prerender target changes.
- The structured availability status remains unassigned (OD-04 / DEF-10).
- Provider/legal review, manual accessibility review, deployment, and final bilingual implementation validation remain pending.
