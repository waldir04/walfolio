# Contract: Project Link Card

**Feature**: `011-product-detail-consistency`  
**Covers**: FR-001–FR-017, FR-070–FR-075, AC-001–AC-005  
**Consumers**: `ProductLinks` on both product detail pages, in both locales.

## Input

Each approved link resolves to a `ProjectLinkCardView` with:

```text
id, kind, kindLabel, label, cardLabel, description, href,
external, newContext, lastVerified, icon, projectName, accessibleName
```

Only views produced after approval/destination/verification gating are rendered. Preview example
rows use a separate non-link card shape.

## Section contract

- The section keeps `id="links"` and its existing H2 heading from `product.linksHeading`.
- The section keeps its existing position in the page order.
- Approved cards render in an unordered list; one list item per card.
- The grid is one column at narrow widths and may use two equal columns when space allows.
- The single approved card does not stretch to an unbounded width; it occupies its grid column.
- No width produces horizontal overflow, clipping, overlap, or truncated description text.
- The section is omitted only when no approved card and no preview example row exists.

## Card structure

```text
<li>
  <a data-project-link-card aria-label="[composed name]" aria-describedby="[id]-description">
    <span aria-hidden="true">[destination icon]</span>
    <span>[cardLabel]</span>
    <span aria-hidden="true">[external-link indicator]</span>
    <span id="[id]-description">[description]</span>  ← visible
  </a>
</li>
```

The description may be laid out as a visible block inside the link. Its exact element is not
prescribed, but it must be visible and programmatically referenced. The icon and external-link
indicator must be decorative (`aria-hidden="true"`, `focusable="false"`).

The retained `kindLabel` remains in the view model for process artifact links and generic platform
use. It is not rendered inside the card, so the old visible "Source code" / "Live product" kind
wording must not appear as card content.

## Accessible name and description

- The accessible name is composed with `aria-label` and includes the visible `cardLabel` and the
  viewed `projectName`.
- When `external && newContext`, the accessible name also announces a new context using the
  existing localized `common.externalNewContext` wording.
- The visible description is referenced with `aria-describedby="[id]-description"` on the link and
  is therefore announced once as a description, not duplicated inside the name.
- The icon and visual external-link indicator must not add duplicate names.
- Example: a Walday English source card yields a name equivalent to
  "GitHub, Walday, opens in a new tab" and a description equivalent to
  "Explore the source code and development history."

## Behavior

- The whole intended card area is one native `<a>`.
- No nested link, button, input, or other interactive control appears inside the card.
- `href` is exactly the approved record destination.
- External new-context links set `target="_blank"` and `rel="noopener noreferrer"`.
- External links expose the existing `data-external="true"` marker.
- Keyboard: standard link activation (Enter); visible focus indicator using the existing focus
  outline token; focus is not trapped or redirected.
- Pointer: hover and active states are distinguishable and cause no layout shift.
- Minimum effective target size is at least `layout-target-min` (44 px). This reuses the existing
  token without changing its documented `Proposed` status.
- Text and background contrast meet the project's WCAG 2.2 AA internal target in every state.
- Long Spanish labels and descriptions wrap without truncation, ellipsis, or clipping.

## Content contract

- GitHub label: "GitHub" in both locales.
- GitHub description: "Explore the source code and development history." / "Explora el código
  fuente y el historial de desarrollo."
- Demo label: "Live Demo" / "Demo en vivo" (only if a real approved demo destination exists).
- Demo description: "Explore the deployed application." / "Explora la aplicación desplegada."
  (only if a real approved demo destination exists).
- No demo card, disabled card, placeholder, or "coming soon" card renders while no demo exists.
- Card content is project-specific; the pattern is shared.
- Every production card has an approved description. If a non-production or future record has no
  approved description key, the card renders without one; no description is invented.

## Preview example contract

- A preview example item renders a dashed, non-link card with the review marker and retains the
  existing `data-link-example="true"` hook.
- It contains no `href`, `button`, `aria-disabled="true"`, or invented destination.
- It is not presented as an approved production link.

## Test obligations

- Both product pages and both locales render the card structure.
- Card declarations: GitHub icon hidden, visible "GitHub", approved description, external indicator
  hidden, one link, no nested interactive controls, and no visible kind label.
- Accessible name includes the project and label; `aria-describedby` resolves to the description.
- New-context wording appears only for external new-context links.
- Source href is exactly the approved repository for each product.
- `target`/`rel` appear only for external new-context cards.
- Keyboard focus reaches the card and activation works.
- `target-size.contract.test.ts` names `ProductLinkCard.tsx` in its target-source list.
- No demo card or placeholder appears.
- Long Spanish copy wraps at 375, 768, 1024, 1280, and 1440 px.
