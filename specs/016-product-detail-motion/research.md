# Phase 0 Research: Product Detail Motion

**Feature**: `016-product-detail-motion` | **Date**: 2026-12-09

All Technical Context unknowns are resolved. No new dependency, token, or observer pattern is
introduced. The evidence base is spec 015's implemented feature and contract plus the current
product page, gallery, architecture, and test sources.

---

## R1. How to add product item motion without a second reveal system

**Decision**: Extend the existing `src/features/section-motion/` public API. Reuse
`useSectionReveal`/`RevealGroup` for regions that need item orchestration; use a new mount-time
`HeroSequence` for the hero; add `'fade-translate'` to `RevealItem`; add the `gallery` section key.
No section gets a second boundary or a second observer.

**Rationale**:
- `RevealGroup` (`src/features/section-motion/ui/RevealGroup.tsx`) already exposes parent
  `hidden`/`visible` variants and `RevealInstantContext`, and `RevealItem` already clamps delays
  through `choreography.ts`. Features, Technical, and Process keep their `RevealBoundary` (015
  entrance values and single observer); `recipe="stagger"` nests a presentation-only variant
  container so item children follow the boundary's state without a second boundary or observer.
- The gallery is currently outside every boundary (`src/pages/product/ui/sections/ProductGallerySection.tsx`).
  Wrapping its content once in `RevealGroup` with `sectionKey="gallery"` gives it exactly one
  trigger and an opacity-only boundary, matching spec 016 §6.4 and the effect budget (no section
  scale outside the hero portrait). `ProductSectionId` must therefore include `'gallery'`.
- The hero is a mount exception like the Home hero, so it must not use a viewport observer.

**Alternatives considered**:
- A separate product-motion feature importing `motion/react`: rejected — duplicates the contract
  and violates the single-runtime-owner boundary.
- Per-item `useInView`/observers: rejected — forbidden by FR-020/FR-021/FR-022 and 015 §10.
- CSS-only stagger driven by `data-motion-state`: viable but weaker; it couples global CSS to
  gallery internals and cannot share the instant/reduced-motion context as cleanly as variants.

---

## R2. Item effect without per-item scale

**Decision**: Add `RecipeVariant` `'fade-translate'` to `RevealItem`. Its hidden state is
`opacity: 0`, `y: MOTION_REVEAL_OFFSET_PX` with no `scale`; visible is `opacity: 1`, `y: 0`.
Keep `'entrance'` (with `0.98 → 1` scale) for existing Home usage and `'fade-scale'` for the hero
portrait.

**Rationale**: `RevealItem`'s current `'entrance'` variant includes
`MOTION_REVEAL_SCALE_START` (`RevealItem.tsx`), which FR-012 forbids for product items. A new union
member is the smallest typed change and is directly testable.

**Alternatives considered**:
- Reusing `'entrance'`: violates FR-012.
- Adding a boolean `scale={false}` prop: less explicit than a discriminated variant and easier to
  misuse.

---

## R3. Product hero groups and suppression

**Decision**: Extract the existing Home hero mount logic from `HeroReveal` into
`model/heroPlayback.ts` (client-only layout effect; arms only when enabled, no hash, no reduced
motion, no history restore, not already played; completes immediately on reduced-motion change).
Add layout-agnostic `HeroSequence` + `HeroGroup`. Product hero groups, in visual order:

| Index | Group | Variant |
| --- | --- | --- |
| 0 | Back link (the only action) | fade/translate |
| 1 | Title + status tag | fade/translate |
| 2 | Description + The Challenge + Who It's For | fade/translate |
| 3 | Portrait/figcaption | fade/scale (no translate) |

A pure helper (`model/heroGroups.ts`) assigns indices only to present groups so absent content
never leaves an empty stagger step. `HeroSequence` sets `data-motion-section="top"`,
`data-motion-recipe="hero"`, and renders the first frame visible; no observer is created.

**Rationale**: `HeroReveal` hardcodes the Home two-column layout and fixed slots
(`heading/body/actions/portrait`), so it cannot host the product hero's back link, status tag,
challenge, and audience without changing Home. Extracting only the decision hook avoids duplicated
once-only logic and keeps Home tests intact. The product hero has no action-button group; the back
link is the available action, satisfying FR-018's "adapt to available action groups".

**Alternatives considered**:
- Reusing `HeroReveal` with null body/actions: rejected — empty slots and wrong layout.
- Duplicating the mount logic in the product page: rejected — FR-001-style duplication and
  divergent suppression behavior.
- Four fixed indices without collapsing: violates the no-empty-step requirement.

---

## R4. Gallery grid trigger, stagger, and hover lift

**Decision**: `ProductGallerySection` wraps the header and gallery in one
`RevealGroup sectionKey="gallery" recipe="stagger"`. `ProductGallery` wraps the primary figure and
each secondary figure (inside the existing `<li>`) in `RevealItem variant="fade-translate"` with a
running index. The primary is index 0 and secondary items continue from 1; `choreography.ts` caps
the delay at four batches. Item wrappers use `RevealItem`'s new `hoverLift` prop, which applies the
existing `.motion-hover-lift` class and `data-hover-lift="true"`.

**Rationale**:
- One boundary, one observer, no per-item observation (FR-020).
- Keeping the existing `<li>` per secondary item preserves `:scope > li` masonry counts
  (`ProductGallery.test.tsx`, `walplay-gallery.contract.test.tsx`). Wrapping the figure, not
  replacing `<li>`, also preserves `ul li img` queries.
- Hover lift stays CSS-driven under `@media (hover: hover) and (pointer: fine)` in
  `src/app/styles/global.css`, so touch devices never receive a sticky transform (FR-020, SC-017).

**Alternatives considered**:
- Replacing `<li>` with `RevealItem as="li"`: adds no benefit and risks test/layout drift.
- CSS nth-child delays: duplicates choreography and cannot reuse the instant/reduced context.

---

## R5. Architecture node stagger from the existing Technical visibility

**Decision**: `ProductTechnical` keeps `RevealBoundary sectionKey="technical"` and switches its
recipe to `stagger`, which nests a presentation-only variant container inside the 015 boundary
(same `useSectionReveal` hook, same 015 entrance values, one observer). In `ArchitectureDiagram`,
each node's inner card content is wrapped in `RevealItem variant="fade-translate"` with a running
index across layers; the outer `<li data-architecture-node>` keeps its identity, sibling parentage,
and semantics.

**Rationale**: Existing tests assert node counts (4/5), sibling parentage
(`ArchitectureDiagram.test.tsx` L130-133), and text equivalence. Keeping the `<li>` and wrapping
only its content preserves all of them. No connector, SVG, or edge animation is touched
(FR-021). The fifth Walplay node joins the fourth delay batch through `groupIndex`.

**Alternatives considered**:
- Making the `<li>` itself the motion element: possible but changes the tested DOM identity and
  risks applying transform to list geometry; not needed.
- Per-node observers: forbidden.

---

## R6. Features and Process item stagger

**Decision**: Keep each `RevealBoundary` with its existing section key and set `recipe="stagger"`
so items follow the boundary state through the nested variant container. Wrap each `CapabilityCard`
and each process item's content in `RevealItem variant="fade-translate"` with a running index.
Keep one `<li>` per feature card and one `<li>` per process step; keep the process intro outside
item wrappers.

**Rationale**: Preserves `getAllByRole('group')`, `li` counts, heading levels, and the intro/`ol`
position asserted by `ProductFeatures.test.tsx` and `ProductProcess.test.tsx`. No per-line motion
and no second observer (FR-022). Cap behavior is shared with gallery/architecture.

**Alternatives considered**:
- Animating group containers instead of cards: fewer wrappers but a coarser choreography than the
  spec's item stagger; still legal but less faithful to "item fade/translate".

---

## R7. Lightbox open/close/image-change motion

**Decision**: Add `data-lightbox-content="true"` to the existing `.lightbox-layout` wrapper and a
CSS `@keyframes lightbox-content-in` that animates `opacity` from 0 to 1 using
`--motion-reveal-duration` and `--motion-easing-standard`. Trigger it only while `dialog[open]`.
No translate, no backdrop animation, no dual layer, no directional slide. Close is immediate;
image change does not re-run the fade. Reduced motion and print disable the animation explicitly in
`global.css`. No React state, key, timer, focus, or Escape logic is added.

**Rationale**:
- FR-024 asks for a simple fade on open and close, while FR-026/FR-027 preserve native close and
  forbid delaying closing or focus return, and the edge-case list says fade-out must not delay focus
  return. A visible exit fade necessarily keeps the dialog open, so the only compliant reading is an
  open fade with an immediate native close. This is recorded as a resolved interpretation and must
  be accepted by the owner before release.
- FR-025 makes image-change fade optional; omitting it avoids remounting the scroll/zoom region and
  any risk to preserved scroll/zoom behavior (SC-004).
- CSS-only keeps `ImageLightbox` free of runtime animation code and preserves its existing DOM
  parentage asserted by `ImageLightbox.test.tsx`.

**Alternatives considered**:
- Motion `AnimatePresence` exit: delays `dialog.close()` and focus return — rejected.
- `transition-behavior: allow-discrete` on dialog display/overlay: browser-dependent, adds an
  unapproved platform behavior, and risks scroll-lock/top-layer timing — rejected.
- Image-change crossfade: optional and would add remounting or dual layers — rejected.

---

## R8. Observer, listener, and once-only accounting

**Decision**: Keep the 015 rules unchanged. Product pages then have at most seven boundaries
(`overview`, `gallery`, `features`, `technical`, `process`, `links`, `sibling`), one observer each;
the hero has none. Item wrappers never observe. Observations are released on first intersection by
`useSectionReveal`; no timers or scroll/resize/orientation listeners are added.

**Rationale**: `useSectionReveal` uses a single `useInView(ref, { once: true })` per boundary and
marks completion. `RevealGroup` is the same hook. The gallery's new boundary is the only added
observer. This satisfies FR-029/FR-046/SC-018.

**Alternatives considered**:
- A shared page-level observer: not needed; Motion already shares internally and 015's contract
  permits at most one per section.

---

## R9. Server render, no-JS, print, reduced motion

**Decision**: First render is always visible for every new boundary/sequence. Hidden state is
entered only after the client mount decision. The server HTML must contain no `opacity:0`,
`translateY(24px)`, `scale(0.98)`, `visibility:hidden`, or `display:none` on motion boundaries or
items. Existing global CSS safety nets stay, and the lightbox animation is disabled under reduced
motion and print.

**Rationale**: `HeroReveal` and `useSectionReveal` already follow this pattern; `renderPageForPath`
asserts it. The 016 SSR test extends the same assertions to the gallery/hero and item wrappers.
`matchMedia` remains reactive, and a preference change completes pending entrances immediately.

**Alternatives considered**:
- Server-rendering an armed state: violates FR-035 and SC-012.

---

## R10. Contract-test amendments and new coverage

**Decision**: Amend, not delete, the 015 tests that encode the old product exclusion:

- `src/pages/product/ui/ProductPage.motion.test.tsx`: expect seven boundaries including `gallery`
  and a `top` hero sequence; expect `recipe="stagger"` for gallery/features/technical/process and
  `recipe="section"` for overview/links/sibling; replace "no hero/gallery motion" and "zero items"
  assertions with item-count, cap, and no-second-boundary assertions.
- `src/test/section-motion.contract.test.tsx`: allow `gallery` in the product key set, remove the
  `introduction|gallery` negative match, and keep SSR visibility, parity, observer cleanup, import
  boundary, and no-product-id assertions.
- Add `src/test/product-motion.contract.test.tsx`: hero groups/suppression, item variant has no
  scale, caps, one boundary per region, no items on links/sibling, lightbox motion attributes and
  no delay/focus change, reduced motion/no-JS/print visibility, token reuse with no new token.

**Rationale**: The research of existing tests shows exactly these assertions conflict with the
approved 016 scope; other structural tests (architecture parentage, gallery `li` counts, feature
`li`/heading counts, process `ol`/intro order) are preserved by the wrapper strategy in R4-R6.

**Alternatives considered**:
- Leaving 015 tests unchanged: impossible with the approved hero/gallery motion.
- Deleting the product motion tests: loses regression protection.

---

## R11. Bundle measurement

**Decision**: After `npm run build`, measure gzip size per emitted asset with a repeatable Node
one-liner using `zlib.gzipSync`, then attribute `shared` chunks plus each product entry's own JS.
Report Walday and Walplay deltas separately, declaring shared vs page-specific, and submit the
numbers to the owner without asserting a budget.

**Rationale**: `vite.config.ts` emits `walday`, `waldayEs`, `walplay`, `walplayEs`, and shared
chunks; `scripts/check-dist.mjs` validates documents but performs no size measurement. The
measurement is an evidence step, not a new build gate (FR-049/FR-050).

**Alternatives considered**:
- Adding a permanent bundle-budget gate: explicitly out of scope; no budget is approved.
- Estimating from source size: not a valid measurement.

---

## R12. Locale parity and no product-identifier branch

**Decision**: Compose motion purely from resolved content presence and static region keys. No
component reads `productId` or `product.id`. EN/ES render the same components, keys, indices, and
timing; locale text replacement does not reset motion state because boundaries are keyed by section
and the provider state is independent of locale.

**Rationale**: Existing product sections already avoid product-id branching
(`section-motion.contract.test.tsx` L196-204). The hero group helper keys off field presence, not
product identity. `renderPageForPath` parity assertions extend to the new keys in both locales.

**Alternatives considered**:
- Per-product recipes/timings: forbidden by FR-009.
