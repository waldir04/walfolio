# Quickstart Validation Guide: Product Detail Consistency and Polish

**Feature**: `specs/011-product-detail-consistency`  
**Purpose**: Prove the four deltas end-to-end in both locales without duplicating implementation
details. Behavior contracts are in [`contracts/`](./contracts/), and the data model is in
[`data-model.md`](./data-model.md).

## Prerequisites

- Node.js 26 LTS, matching `.nvmrc`.
- Dependencies installed with `npm ci`.
- A clean working tree or a deliberate set of changes for this feature.
- A browser with touch emulation for mobile checks and a screen reader for manual naming checks.

## Automated validation

Run the canonical script contract from the repository root:

```bash
npm run lint
npm run format:check
npm run typecheck
npm run test
npm run build
```

Expected outcomes:

- All five commands pass with no unexpected warnings.
- Vitest reports no unhandled rejections.
- Card, ecosystem, process, and zoom contract tests pass in English and Spanish.
- Existing Walplay gallery/Masonry and publication tests still pass.
- `build` completes prerendering and `scripts/check-dist.mjs` succeeds.

If a script is unavailable or fails, record the real result and do not claim it passed.

## Run the implementation

```bash
npm run dev
```

Open:

- `/products/walday`
- `/es/products/walday`
- `/products/walplay`
- `/es/products/walplay`

The development review routes under `/preview.html` and `/es/preview.html` may also be inspected
for the non-link example card, but they are not proof of production publication.

## Scenario 1 — Project Links cards

For each product page and locale:

1. Reach the Project Links section.
2. Confirm the H2 heading and section position are unchanged.
3. Confirm one GitHub card with a GitHub mark, the visible label "GitHub", the approved description,
   a visible external-link indicator, and no visible "Source code"/"Live product" kind label inside
   the card.
4. Confirm the card is one link with no nested interactive control.
5. Hover, focus, and activate with the keyboard.
6. Confirm the repository opens in a new tab and the opener cannot access the page.
7. Tab through the page and confirm visible focus and logical order.
8. Confirm no Live Demo card, disabled card, or placeholder exists.
9. In Spanish, confirm the label, description, and new-context announcement are Spanish while
   "GitHub" remains untranslated.
10. Narrow the viewport through 375, 768, 1024, 1280, and 1440 px and confirm the description wraps
    without truncation, clipping, overlap, or horizontal overflow.

Contract: [`contracts/project-link-card.contract.md`](./contracts/project-link-card.contract.md).

## Scenario 2 — Walday zoom parity

1. Open each of the four Walday screenshots.
2. Confirm the viewer opens as a modal dialog with a visible position and named controls.
3. Use the enlarge control and confirm 100%, 200%, and 300% levels.
4. Confirm aspect ratio is preserved with no distortion or cropping.
5. At 300%, scroll the image region horizontally and vertically; confirm every part is reachable.
6. Use return-to-fit and confirm the width-fitted view.
7. Navigate to another screenshot and confirm zoom resets to fit.
8. Scroll a long capture inside the viewer and confirm the page behind does not move.
9. Close with Escape, the close control, and browser dialog dismissal; confirm focus returns to the
   opener and the saved background scroll position is restored.
10. Repeat at 375, 768, 1024, 1280, and 1440 px, including touch emulation.
11. Repeat on Walplay and confirm its viewer is unchanged.
12. Enable reduced motion and confirm no functional behavior is removed.

Contract: [`contracts/lightbox-zoom.contract.md`](./contracts/lightbox-zoom.contract.md).

## Scenario 3 — Explore Wal Ecosystem

1. Open both pages in both locales.
2. Confirm the region appears after Project Links and before the footer, matching the order on
   Walplay.
3. Confirm the heading and structure match between pages.
4. Confirm Walday copy names Walday, Walplay, and Walfolio correctly.
5. Confirm Walplay copy is unchanged.
6. Confirm no link points to the current project.
7. Confirm no link points to an unpublished project.
8. Confirm the region still renders explanatory copy in the current copy-only state.
9. Confirm paragraph breaks are preserved at all five widths.
10. Confirm every Spanish sentence is Spanish and equivalent in meaning.

Contract: [`contracts/ecosystem-process.contract.md`](./contracts/ecosystem-process.contract.md).

## Scenario 4 — Process introduction

1. Open both pages in both locales.
2. Confirm the introduction appears before the first numbered stage.
3. Confirm Walday's English and Spanish introductions match spec §8.2 and render as three
   paragraphs.
4. Confirm Walplay's introduction and all four stages are unchanged as copy strings; paragraph
   markup may be normalized by the shared renderer.
5. Confirm stage titles, bodies, order, and count are unchanged on both pages.
6. Confirm paragraph breaks survive at all five widths.
7. Confirm no stage copy, metric, date, or claim was added.

Contract: [`contracts/ecosystem-process.contract.md`](./contracts/ecosystem-process.contract.md).

## Scenario 5 — Regression guard

1. Confirm both products remain `unpublished` and `noindex`.
2. Confirm no canonical, `hreflang`, share metadata, route, or prerender output changed.
3. Confirm Walplay's gallery order, captions, primary/secondary roles, and Masonry layout are
   unchanged.
4. Confirm neither product's screenshots, capabilities, technical content, architecture, or
   process stages changed.
5. Confirm no dependency, backend, authentication, analytics, CMS, or external service was added.
6. Confirm the Home page and Walfolio case study are untouched.
7. Confirm no new design token or arbitrary visual value was introduced.

Contract: [`contracts/product-detail-content.contract.md`](./contracts/product-detail-content.contract.md).

## Evidence requirements

- Capture real screenshots or recordings from the running implementation, never design references
  or mockups.
- Capture both locales and all five supported widths for the four deltas.
- Capture the card focus state, the open zoom viewer at each level, the ecosystem region, and the
  process introduction.
- Identify any width, browser, or assistive-technology combination that could not be checked and
  report it as not checked, not passed.
- Automated axe results do not establish WCAG 2.2 AA conformance and must not be reported as a
  public conformance claim.
