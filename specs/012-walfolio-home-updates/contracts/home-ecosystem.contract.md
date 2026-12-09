# Home Ecosystem Contract

**Feature**: `specs/012-walfolio-home-updates`  
**Scope**: The two Wal product cards, their status, screenshots, descriptions, and destinations.

## Card set and order

- Exactly two cards render: Walplay first, Walday second.
- Walfolio is not a card.
- No third product, placeholder card, or gallery sequence is introduced.

## Card anatomy

Each card renders:

1. The product name.
2. A 1–2 sentence approved Home summary derived from the product's approved introduction.
3. Exactly one approved status from the three-state vocabulary.
4. Exactly one real representative screenshot of that product.
5. A working detail destination for the current language.

Rules:

- The summary introduces no capability, status, or claim absent from the product content document.
- The status wording matches the product detail page in the same language.
- Both products use "Functional prototype" / "Prototipo funcional".
- Neither product uses "Available" / "Disponible" or "In development" / "En desarrollo".
- "Available" is not applied because Walfolio is published; it is not a Wal product state.

## Screenshots

- Exactly one screenshot per card.
- The screenshot is the real `home.png` from the active-language directory:
  - `/projects/walplay/en/home.png` or `/projects/walplay/es/home.png`
  - `/projects/walday/en/home.png` or `/projects/walday/es/home.png`
- Switching language swaps the screenshot to the matching locale without changing the card
  structure.
- Collages, multiple screenshots, generated images, stock images, and placeholders are prohibited.
- The screenshot preserves its real per-locale aspect ratio; the Walday ES capture is 1425×1527, the
  Walday EN capture is 1425×1495, and both Walplay captures are 1425×1892.
- The Walplay capture conveys its audiovisual media nature; the Walday capture shows the main
  dashboard and the organization of the day's activities.
- Each screenshot has descriptive alt text in both locales (the existing product gallery `home` alt
  keys are reused).

## Destinations

- Each card's detail action opens `/products/{product}` in English and `/es/products/{product}` in
  Spanish.
- The link is an internal link with no invented path, no `#` placeholder, and no disabled
  "Coming soon" control for the approved products.
- A card must not imply a working destination if the product were unpublished; the current approved
  state publishes both products.
- Publication activation is governed by D-018 and the shared catalog; the Home card must not
  duplicate the status/path logic.

## Status consistency

- Home cards and detail pages read the same catalog `statusKey`; they cannot diverge.
- The detail pages remain `noindex` with pending metadata; publication activation does not change
  metadata, canonical, or `hreflang`.
- The sibling navigation enabled by publication is an existing behavior and is not a new content
  claim.

## Prohibited content

- No planned capability presented as implemented.
- No invented availability, download count, rating, or user metric.
- No gallery, lightbox sequence, or full product portfolio on the Home card.
- No "Coming soon" text for an approved, published product.

## Verification

- Contract tests assert exactly two articles, the order Walplay/Walday, one image per card, the
  status wording in both locales, and the detail href for each locale.
- The translation and asset tests assert the locale-specific `src` and swap behavior.
- Manual checks confirm the screenshots match the products and the detail pages open in the current
  language.
