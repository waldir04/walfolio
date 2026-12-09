# UI Contract: Product Detail Motion

**Feature**: `016-product-detail-motion` | **Version**: 1.0 | **Date**: 2026-12-09

This contract defines the externally observable behavior of spec 016: which product regions move,
with what trigger, choreography, effect, and final state, and what tests and manual validation must
prove. It refines the shared contract in
`specs/015-shared-motion-system/contracts/shared-motion.contract.md` only where stated in §1.4.

## 1. Scope and eligibility

### 1.1 In scope

Walday and Walplay product detail pages, English and Spanish:

| Region | Key | Boundary owner | Recipe | Motion |
| --- | --- | --- | --- | --- |
| Product hero | `top` | 016 | `hero` | Mount-time sequence, max 4 groups |
| Overview | `overview` | 015 | `section` | Inherited section entrance only |
| Gallery grid | `gallery` | 016 | `stagger` | Item fade/translate + pointer-only hover lift |
| Features | `features` | 015 boundary, 016 items | `stagger` | Item fade/translate |
| Technical / architecture | `technical` | 015 boundary, 016 items | `stagger` | Node fade/translate |
| Process | `process` | 015 boundary, 016 items | `stagger` | Item fade/translate |
| Project Links | `links` | 015 | `section` | Inherited section entrance only |
| Sibling Navigation | `sibling` | 015 | `section` | Inherited section entrance only |

### 1.2 Out of scope

Home and its 015 choreography; content, copy, images, routes, metadata, section order, and
conditional eligibility; connector drawing, SVG path work, per-edge animation, diagram redesign;
custom lightbox focus/Escape, backdrop animation, dual-layer crossfade, directional slides;
autoplay/carousel/video/new media; new animation library, backend, CMS, auth, analytics, page/view
transitions, scroll-linked animation, parallax, blur/filter, 3D, continuous rAF; any gzip budget.

### 1.3 Conditional sections

When a region is absent it renders no boundary, item wrapper, placeholder, or reserved space, and
adjacent order and timing are unchanged (FR-033).

### 1.4 Amendments to the 015 shared contract

This contract amends 015 contract §1.2, §2, §11, and §14 only as follows:

- Product Hero and Gallery are no longer excluded; the hero uses the 016 mount sequence and the
  gallery uses one 016-owned boundary with key `gallery`.
- Product sections may orchestrate `RevealItem` children from their existing boundary visibility.
  They still have exactly one boundary and one observer; no second section fade is added.
- `ProductSectionId` includes `gallery`; `RevealItem` gains the `fade-translate` variant and
  optional `as`, `className`, and `hoverLift` props.
- Product items use `fade-translate` and MUST NOT scale. The hero portrait uses `fade-scale`.
- `motion/react` remains confined to `src/features/section-motion/`. Other features and pages may
  import only the feature's public API (for example `RevealItem`).

Everything else in the 015 contract — once-only behavior, destination protection, observer
cleanup, no timers/listeners, reduced motion, no-JS, print, locale parity, tokens, and dependency
boundary — remains in force.

## 2. DOM contract

### 2.1 Boundaries

```html
<div data-motion="true" data-motion-section="gallery" data-motion-recipe="stagger"
     data-motion-state="armed">
  …
</div>
```

- `data-motion="true"` appears exactly once per rendered in-scope region.
- `data-motion-section` is one of `top`, `overview`, `gallery`, `features`, `technical`, `process`,
  `links`, `sibling`.
- `data-motion-recipe` is `hero`, `stagger`, or `section` as in §1.1.
- No region has more than one boundary or more than one visibility trigger. Features, Technical,
  and Process keep their single 015 boundary with its 015 entrance values; `recipe="stagger"`
  nests one presentation-only variant container whose children follow that boundary's state. The
  nested container has no `data-motion`, observer, state, or layout property; it is not a second
  boundary and produces no second section fade.
- The gallery boundary is created by 016 with `RevealGroup` (opacity-only boundary, no section
  scale); its items use `RevealItem`.
- The boundary sits inside `SectionShell`'s content area, never around `<section>`.
- The boundary sets no id, role, tabindex, aria attribute, margin, padding, height, min-height,
  position, display, or other layout-affecting property.

### 2.2 Items

```html
<div data-motion-item="true" data-motion-item-variant="fade-translate" data-hover-lift="true">
  …card/figure content…
</div>
```

- Item wrappers add no heading, landmark, list item, focusable element, or ARIA semantics.
- The architecture outer `<li data-architecture-node>` remains the direct child of its layer
  `<ul>`; only its inner content is wrapped, so node counts, sibling parentage, and the text
  alternative are unchanged.
- Gallery secondary items keep exactly one `<li>` per item; the `<figure>` is wrapped inside it.
- Feature cards keep exactly one `<li>` per card; process items keep exactly one `<li>` per step.
- `data-hover-lift="true"` appears only on gallery item wrappers.
- Product item wrappers use `data-motion-item-variant="fade-translate"`; hidden state is
  `opacity:0; transform: translateY(24px)` with **no scale**.

### 2.3 Hero sequence

```html
<div data-motion="true" data-motion-section="top" data-motion-recipe="hero"
     data-motion-state="visible">
  <div data-hero-group="actions" data-hero-group-index="0">…</div>
  <div data-hero-group="title" data-hero-group-index="1">…</div>
  <div data-hero-group="metadata" data-hero-group-index="2">…</div>
  <div data-hero-group="portrait" data-hero-group-index="3">…</div>
</div>
```

- At most four groups, indices 0-3, each present only when it has content.
- The portrait group uses fade/scale only (`0.98 → 1`) and never translates.
- The hero sequence owns zero visibility observers.

### 2.4 Lightbox

- The existing native `<dialog>` and `.lightbox-layout` wrapper gain only
  `data-lightbox-content="true"`.
- No wrapper is inserted between the image and `.lightbox-image-area`; existing parentage and all
  controls stay intact.

## 3. API surface

From `src/features/section-motion/index.ts`:

```ts
type RecipeVariant = 'entrance' | 'fade-scale' | 'fade-translate';

type RevealItemProps = {
  readonly index?: number;
  readonly variant?: RecipeVariant;
  readonly as?: 'div' | 'li';
  readonly className?: string;
  readonly hoverLift?: boolean;
  readonly children: ReactNode;
};

type HeroSequenceProps = { readonly children: ReactNode };
type HeroGroupProps = {
  readonly index: number;
  readonly variant?: 'fade-translate' | 'fade-scale';
  readonly children: ReactNode;
};

export { HeroSequence, HeroGroup, RevealGroup, RevealBoundary, RevealItem, hoverLift /* … */ };
```

- `RevealBoundary` keeps its signature and 015 entrance values; `recipe="stagger"` enables the
  nested item variant container described in §2.1.
- `productHeroGroupIndices` is a pure model helper exported for tests (or tested through the hero
  component).

## 4. Effects and visual contract

| Property | Initial (armed) | Final |
| --- | --- | --- |
| opacity | 0 | 1 |
| translateY | 24 px (items; hero groups except portrait) | 0 |
| scale | 0.98 (hero portrait only) | 1 |
| duration | 500 ms | — |
| easing | `cubic-bezier(0.2, 0, 0, 1)` | — |
| stagger step | 50 ms | — |
| stagger cap | 4 items | — |
| total spread | ≤ 200 ms | — |
| hover lift | pointer-only, 4 px, transform only | — |
| lightbox | opacity fade-in, no translate | immediate native close |
| layout geometry | unchanged | identical to non-animated layout |

- Only `opacity` and `transform` animate. Width, height, margin, padding, top, left, grid geometry,
  and all other layout properties never animate.
- Product items never scale. The hero portrait is the only scale in spec 016.
- Hover lift applies only under `@media (hover: hover) and (pointer: fine)`; touch devices never
  receive a sticky lift.

## 5. Triggers, stagger, and once-only

- Hero: one client mount decision per document visit; arms only on a fresh top-of-page load with no
  hash, no reduced motion, no history restore, and no prior play. Suppressed otherwise.
- Gallery: one viewport trigger at `amount: 0.2`; once only.
- Features, Technical, Process: the existing 015 viewport trigger; items follow the same parent
  state. No additional trigger.
- Overview, Links, Sibling: the existing 015 trigger only.
- Stagger: `groupIndex(index)` clamps to batch 3; delays are `index × 50 ms`, capped at 200 ms.
  Extra items join the final batch.
- After reveal, the section stays visible and never replays on scroll return, locale change,
  conditional-section change, re-render, StrictMode double effect, or history restore.
- A hash destination is visible immediately; the hero is suppressed. The motion system never
  scrolls, focuses, mutates the hash/history, delays navigation, or adds a timeout.

## 6. Lightbox behavior

- Open: content fades from opacity 0 to 1 using the approved reveal duration/easing. Opening is not
  delayed for motion; the dialog is interactive immediately.
- Close: immediate native close. **No exit fade** is rendered because keeping the dialog open to
  animate opacity would delay dismissal and focus return, violating FR-026/FR-027 and the
  focus-return edge case. This resolution requires owner acceptance before release.
- Image change: no re-animation (FR-025 permits but does not require a fade-through); position
  announcement, disabled boundaries, zoom reset, fit, and width-scroll-zoom behavior are unchanged.
- Preserved: native `<dialog>`, modal focus containment, Escape, exact-opener focus return,
  Left/Right navigation, disabled boundaries, visible and announced position, background scroll
  lock/restore, fit and width-scroll-zoom presentations.
- Reduced motion and print: no fade; content immediately visible.

## 7. Server render, hydration, reduced motion, print

- Server and first client render: all content visible; no `opacity:0`, `translateY(24px)`,
  `scale(0.98)`, `visibility:hidden`, or `display:none` on any new boundary, item, or hero group.
- JavaScript disabled, blocked, or failing during hydration: all content visible and readable.
- `prefers-reduced-motion: reduce`: no arming, stagger, scale, translation, or entrance transition;
  the lightbox fades not at all; a preference change after load completes pending entrances
  immediately.
- Print: all content fully visible with no transform/opacity side effects.
- Motion never moves focus, hides focus indicators, removes focusable elements, or changes reading
  order, landmarks, heading order, accessible names, or target sizes.

## 8. Observer, listener, and timer contract

- One visibility observer per rendered section boundary; hero: zero; gallery: exactly one.
- No per-item or nested observers.
- After all regions reveal, active reveal observations are zero.
- No manual scroll, resize, or orientation listeners and no motion timers.
- The only non-observer subscriptions remain the 015 provider's `hashchange`/`popstate` and one
  `matchMedia` change listener.

## 9. Token contract

- Reuse exactly the 015 tokens listed in data-model §2. No new token, duration, offset, scale,
  stagger value, easing, or arbitrary value is introduced (FR-039/FR-040).
- The lightbox open fade uses `--motion-reveal-duration` and `--motion-easing-standard`.
- `src/test/section-motion.tokens.test.ts` continues to assert documentation, CSS, and typed
  constant parity; the 016 contract test additionally asserts that no `motion.` token name was
  added by this feature.

## 10. Test and evidence obligations

Automated:

- Hero: groups present/absent indexing, max four groups, portrait fade-scale without translate,
  fresh-load play once, suppression on hash/reduced motion/history restore/no enabled, no re-arm on
  re-render/locale/StrictMode.
- Items: `fade-translate` has no scale; gallery/features/technical/process indices cap at four
  batches; extra items share the final batch; five architecture nodes share the fourth batch.
- Boundaries: exactly seven on a full product page, one each; `recipe` values per §1.1; no second
  boundary; no items on links/sibling; no product-id branch.
- Gallery: primary + secondary figures wrapped, one `<li>` per secondary item, `:scope > li`
  counts unchanged, hover-lift attribute only on gallery items.
- Architecture: node counts 4/5, sibling parentage, labels, relationships, direction, and text
  alternative unchanged.
- Lightbox: open fade attribute present, close does not delay focus return, no exit animation, no
  image-change remount, preserved zoom/scroll/navigation/focus behavior, reduced-motion and print
  suppression.
- SSR: both products, both locales, boundaries and items visible in prerendered HTML.
- Accessibility: axe over both products/locales default and reduced motion, including the open
  lightbox; no new critical or serious violations.
- Contracts: `motion/react` confined to the feature; product sections import only the public API;
  no scroll/resize/orientation listeners; no timers; token parity; no product-id branch.
- Production: gzip delta for Walday and Walplay entries, shared and page-specific separated; values
  recorded for owner acceptance; no budget claimed.

Manual (browser, both locales):

- Hero sequence on fresh top load; suppressed on hash load, refresh at section, and back/forward.
- Scroll every region at 375, 768, 1024, 1280, 1440 px; confirm final geometry and no overflow,
  clipping, or layout shift.
- Reduced motion (OS setting and live change), no-JavaScript, print preview, and locale switch
  without replay.
- Keyboard focus order/visibility, reading order, target sizes, architecture text equivalence.
- Lightbox open from several images, Left/Right, zoom modes, Escape/close-control close, and exact
  focus return.
- Production bundle measurement recorded and presented to the owner.
