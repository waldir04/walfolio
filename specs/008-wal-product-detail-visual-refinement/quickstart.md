# Quickstart: Wal Product Detail Visual Refinement

**Feature**: `specs/008-wal-product-detail-visual-refinement/` | **Date**: 2026-12-04

This guide validates the refined presentation after implementation. It does not contain implementation code or product content.

## Prerequisites

- Node.js 26 LTS (`.nvmrc` pin `26`)
- Dependencies installed
- The current feature branch checked out
- Real browser available for layout, focus, touch, and reduced-motion checks
- Screenshot capture tooling for visual evidence

```sh
npm install
npm run dev
```

## Routes

### Preview — complete review surface

- `/preview/products/walday/`
- `/preview/products/walplay/`
- `/es/preview/products/walday/`
- `/es/preview/products/walplay/`

### Production documents

- `/products/walday`
- `/products/walplay`
- `/es/products/walday`
- `/es/products/walplay`

Both products remain unpublished and `noindex` until the owner approves real content and publication. Production documents may legitimately omit refined regions while content is pending; the preview is the complete composition.

## Automated validation

```sh
npm run lint
npm run format:check
npm run typecheck
npm run test
npm run build
```

Expected: all canonical gates pass with zero warnings, no unexpected console output, and no unhandled rejections. Coverage thresholds are unchanged.

Targeted test areas during development:

```sh
npx vitest run src/features/product-gallery
npx vitest run src/pages/product
npx vitest run src/preview
```

## Scenario 1 — Editorial introduction

1. Open each preview in English and Spanish.
2. Verify one H1 with the product name.
3. Verify the main description is the most prominent prose block.
4. Verify The Challenge is a distinct secondary block.
5. Verify Who It's For appears only when provisional/approved audience content exists.
6. Verify no empty heading or gap if audience content is absent (use a production fixture or pending record).
7. Verify the back link has a left-arrow icon, visible text, and "Volver al ecosistema Wal" in Spanish.

Expected: a clear three-block editorial hierarchy without cards; no Challenge duplication in Technical Implementation.

## Scenario 2 — Overview

1. Inspect the Overview region in both products and locales.
2. Confirm the existing background treatment, heading treatment, spacing, and single-paragraph composition are preserved.
3. Confirm the copy describes what the product does/how it works and does not repeat the introduction.
4. Render a product with pending overview copy and confirm the region is omitted with no heading, wrapper, or gap.

## Scenario 3 — Gallery composition

1. Open each preview and inspect Product Experience.
2. Confirm one gallery only.
3. Confirm one large primary screenshot and three smaller screenshots beneath it when four are available.
4. Confirm there is no second carousel or "related screens" block.
5. Confirm no duplicate image appears.
6. Use fixtures/tests to render 1, 2, 3, and 4 screenshots; confirm the layout adapts without empty slots or fabrications.
7. Render zero screenshots in production and confirm the gallery region is omitted.
8. Confirm images preserve aspect ratio, declare dimensions, and do not overflow at supported widths.
9. Confirm the primary image is eager/high priority and secondary images are lazy.

## Scenario 4 — Lightbox

1. Activate each of the four screenshots; confirm the viewer opens at that image.
2. Confirm the viewer never exceeds the device height, keeps a small equal space above and below, and has no internal scrollbar.
3. Confirm the active image is fully visible with its rounded media radius and preserved aspect ratio, including a portrait screenshot at a short or landscape viewport.
4. Confirm previous/next overlay the image area at the left/right, vertically centered, and do not reduce the image width; the close control stays in the header.
5. Confirm a visible "Screenshot n / 4" indicator (localized).
6. Navigate previous/next with pointer, touch, and Left/Right Arrow.
7. Confirm previous disables at the first image and next at the last; no wrap.
8. Confirm Escape and the close icon close the viewer.
9. Confirm focus is contained while open and returns to the exact triggering screenshot.
10. Confirm every icon control has an accessible name in English and Spanish, a visible focus state, and at least a 44 px target.
11. Confirm hover, focus, and disabled states are distinguishable.
12. Confirm background page scrolling does not chain behind the viewer.
13. Repeat at 375, 768, 1024, 1280, and 1440 px, including resize/rotation while open, and at 375×500 and 844×390 with a portrait screenshot.
14. Enable reduced motion and confirm no essential motion is required.
15. Test at 200% text zoom.

## Scenario 5 — Features & Capabilities

1. Confirm the heading is "Features & Capabilities" and its natural Spanish equivalent.
2. Confirm implemented capabilities are the default content.
3. Confirm each card has a title, short description, and optional discreet status.
4. Confirm In Progress and Planned appear only with genuine development/decision evidence.
5. Confirm no minimum card count and no artificial roadmap.
6. Render 1, 2, 3, and 4 cards; confirm the grid adapts without a forced empty three-card row.
7. Confirm preview examples are marked review-only and are absent from production.

## Scenario 6 — Technical Implementation

1. Confirm the title is preserved.
2. Confirm Technology and Architecture render as two balanced columns from `md` upward, with Technology left and Architecture right, and that both headings align.
3. Confirm the columns stack below `md` with Technology first, and that a single remaining block renders full width without an empty companion column.
4. Confirm Technology shows only genuinely used technologies, grouped by approved categories when present, with a flat fallback.
5. Confirm technology names use a restrained text list, not badge pills, and that category labels are concise.
6. Confirm Architecture has a concise real explanation and a React/CSS diagram.
7. Confirm the diagram groups nodes into dependency layers derived from its own edges, draws directional connectors only for real edges, and labels them.
8. Confirm the diagram differs appropriately between products while sharing visual language.
9. Confirm a cyclic or unresolved diagram falls back to one readable layer instead of inventing an order.
10. Confirm no Challenge block renders.
11. Confirm existing challenge data remains in the model without appearing in Technical.
12. Confirm the diagram fits its column, is responsive, has a text equivalent, wraps long Spanish labels, and has no horizontal overflow.
13. Confirm no invented layers, services, microservices, integrations, private endpoints, secrets, or hostnames.
14. Remove diagram data and confirm the diagram is omitted, not replaced with a placeholder.
15. Confirm the repository has no product application source or approved architecture record: preview diagrams must stay clearly review-only and production must omit the diagram/section. Do not treat provisional flow labels as verified architecture.

## Scenario 7 — Process, links, and sibling

1. Confirm the process is an ordered editorial sequence, not cards.
2. Confirm stages reflect real evidence and do not invent ceremonies, metrics, or methodology.
3. Confirm a missing process region is omitted.
4. Confirm project links use descriptive labels, not raw URLs.
5. Confirm Source Code and Live Demo are independently gated.
6. Confirm unavailable production links are hidden entirely.
7. Confirm preview example rows are non-interactive, marked, and have no destination.
8. Confirm Walday shows "Explore Walplay" and Walplay shows "Explore Walday", with Spanish equivalents.
9. Confirm preview navigation works both ways.
10. Confirm production exposes the sibling only when it is published.

## Scenario 8 — Preview isolation and production

1. Confirm every planned region renders in preview in both languages.
2. Confirm Walday and Walplay preview content, images, and diagrams differ.
3. Confirm review markers are visible and do not distort the intended layout.
4. Build production and confirm no preview text, asset, marker, mock diagram, or example link appears.
5. Confirm production modules do not import preview modules.
6. Confirm unpublished pages remain `noindex` and unlinked from Home.
7. Confirm routes, URL pairs, prerender output, canonical/`hreflang`, and metadata strategy are unchanged.

## Scenario 9 — Bilingual and accessibility

1. Switch language from each preview and production URL pair; confirm the paired URL opens.
2. Confirm all new labels, controls, alt text, diagram labels, process stages, and link labels exist in both locales.
3. Confirm Spanish text expansion does not break layout or controls.
4. Confirm one main, one H1, sequential headings, and document language.
5. Run axe checks on both pages, both preview locales, the open lightbox, and the diagram.
6. Perform manual keyboard, focus, screen-reader spot checks, touch, reduced-motion, and 200% zoom checks.

## Visual evidence

Capture real screenshots from the running implementation for:

- Walday and Walplay, English and Spanish.
- 375, 768, 1024, 1280, and 1440 px.
- Closed gallery, open lightbox, first/last boundary, diagram, and process sequence.
- Reduced-motion and 200% zoom states where relevant.

Do not use design references, mockups, or fabricated captures as implemented evidence. Record the actual results in `release-evidence.md` when implementation is complete.

## Publication note

Passing these checks does not publish either product. Publication still requires the owner-approved minimum set, at least one real approved screenshot, approved content, status, links, metadata, base URL, design/chrome gates, and owner sign-off under Specs 003 and 007.
