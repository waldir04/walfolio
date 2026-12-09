# Phase 0 Research: Global Scroll to Top Button

**Feature**: `013-scroll-to-top-button` | **Date**: 2026-12-09

All `NEEDS CLARIFICATION` items from the plan's Technical Context are resolved below. Each decision
is constrained by the specification, the constitution, the existing repository architecture, and the
approved dependency stack.

## R-001 — Shared placement point

**Decision**: Compose a single `ScrollToTopButton` inside `LocaleProvider` in `src/app/App.tsx`,
after the page element. No page component renders it.

**Rationale**: `App` is the only production composition that wraps Home, Walday, Walplay, the
not-found page, and both locales, and it already supplies the locale context needed for the
accessible name. Composing the control there satisfies FR-001 to FR-006, makes future pages inherit
it automatically, and guarantees one instance per document. Placing it after the page keeps it last
in DOM order, so its tab stop follows the page content rather than preceding the header.

**Alternatives considered**:

- Adding the control to `HomePageLayout` and `ProductPage`: rejected because it creates two copies,
  misses the not-found page, and requires per-page changes for future pages.
- Adding it to `SiteHeader` or `SiteFooter`: rejected because those are page chrome, not the shared
  application composition, and both are absent from some page shapes.
- Rendering it outside `LocaleProvider`: rejected because the accessible name must come from the
  active catalogue and update on in-memory locale changes.

## R-002 — Visibility mechanism

**Decision**: Use a memoized external store consumed with React's `useSyncExternalStore`. The store
reports `window.scrollY >= window.innerHeight`, subscribes to `scroll` (passive), `resize`,
`orientationchange`, `pageshow`, and `popstate`, and exposes a server snapshot of `false`.

**Rationale**: Visibility is a pure function of the current document scroll position (FR-010), so a
scroll-position snapshot is the most direct implementation. `useSyncExternalStore` reads the current
snapshot during render, which makes direct loads below the threshold correct without an extra
scroll (FR-043). It re-renders only when the boolean changes (FR-057), and the subscription is a
single passive listener set with one cleanup path (FR-055, FR-056). The `false` server snapshot
keeps prerendering valid and hydration safe.

**Alternatives considered**:

- `useState` plus a mount effect: rejected because the first paint is always hidden and a second
  render is required even on a deep direct load; it also risks stale state around history restore.
- An `IntersectionObserver` sentinel placed at `100vh`: rejected because it adds an artificial DOM
  node, requires a second mechanism to read the actual position on bfcache/history restore, and
  makes the threshold less obviously equal to one viewport height. The existing test observer double
  remains available for other features but is not needed here.
- A scroll library or animation engine: prohibited by the specification and constitution.
- A module-level singleton store: rejected because it would leak state between tests and documents;
  a per-mount store is sufficient for the guaranteed single control.

## R-003 — Threshold and short pages

**Decision**: Threshold is exactly one current viewport height (`window.innerHeight`), with no
tolerance. The control is visible when `scrollY >= innerHeight` and hidden when `scrollY <
innerHeight`.

**Rationale**: This is the specification's recommended default (FR-009, assumption "Threshold"). A
strict comparison matches "at or beyond the threshold" and "hidden below it" without contradicting
either direction. A page whose maximum scroll distance is less than one viewport can never satisfy
the comparison, so short pages are excluded automatically without reading `scrollHeight` or adding a
page-specific exclusion (FR-012). No hysteresis is needed because continuous scrolling changes the
position monotonically around the boundary; avoiding tolerance also avoids showing the control before
one full viewport.

**Alternatives considered**:

- A fixed pixel threshold such as 400 px: rejected because it is not viewport-relative and would
  show too early on tall viewports and too late on short ones.
- `document.documentElement.clientHeight`: rejected only because `innerHeight` matches the visible
  viewport used by the specification and is the simpler platform value; the difference excludes
  scrollbar width and does not change user-facing behavior.
- A tolerance band around the threshold: rejected as unnecessary and potentially contradictory; the
  assumptions allow but do not require it.

## R-004 — Hidden state, semantics, and motion

**Decision**: Keep the button mounted and toggle a hidden presentation: `opacity-0`,
`pointer-events-none`, `aria-hidden="true"`, the native `inert` attribute, and `tabIndex={-1}`. The
visible state removes those and uses `opacity-100`. The transition uses
`duration-(--motion-duration-fast)`, `ease-(--motion-easing-standard)`, and
`motion-reduce:transition-none`.

**Rationale**: The hidden state is removed from the tab order and accessibility tree (FR-032,
assumption "Hidden state") without unmounting the button, which allows the token-based opacity
transition required by FR-016. `inert` is already used by `Disclosure` in this repository, so the
pattern is established. Keeping the element mounted also avoids a flash of missing markup and keeps
the opacity transition symmetrical. The global reduced-motion rule and `motion-reduce:transition-none`
both suppress motion, satisfying FR-016 and Principle VI.

**Alternatives considered**:

- Conditional rendering with no exit transition: rejected because FR-016 requires a subtle visibility
  transition.
- Unmounting for the hidden state: rejected because the disappearance would be abrupt and focused
  elements would be removed from the DOM before focus can be recovered.
- Transparency without `inert` or `aria-hidden`: prohibited by FR-032 and the specification's hidden
  state assumption.
- A custom keyframe or animation utility: rejected as non-token motion and unnecessary.

## R-005 — Focus transfer and page-start target

**Decision**: Extract the existing `focusElementById` logic from
`src/features/site-navigation/model/useAnchorFocus.ts` into `src/shared/lib/focusTarget.ts`.
`useAnchorFocus` imports it unchanged, and the scroll feature calls it for `main-content`. The helper
focuses the first `h1`, `h2`, `h3`, or `[data-focus-target]` inside the target, adds `tabindex="-1"`
when needed, and calls `focus({ preventScroll: true })`.

**Rationale**: Every published page already exposes `<main id="main-content">` (Home, product, and
not-found). Focusing the primary heading inside that landmark satisfies FR-034/FR-035, provides a
keyboard orientation point, and uses `preventScroll` so it does not fight the smooth scroll. The
logic already exists and is tested through anchor behavior; moving it to `shared/lib` avoids
duplicating focus rules while keeping imports downward (Principle IV) and preserving anchor behavior
(FR-050, FR-054).

**Alternatives considered**:

- Importing `focusAnchorTarget` from the `site-navigation` feature: rejected because focus targeting
  is shared infrastructure, not a navigation concern; the extraction keeps feature boundaries clean.
- Duplicating the focus logic inside the scroll feature: rejected by Principle I (avoid duplicated
  logic).
- Calling `main.focus()` directly: rejected because a landmark without `tabindex` is not focusable
  and focusing the landmark is less useful than focusing its heading.
- Scrolling to the heading: rejected because the specification requires returning to the very
  beginning of the document (FR-033), not to the main landmark.

## R-006 — Native scroll and reduced motion

**Decision**: Activation calls `window.scrollTo({ top: 0, behavior })`, where `behavior` is `'auto'`
when `window.matchMedia('(prefers-reduced-motion: reduce)').matches` is true and `'smooth'`
otherwise. When `matchMedia` is unavailable, use `'smooth'`. If option-object scrolling is
unavailable, fall back to `window.scrollTo(0, 0)`.

**Rationale**: This uses native scrolling and introduces no scrolling library (FR-037), gives smooth
motion to ordinary visitors (FR-038), and gives an immediate return to motion-sensitive visitors
(FR-039). Explicitly choosing `auto` is necessary because the global reduced-motion stylesheet sets
`scroll-behavior: auto !important`; the `behavior` option is the reliable per-call control. The
fallback keeps the control functional if an older engine does not accept options.

**Alternatives considered**:

- A custom animation loop: prohibited by FR-037.
- CSS `scroll-behavior: smooth` only: rejected because it cannot be varied per activation and would
  require a page-wide rule change.
- `scrollTo(0, 0)` in all cases: rejected because it removes smooth motion for visitors who have not
  requested reduced motion.

## R-007 — Appearance, target size, placement, and safe areas

**Decision**: Render a 44 × 44 px circular button with existing tokens: white surface, navy icon and
border, medium shadow, `rounded-circle`, `min-h-(--layout-target-min)`,
`min-w-(--layout-target-min)`, visible hover/active backgrounds from existing surface tokens, and the
global focus-visible outline. Position it fixed in the bottom-right using a small
`.scroll-to-top` component class in `global.css` with
`inset-block-end: calc(var(--space-5) + env(safe-area-inset-bottom, 0px))` and
`inset-inline-end: calc(var(--space-5) + env(safe-area-inset-right, 0px))`, plus `z-40`.

**Rationale**: White with a navy border and navy icon stays legible over both the light sections and
the navy footer, and does not rely on a low-contrast hairline. Existing tokens satisfy FR-018,
FR-020, FR-022, and FR-023 without new values. The component class is necessary because safe-area
`env()` arithmetic cannot be expressed with the repository's approved token shorthand; the class uses
token spacing and documents its Proposed status. `z-40` keeps it below the skip link's `z-50` and
below native dialog top layers. The placement rule does not reserve document flow, so no layout
shift occurs (FR-015).

**Alternatives considered**:

- Arbitrary Tailwind values for safe areas: prohibited by the style contract.
- Inline style arithmetic: rejected as a raw visual value and less maintainable than one documented
  component class.
- Navy background with white icon: rejected because it loses definition over the navy footer.
- Centering the control: rejected by FR-017 (bottom-right).
- Adding z-index collision with dialogs: rejected because native top-layer dialogs already cover
  normal content; no manual layering is needed.

## R-008 — Internationalization

**Decision**: Add `common.scrollToTop` to `src/shared/i18n/en.ts` with `"Scroll to top"`, add
`common.scrollToTop` to `src/shared/i18n/es.ts` with `"Volver al inicio"`, add the key to
`approvedSpanishStructuralKeys`, and update the Spanish fallback inventory inline snapshot.

**Rationale**: The accessible name must come from the shared catalogue in both locales (FR-027 to
FR-029). The Spanish label is an approved structural control label required by this specification,
so it is authored deliberately and recorded in the approved-key inventory rather than silently
falling back. The label updates immediately on an in-memory locale change because `useMessages`
re-resolves through context (FR-028, FR-049).

**Alternatives considered**:

- Hardcoding the label or using an icon-only name: prohibited by FR-029 and Principle VII.
- Relying on English fallback for Spanish: fails FR-027 and the approved Spanish parity expectation.
- Adding a new feature namespace: unnecessary; this is a global structural control, so `common` is
  the correct existing namespace.

## R-009 — Testing strategy

**Decision**: Cover the feature with:

1. `scrollVisibility.test.ts` for threshold boundaries, resize/orientation, `pageshow`, `popstate`,
   listener cleanup, and server snapshot.
2. `scrollToTop.test.ts` for smooth, reduced-motion, and fallback behavior.
3. `ScrollToTopButton.test.tsx` for hidden/visible state, `inert`/`aria-hidden`/tab order,
   `data-scroll-to-top` single instance, mouse and keyboard activation, focus transfer, focus recovery
   when hiding while focused, English/Spanish names, and locale changes.
4. `scroll-to-top.contract.test.ts` for shared `App` composition, absence in page components,
   catalogue usage, icon usage, and target-size token usage.
5. Updates to `accessibility.test.tsx` for visible-state axe scans on Home and both product pages.
6. Updates to `target-size.contract.test.ts` and `styles.contract.test.ts` for the 44 px target and
   safe-area placement.

`window.scrollTo` is mocked in tests that activate the control to avoid jsdom's unimplemented
scrolling warning, and `scrollY`, `innerHeight`, and `matchMedia` are set deterministically before
render or before dispatching events. This is not a scroll-timing simulation; it is direct control of
the two values the feature reads.

**Rationale**: The spec requires automated coverage of every visibility, history, accessibility,
motion, i18n, and single-instance case (FR-5.10). Deterministic platform doubles keep the suite
fast, warning-free, and independent of timers. Manual browser validation covers the real-history and
bfcache cases that jsdom cannot reproduce.

**Alternatives considered**:

- A real-browser end-to-end framework: not present in the repository and not approved; adding one
  would be a separate infrastructure decision.
- `IntersectionObserver` double: not applicable to the chosen scroll-position mechanism.
- Timer-based assertions: rejected because the feature has no timers and timing tests would be
  flaky.

## R-010 — Navigation, history, and future routing

**Decision**: The store re-evaluates on `scroll`, `resize`, `orientationchange`, `pageshow`, and
`popstate`. No router is introduced and no URL parsing occurs. If a client-side router is introduced
later, the control remains mounted at the `App` level; any route transition that changes the scroll
position emits `scroll`, and an integration that restores scroll without an event must call the same
re-evaluation path rather than adding a page-level copy.

**Rationale**: The site is a static multi-page build today, so internal navigation loads a new
document and the control naturally starts from that document's scroll position (FR-044). `pageshow`
covers bfcache restoration where no scroll event is emitted (FR-046). `popstate` covers traversal in
the same document. Keeping the control page-agnostic and free of URL branching satisfies FR-048 and
FR-006 and makes the component reusable by a future router without duplication (FR-047).

**Alternatives considered**:

- Listening to every route event now: impossible without a router; speculative abstraction is
  prohibited.
- Parsing `location.pathname`: explicitly prohibited by FR-048.
- Relying only on `scroll`: rejected because bfcache restoration and direct loads can settle without
  a scroll event.

## Resolved unknowns

- **Control placement**: `src/app/App.tsx`, inside `LocaleProvider`, after the page. Resolved by R-001.
- **Visibility API**: `useSyncExternalStore` over `scrollY`/`innerHeight`. Resolved by R-002.
- **Threshold value**: one `innerHeight`, strict comparison. Resolved by R-003.
- **Hidden semantics**: mounted with `inert`, `aria-hidden`, `tabIndex={-1}`, opacity. Resolved by
  R-004.
- **Focus destination**: `#main-content` heading through the extracted shared helper. Resolved by
  R-005.
- **Scrolling API**: native `window.scrollTo` with `matchMedia` reduced-motion selection. Resolved by
  R-006.
- **Visual and placement tokens**: existing tokens plus one documented safe-area component class.
  Resolved by R-007.
- **Catalogue keys**: `common.scrollToTop` in both locales. Resolved by R-008.
