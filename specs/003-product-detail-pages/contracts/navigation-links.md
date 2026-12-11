# Contract: Navigation and Links

**Feature**: `003-product-detail-pages` | **Type**: Navigation and destination contract

Product pages reuse the global chrome, provide a route back to the ecosystem, and never fabricate a
destination.

## Shared chrome

The header and footer are the same components and destination set as the landing page
(FR-005/FR-059).

| Surface | On `/` | On a product page |
| --- | --- | --- |
| Brand | `#top` | `/#top` (landing top) |
| Header About | `#about` | `/#about` |
| Header Skills | `#skills` | `/#skills` |
| Header Experience | `#experience` | `/#experience` |
| Header Ecosystem | `#ecosystem` | `/#ecosystem` |
| Header Contact | `#contact` | `/#contact` |
| Header Contact CTA | `#contact` | `/#contact` |
| Footer Explore | `#top`, `#about`, `#skills`, `#experience`, `#ecosystem` | same with `/#…` |
| Footer Connect | Approved contact destinations only | same |
| Skip link | `#main-content` | `#main-content` |
| Language switcher | In-memory EN/ES toggle | In-memory EN/ES toggle |

- The registry produces the hrefs from a `homePath` input (`''` on home, `'/'` elsewhere). Pages do
  not hand-write cross-page hrefs.
- Brand on a product page is `/#top`, not bare `/`, so it returns to the landing top anchor. Footer
  Connect destinations are approved contact links, not generated fragments.
- Every destination resolves: a `/#section` path must exist on the landing page (FR-085).
- Header/footer labels and keyboard behavior are identical to the landing page (AC-004).
- No smoke link, dead `#`, disabled control, or extra destination is added.

## Product navigation

- **Back link**: introduction → `/#ecosystem`, with a meaningful accessible name (FR-057, AC-006).
- **Brand**: shared header → landing top (FR-058, AC-007).
- **Sibling navigation**: rendered only when the sibling is published; names the sibling and is
  keyboard operable (FR-060/FR-061, AC-008).
- **Current product**: identifiable from the H1 and back navigation without relying on color
  (FR-064).
- **Unknown product**: not-found page offers a link back to `/` (FR-012/FR-065, AC-009).

## Landing integration

- The landing card renders a detail link only when the product is `published` (FR-062).
- A rendered link points to the product's approved path and has an accessible name that identifies
  the product (FR-063).
- When a product is unpublished, the card renders no link and no disabled substitute.
- Existing landing destinations and tests remain unchanged and passing (AC-066).

## Project links

- Only owner-approved URLs; never constructed from a product or repository name (FR-049/FR-052).
- Every link is labeled by kind: source code, live product/demo, documentation, other (FR-050).
- Source is never labeled live; live is never labeled source (FR-051).
- No demo control without a public demo (FR-053/FR-056).
- External links use `ButtonLink`: `rel="noopener noreferrer"` when opening a new context, the
  localized "opens in a new tab" suffix, and a meaningful label (FR-054/FR-084).
- All published links are verified reachable at release; a broken link is corrected or removed
  (FR-055/AC-032).

## Focus and keyboard

- Every interactive element is keyboard operable in DOM order with no trap (FR-077, AC-038).
- Visible focus uses the shared focus treatment (FR-078, AC-039).
- The back link is the first interactive element inside the product `main`, after the header.
- Sibling navigation and project links are reachable without pointer input.
- Anchor focus transfer is a landing-page behavior; product pages use normal document navigation
  for section links and do not install a local anchor handler.

## Target sizes

- Controls and standalone links consume `--layout-target-min` plus spacing padding.
- Inline prose links inside running text are exempt (FR-081, AC-040).
- The existing target-size contract covers `ButtonLink`, `StatusTag` where interactive, header,
  footer, language switcher, product card links, and the new back/sibling/project links.

## Verification obligations

Automated:

- Exactly the five header destinations, in the mandated order, on every page.
- Chrome hrefs are `#section` on home and `/#section` on product pages; no local fragment targets
  that do not exist on a product page.
- Back link, brand, sibling rule, and landing-link activation match the catalog publication state.
- External links carry `rel` and an accessible new-context announcement.
- No dead `#` or unregistered internal href.

Manual:

- Keyboard-only journey: landing → product → back to ecosystem → sibling (when published).
- Focus visibility on every control at 375 and 1440 px.
- Every published external link opens the approved destination.
