# Contract: Page Template

**Feature**: `003-product-detail-pages` | **Type**: DOM, layout, and token contract

Both products render from one template. The only permitted differences are content records,
publication state, sibling state, approved media, approved links, and approved metadata. No product
forks the layout (FR-002/FR-003).

## Region order and presence

| Order | Region | Heading | Requirement | Presence rule |
| --- | --- | --- | --- | --- |
| 1 | Global header | — | Required | Same chrome as home |
| 2 | Introduction | H1 = product name | Required | Name, status, description, problem; optional audience and one visual |
| 3 | Overview | H2 | Conditional | Only with approved overview copy |
| 4 | Features | H2 | Conditional | Only with at least one approved capability claim |
| 5 | Technical implementation | H2 | Conditional | Only with an approved stack/architecture record |
| 6 | Design and development process | H2 | Conditional | Only with approved process material |
| 7 | Project links | H2 | Conditional | Only with at least one approved link |
| 8 | Contact path | — | Required via footer | Footer contact path; optional compact CTA not rendered while contact destinations are unapproved |
| 9 | Sibling navigation | H2 | Conditional | Only when the sibling product is published |
| 10 | Global footer | — | Required | Same chrome as home |

- An omitted region renders **nothing**: no section element, heading, container, spacing block,
  empty card, disabled control, or placeholder.
- The contact path (row 8) is satisfied by the footer at row 10; no separate contact section renders
  while contact destinations are unapproved. A later approved compact CTA would render between
  project links and sibling navigation.
- Section headings are H2; capability/technical item titles are H3. No heading level is skipped.
- Exactly one H1, one `main`, one `banner`, and one `contentinfo` per page (FR-006).

## Introduction composition

1. Back link to the landing Wal Ecosystem section (required; first interactive content link).
2. Product name as H1.
3. Textual status tag beside/under the name, using the approved availability vocabulary (D-012);
   wording identical to the landing card (FR-016/FR-017).
4. One-sentence description.
5. Problem statement (required for publication).
6. Optional audience/use-case statement.
7. Optional single approved visual with caption/alt text that does not imply unavailable
   functionality.

- The product name is text when no approved logo exists; no invented mark (FR-008/FR-034).
- At most one approved visual appears, in the introduction only. It has accurate alt/caption text,
  a decorative role is hidden from assistive technology, no media appears in any other region, and
  its aspect ratio is declared so it cannot cause layout shift.
- No availability date, roadmap, version schedule, completion percentage, user count, adoption,
  revenue, benchmark, testimonial, or business-impact claim (FR-022/FR-023).

## Features composition

- Group by explicit state: implemented, in progress, planned.
- Group labels are non-heading text (for example an `aria-labelledby` group label) so item titles
  remain H3 and no heading level is skipped.
- Every item text states its state; color alone never conveys it (FR-030/FR-079).
- Implemented items and planned/in-progress items are structurally separate; planned items never
  read as available (FR-031).
- Approved count and order; no fixed number of cards (FR-037).
- No percentage, rating, or proficiency measure.
- The region is omitted when no verified capability exists (FR-033).

## Technical and process composition

- Technology tags use the shared tag treatment (FR-043).
- Architecture decisions, trade-offs, challenges, and solutions appear only with a documented
  product artifact (FR-040/FR-041).
- Process regions reference real approved artifacts only (FR-046).
- No credential, secret, private endpoint, private configuration, internal hostname, or personal
  data (FR-042).
- Each region is omitted when it has no approved record (FR-038/FR-044).

## Project links composition

- Each link shows a kind label: source code, live product/demo, documentation, other (FR-050).
- Source and live links are visually and textually distinct (FR-051).
- No demo control when no public demo exists (FR-053).
- External links use `ButtonLink` and its `rel`/new-context behavior (FR-054).
- No disabled or fake control represents a missing link (FR-056).

## Layout and tokens

- Reuse `Container`, `SectionShell`, `SectionHeader`, `StatusTag`, `ButtonLink`, `CapabilityCard`,
  and `AssetSlot`.
- No new token and no arbitrary visual value (FR-007; Principle III).
- Proposed band map: header white; introduction light/straight; overview white/diagonal; features
  light/straight; technical white/diagonal; process light/straight; links white/diagonal; sibling
  light/straight; footer navy.
- The expanded composition is Proposed and requires the SHR-01/SHR-08 design-document update before
  it ships. It is not a verified reference.
- No fixed heights, clipped content, overflow masking, or horizontal overflow (FR-068, FR-075).

## Responsive behavior

- Single readable column at mobile; no clipping or overlap.
- Tablet preserves readable measures and stacks splits when the measure no longer fits.
- Validation widths: 375, 768, 1024, 1280, 1440 px (FR-074).
- Long localized headings, status tags, and buttons reflow without clipping (FR-103).
- 200 % text zoom keeps content complete and usable (FR-083).

## Accessibility

- Landmark, heading, and list structure is semantic.
- Every interactive element is keyboard operable in a logical order with a visible focus indicator
  (FR-077/FR-078).
- Controls and standalone links meet the 44 px target token; inline prose links are exempt.
- Meaningful images have accurate alt text; decorative images are hidden (FR-067).
- Motion respects `prefers-reduced-motion`; no content depends on motion (FR-072).
- No WCAG conformance claim appears (FR-087).

## Prohibited content

Placeholder copy, lorem ipsum, mock screenshots, stock imagery, "coming soon", invented links,
simulated demos, unapproved product branding, and any additional region or product page beyond the
approved scope.
