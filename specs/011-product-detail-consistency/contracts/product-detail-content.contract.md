# Contract: Product Detail Content and Localization

**Feature**: `011-product-detail-consistency`  
**Covers**: FR-001–FR-080, AC-001–AC-018  
**Sources of truth**: approved product content records, `src/shared/i18n/en.ts`,
`src/shared/i18n/es.ts`, and the owner decisions in spec §10.

## Content records

### Walday

| Field | Required value | Notes |
| --- | --- | --- |
| `processIntro` | `walday.process.intro`, approved 2026-12-07 | Three paragraphs, English and Spanish from spec §8.2 |
| `ecosystem` | `walday.ecosystem`, approved 2026-12-07 | Five paragraphs, English and Spanish from spec §8.3 |
| `galleryPresentation` | `width-scroll-zoom` | Reuses the approved Walplay viewer |
| Source link | `https://github.com/waldir04/walday` | Existing approved record; add GitHub card label/description |
| Demo link | `href: null`, approval `pending` | Must not render |

### Walplay

| Field | Required value | Notes |
| --- | --- | --- |
| `processIntro` | Existing `walplay.process.intro` | Byte-for-byte unchanged as copy strings; paragraph markup follows the shared renderer |
| `ecosystem` | Existing `walplay.ecosystem` | Byte-for-byte unchanged as copy strings; paragraph markup follows the shared renderer |
| `galleryPresentation` | `width-scroll-zoom` | Unchanged |
| Source link | `https://github.com/waldir04/walplay` | Existing approved record; add GitHub card label/description |
| Demo link | `href: null`, approval `pending` | Must not render |

## Localization keys

The following keys must exist in English and Spanish and resolve to non-empty text:

```text
product.linkCards.github.label
product.linkCards.github.description
product.linkCards.demo.label
product.linkCards.demo.description
walday.process.intro
walday.ecosystem
```

Rules:

- English values are canonical.
- Spanish values preserve meaning and tone rather than mirror word order.
- Every new Spanish leaf is listed in `approvedSpanishStructuralKeys`.
- The translation-inventory snapshot contains no new fallback key.
- "GitHub" is a brand name and stays untranslated.
- No visible component string is hardcoded.

## Approval and rendering

- A content value renders only when its `LocalizedCopy` is non-null, its key is non-null, and its
  approval is approved with a non-empty reference.
- A project link renders only when approved, its `href` is non-empty, and `lastVerified` is
  non-null.
- New Walday copy uses an approval reference traceable to spec 011 / 2026-12-07.
- The pending demo record never renders, even though its label and description keys are approved.
- No capability, deployment, availability, metric, or product claim is added.

## Publication and metadata invariants

- Both products remain `unpublished`.
- Both metadata records remain `pending` with `robots: 'noindex'`.
- Canonical paths, language pairs, `hreflang`, share metadata, routes, and prerender behavior are
  unchanged.
- This feature cannot make either page publicly available.

## Locale invariants

- English and Spanish render equivalent content on both pages.
- Switching locale updates every visible label, description, paragraph, alt text, and caption.
- No new Spanish view falls back to English.

## Test obligations

- Assert the exact approved Walday process and ecosystem strings in both locales.
- Assert Walplay process and ecosystem strings are unchanged.
- Assert the new keys exist in both catalogues and no fallback key is introduced.
- Assert publication, metadata, robots, and route records are unchanged.
- Assert the pending demo record does not render.
