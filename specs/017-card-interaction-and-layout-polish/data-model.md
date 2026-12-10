# Phase 1 Data Model: Card Interaction and Layout Polish

**Feature**: `017-card-interaction-and-layout-polish` | **Date**: 2026-12-09

There is no persisted or networked data. This document describes the small presentational models
and DOM/state contracts added or clarified by the feature. Existing content, evidence, approval,
and route models are unchanged.

## 1. Audience block

### `AudienceSegment`

```ts
type AudienceSegment =
  | { readonly kind: 'paragraph'; readonly text: string }
  | { readonly kind: 'list'; readonly items: readonly string[] };
```

Source: approved `IntroductionView.audience` string in
`src/shared/i18n/en.ts` / `es.ts` and resolved by `toIntroductionView`.

Parsing rules:
- Split on blank-line boundaries (`\r?\n(?:[ \t]*\r?\n)+`), then trim and drop empty blocks.
- A block is a list when every non-empty line matches `^-\s+`; items are the lines with the marker
  removed and trimmed.
- Every other block is a paragraph; internal single newlines remain part of the paragraph text as
  rendered by the browser's normal whitespace collapsing.
- Empty input or an audience of `null` produces no segments and therefore no heading/block.

Validation:
- At least one item and exactly five items for each published product in both locales.
- No rendered text starts with `- `; no empty `<li>`.
- Paragraph/list order matches the approved copy order.
- The block is omitted entirely (heading, wrapper, spacing) when `audience` is `null`.

Consumers: `ProductHero` (Who It's For). No other section uses this parser.

## 2. Technology badge view

### `TechnologyBadge`

```ts
type TechnologyBadge = {
  readonly id: string;     // `${technicalItemId}-${segmentIndex}`
  readonly label: string;  // approved comma-separated segment, trimmed
};
```

Derivation rules:
- Applies only to `TechnicalGroupView.kind === 'stack'` items.
- Split the approved item label on `,`, trim each segment, and drop empty segments.
- Preserve source order and characters; do not translate, abbreviate, or rewrite.
- A label without commas yields one badge.
- Architecture (`kind === 'architecture'`) headings/bodies are not split.

Validation:
- The rendered Technology subsections remain ordered lists of list items.
- Badge text concatenated with the original comma separators equals the approved label text.
- Wrapping uses `flex flex-wrap`; no fixed width, truncation, or horizontal overflow.
- Category labels remain visible above their groups.

## 3. Capability card layout contract

Existing `CapabilityCardProps` is unchanged. The shared article gains layout behavior only.

| Slot | Order | Behavior |
| --- | --- | --- |
| Icon | optional | Unchanged conceptual icon |
| Title | H3 | Unchanged |
| Description | after title | `flex-1`, grows to absorb spare card height |
| Trailing metadata | last | Status tag and/or technology tags, `mt-(--space-4)`, bottom-aligned |

Row rules:
- The card fills its grid cell (`h-full` on the article, wrappers, and `<li>`).
- Grid stretch makes cards in the same row share top/bottom edges.
- No fixed height, truncation, internal scroll, or JS measurement.
- Single-column mobile cards keep their natural content height because each occupies its own row.
- Single-card groups do not imply a comparison row.
- Spanish copy grows the row; it never clips or overlaps.
- Professional Experience is excluded from this policy.

## 4. Hover response contract

```ts
type HoverResponse = 'lift' | 'group-lift' | 'shadow' | 'directional';
```

| Target | Response | Hook | Movement |
| --- | --- | --- | --- |
| Product Feature card | `lift` | `hoverLift` / `data-hover-lift="true"` | Whole card translates up 4 px |
| Process step | `group-lift` | `data-hover-lift-group="true"` + target class | Inner content translates up 4 px; `<li>` rule fixed |
| Architecture node | `shadow` | `data-hover-shadow="true"` | No translate; `shadow-small` emphasis |
| Ecosystem Explore link | `directional` | `data-ecosystem-explore-link` + arrow class | Arrow shifts 4 px on link hover/focus only |

Invariants for all static hover targets:
- No focusable element, no `cursor: pointer`, no click handler, no navigation.
- CSS applies under `@media (hover: hover) and (pointer: fine)` only.
- `@media (prefers-reduced-motion: reduce)` removes movement/transition/shadow response.
- No state is stored; touch devices cannot retain a sticky transform.
- Existing artifact links and their own hover/focus treatment are unaffected.

## 5. Disclosure state extension

```ts
type DisclosureProps = {
  // existing props unchanged
  readonly activeClassName?: string;
};
```

DOM contract on the root element:
- `data-disclosure-root="true"`.
- `data-expanded="true" | "false"` mirrors the local expansion state.
- `activeClassName` is appended only while expanded.
- The button keeps `aria-expanded`, `aria-controls`, and the text-plus-chevron affordance.
- The collapsed panel remains `inert` and `aria-hidden`; expanded content is available.
- The grid-row/opacity/chevron transition and motion tokens are unchanged.

Used by `EmployerCard` and `ProjectCard` for `ring-1 ring-inset ring-teal-primary` +
`shadow-small`; achievements remain without an active surface state.

## 6. Professional Experience hierarchy

| Level | Surface | Border/separator | Indent | Type |
| --- | --- | --- | --- | --- |
| Employer | Section white | Hairline, `rounded-card` | None | Eyebrow organization, H3 role, metadata row |
| Client project | `surface-subtle` | Hairline, `rounded-card` | Start margin | H4 client |
| Achievement | Transparent | Top hairline | Start margin | H5 title |

Rules:
- Distinguishability must survive grayscale: surface lightness, border, indentation, type, and
  elevation are used; color is not the only cue.
- Organization, role, location, and date remain visible while collapsed; the date row is
  consistent and comparable.
- Expanded employer/project prose uses `max-w-(--layout-faq-measure)`; tags/projects use the width.
- At 375 px, indentation plus padding must not cause horizontal overflow or collapse the measure.
- Card heights grow with content; no uniform employer height.
- Copy, role/project/achievement content, dates, locations, organizations, and marks are unchanged.

## 7. Hero action pair layout

| Condition | Width | Height |
| --- | --- | --- |
| Stacked (`< sm`) | Both `100%` of the pair wrapper | Equal `1fr` auto rows |
| Side by side (`>= sm`) | Equal `1fr` columns, wrapper `w-max` capped to `100%` | Shared row height |
| Longest localized label | Wraps if needed; no truncation/ellipsis | Both share the tallest height |
| Hover/focus/pressed | No size change | No size change |

Invariants:
- Native anchors, labels, order, hrefs, variants, and minimum target height unchanged.
- Pair is content-driven; no English-only width and no fixed height.
- `justify-center`/`text-center` keeps wrapped labels centered.
- Focus ring remains visible and must not alter rendered size.
- At 200% text zoom both remain equal or stack together without horizontal scrolling.
