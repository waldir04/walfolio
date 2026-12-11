# Phase 0 Research: Card Interaction and Layout Polish

**Feature**: `017-card-interaction-and-layout-polish` | **Date**: 2026-12-09

All Technical Context unknowns are resolved. No new dependency, token, route, content, or data
store is introduced. The evidence base is the current product/home sections, the shared
`Disclosure` and `CapabilityCard` primitives, the 015/016 motion contract and CSS, and the
approved design/decision documents.

---

## R1. Pointer-only hover responses for three static product regions

**Decision**:
- Feature & Capabilities cards use the approved 4 px lift through the existing `hoverLift`
  contract (`RevealItem hoverLift`), exactly as gallery items already do.
- Process steps use a new group-driven lift: the `<li>` owns the fixed left rule and a
  `motion-hover-lift-group` hook; the inner `RevealItem` owns `motion-hover-lift-target`, so
  hovering the step lifts only its content and never the rule.
- Architecture nodes use a new non-translating `motion-hover-shadow` hook: a `shadow-small`
  emphasis on hover with no translate, so connector alignment and the first-layer emphasized
  node are unchanged.
- All three are wrapped in the existing `@media (hover: hover) and (pointer: fine)` guard and
  disabled under `prefers-reduced-motion: reduce`; none adds a tab stop, link cursor, or handler.

**Rationale**: The spec assumes the 4 px lift as the default but explicitly allows adjustments so
process rules, artifact links, and connectors stay intact. Reusing the 015/016 CSS/media pattern
keeps one hover vocabulary and guarantees the touch and reduced-motion requirements. A moving
architecture node would be the only case where the response damages the diagram's meaning, so it
gets the restrained shadow instead.

**Alternatives considered**:
- 4 px lift on architecture nodes: rejected because it separates the node from its connector and
  can visually weaken the emphasized node.
- 4 px lift on the whole process `<li>`: rejected because the left rule would move.
- JS pointer detection or React hover state: rejected; the existing CSS capability query already
  satisfies the requirement with no runtime code.
- Making cards/steps/nodes focusable to expose hover: rejected by FR-004.

---

## R2. Equal-height capability cards with bottom-aligned trailing metadata

**Decision**: Use the grid's natural `align-items: stretch` plus `h-full` on the `<li>`, the
`RevealItem` wrapper, and the `CapabilityCard` article. Remove the Home Skills
`items-start` override. Inside `CapabilityCard`, let the description grow (`flex-1`) and place the
status tag and technology tags in one `mt-(--space-4)` trailing metadata block after it. No fixed
height, truncation, internal scroll, or row measurement is added.

**Rationale**: CSS grid already equalizes tracks in a row; the current break is the
content-sized wrappers and `items-start`. Content-driven stretch preserves natural mobile heights,
lets Spanish rows grow, and keeps single-card groups natural. Moving the state tag below the
description follows the spec's definition of trailing metadata and makes one consistent card
skeleton for both Home and product pages.

**Alternatives considered**:
- Fixed height or `min-height` per breakpoint: rejected; truncates Spanish and violates FR-012.
- JS row-height measurement/`ResizeObserver`: rejected; unnecessary, adds listeners, and can
  flicker.
- Keeping the state tag above the description: rejected; then the card's bottom metadata would be
  the description, contradicting FR-011 and the spec assumption.
- Forcing uniform heights on Professional Experience: rejected by FR-041 and the spec.

---

## R3. Converting Who It's For into paragraphs and a real list

**Decision**: Add `src/shared/lib/audience.ts` with a pure parser that splits the approved copy on
blank lines (same block boundary as `splitParagraphs`) and returns ordered segments:
- a block whose every non-empty line starts with `- ` becomes `{ kind: 'list', items }` with the
  marker removed and each item trimmed;
- every other block becomes `{ kind: 'paragraph', text }`.

`ProductHero` renders segments in order: paragraphs as `<p>` and list segments as `<ul><li>` inside
the existing Who It's For block, keeping the current heading, gap, reading measure, and conditional
omission. The `max-w-(--layout-faq-measure)` moves from the single paragraph to the block wrapper.

**Rationale**: The approved copy already contains the intended structure (`\n\n` blocks and `- `
lines) in both locales; the defect is presentation. A segment model preserves any lead/intro/closing
paragraphs without inventing copy, strips the literal markers, and exposes one list with five items
per product. Using the same blank-line boundary as the existing editorial renderer keeps behavior
consistent.

**Alternatives considered**:
- Hard-coding a lead/list/closing shape: rejected; the copy has an introductory "who:" line and
  the parser should stay robust if that block count changes.
- Splitting only on `\n` and assuming the list is always last: rejected; fragile.
- Editing the i18n strings into structured arrays: rejected; copy changes are out of scope and
  would require content approval.
- Rendering `- ` as styled text: rejected; fails list semantics and the literal-marker criterion.

---

## R4. Technology entries as badges

**Decision**: In `ProductTechnical`, render the Technology (`kind === 'stack'`) items as a wrapping
`<ul>` of badge `<li>` elements. Each approved record label is split on commas, trimmed, and
filtered for empties; every segment becomes one badge in source order. Category labels stay above
their group, the list remains an ordered list of items, and no text is altered. Architecture group
headings/bodies are unchanged.

**Rationale**: The approved stack records currently store one comma-separated label per category
(e.g., "React 19, TypeScript 5.9, ..."), so "each technology appears as a badge" requires presenting
the approved segments rather than one oversized pill. Comma splitting does not change characters,
only segmentation. Wrapping with `flex flex-wrap` prevents horizontal overflow at 375 px, and the
`break-words` badge style handles long names.

**Alternatives considered**:
- One badge per existing TechnicalItemView: rejected; it would render a whole category sentence as
  one badge and fail the scannability goal.
- Splitting in the presenter/content model: rejected; the segmentation is purely presentational and
  should not change approved record identity, keys, or evidence mapping.
- A new token/component for badges: rejected; the existing pill/tag treatment is already used by
  capability, Skills, and experience tags.

---

## R5. Explore project link as the card footer action

**Decision**: Keep the single native `<a>` as the only interactive element. Move it to the card
footer with `mt-auto pt-(--space-4)`, add a visible underline treatment, and add a decorative
trailing `ArrowRightIcon`. The anchor owns `ecosystem-explore-link`; the arrow owns
`ecosystem-explore-arrow`. CSS moves the arrow by `--space-1` only for
`.ecosystem-explore-link:hover` under the pointer-capable media and for
`.ecosystem-explore-link:focus-visible`, with `--motion-duration-fast`/`--motion-easing-standard`;
reduced motion removes the transition and translation. The pending span keeps its current markup
and gains no arrow, link treatment, or cursor.

**Rationale**: The spec requires footer alignment, a readable underline, a directional indicator,
and link-only movement. Scoping the hover selector to the anchor itself prevents card-wide hover
from triggering the arrow. No image, title, description, availability, or article wrapper gets a
handler or link styling, so the approved access model and SC-010 image stability are unchanged.

**Alternatives considered**:
- Making the card or image clickable: explicitly out of scope and prohibited by FR-018.
- Using a group on the whole card: rejected; the arrow would move when hovering empty card space.
- A React hover state: rejected; CSS focus/hover selectors cover the states with less code.
- Reusing `ExternalLinkIcon`: rejected; an internal detail link needs a directional arrow, not an
  external-context icon.

---

## R6. Professional Experience hierarchy and active state

**Decision**: Add presentation-only hierarchy cues using existing tokens:
- Employer root: white surface, hairline border, larger padding; organization as a small uppercase
  eyebrow, role as the existing H3, and location/date in one wrapping metadata row with the date
  range in `font-nav` and tabular numerals for comparison.
- Project root: `bg-surface-subtle` + hairline border + logical start margin/indent; H4 client name.
- Achievement root: transparent, separated by a top hairline and start indent; H5 title.
- Expanded employer/project roots get a subtle `ring-1 ring-inset ring-teal-primary` +
  `shadow-small` active state; the chevron rotation remains the non-color state cue.
- Employer and project prose paragraphs get `max-w-(--layout-faq-measure)`; technology and project
  collections keep the available width.

Extend `Disclosure` with an optional `activeClassName` and a root `data-disclosure-root` +
`data-expanded` state hook so the active state follows the real expansion state without moving
state out of the primitive.

**Rationale**: The current hierarchy is flat because white cards contain white cards and metadata
competes with the role. Surface lightness, hairline borders, indentation, type scale, and a
non-translating active elevation distinguish the three levels in grayscale without a timeline rail,
date column, brand mark, or new layout language. The active state combines a ring (structure) and
shadow (elevation) with the chevron (state), so it does not rely on color alone. The reading measure
addresses long prose while letting tags and project lists use the width.

**Alternatives considered**:
- A timeline rail or date column: explicitly out of scope.
- Reordering copy or changing headings: rejected by FR-040 and heading-order requirements.
- Color-only active state: rejected by FR-029 and the grayscale success criterion.
- A separate experience-state store: rejected; the expansion state already lives in `Disclosure`.

---

## R7. Preserving the disclosure animation and focus behavior

**Decision**: Keep the existing `Disclosure` markup, grid-template-rows 0fr/1fr transition,
opacity transition, chevron rotation, `inert`/`aria-hidden` collapsed state, and motion tokens
unchanged. The only primitive changes are the optional active class and data hooks. Do not add
`overflow-hidden`/`overflow-clip` changes, height measurement, or a different animation approach.

**Rationale**: The current CSS-grid disclosure is already reduced-motion-safe, keeps the control
outside its clipping box, and lets nested panels grow independently. The hierarchy work changes
surfaces, borders, spacing, and measure but not the animated container, so the smooth expand/collapse,
chevron synchronization, and rapid-toggle consistency are preserved rather than reimplemented.

**Alternatives considered**:
- Replacing the grid transition with Motion height/layout animation: rejected; adds runtime
  animation and risk for no requirement.
- Removing the clipping box when expanded: rejected; it can paint content outside the growing row
  during the transition and cause flicker.
- A new accordion primitive: rejected; unnecessary duplication.

---

## R8. Equal-width and equal-height Hero action pair

**Decision**: Replace the flex action row with one grid:
`grid w-full auto-rows-fr grid-cols-1 gap-(--space-3)` and, from `sm`, a content-sized wrapper
capped to the text column: `sm:w-max sm:max-w-full sm:grid-cols-[repeat(2,minmax(0,1fr))]`.
Both `ButtonLink`s receive `w-full justify-center text-center`. No hover/focus size utilities are
added; the existing variants, labels, order, hrefs, and minimum target height stay.

**Rationale**: Equal `1fr` tracks give both actions the same width; grid stretch plus `auto-rows-fr`
give both the same height when stacked or when one label wraps. A content-sized wrapper keeps the
pair from stretching across the whole Hero column, satisfying the out-of-scope constraint, while
`max-w-full` and wrapping prevent overflow and truncation for the longest Spanish labels and 200%
zoom. Native anchors remain unchanged semantically.

**Alternatives considered**:
- `sm:w-auto` with flex: rejected; each button keeps its own label width.
- Full-width two-column buttons at desktop: rejected; the spec excludes overpowering the Hero
  composition.
- Hard-coded min-width: rejected; locale-unsafe and prohibited by FR-050.
- Fixed height: rejected; text wrapping and 200% zoom must remain possible.

---

## R9. Validation without layout engines in unit tests

**Decision**: Use DOM contract tests for structure, semantics, classes, attributes, and CSS source
guards; use the quickstart's browser measurement and keyboard/touch/reduced-motion checks for
layout equality, hover, overflow, and focus-ring visibility. Update the 016 product-motion contract
from "hover lift only on gallery" to the 017 region allow-list, and amend the existing
Skills/Features/Technical tests that asserted the old behavior.

**Rationale**: jsdom does not compute grid track sizes, `:hover`, or focus-ring clipping. The
project already separates behavior contracts from manual visual validation. This keeps the
automated suite honest and avoids brittle style snapshots.

**Alternatives considered**:
- A browser/E2E dependency: rejected; not approved and unnecessary for this polish scope.
- Pixel/screenshot snapshots: rejected; no visual regression tool is approved (DEF-19).
- Claiming measured equality from jsdom: prohibited; results would be fabricated.
