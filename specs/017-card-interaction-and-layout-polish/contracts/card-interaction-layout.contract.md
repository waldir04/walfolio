# UI Contract: Card Interaction and Layout Polish

**Feature**: `017-card-interaction-and-layout-polish` | **Date**: 2026-12-09 | **Spec**: [../spec.md](../spec.md)

This contract defines the observable DOM, semantic, CSS, and interaction guarantees. It applies to
Home (EN/ES), Walday (EN/ES), and Walplay (EN/ES). It supplements the spec; if a statement conflicts
with the spec, the spec wins.

## 1. Semantic and accessibility invariants

- No static Feature card, architecture node, or process step gains a link, button, `tabindex`,
  click handler, or `cursor: pointer`.
- The only interactive navigation controls remain: existing anchors, disclosure buttons, and the
  single Explore project link per published ecosystem card.
- Heading order is unchanged: page H1, section H2, employer H3, project H4, achievement H5; product
  feature titles remain H3 inside non-heading state groups.
- Who It's For exposes one `<ul>` with list semantics; paragraphs remain `<p>`.
- Technology entries remain ordered `<li>` items inside their category group.
- Collapsed disclosure panels remain `inert` and `aria-hidden`; expanded content is available.
- Focus indicators remain visible; the feature must not remove or clip them.
- `prefers-reduced-motion: reduce` removes all new movement/transition/shadow hover responses while
  keeping content fully visible.
- `@media (hover: hover) and (pointer: fine)` gates every new static hover response; touch-only
  input cannot retain a sticky state.

## 2. Hover contract

| Target | Required hook | Required behavior | Forbidden |
| --- | --- | --- | --- |
| Feature card | `[data-hover-lift="true"]` | 4 px `translate` lift via `.motion-hover-lift` | focusability, cursor, navigation |
| Process step | `[data-hover-lift-group="true"]` on `<li>`; `motion-hover-lift-target` on inner content | inner content lifts; left rule stays | moving the border/rule, overriding link focus |
| Architecture node | `[data-hover-shadow="true"]` | `shadow-small` on hover; no translate | moving geometry/connectors, erasing emphasis |
| Ecosystem link | `[data-ecosystem-explore-link]` + arrow class | arrow shifts 4 px on link hover/focus | card-wide hover trigger, movement on pending cards |

CSS acceptance:
- Every hover rule is inside `@media (hover: hover) and (pointer: fine)` except the link's
  `:focus-visible` rule, which must remain keyboard-accessible.
- `prefers-reduced-motion: reduce` resolves each hover to `translate: none`, no transition, and no
  shadow emphasis.
- No `setTimeout`, `requestAnimationFrame`, pointer listeners, or per-card observers are added.

## 3. Equal-height capability cards

- Row containers use grid stretch; the `<li>`, item wrapper, and `article` are `h-full`.
- `CapabilityCard` is `flex h-full flex-col`; description is `flex-1`; the trailing metadata block
  is the last child and contains the status tag and/or technology tags.
- Home Skills must not set `items-start` on the card grid.
- No fixed `height`/`min-height` on cards; no truncation, line clamp, overflow scroll, or measurement.
- Single-column mobile cards keep natural height; single-card groups do not create a comparison row.
- Rows grow for longer Spanish content.

DOM acceptance:
- In a multi-card row, all cards share the row's top/bottom edges (manual measurement).
- Every card's last child is the trailing metadata block when metadata exists.
- Trailing metadata top edges align across a row (manual measurement).

## 4. Who It's For

- The block renders `<p>` paragraph(s), then a `<ul>` of five `<li>` items, then the closing `<p>`
  for both products and locales.
- No rendered text node begins with `- `.
- Screen readers announce a list with five items.
- When `audience` is `null`, the heading, wrapper, and spacing are absent and no empty `<p>` remains.
- The block keeps its existing `max-w-(--layout-faq-measure)` measure.

Automated evidence: `src/test/audience.test.ts` parser cases plus `ProductHero` rendered structure.

## 5. Technology badges

- Technology entries render as `<li>` badges inside a wrapping `<ul>`; each approved comma-separated
  segment becomes one badge, trimmed, in source order.
- Category labels remain visible above their groups.
- No truncation, ellipsis, fixed width, or horizontal overflow at 375 px.
- Architecture headings/bodies are not converted to badges.
- Badge text preserves the approved localized characters and order.

## 6. Ecosystem Explore link

- Published card: exactly one `<a>` with `href`, footer-aligned (`mt-auto`), visible underline,
  trailing decorative arrow (`aria-hidden`), and minimum 44 px target.
- Arrow movement is triggered by the anchor's own `:hover` (pointer-capable) and `:focus-visible`.
- Clicking or activating the image, title, description, availability, or empty card space performs
  no navigation; those elements are not links and use no link cursor.
- Image `src`, `width`/`height`/aspect ratio, and framing are unchanged (SC-010).
- Pending card: no link, no arrow, no link styling, no cursor change; the existing `aria-disabled`
  non-link remains.

## 7. Professional Experience

- Three distinguishable levels: employer (white, hairline border, role H3), project
  (`surface-subtle`, border, start indent, H4), achievement (transparent, top hairline, start
  indent, H5).
- Grayscale review can distinguish levels via surface, border, indent, type, and elevation.
- Collapsed employer summary shows organization, role, location (when documented), and date range;
  dates are visually comparable across employers.
- Expanded employer/project roots expose `data-disclosure-root="true"` and
  `data-expanded="true"`; the active styling adds a ring and shadow (non-color cues).
- Expanded employer/project prose uses the existing reading measure; tags and project lists may use
  the available width.
- At 375 px, indent plus padding does not cause horizontal overflow or unreadable measure.
- Disclosure button text + chevron, aria attributes, panel transition, chevron rotation, `inert`
  collapsed content, reduced-motion immediacy, and independent nested state are unchanged.
- Copy, dates, locations, organizations, technologies, projects, and achievements are unchanged;
  no brand mark or new layout language is added.
- Card heights grow with content; Professional Experience is not equal-height locked.

## 8. Hero action pair

- Both actions are native anchors with unchanged labels, order, hrefs, and variants.
- Stacked: both occupy the same 100% width and equal height.
- Side by side: both occupy equal width and equal height regardless of label length/locale.
- The pair is content-sized and capped to the available text column; it does not stretch across the
  whole column.
- Long labels may wrap; neither is truncated, ellipsized, or horizontally overflowing.
- Hover, focus-visible, active, and pressed states do not change rendered size or shift the pair.
- The primary filled and secondary outlined variants remain visually distinct.
- 200% text zoom keeps the pair equally sized or stacked without horizontal scrolling.
- Focus rings remain visible and unclipped.

## 9. Preserved behavior (regression guards)

- Pending product cards, absent audience, no-JavaScript/prerendered output, print output, and
  keyboard navigation behave as before.
- Product copy, availability states, evidence/approval gating, routes, locale switching, metadata,
  and image assets are unchanged.
- No new dependency, token, animation library, backend, CMS, auth, analytics, or tracking.
- Existing 015/016 entrance motion remains intact; 017 adds no observer, boundary, or section fade.

## 10. Test and evidence matrix

| Area | Automated | Manual (`quickstart.md`) |
| --- | --- | --- |
| Hover hooks and CSS guards | DOM/class assertions + CSS source checks | Pointer hover, touch tap/scroll, reduced motion |
| Equal heights | `h-full`/grid/trailing-order assertions; old no-equal-height test amended | Measure rows at 768/1024/1280/1440, EN/ES |
| Audience | Parser unit tests; 5-item list; no `- ` text; absent omission | Screen-reader list count, both locales |
| Technology badges | Badge `<li>` counts/order; no architecture badges; wrapping classes | 375 px overflow in both locales |
| Ecosystem link | One link; footer classes; arrow hook; pending non-link | Click image/body; hover/focus arrow; reduced motion |
| Experience hierarchy | Level classes, active data hooks, measure classes | Grayscale review, expand/collapse, nested focus ring |
| Hero pair | Grid/equal-track classes; unchanged anchors/variants | Measure at 375/640/768/1024/1280/1440, EN/ES, 200% zoom |

Automated tests cannot prove pixel equality, hover rendering, overflow, or focus-ring clipping;
those results must come from the running implementation, never from design references or mockups.
