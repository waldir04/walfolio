# D-023: Card Interaction and Layout Polish

| Field | Value |
| --- | --- |
| Status | Proposed (owner approval pending for the hierarchy, hover, badge, and Hero-pair decisions) |
| Date | 2026-12-09 |
| Owner | Walfolio owner |
| Related | `specs/017-card-interaction-and-layout-polish/spec.md`; `specs/017-card-interaction-and-layout-polish/plan.md`; `specs/017-card-interaction-and-layout-polish/contracts/card-interaction-layout.contract.md`; `docs/decisions/D-022-product-detail-motion.md` |

## Context

Spec 016 / D-022 stated that the pointer-only hover lift appears only on gallery item wrappers.
Spec 017 refines product-detail card interaction, capability-card layout, the Who It's For block,
Technology presentation, the Wal Ecosystem Explore action, the Professional Experience hierarchy,
and the Home Hero action pair. The work is presentation-only: no new dependency, token, content,
image, route, or data change.

## Decisions

1. **D-022 hover-scope amendment** — The hover lift is no longer gallery-only. Product Feature
   cards reuse `hoverLift` (4 px whole-card `translate`). Process steps use a group lift: the
   step's inner content translates while the `<li>` and its left rule stay fixed. Architecture
   nodes use `shadow-small` emphasis with no translation, so connector geometry and the first
   layer's border/bg emphasis remain intact. Static cards, nodes, and steps stay non-focusable,
   non-clickable, and use no link cursor.
2. **Ecosystem directional arrow** — The single Explore link remains the only interactive control.
   It sits in the card footer, keeps the underline, and gains a decorative trailing arrow that
   shifts only on the anchor's own pointer hover and `:focus-visible`. Pending cards gain no link,
   arrow, or cursor.
3. **Equal-height capability cards** — Row grids stretch; the `<li>`, item wrapper, and article are
   `h-full`; the description grows; the status/technology metadata is one bottom-aligned trailing
   block. No fixed height, truncation, or measurement.
4. **Semantic audience list** — A pure `shared/lib/audience` parser segments the approved copy into
   paragraphs and list blocks. The Who It's For block renders `<p>`, a real five-item `<ul>`, and
   the closing `<p>`; no literal `- ` remains. Absent audience still omits the whole block.
5. **Technology badges** — Approved comma-separated stack labels split into one badge `<li>` per
   trimmed segment inside a wrapping `<ul>`. Architecture headings/bodies are unchanged.
6. **Professional Experience hierarchy** — Employer → project → achievement are distinguished by
   surface, hairline border/separator, logical start indent, heading level, and a subtle active
   ring/shadow while expanded. Copy, disclosure animation, chevron synchronization, focus rings,
   reduced-motion behavior, and independent nested state are preserved.
7. **Hero action pair** — One grid owns both actions: equal `1fr` rows when stacked and equal `1fr`
   columns in a content-sized wrapper capped to the available width from `sm`. Labels may wrap;
   neither action truncates, and hover/focus does not change size. Variants, order, and hrefs are
   unchanged.
8. **Motion and input guards** — Every new static hover response is gated by
   `@media (hover: hover) and (pointer: fine)` except the link's keyboard `:focus-visible` arrow.
   `@media (prefers-reduced-motion: reduce)` removes movement, transitions, and shadow emphasis.

## Consequences

- The D-022 "gallery-only hover" statement is superseded by the region allow-list in decision 1.
- The hover, hierarchy, badge, and Hero-pair values are Proposed and require owner acceptance.
- Visual and responsive validation must come from the running implementation at 375, 640, 768,
  1024, 1280, and 1440 px in EN and ES; design references are not evidence.

## References

- `specs/017-card-interaction-and-layout-polish/spec.md`
- `specs/017-card-interaction-and-layout-polish/plan.md`
- `specs/017-card-interaction-and-layout-polish/contracts/card-interaction-layout.contract.md`
- `docs/decisions/D-022-product-detail-motion.md`
