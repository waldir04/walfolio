# Quickstart: Validating Card Interaction and Layout Polish

**Feature**: `017-card-interaction-and-layout-polish`

This guide proves the feature end-to-end. Implementation details live in `plan.md`, `data-model.md`,
and `contracts/card-interaction-layout.contract.md`.

## Prerequisites

- Node.js 26 LTS (D-001) and repository dependencies installed (`npm install`).
- Branch `feat/017-card-interaction-and-layout-polish`.
- A browser with fine-pointer hover, touch emulation, `prefers-reduced-motion`, and 200% zoom.
- A keyboard and, ideally, a screen reader for the audience list.
- Design references are not evidence; record only captures from the running implementation.

## 1. Quality gates

```bash
npm run lint
npm run format:check
npm run typecheck
npm run test
npm run build
```

Expected: all pass. `test` includes the amended card/motion/experience tests and the new audience
parser test. `build` prerenders both products in both locales and runs `scripts/check-dist.mjs`.

## 2. Focused automated evidence

```bash
npx vitest run \
  src/test/audience.test.ts \
  src/test/product-motion.contract.test.tsx \
  src/pages/product/ui/sections/ProductFeatures.test.tsx \
  src/pages/product/ui/sections/ProductTechnical.test.tsx \
  src/pages/product/ui/sections/ProductProcess.test.tsx \
  src/pages/product/ui/sections/ArchitectureDiagram.test.tsx \
  src/pages/product/ui/sections/ProductHero.test.tsx \
  src/pages/home/ui/sections/SkillsSection.test.tsx \
  src/pages/home/ui/sections/HeroSection.test.tsx \
  src/pages/home/ui/sections/ExperienceSection.test.tsx \
  src/shared/ui/ProductCard.test.tsx \
  src/shared/ui/Disclosure.test.tsx
```

Expected:
- Audience renders one five-item `<ul>` and no literal `- ` text in EN/ES.
- Technology badges are list items in approved order; architecture stays headings/bodies.
- Feature cards expose `data-hover-lift`; process steps expose group/target hooks; nodes expose the
  shadow hook; no static target is focusable or a link.
- Capability cards and wrappers expose the full-height/grid policy; trailing metadata is last.
- Ecosystem published cards expose exactly one link and the arrow hook; pending cards expose none.
- Experience roots expose `data-expanded`; active class appears only when open; prose has the
  reading measure.
- Hero actions use the equal-track grid and unchanged anchors/variants.
- CSS source contains the pointer-capable and reduced-motion guards for every new hover response.

## 3. Run the site

```bash
npm run dev
```

Open:
- `/` and `/es/`
- `/products/walday/` and `/es/products/walday/`
- `/products/walplay/` and `/es/products/walplay/`

## 4. Manual scenarios

### 4.1 Static hover responses (product pages)

1. With a mouse/trackpad, hover each Feature card, architecture node, and process step. Confirm a
   restrained response, a default arrow cursor, and no navigation or focus change.
2. Confirm the process step's left rule does not move, its artifact link keeps its own hover/focus,
   and architecture connectors/emphasis do not shift.
3. On a touch device or touch emulation, tap and scroll: no sticky hover remains.
4. With OS reduced motion enabled, hover again: no movement, shadow response, or transition.

### 4.2 Equal-height cards

1. At 768, 1024, 1280, and 1440 px, compare cards in each Home Skills row and each product Feature
   state group. All cards in a row share top/bottom edges.
2. Confirm the last metadata (state or tags) aligns across the row and no bottom dead space remains.
3. Switch to Spanish; confirm rows grow without clipping, overlap, or internal scroll.
4. At 375 px, confirm cards stack at natural height with no artificial empty space.
5. Confirm a single-card group has no implied comparison row.

### 4.3 Who It's For

1. On both products and locales, confirm a lead paragraph (and any introductory "who:" paragraph),
   five bullets, and a closing paragraph.
2. Confirm no visible `- ` markers and no horizontal overflow at 375 px.
3. With a screen reader, confirm the list is announced as a list with five items.
4. Confirm an absent audience still omits the heading and block.

### 4.4 Technology badges

1. On both products, confirm each Technology entry is a badge under its category label.
2. Confirm badges wrap at 375 px in both locales with no truncation or horizontal overflow.
3. Confirm a screen reader still announces list items in the approved order.
4. Confirm Architecture headings/bodies are not badge-converted.

### 4.5 Wal Ecosystem Explore link

1. On Home, confirm the link is visually distinct with a trailing arrow, sits at the card footer,
   and is the only clickable control.
2. Hover and focus the link: the arrow shifts subtly; hovering the image or empty card space does
   not move it. Clicking the image/title/body performs no navigation.
3. Confirm the focus indicator is visible and reduced motion removes the arrow movement.
4. Confirm pending cards keep the non-interactive state and images are pixel-identical in source,
   dimensions, ratio, framing, and cropping.

### 4.6 Professional Experience hierarchy

1. At 375, 768, and 1440 px, confirm employer, project, and achievement levels are distinguishable
   by surface, border, indent, type, and elevation; check a grayscale view.
2. Confirm organization, role, location, and dates are scannable while collapsed and dates align
   consistently across employers.
3. Expand Globant and its projects; confirm open roots show the subtle active ring/shadow, the
   chevron stays synchronized, and the panel animates smoothly with no jump, flicker, or clipping.
4. Confirm expanded prose respects the reading measure while tags/projects use the available width.
5. Tab through nested controls; confirm focus rings stay visible and unclipped. Toggle rapidly; the
   final state is consistent with no duplicated or lost content.
6. Repeat under reduced motion: state changes immediately and all content remains available.

### 4.7 Hero action pair

1. At 375, 640, 768, 1024, 1280, and 1440 px, in EN and ES, measure both actions. Widths and heights
   must be within 1 px of each other in both stacked and side-by-side states.
2. Confirm the longest Spanish labels are not truncated or overflowing; if they wrap, both actions
   remain equal height.
3. Hover, focus, and press each action; confirm no size change or pair shift.
4. At 200% zoom, confirm the pair remains equal or stacks together with no horizontal scrolling.
5. Confirm the primary filled and secondary outlined variants remain distinct and focus rings stay
   visible and unclipped.

## 5. Evidence to capture

- EN/ES screenshots or recordings of: a product Feature row, Who It's For with list, Technology
  badges at 375 px, the Experience hierarchy expanded, and the Home Hero pair.
- Pointer hover, touch, reduced-motion, and keyboard-focus captures for the static targets and the
  Explore link.
- Row/button measurement notes for each required width and locale.
- State clearly that `Proposed` hierarchy/hover decisions require owner approval; do not present
  them as verified reference behavior.
