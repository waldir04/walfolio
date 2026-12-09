# UI Contract: Shared Motion System

**Feature**: `015-shared-motion-system` | **Version**: 1.0 | **Date**: 2026-12-09

This contract defines the externally observable behavior of the shared section-motion system: what
renders, how it behaves across SSR, hydration, viewport entry, hash navigation, history, reduced
motion, locale changes, print, and product-section adoption, and what tests and manual validation
must prove. It does not prescribe internal file layout beyond the feature/page boundary.

## 1. Eligibility and composition

### 1.1 Home

- Eligible scroll-revealed sections: `skills`, `about`, `experience`, `ecosystem`, `video` (only
  when published), `life` (only when published), `contact`.
- The Hero (`#top`) is eligible only through the mount-time Hero recipe (§6).
- The header, footer, skip link, scroll-to-top control, navigation overlays, and video
  player/poster/language selector MUST NOT be wrapped, observed, or animated.
- A boundary renders inside `SectionShell`'s content area (inside `Container`), never around the
  `<section>` element.

### 1.2 Product

- Eligible section-level sections: `overview`, `features`, `technical`, `process`, `links`,
  `sibling`.
- Product Hero and Gallery/Lightbox MUST NOT be wrapped, observed, or animated by this feature.
- Product adoption is section-level only: no item choreography, no hover lift added to product
  content, no gallery/lightbox/architecture motion.
- Eligibility MUST NOT branch on product identifier; Walday and Walplay are identical.

### 1.3 Conditional and absent sections

When a conditional section (Video Introductions, Life Outside Code, or a conditional product
region) is not published, no boundary, placeholder, wrapper, or reserved space is rendered, and
adjacent order is unchanged.

### 1.4 SectionShell preservation

`src/shared/ui/SectionShell.tsx` MUST NOT import Motion or the motion feature. Each `<section>`
keeps its existing `id`, `aria-labelledby`, surface, diagonal boundary, padding, and `Container`.
The motion wrapper MUST NOT set `id`, `aria-labelledby`, `role`, `tabindex`, margin, padding,
height, min-height, position, display, or any layout-affecting property.

## 2. DOM contract

A boundary exposes presentation-only attributes:

```html
<div
  data-motion="true"
  data-motion-section="skills"
  data-motion-recipe="stagger"
  data-motion-state="armed"
  style="opacity:0; transform:translateY(24px) scale(0.98)"
>
  …section content…
</div>
```

A visible/idle boundary uses `data-motion-state="visible"` or `"idle"`, opacity 1, and
`transform: none` (no residual offset or scale).

Requirements:

- `data-motion="true"` appears exactly once per rendered eligible section.
- `data-motion-section` equals the section key; `data-motion-recipe` equals the recipe kind.
- Only `opacity` and `transform` are applied by motion; no color, border, background, shadow,
  width, height, margin, padding, or spacing change (FR-012).
- The wrapper does not change reading order, heading order, landmarks, accessible names, or focus
  order. Content stays in the accessibility tree while visually offset (FR-054/FR-055).
- Item wrappers (`RevealItem`) are presentation-only and add no semantics or focusable elements.
- Hover lift is exposed as `data-hover-lift="true"` and is pointer-only.

## 3. Server-render, hydration, and print

- Prerendered HTML MUST contain all section content without `opacity:0`, `translateY(24px)`,
  `scale(0.98)`, `visibility:hidden`, or `display:none` on any `[data-motion]` boundary.
- The first client render MUST match the server-visible state; hidden state may appear only after
  the client mount decision, and only for eligible below-fold, non-destination sections.
- With JavaScript disabled, blocked, or failing during hydration, every section remains visible and
  readable.
- Print and reduced-motion CSS MUST force `[data-motion] { opacity: 1 !important; transform: none
  !important; }` as a safety net (FR-053, SC-005/SC-006).

## 4. Visual contract

| Property | Initial (armed) | Final |
| --- | --- | --- |
| `opacity` | 0 | 1 |
| `translateY` | 24 px | 0 |
| `scale` | 0.98 | 1 |
| duration | 500 ms | — |
| easing | `cubic-bezier(0.2, 0, 0, 1)` | — |
| stagger step | 50 ms | — |
| stagger cap | 4 items | — |
| total stagger spread | ≤ 200 ms | — |
| hover lift | pointer-only, 4 px, transform only | — |
| layout geometry | unchanged | identical to non-animated layout |

- The final rendered position MUST equal the normal layout position; no residual margin, transform,
  scale, or reserved space remains (FR-033, SC-013).
- No rotation, blur, filter, bounce, elastic easing, or 3D is used.
- Crossfade is not used; it would require new state (FR-013).
- When uncertain, the smaller effect or no effect is chosen (FR-022).

## 5. Trigger, stagger, and once-only

- The reveal triggers on the first real viewport intersection at `amount: 0.2`, not on a timeout,
  fixed delay, scroll percentage, or full-section scroll.
- Each eligible section reveals at most once per document visit; scrolling away and returning MUST
  NOT replay. Entering and leaving before completion still ends at the final visible state.
- A section already visible in the initial viewport is never hidden.
- StrictMode double effects, re-renders, locale updates, and conditional-section changes MUST NOT
  create duplicate observers, duplicate animations, or replays.
- Item stagger is orchestrated by the section parent. Per-item observers, nested observers, and
  per-word/line/paragraph motion are forbidden (FR-007/FR-008/FR-018, SC-011).
- Stagger uses one 50 ms step; at most four items are staggered; the total spread is ≤ 200 ms; all
  additional items join the final batch (FR-016/FR-017, SC-012).

## 6. Hero mount-time contract

- The Hero sequence runs only on a fresh top-of-page load, once per document visit.
- It uses at most four stagger groups: heading; body; action group (primary, secondary, GitHub when
  present); portrait.
- The portrait uses fade/scale only and MUST NOT translate vertically (FR-024).
- It MUST be suppressed (no hidden first frame, no sequence) for a section hash, reduced motion,
  no-JavaScript/prerendered output, print, and back/forward restore (FR-011, FR-044).
- Locale changes, hydration retries, and re-renders MUST NOT re-arm or replay it.
- The sequence adapts to the available action groups without creating empty stagger steps.

## 7. Navigation and history

- `useAnchorFocus` and the existing navigation owner remain the single owners of hash scrolling and
  focus transfer. The motion system MUST NOT scroll, focus, delay navigation, or add a timeout.
- A destination reached by in-page link, direct hash load, refresh, cross-page `/#section` link, or
  back/forward MUST be visible immediately, without waiting for an observer and without an
  entrance animation (FR-041–FR-045).
- A hash destination MUST bypass the armed/hidden state and be marked immediately visible.
- The feature MUST NOT alter the URL hash, history entries, existing focus behavior, or locale
  navigation.
- Sections above or below the destination that are not in the post-navigation viewport may remain
  armed and reveal when later scrolled into view.

## 8. Reduced motion

- `prefers-reduced-motion: reduce` MUST bypass the effect entirely: no arming, no stagger, no scale,
  no translation, no entrance transition; immediate final visible content (FR-050).
- A reduced-motion preference change after load MUST immediately complete any pending entrance
  (FR-051).
- Reduced motion MUST NOT hide content, move focus, or remove content from the accessibility tree.
- The system uses a reactive `matchMedia` subscription (not a one-time read) and the global Motion
  reduced-motion policy.

## 9. Hover lift

- Applies only under `@media (hover: hover) and (pointer: fine)`; touch devices show no sticky lift.
- Animates transform only, at most 4 px, using `motion.hover-lift`, the standard easing, and the
  existing fast duration (FR-020).
- Hover or focus is never the only way to perceive information (FR-056, SC-019).
- Reduced motion suppresses the transition.

## 10. Observer, listener, and timer contract

- At most one viewport observer exists per eligible section; Motion may share one observer across a
  page.
- After a section's first reveal, it MUST NOT remain observed; observed-target count returns to 0
  after all sections reveal (FR-009, SC-011).
- The feature MUST NOT add manual scroll, resize, or orientation listeners for motion.
- The only non-observer subscriptions are `hashchange`/`popstate` and one `matchMedia` change
  listener in the provider.
- No `setTimeout`/`setInterval` is used for motion, routing, or hydration compensation.

## 11. Dependency boundary

- `motion` / `motion/react` may be imported only under `src/features/section-motion/`.
- Page modules consume the feature through `src/features/section-motion/index.ts`; they MUST NOT
  import `motion/react` directly.
- `SectionShell`, site chrome, galleries, lightboxes, navigation, and the not-found page MUST stay
  Motion-free.
- No additional animation library is added. Pages that do not adopt the system MUST NOT import it,
  so their entries load no motion code (FR-078).

## 12. Token contract

- `docs/design/design-system.md` documents `motion.reveal-duration` (500 ms),
  `motion.reveal-offset` (24 px), `motion.reveal-threshold` (20%), `motion.reveal-scale-start`
  (0.98), `motion.stagger-step` (50 ms), `motion.stagger-max-items` (4),
  `motion.stagger-max-spread` (200 ms), and `motion.hover-lift` (4 px), reusing
  `motion.easing-standard`.
- `src/app/styles/tokens.css` defines the matching semantic custom properties.
- Typed constants in the feature match the CSS and documentation values; a contract test parses
  both and asserts equality (FR-061, SC-017).
- Arbitrary durations, offsets, scales, stagger values, or easings are prohibited (FR-021).

## 13. Locale contract

English and Spanish MUST have identical eligibility, order, timing, and final state. Switching locale
replaces text in place and MUST NOT hide, reset, re-arm, or replay a section (FR-033/FR-048,
SC-009).

## 14. Test and evidence obligations

Automated:

- Pure decision: reduced motion, hash target, history restore, mount vs scroll, initial-viewport,
  below-fold, above-fold, and post-destination-window cases.
- Pure choreography: item-count cap at 4, 50 ms step, 200 ms spread, extra items in the final batch.
- Boundary/group/item/hero: arming, reveal, once-only, no replay, instant hash reveal,
  reduced-motion bypass, preference change, observer cleanup, StrictMode, hover-lift eligibility.
- Home composition: per-section recipes, Hero groups, conditional sections, both locales, single
  boundary per section, exclusions.
- Product composition: six eligible sections, Hero/Gallery absent, no item choreography, no
  product-id branch, both locales.
- SSR: no hidden style in rendered Home or product HTML.
- Accessibility: axe over default and reduced-motion states.
- Contracts: dependency boundary, no scroll/resize/orientation listeners, no timers, token equality,
  no product-identifier branching.
- Production build: gzip delta recorded for Home and product entries, shared vs page-specific
  separated; no budget claimed (FR-074/FR-075, SC-018).

Manual (browser, both locales):

- Scroll reveal at 375, 768, 1024, 1280, and 1440 px; full-page visibility and geometry.
- Reduced motion (OS setting and live change), no-JavaScript, direct hash load, refresh at a
  section, cross-page `/#section` arrival, in-page hash change, back/forward, and locale switch
  without replay.
- Keyboard focus, reading order, and focus visibility unchanged.
- Hero sequence on fresh top load, hash load, and history restore.
- Production bundle measurement recorded.
