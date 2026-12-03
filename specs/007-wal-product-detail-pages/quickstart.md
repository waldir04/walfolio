# Quickstart Validation: Wal Product Detail Pages

**Feature**: `specs/007-wal-product-detail-pages/` | **Date**: 2026-12-03

This guide validates the feature end to end. It contains no implementation code. Entities,
validation rules, and interface contracts belong in `data-model.md` and `contracts/`.

## Prerequisites

- Node.js 26 LTS (`.nvmrc` contains `26`).
- Dependencies installed with the committed lockfile.
- No backend, CMS, account, or external service is required.
- Final product copy, screenshots, Spanish copy, links, status, and base URL are **not** required
  for preview validation. They are required before publication.

## Commands

Run from the repository root:

```bash
npm run lint
npm run format:check
npm run typecheck
npm run test
npm run build
```

Expected: all five gates pass with zero warnings, no unexpected console output, and no unhandled
rejections. If a script is unavailable, report it as unavailable rather than as passed.

After `npm run build`, run the post-build output check (T055) and confirm `dist/` contains no
preview documents or preview-named assets. The check must fail clearly if `dist/` is absent rather
than silently skip.

Start the development server:

```bash
npm run dev
```

Vite prints the local URL (for example `http://localhost:5173`). Use that origin for the journeys
below.

## Automated validation map

| Area | Expected coverage |
| --- | --- |
| Production routes | English and `/es/` documents, entry mapping, direct URL/reload contract, prerendered content, `noindex` |
| Preview routes | English and `/es/` preview documents, entry mapping, exclusion from Vite production inputs |
| Home integration | Production cards remain non-link/`aria-disabled`; preview cards link to preview details |
| Page template | Region order/presence, heading levels, production omission, preview completeness |
| Content honesty | Pending records omitted in production; preview sections marked provisional; distinct products |
| Gallery | Primary/secondary/sequence shapes, adaptive layout, image dimensions, lazy loading, responsive sources |
| Lightbox | Open, accessible name, previous/next, Escape, focus containment, focus return |
| Links | Independent GitHub/live enablement, hidden unavailable links, no placeholder destinations |
| i18n | English/Spanish URLs, content, controls, descriptions, metadata, language links |
| Bilingual routing | URL determines locale; no auto-redirect; language links preserve fragments; `hreflang` reciprocity |
| Preview isolation | No preview imports/assets/content in production graph, rendered output, or `dist/` output |
| Accessibility | axe checks for the English/Spanish production and preview pages and the open lightbox |
| Responsive | Structural width contracts at 375/768/1024/1280/1440; manual overflow verification |

## Manual journey 1 — Development Review Mode

1. Open `/preview.html`.
2. Confirm the persistent preview banner appears.
3. Activate the Walday card. Confirm `/preview/products/walday/` opens.
4. Confirm every planned Walday section renders with provisional English content and a
   representative status marked review-only.
5. Use sibling navigation to Walplay. Confirm Walplay renders distinct content and a different
   gallery composition.
6. Use the back link. Confirm `/preview.html#ecosystem` is reached.
7. Follow the language link on Home to `/es/preview.html`, then open the Spanish Walday and Walplay
   previews. Confirm all preview content, labels, captions, accessibility text, and metadata are
   Spanish for the `/es/` URLs.
8. Reload each English and Spanish preview detail location directly. Confirm the same page renders.
9. Use browser Back and Forward across Home, Walday, Walplay, and their English/Spanish
   counterparts. Confirm no broken or mismatched page.

## Manual journey 2 — Production routes

1. Open `/products/walday` and `/products/walplay` directly.
2. Confirm the shared header/footer, one H1 with the product name, correct heading order, and no
   preview banner/markers/assets.
3. With current pending content, confirm unsupported sections are omitted (no empty headings,
   gaps, placeholders, or disabled controls).
4. Reload both pages. Confirm the correct page renders.
5. Confirm `/products/unknown` reaches the not-found experience with a route back to Walfolio.
6. Confirm production Home cards remain non-link, `aria-disabled` actions while products are
   unpublished, and the project action never points to an external application.

## Manual journey 3 — Gallery and lightbox

Repeat for each product and, when assets are available, each locale:

1. Confirm the primary screenshot is prominent and described.
2. Confirm independent secondary screens form a readable grid, not a forced carousel.
3. Confirm a related sequence is labeled and its previous/next controls are keyboard operable.
4. Open the primary and several secondary images. Confirm the enlarged viewer opens with a visible
   accessible name, visible controls, and the selected image's description.
5. Navigate previous/next with pointer and keyboard. Confirm the image and announcement change and
   first/last boundaries are predictable.
6. Press Escape. Confirm the viewer closes and focus returns to the triggering control.
7. While open, resize the viewport and rotate/emulate a mobile device. Confirm the viewer remains
   usable.
8. Enable reduced motion. Confirm opening, closing, and changing image require no essential motion.
9. Simulate a failed image request. Confirm the frame stays stable and no substitute image appears.

Keyboard-only:
- Tab through every gallery control, open the viewer, navigate, close, and confirm focus returns to
  the opener.

## Manual journey 4 — Language and metadata

1. Open `/` and confirm English; follow the language link and confirm `/es/` renders Spanish.
2. Navigate `/es/` → `/es/products/walday` → `/es/products/walplay` → `/es/` and reload at each
   step. Confirm Spanish persists because the URL is Spanish, not because of storage.
3. On each English and Spanish detail page confirm `document.documentElement.lang` matches the URL,
   the title/description and `og:*`/share metadata match the URL locale, and no tags leak from the
   other locale.
4. Follow the language link on each page. Confirm it reaches the paired URL and preserves the
   in-page fragment.
5. Confirm unfinished pages remain `noindex` with no fabricated description; no canonical,
   `hreflang`, or placeholder domain is emitted while no approved base URL exists.
6. With a test approved base URL, confirm each URL emits one self-canonical and reciprocal
   `hreflang` links for `en`, `es`, and `x-default` (English). Do not ship a placeholder domain.
7. Confirm no automatic redirect occurs based on browser language or stored preference.
8. Trigger any available redirect or fallback (trailing slash, legacy path, unknown `/es/` path):
   confirm a Spanish URL only redirects to another `/es/` URL and an English URL only to English.
   A redirect must never change the language because of storage or browser language.

## Manual journey 5 — Responsive and accessibility

Test the English and `/es/` production pages and the English and `/es/` preview pages at:

| Width | Expected |
| --- | --- |
| 375 px | Single readable column; no clipping, overlap, or horizontal scrolling |
| 768 px | Readable measures; splits stack when text measure cannot hold |
| 1024 px | Composition remains reviewable; gallery/grid readable |
| 1280 px | Desktop composition holds |
| 1440 px | Desktop reference rhythm; no horizontal overflow |

Also check:
- 200 % text zoom and a narrow reflowed viewport.
- Spanish text expansion in headings, status labels, buttons, captions, and gallery controls.
- Keyboard-only navigation with visible focus and no trap.
- Screen-reader names for gallery/lightbox controls and status/state/link-kind text that is not
  conveyed by color alone.
- Automated axe runs for both pages and the open lightbox with no serious or critical violations.

## Evidence capture

Capture real evidence from the running implementation, at the supported widths, for:

- English and `/es/` Walday and Walplay production pages.
- English and `/es/` Walday and Walplay preview pages at desktop, tablet, and mobile.
- Home ecosystem cards in production (pending) and preview (linked).
- Gallery grid, sequence/carousel, and open lightbox with visible controls.
- Focus return after lightbox close (recording or annotated screenshots).

Do not use design references, mockups, or fabricated captures as evidence of implemented
functionality. If final assets are unavailable, state that preview placeholders were captured and
identify what remains to be captured with real screenshots.

## Known validation limitation

The existing Vitest/jsdom stack has no layout engine, so it cannot measure real horizontal
overflow. Automated responsive tests cover structural invariants; the five-width overflow and
visual checks above are mandatory manual evidence. Adding a browser test runner would require a
separate dependency/CI decision (DEF-19) and is not part of this feature.

## Publication gate

This feature is reviewable without final content. Publication additionally requires owner approval
of: per-product content and evidence, availability state, at least one real approved screenshot and
description, final English/Spanish copy and metadata, explicit GitHub/live links, an approved base
URL, and owner sign-off. OI-16 is already resolved (approved Proposed composition).
