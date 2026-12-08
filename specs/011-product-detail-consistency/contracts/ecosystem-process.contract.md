# Contract: Ecosystem Region and Process Introduction

**Feature**: `011-product-detail-consistency`  
**Covers**: FR-020–FR-032, FR-060–FR-068, AC-006–AC-009, AC-015–AC-017

## Explore Wal Ecosystem region

### Placement and structure

- Section id is `sibling`; heading id is `sibling-heading`; heading level is H2.
- The section appears after Project Links and before the footer on both pages.
- The heading uses the existing localized `product.siblingHeading`:
  "Explore the Wal Ecosystem" / "Explora el ecosistema Wal".
- The section uses the same shared component and visual pattern on both pages.
- Copy is rendered as paragraph blocks split on blank lines; paragraph breaks are preserved at
  every supported width.

### Content

- Both pages render an ecosystem region.
- Walday's region introduces the Wal ecosystem, describes Walplay as the other project, and
  describes Walfolio as the personal portfolio presentation layer.
- Walplay's region continues to describe Walday as the other project and Walfolio as the portfolio
  layer.
- Walfolio is not presented as a third product destination.
- No new product, capability, deployment, or availability claim is added.
- Walplay's existing ecosystem strings are byte-for-byte unchanged in both locales; paragraph
  markup follows the shared paragraph renderer.

### Link gating

- The other-project link is rendered only when that product is published and its destination is
  available.
- With both products unpublished, both regions render copy only.
- No link points to the current project.
- No link points to an unpublished product.
- No disabled link, placeholder, or "unavailable" marker replaces a missing link.
- The region is never an empty shell: approved copy keeps it present.

### Locale

- Every visible ecosystem string resolves in the active locale.
- No untranslated sentence remains in Spanish.
- Paragraph order and meaning match the approved copy.

## Design and Development Process introduction

### Placement

- The section id remains `process`; the heading remains `product.processHeading` at H2.
- The introduction appears inside the process section and before the ordered stage list.
- The introduction is visually distinct from numbered stages.
- The introduction does not alter stage count, titles, bodies, or order.

### Paragraph structure

- The resolved introduction string is split on blank lines.
- Each block renders as a separate `<p>`.
- Empty blocks are dropped; no paragraph is merged, reordered, or invented.
- A wrapper with `data-process-intro="true"` surrounds the paragraphs and precedes the `<ol>`. The
  wrapper replaces the current single `<p data-process-intro="true">`.
- Paragraph normalization applies to both pages; Walplay's approved text strings remain
  byte-for-byte unchanged even though its paragraph markup is normalized.
- Paragraph breaks are preserved at 375, 768, 1024, 1280, and 1440 px.

### Content

- Walday English introduction is exactly spec §8.2 English.
- Walday Spanish introduction is exactly spec §8.2 Spanish.
- Walplay's existing introduction strings remain byte-for-byte unchanged.
- Walplay's four stage titles, bodies, and order remain unchanged.
- Walday's four stage titles, bodies, and order remain unchanged.
- No metric, methodology, date, ceremony, or approval claim is fabricated.

## Test obligations

- Render both pages in both locales and assert the ecosystem heading, copy, and paragraph count.
- Assert the region follows `#links` and precedes the footer.
- Assert no self-link and no unpublished-project link.
- Assert the copy-only state with both products unpublished.
- Assert Walday's process introduction precedes the first `<ol>` item.
- Assert three paragraph blocks for the Walday introduction.
- Assert Walplay's introduction, ecosystem strings, and stage strings are unchanged.
- Assert no Spanish fallback appears in either region.
