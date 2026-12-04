# Quickstart Validation: Walday Product Detail — Production Content Update

**Feature**: `009-walday-production-content`

This guide proves the feature end to end after implementation. It references the contracts rather than duplicating their rules:

- [`contracts/walday-content.md`](./contracts/walday-content.md)
- [`contracts/gallery-lightbox-locale.md`](./contracts/gallery-lightbox-locale.md)
- [`contracts/architecture-diagram.md`](./contracts/architecture-diagram.md)
- [`contracts/publication-gating.md`](./contracts/publication-gating.md)
- [`data-model.md`](./data-model.md)

---

## 1. Prerequisites

- Node.js **26 LTS** (`.nvmrc` contains `26`).
- Dependencies installed from the committed lockfile.
- Both locale asset sets present under `public/projects/walday/{en,es}/`.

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

The feature adds these deterministic checks (names indicative; final names chosen in `tasks.md`):

| Check | Expected |
| --- | --- |
| Walday content contract | All approved sections, 8 implemented + 2 planned, 4 process stages, source-only link, no in-progress, in both locales. |
| Spanish parity | No Walday-page visible string resolves through the English fallback except approved proper nouns. |
| Locale gallery | EN uses 4 EN sources; ES uses 4 ES sources; same order; captions/alt localized. |
| Asset presence | Each approved `public/projects/walday/<locale>/<file>.png` exists; a missing file fails with its exact path. |
| Architecture diagram | 4 nodes, 3 bidirectional relationships, approved labels, text alternative, structural absence of forbidden capabilities. |
| Publication gating | Page stays unpublished/`noindex`; demo absent; Walplay not available. |
| Prerender | English and Spanish prerendered Walday documents contain locale-correct approved content and no pending marker. |
| Accessibility | Production Walday pages in both locales have no axe violations, including the open lightbox. |
| Lightbox | Full-image fit classes/structure; scroll lock/restore; index clamp; focus return; keyboard boundaries; in-memory locale change while open. |

jsdom cannot measure rendered pixel fit; browser validation remains mandatory. Scroll lock/restore tests must stub `window.scrollY` and `window.scrollTo` so the zero-warning guard is not broken by jsdom's "Not implemented" console errors.

---

## 3. Local Run

```bash
npm run dev
```

Open the Walday page:

- English: `http://localhost:5173/products/walday`
- Spanish: `http://localhost:5173/es/products/walday`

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

- [ ] All approved sections render in the preserved order.
- [ ] Exactly 8 implemented capabilities and 2 planned; no In Progress.
- [ ] Four process stages in order.
- [ ] Source link is active and points to `https://github.com/waldir04/walday`; no Live Demo.
- [ ] No pending/placeholder copy.
- [ ] Spanish page reads naturally and matches the English scope section by section.
- [ ] Brand/technology names and the repository URL are untranslated.
- [ ] Switching locale (via the language link) preserves structure and shows the matching locale.

### 4.2 Gallery and Lightbox (US3)

- [ ] English gallery shows English screenshots in order Home → Tasks → Commitments → Settings.
- [ ] Spanish gallery shows Spanish screenshots in the same order.
- [ ] Each image shows its localized caption; alt text describes the actual interface.
- [ ] Open each screenshot; the full image is visible with no crop, stretch, distortion, or internal scrolling at all five widths.
- [ ] Close: background scroll is locked while open and the prior position is restored.
- [ ] Keyboard: open, ArrowLeft/ArrowRight, previous/next, Escape; boundaries disable; focus returns to the opener.
- [ ] With the lightbox open, trigger an in-memory/programmatic locale change (test harness): the viewer stays open, the image/labels/caption/position update, and the index stays valid. A production language link navigates to the paired URL (full page load) and is not expected to preserve the open lightbox.

### 4.3 Architecture (US4)

- [ ] The diagram shows four components: React SPA, Local Storage, Express API, Open-Meteo.
- [ ] The three relationships are shown with directions and labels.
- [ ] Text alternative lists the nodes and both directions.
- [ ] No database, auth, cloud sync, remote planning persistence, server-side planning logic, or direct provider path is implied.
- [ ] Diagram remains readable at desktop and small widths.

### 4.4 Links and Publication (US5)

- [ ] Source link opens safely in a new context.
- [ ] No Live Demo link.
- [ ] No Walplay detail link presented as available.
- [ ] Page remains `noindex`; no canonical/hreflang is invented.

---

## 5. Missing-Asset Validation

The asset-presence test MUST fail when a localized file is absent and MUST name the exact path. To verify manually without committing a change:

1. Temporarily move one file, e.g. `public/projects/walday/es/tasks.png`.
2. Run `npm test -- walday` (or the final test file name).
3. Confirm the failure names `public/projects/walday/es/tasks.png`.
4. Restore the file and confirm the suite passes.

At runtime, a missing or non-renderable locale source is omitted and the adaptive composition stays valid; it never falls back to the other locale or a placeholder. A file that is recorded but fails to load keeps the existing aspect-ratio-preserving failure state.

---

## 6. Evidence to Capture

- Real browser screenshots/recordings of the English and Spanish pages at the validated widths.
- Gallery and lightbox interactions, including a tall full-page capture.
- Keyboard focus return and scroll restoration.
- The architecture diagram at desktop and small widths.
- The Spanish page showing localized content, captions, and controls.

Do not use design references, mockups, or preview assets as evidence of implemented production content. If a width or interaction cannot be checked, record it as not checked.

---

## 7. Expected Non-Results

- The page is **not** published and remains `noindex`.
- No Live Demo or Walplay-available link appears.
- No new dependency, token, route, URL pair, or prerender target appears.
- Spanish copy is present but remains subject to owner review before any publication decision.
