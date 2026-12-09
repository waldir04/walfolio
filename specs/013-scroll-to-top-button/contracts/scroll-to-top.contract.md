# UI Contract: Global Scroll to Top Button

**Feature**: `013-scroll-to-top-button` | **Version**: 1.0 | **Date**: 2026-12-09

This contract defines the externally observable interface of the scroll-to-top control: what the
shared application renders, how it behaves, and what tests and manual validation must prove. It does
not prescribe internal file layout beyond the shared placement and feature boundary.

## 1. Placement contract

### 1.1 Shared composition

- `src/app/App.tsx` renders exactly one `ScrollToTopButton` inside the active `LocaleProvider`.
- The control is rendered after the page element so its tab stop follows page content.
- `HomePage`, `ProductPage`, `NotFoundPage`, `HomePageLayout`, and every section component MUST NOT
  import or render `ScrollToTopButton`.
- A new page rendered through `App` inherits the control with no page-level change.

### 1.2 Single-instance

- A rendered document contains exactly one element with `data-scroll-to-top="true"`.
- No duplicate is created by locale changes, re-renders, viewport changes, or history restoration.

## 2. DOM contract

The control is a semantic button with the following observable shape when visible:

```html
<button
  type="button"
  data-scroll-to-top="true"
  aria-label="Scroll to top"            <!-- or "Volver al inicio" -->
  class="…"
>
  <svg aria-hidden="true" focusable="false">…</svg>
</button>
```

Requirements:

| Attribute / element | Visible state | Hidden state |
| --- | --- | --- |
| Element type | Native `button` with `type="button"` | Same |
| Accessible name | `common.scrollToTop` from the active catalogue | Same value, but not exposed because the element is inert and `aria-hidden` |
| Icon | Decorative upward-arrow SVG; `aria-hidden="true"` and `focusable="false"`; not the source of the name | Same |
| `data-scroll-to-top` | `"true"` | `"true"` |
| `inert` | Absent | Present |
| `aria-hidden` | Absent | `"true"` |
| `tabIndex` | `0` | `-1` |
| Pointer interaction | Enabled | Disabled (`pointer-events-none`) |
| Visual opacity | `1` with token duration/easing | `0` |

Additional rules:

- No link, `role="button"` on a non-button, or clickable generic element is used.
- No `aria-live` region, status message, or announcement is added.
- No focus trap, global key handler, or custom tab sequence is added.
- The element does not wrap page content and does not participate in document flow.

## 3. Visibility contract

| Condition | Result |
| --- | --- |
| Current `scrollY < innerHeight` | Hidden |
| Current `scrollY >= innerHeight` | Visible |
| Document cannot scroll one full viewport | Never visible |
| Initial server render | Hidden |
| Direct load at top | Hidden |
| Direct load below one viewport | Visible after the client snapshot is read |
| Scroll crosses threshold in either direction | State updates without reload |
| Resize or orientation change | Threshold is re-read from the new viewport height |
| `pageshow` including bfcache | State re-derived from the restored position |
| `popstate` | State re-derived from the destination position |
| Open native dialog | Control remains behind the dialog's top layer and is not reachable |

Visibility MUST NOT depend on time, delay, route, product id, page-specific section, URL path, or
scroll velocity.

## 4. Activation and motion contract

| Visitor preference | Observable behavior |
| --- | --- |
| No reduced-motion preference | `window.scrollTo({ top: 0, behavior: 'smooth' })`; document returns to its beginning |
| `prefers-reduced-motion: reduce` | `window.scrollTo({ top: 0, behavior: 'auto' })`; document returns immediately |
| `matchMedia` unavailable | Smooth behavior is used as the safe default |
| Option-object scrolling unavailable | `window.scrollTo(0, 0)` fallback still returns to the top |

Activation rules:

- One activation by mouse, touch, Enter, or Space returns the document to the beginning.
- The control does not change the scroll position on appearance, disappearance, focus, or blur.
- The control does not introduce a scrolling library or animation engine.
- Native browser scroll restoration and body scroll lock are not modified.

## 5. Focus contract

| Situation | Required result |
| --- | --- |
| Control visible and reached by Tab | Exactly one focus stop with the global visible focus indicator |
| Control hidden | Not in the tab order and not exposed to assistive technology |
| Activation | Focus moves to the beginning of page content: the first `h1`, `h2`, `h3`, or `[data-focus-target]` inside `#main-content`, or `#main-content` itself |
| Control hides while it holds focus | Focus moves to the same page-start target; it is not left on a hidden element |
| Page loads | No focus is stolen; the skip link remains the first focusable element |
| Native dialog open | The dialog owns focus; the control is not reachable |

Focus transfer uses `preventScroll: true` and adds `tabindex="-1"` to the target when needed, so it
does not interrupt scrolling or create a second visible focus stop.

## 6. Appearance and placement contract

| Property | Requirement |
| --- | --- |
| Shape | Circular, using `--radius-circle` |
| Minimum target | 44 × 44 px through `--layout-target-min` |
| Icon | Upward arrow from the existing decorative icon set, 24 × 24 geometry |
| Surface and icon | Existing semantic color tokens only; contrast meets the internal WCAG 2.2 AA target over light and navy surfaces |
| Border | Existing navy token; no low-contrast-only boundary |
| Shadow | Existing shadow token |
| Hover | Existing surface token, visible change |
| Active | Existing surface token, visible change |
| Focus-visible | Existing global 2 px blue outline with offset |
| Position | Fixed bottom-right, outside document flow |
| Spacing | Existing spacing token plus `env(safe-area-inset-bottom)` and `env(safe-area-inset-right)` |
| Stacking | Below the skip link and below native dialog top layers; never above a modal overlay |
| Responsive | Same placement at 375, 768, 1024, 1280, and 1440 px; validated manually because tablet/mobile are Proposed |

No new token, raw visual value, arbitrary utility, page-specific variant, or visual redesign is
permitted.

## 7. Internationalization contract

| Locale | `common.scrollToTop` |
| --- | --- |
| English | `Scroll to top` |
| Spanish | `Volver al inicio` |

- The label is read through `useMessages()` and is never hardcoded.
- An in-memory locale change updates the accessible name without hiding, resetting, or duplicating
  the control.
- A full-page language navigation loads the paired page with the destination catalogue.
- The Spanish key is recorded in `approvedSpanishStructuralKeys`.
- The Spanish fallback inventory no longer lists `common.scrollToTop`.

## 8. Error, cleanup, and performance contract

- The store's subscription removes every listener on unmount.
- No duplicate global scroll listener is registered by this feature.
- No scroll handler writes layout, reads layout beyond `scrollY`/`innerHeight`, or triggers a state
  update when the boolean is unchanged.
- The server render does not access `window`, `document`, `matchMedia`, or `scrollTo`.
- Tests must not emit unexpected `console.warn`, `console.error`, or unhandled rejections;
  `window.scrollTo` is mocked where activation is exercised.

## 9. Verification obligations

Automated:

- Threshold transitions in both directions on Home, Walday, and Walplay.
- Hidden at the top and on a short page; visible after one viewport.
- Direct load at the top and below the threshold.
- Resize, `pageshow`, and `popstate` re-evaluation.
- Smooth, reduced-motion, and fallback scrolling.
- English and Spanish accessible names and in-memory locale update.
- Keyboard reachability, one tab stop, activation, focus destination, and focus recovery on hide.
- `inert`, `aria-hidden`, and tab-index behavior in the hidden state.
- Single instance and shared composition; no page-level copy.
- 44 px target token and safe-area placement contract.
- Axe scan with no violations in the visible state on Home and both product pages.

Manual browser validation:

- Home, Walday, and Walplay in English and Spanish.
- 375, 768, 1024, 1280, and 1440 px.
- Direct loads, internal navigation, browser back/forward, and cached-page restoration.
- Keyboard-only, touch, reduced motion, open mobile menu, and open lightbox.
- Safe-area behavior on a notched mobile device.
- No overlap with navigation, language selector, footer links, gallery controls, lightbox
  controls, or anchor targets.

## 10. Out of scope

- Per-page copies or page-specific behavior.
- A router, scroll library, animation library, global state manager, or new dependency.
- Home reveal animations or any other motion feature.
- Changes to landmarks, heading order, metadata, SEO, content, galleries, lightboxes, menu, scroll
  lock, or focus management of existing components.
- New design tokens or visual variants.
