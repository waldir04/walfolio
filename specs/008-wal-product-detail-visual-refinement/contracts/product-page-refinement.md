# Contract: Product Page Refinement

**Feature**: `specs/008-wal-product-detail-visual-refinement/` | **Date**: 2026-12-04

This contract refines the visible composition of the existing product page. It does not change the shared foundation, route model, publication model, or preview isolation defined by Specs 003 and 007.

## Shared foundation

- Both pages render through one `ProductPage` and the existing `ProductPageView`.
- Section order remains: header → introduction → Overview → gallery → Features & Capabilities → Technical Implementation → process → project links → contact/footer path → sibling navigation → footer.
- One `main`, one H1 containing the product name, H2 section headings, H3 repeated-item headings, and no skipped heading levels.
- No product-specific page implementation, second design system, or alternate navigation.
- Shared header, footer, skip link, language selector, and brand behavior are unchanged.

## Introduction

Required composition when content exists:

1. **Main description** — visually the most prominent prose block.
2. **The Challenge** — secondary editorial block using the approved problem statement.
3. **Who It's For** — optional secondary block using verified, approved audience copy.

Rules:

- The three blocks share one structural pattern across both products.
- Do not wrap the blocks in unnecessary cards or excessive decoration.
- If `editorialDescription` is approved, it is the main description; otherwise the approved short summary is the fallback.
- If audience content is absent or unapproved, omit the entire Who It's For block. No empty heading, placeholder, or spacing gap remains.
- The Challenge is not repeated in Technical Implementation.
- The back link remains a link with visible text and a leading left-arrow icon; it is not icon-only. English: "Back to Wal Ecosystem"; Spanish: "Volver al ecosistema Wal".
- The arrow is decorative; the link's visible text supplies its accessible name.

## Overview

- Preserve the existing section shell, background treatment, heading treatment, spacing, and single-paragraph composition.
- The title and concise paragraph explain what the product does and how it works.
- The copy does not repeat the main description, The Challenge, or Who It's For.
- When no approved overview exists, omit the entire region without a heading, wrapper, or gap.

## Features & Capabilities

- Visible heading: "Features & Capabilities" and its approved natural Spanish equivalent.
- Implemented capabilities are the default content.
- Each card has a title, short description, and optional discreet textual status.
- In Progress appears only when development has genuinely started.
- Planned appears only when a real decision to develop the capability exists.
- Both statuses are optional and omitted when they do not apply.
- No minimum card count, fixed three-card row, invented feature, or artificial roadmap.
- The grid adapts to the number of approved cards; one or two cards must not be stretched into a fake full row.

## Technical Implementation

Preserve the title and the two principal blocks:

### Layout

- Render Technology and Architecture as two balanced columns from `md` upward.
- Technology is the left column; Architecture is the right column.
- Below `md`, stack the columns vertically with Technology first.
- When only one block has content, render it full width rather than leaving an empty companion column.
- Both block headings use identical typography and top alignment; the two blocks read as one composition.
- Avoid nested cards, unnecessary borders/backgrounds, oversized diagrams, inconsistent typography, and generic dashboard layouts.

### Technology

- Show only technologies genuinely used by the product.
- Group by approved categories when `categoryKey` exists; otherwise preserve the flat list.
- Use concise category labels and a restrained text list.
- Do not render individual technologies as badges or pills, and do not add decorative icons or descriptions to a technology name.
- Do not infer a technology from the product category or Walfolio's stack.
- Do not add a technology to fill a category.

### Architecture

- Provide a concise explanation of the actual architecture.
- Render the architecture diagram per [architecture-diagram.md](./architecture-diagram.md).
- The two products share visual language but may have different node/edge structures.
- Group diagram nodes into dependency layers derived from real edges and draw directional, labeled connectors only for real edges.
- Do not invent layers, services, microservices, patterns, integrations, private endpoints, secrets, or internal hostnames.
- No Walday/Walplay application source exists in this repository. Architecture facts are owner-supplied; preview diagrams are review-only and production omits the diagram/section until approved evidence exists.

### Challenge compatibility

- Do not render a Challenge block in Technical Implementation on these pages.
- Retain `TechnicalKind` and existing challenge records for compatibility.
- The introduction's The Challenge uses approved problem copy, not the technical challenge record.
- No duplicate challenge content appears in both sections.

## Design and Development Process

- Render an ordered editorial sequence of real stages, not a generic card grid.
- Each stage has a concise title and description.
- Use the product's actual process, not the illustrative examples as a mandatory methodology.
- Do not invent ceremonies, metrics, formal methods, activities, or artifacts.
- If no meaningful process evidence exists, omit the section.

## Project Links

- Keep the simple section with Source Code and Live Demo as the intended visible kinds.
- Use descriptive labels; never display raw URLs or only the bare link type.
- Production renders only real, approved, verified destinations.
- Unavailable links are hidden entirely; no disabled control, fake URL, empty href, or "coming soon" substitute.
- Development Review Mode may show clearly marked, non-interactive illustrative rows with no destination.
- Source Code and Live Demo remain independently gated.

## Explore the Wal Ecosystem

- Walday shows "Explore Walplay"; Walplay shows "Explore Walday"; both have natural Spanish equivalents.
- The action is keyboard operable, has a meaningful accessible name, and uses the shared button treatment.
- Production links only to a published sibling; unpublished products are never exposed.
- Development Review Mode allows bidirectional movement between the two preview pages.

## Preview versus production

| Concern | Preview | Production |
| --- | --- | --- |
| Sections | All planned regions render with representative content. | Only approved content renders; missing regions are omitted. |
| Introduction | Marked provisional copy, including optional audience examples. | Approved editorial description/summary, challenge, and optional verified audience. |
| Features | Marked provisional examples for layout; may include in-progress/planned examples. | Only approved capabilities with truthful states. |
| Technical | Marked provisional technology, architecture, and diagram examples. | Approved technology/architecture only; no Challenge block. |
| Process | Marked provisional stages. | Real evidence-backed stages only. |
| Links | Non-interactive marked examples, no destination. | Real approved/verified links only. |
| Sibling | Bidirectional previews regardless of publication. | Published sibling only. |
| Metadata | Pending, preview-labelled, `noindex`. | Spec 007 metadata rules; unpublished pages `noindex`. |

## Validation

- One H1 and sequential headings.
- Introduction block presence/omission, including absent audience.
- Overview composition and omission.
- Features title, variable card count, and status honesty.
- Technology grouping and Challenge suppression.
- Process order and evidence gating.
- Link labels and hidden unavailable destinations.
- Sibling labels and publication gating.
- Preview completeness and production omission.
- axe checks for both production pages and both preview locales.
