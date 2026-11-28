# Contract: Page Structure

**Feature**: `002-portfolio-landing-page` | **Type**: UI/DOM contract

Defines the rendered structure of the landing page. Visitors, assistive technology, and tests rely
on it. Any later change must update this contract and the specification.

## Document and landmarks

```text
body
├── a.skip-link                    → #main-content (first focusable element)
├── header                         (banner)
│   ├── nav[aria-label]            → brand + five primary destinations + Contact CTA
│   └── language switcher          → EN/ES control, visible at every width
├── main#main-content
│   ├── section#top                → Hero (single H1)
│   ├── section#skills             → Skills & Capabilities (H2)
│   ├── section#about              → About Me (H2)
│   ├── section#experience         → Professional Experience (H2)
│   ├── section#ecosystem          → Wal Ecosystem (H2)
│   └── section#contact            → Contact (H2)
└── footer                         (contentinfo)
```

**MUST**

- Render exactly one `header`, one `nav` for primary navigation, one `main`, and one `footer`.
- Render the language switcher as a header control outside the primary `<nav>` list and outside
  the collapsed mobile menu; it is not a navigation destination and does not change the URL
  (FR-016, FR-110).
- Render exactly one H1, which is the hero headline; every other section heading is H2, and card
  titles are H3. No skipped levels (FR-006, FR-093, AC-007).
- Give each content section a stable unique `id` that works as a direct URL fragment; associate it
  with its heading via `aria-labelledby` (FR-005).
- Keep the eight sections in this exact order: Header, Hero, Skills & Capabilities, About Me,
  Professional Experience, Wal Ecosystem, Contact, Footer (FR-001, AC-001).
- Keep every section present and readable at every supported width (FR-088, AC-039).
- Make the skip link the first focusable element, visible on focus, targeting `#main-content`
  (FR-017, FR-094, AC-005).
- Use semantic HTML without redundant `role` attributes; decorative decoration is `aria-hidden`
  (FR-097).

**MUST NOT**

- Render an additional content section, filler panel, trust strip, testimonials, FAQ, blog,
  newsletter, shop, cart, or utility page (FR-002–FR-003, AC-002, AC-037).
- Render commerce navigation, a contact form, input fields, or submission controls
  (FR-009, FR-058, AC-004, AC-029).
- Hide a section at a narrower width to simplify layout.
- Use fixed heights for cards or content blocks (FR-089).
- Mask horizontal overflow globally to hide a layout defect (FR-086).
- Claim a formal accessibility conformance level anywhere in markup or documentation (FR-103,
  AC-046).

## Section surfaces and boundaries

| # | Section | Desktop surface | Top boundary | Composition |
| --- | --- | --- | --- | --- |
| 1 | Header | White | — | Brand link, five primary links, Contact CTA, language switcher; single row on desktop |
| 2 | Hero | Light | Straight | Two-column split: text + portrait/brush/decoration; eyebrow, H1, paragraph, two actions |
| 3 | Skills & Capabilities | Light | Straight | Split section header; capability card grid |
| 4 | About Me | White | Diagonal | Media/content split; no stat cards |
| 5 | Professional Experience | Light | Straight | Role cards beside supporting media |
| 6 | Wal Ecosystem | White | Diagonal | Centered header; two-column product cards |
| 7 | Contact | Navy | Diagonal | Centered invitation; inverted primary/secondary links |
| 8 | Footer | Navy | Straight | Brand/line; Explore and Connect groups; optional legal row |

- Diagonal boundaries are the recreated decorative SVG (`AngledDivider`), `aria-hidden`, whose fill
  comes from a surface token. Geometry lives in the asset; no arbitrary layout values.
- The Hero and Skills share a continuous light region because the trust strip is omitted by owner
  decision; no boundary may be invented between them.
- The Contact → Footer boundary is straight, matching the reference.

## Typography and tokens

**MUST**

- Take every color, type size, weight, line height, spacing, radius, shadow, border, breakpoint,
  surface, and target-size value from the governed tokens in `tokens.css` (FR-077).
- Preserve the reference hierarchy: eyebrow → H1/H2 → supporting text → actions/cards (FR-078).
- Use the provisional `color.teal-primary-accessible` only for text-bearing primary buttons; keep
  `color.teal-primary` unchanged and unused for white text (FR-084, AC-060).
- Use `layout.target-min` for the minimum block size of controls/standalone links once approved, or
  the documented `--space-8` fallback.
- Style the language switcher only with governed tokens; it must meet the same 44 × 44 effective
  target rule as other header controls and show the active language (FR-016, FR-090).

**MUST NOT**

- Use raw hex colors, arbitrary spacing/radii/shadows/font sizes, or ungoverned geometry (FR-077).
- Substitute Walday/Walplay branding or colors for the Airfolio visual language (FR-080).
- Add new visual sections or decorative filler (FR-081).

## Responsive reflow

| Pattern | Desktop | Tablet | Mobile |
| --- | --- | --- | --- |
| Hero split | Two columns (573/611 reference split) | Two columns, then stacked text above media | Single column; text first, media second |
| Capability grid | 3–4 groups in one row; 5–6 in ≤3 columns without an orphan | Two columns | One column |
| About / Experience splits | Media + content side by side | Stacked when text measure cannot be held | Single column |
| Role list | Vertical list beside media | List beside or below media | One column; media after content |
| Product grid | Two columns | Two columns, then one | One column; media above text |
| Contact actions | Inline pair | Pair may wrap | Stacked full-width |
| Footer groups | Brand + two link groups | Brand + two groups | Stacked groups |

- Preserve order and band rhythm; stack splits when the text measure cannot be supported
  (FR-087).
- No horizontal overflow, clipping, overlap, or hidden content at 375, 768, 1024, 1280, 1440 px
  (FR-085–FR-086, AC-038).
- Long strings and enlarged text wrap without fixed-height clipping (FR-089, FR-104).
- The language switcher remains visible and usable when the primary navigation collapses; it must
  not be hidden behind the disclosure trigger (FR-016).
- Decorations reduce/reposition on small screens without covering content, focus, or controls
  (FR-091).

## Header non-goals

- The header is non-sticky by owner decision (OQ-08 resolved); no anchor may be covered by it
  (FR-018).
- The language switcher stays visible at every supported width and is never moved into the
  collapsed mobile menu (FR-016).
- No Pages dropdown, cart, shop, pricing, or unrelated links (FR-009).
