# Contract: Shared Product Page Template

**Feature**: `specs/007-wal-product-detail-pages/` | **Date**: 2026-12-03

## Foundation

Both products render through one `ProductPage` renderer and the same resolved `ProductPageView`
shape. Production and preview supply different view resolvers; they do not fork the section
components, chrome, tokens, or interaction patterns.

Shared chrome:
- One `main` landmark.
- Shared Walfolio header, footer, skip link, brand destination, navigation labels, and language
  selector behavior. The language selector links to the equivalent English or `/es/` URL and
  preserves the in-page fragment.
- Exactly one H1 containing the product name.
- Section headings are H2; repeated capability items are H3; no skipped heading level.

## Section vocabulary and order

The shared vocabulary extends the Spec 003 ten-row template with a product-experience/gallery
region, producing an eleven-row region set. Product-specific composition may omit optional regions
or vary the gallery shape, but not introduce a second design system or unrelated template.

| Order | Region | Heading | Presence |
| --- | --- | --- | --- |
| 1 | Shared header | — | Required |
| 2 | Introduction/hero | H1 | Required |
| 3 | Overview | H2 | Production only with approved copy |
| 4 | Product experience / gallery | H2 | Production only with renderable approved screenshots |
| 5 | Capabilities | H2 | Production only with approved, evidence-backed claims |
| 6 | Technical highlights | H2 | Production only with approved, evidence-backed records |
| 7 | Development process | H2 | Production only with approved, evidence-backed records |
| 8 | Project links | H2 | Production only with renderable links |
| 9 | Shared contact action | — | Required (header CTA/footer contact path) |
| 10 | Sibling navigation | H2 | Production only when the sibling is published |
| 11 | Shared footer | — | Required |

The gallery appears immediately after Overview in the default Proposed composition. Any approved
reordering must update the shared region vocabulary and its tests; product-specific content MUST
express gallery differences through resolved data, not product-id branches in the shared section.
Section surface rhythm (`light`/`white`/diagonal) uses existing `SectionShell` patterns and tokens.

## Production rules

- Render only owner-approved content and real approved assets.
- Omit an unsupported or incomplete region entirely: no heading, wrapper, gap, empty container,
  placeholder text, disabled control, "coming soon" panel, or fake claim.
- Status renders only when the product status is owner-approved and matches the Home card wording
  for the same product and locale.
- Capability claims carry an explicit textual `implemented` / `in-progress` / `planned` state and
  are visually and structurally distinct; planned items never appear available.
- Technical and process claims resolve to approved evidence; absence of evidence omits the claim.
- No metrics, adoption, users, revenue, performance results, testimonials, release claims, or
  availability dates.
- No production preview marker, preview asset, review label, or mock content.

## Review (Development Review Mode) rules

- Every planned section renders for both products; no planned section is empty or omitted.
- Every section contains representative provisional headings, descriptions, explanations,
  technical information, captions, and labels.
- Walday and Walplay use different provisional content and visuals; neither is a generic copy.
- Both English and Spanish cover every section, control, image description, and metadata field.
- Representative status labels use the approved three-state vocabulary and are visibly marked
  review-only; they are never production claims.
- Preview layout, section order, tokens, and interaction patterns match the intended production
  composition.
- A persistent preview banner identifies provisional content and the exclusion from production.

## Composition differences allowed

Within the shared vocabulary, each product may:
- Include or omit optional regions based on its verified material.
- Use a different primary visual and gallery shape (for example, an independent-screen grid versus
  a sequence-first carousel).
- Vary content grouping and section surfaces within existing patterns.

Each product may not:
- Introduce new tokens, colors, typography, or a new navigation shell.
- Replace Walfolio header/footer/navigation with product branding.
- Become a marketing landing page, pricing page, or sales funnel.

## Metadata

- English root URLs and Spanish `/es/` URLs each have production title and description for their
  locale; pending metadata stays `noindex`.
- Preview metadata is preview-only, pending, and `noindex` for both URL pairs.
- Once an approved absolute base URL exists, each URL emits one self-referencing canonical and
  reciprocal `hreflang` links for `en`, `es`, and `x-default` (English). No canonical/`hreflang` is
  emitted without the base URL, and no placeholder domain or query-based locale is used.
- Document title, description, language attribute, share metadata, canonical, and `hreflang` follow
  the URL's locale and do not remain stale or leak the other locale's tags.

## Acceptance evidence

- Template/region model tests: presence, order, omission, heading levels.
- Production omission tests with pending records.
- Preview completeness tests for both products and both locales, including distinctness.
- Accessibility checks for both production pages, both preview pages, and the lightbox.
- Manual keyboard/focus verification and browser width validation.
