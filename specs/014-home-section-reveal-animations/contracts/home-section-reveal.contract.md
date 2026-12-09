# UI Contract: Home Section Reveal Animations

**Feature**: `014-home-section-reveal-animations` | **Version**: 1.0 | **Date**: 2026-12-09

This contract defines the externally observable behavior of the Home reveal system: what the
document renders, how it behaves across SSR, hydration, viewport entry, hash navigation, reduced
motion, and locale changes, and what tests and manual validation must prove. It does not prescribe
internal file layout beyond the feature/page boundary and the no-Motion-in-shared rule.

## 1. Eligibility and composition contract

### 1.1 Animated regions

- Exactly these sections may contain a reveal boundary: `skills`, `about`, `experience`,
  `ecosystem`, `video` (only when published), `life` (only when published), `contact`.
- The Hero (`#top`) MUST NOT contain a reveal boundary.
- The Footer (`#footer`) MUST NOT contain a reveal boundary.
- The boundary is rendered inside `SectionShell`'s content area (inside `Container`), never around
  the `<section>` element.

### 1.2 SectionShell preservation

- `src/shared/ui/SectionShell.tsx` MUST NOT import Motion or the reveal feature.
- Each eligible `<section>` keeps its existing `id`, `aria-labelledby`, surface classes, diagonal
  boundary, and `Container`.
- The reveal wrapper MUST NOT set `id`, `aria-labelledby`, `role`, `tabindex`, margin, padding,
  height, min-height, position, display, or any layout-affecting property.

### 1.3 Conditional sections

- When Video Introductions is not published, no boundary, placeholder, wrapper, or reserved space is
  rendered for it.
- When Life Outside Code is not published, the same rule applies and adjacent section order is
  unchanged.
- When either is published, it reveals exactly once like any other eligible section.

### 1.4 Feature composition

- `HomePageLayout` (or the Home page composition) renders one `RevealSystem` around the eligible
  main content, including the `HomePage` and preview consumers.
- `RevealSystem` renders `MotionConfig reducedMotion="user"` and the shared hash/reduced context.
- No global `app` provider is introduced; the system is Home-scoped.

## 2. DOM contract

An armed boundary has the following observable shape:

```html
<div
  data-reveal="true"
  data-reveal-section="skills"
  data-reveal-state="armed"
  style="opacity:0; transform:translateY(24px)"
>
  …section content…
</div>
```

A visible or idle boundary has the same attributes with:

- `data-reveal-state="idle"` or `data-reveal-state="visible"`
- opacity 1
- `transform: none` or `translateY(0px)` (no residual offset)

Requirements:

- `data-reveal="true"` appears exactly once per rendered eligible section.
- `data-reveal-section` equals the `RevealSectionId`.
- Only `opacity` and `transform` are applied by the reveal; no color, border, background, shadow,
  width, height, margin, padding, or spacing changes.
- The wrapper does not change DOM reading order, heading order, landmarks, or accessible names.
- The content remains in the accessibility tree while visually offset (opacity alone does not hide
  it from assistive technology).

## 3. Server-render and no-JavaScript contract

- The prerendered Home HTML MUST contain all section content without `opacity:0`,
  `translateY(24px)`, `visibility:hidden`, or `display:none` on any `[data-reveal]` boundary.
- The first client render MUST match the server-visible state; the hidden state may appear only
  after the client mount decision, and only for eligible below-fold, non-destination sections.
- With JavaScript disabled, blocked, or failing during hydration, every section remains visible and
  readable.
- Print and reduced-motion CSS MUST force `[data-reveal] { opacity: 1 !important; transform: none
  !important; }` as a safety net.

## 4. Initial and final visual state contract

| Property | Initial (armed) | Final |
| --- | --- | --- |
| `opacity` | `0` | `1` |
| vertical offset | `translateY(24px)` | `translateY(0)` / none |
| duration | `0` when arming (instant) | `500 ms` on the first reveal |
| easing | — | `cubic-bezier(0.2, 0, 0, 1)` |
| layout geometry | unchanged | identical to the non-animated layout |

- The final rendered position MUST equal the normal layout position; no residual margin, transform,
  or reserved space remains.
- No scaling, rotation, blur, bounce, or elastic easing is used.
- No stagger is enabled by default.

## 5. Trigger and once-only contract

- The reveal triggers on the first real viewport intersection at `amount: 0.2` (20% of the element),
  not on a timeout, fixed delay, scroll percentage, or full-section scroll.
- Each eligible section reveals at most once per document visit.
- Scrolling away and returning MUST NOT replay the animation.
- Entering and leaving before the animation completes still ends at the final visible state.
- A section already visible in the initial viewport is never hidden.
- StrictMode double effects, re-renders, locale updates, and conditional-section changes MUST NOT
  create duplicate observers, duplicate animations, or replays.

## 6. Navigation and history contract

- `useAnchorFocus` remains the single owner of hash scrolling and focus transfer.
- The reveal system MUST NOT scroll, focus, delay navigation, or add a timeout.
- A destination reached by in-page link, direct hash load, refresh, cross-page `/#section` link,
  or back/forward MUST be visible immediately, without waiting for an observer and without an
  entrance animation.
- A hash destination MUST bypass the armed/hidden state and be marked immediately visible.
- The feature MUST NOT alter the URL hash, history entries, existing focus behavior, or locale
  navigation.
- Sections above or below the destination that are not in the post-navigation viewport may remain
  armed and reveal when later scrolled into view.

## 7. Reduced-motion contract

- `prefers-reduced-motion: reduce` MUST bypass the effect entirely: no arming, no vertical movement,
  no entrance transition, immediate visible content.
- A reduced-motion preference change after load MUST immediately complete any pending reveal.
- Reduced motion MUST NOT hide content, move focus, or remove content from the accessibility tree.
- The system uses a reactive `matchMedia` subscription (not a one-time read) and a global Motion
  reduced-motion policy.

## 8. Observer and listener contract

- At most one viewport observer exists per eligible section; in practice Motion shares one observer
  across the Home page.
- After a section's first reveal, it MUST NOT remain observed; observed-target count returns to 0
  after all sections reveal.
- The feature MUST NOT add manual scroll, resize, or orientation listeners for reveal detection.
- The only non-observer subscriptions are one `hashchange`/`popstate` pair and one `matchMedia`
  change listener in `RevealSystem`.
- No `setTimeout`/`setInterval` is used for reveal timing, routing, or hydration compensation.

## 9. Dependency-boundary contract

- `motion` / `motion/react` may be imported only under `src/features/home-section-reveal/` and only
  transitively reached from `src/pages/home/`.
- Motion MUST NOT be imported by product pages, the not-found page, site chrome, galleries,
  lightboxes, or navigation modules, and `SectionShell` MUST stay Motion-free.
- No additional animation library is added.

## 10. Token contract

- `docs/design/design-system.md` documents `motion.reveal-duration` (500 ms),
  `motion.reveal-offset` (24 px), `motion.reveal-threshold` (20%), and the reused standard easing
  before implementation uses them.
- `src/app/styles/tokens.css` defines `--motion-reveal-duration: 500ms` and
  `--motion-reveal-offset: 24px`, and retains `--motion-easing-standard:
  cubic-bezier(0.2, 0, 0, 1)`.
- Typed constants in the feature match the CSS token values; a contract test parses the CSS and
  asserts equality.

## 11. Test and evidence obligations

Automated:

- Pure decision function: reduced motion, hash target, initial-viewport, below-fold, above-fold,
  and post-destination-window cases.
- Boundary: arming, reveal, once-only, no replay, instant hash reveal, reduced-motion bypass,
  preference change, observer cleanup, StrictMode.
- Home composition: eligibility count/order, Hero/Footer exclusion, conditional sections, both
  locales, single boundary per section.
- SSR: no hidden style in rendered Home HTML.
- Accessibility: axe over default and reduced-motion states.
- Contracts: dependency boundary, no scroll/resize/orientation listeners, no timers, token equality.

Manual (browser, both locales):

- Scroll reveal at 375, 768, 1024, 1280, and 1440 px; full-page visibility and geometry.
- Reduced motion (OS setting and live change), no-JavaScript, direct hash load, refresh at a section,
  cross-page `/#section` arrival, in-page hash change, back/forward, and locale switch without
  replay.
- Keyboard focus, reading order, and focus visibility unchanged.
- Production bundle measurement recorded.
