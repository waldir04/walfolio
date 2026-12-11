# Phase 1 Data Model: Global Scroll to Top Button

**Feature**: `013-scroll-to-top-button` | **Date**: 2026-12-09

This feature has no persistent data, backend entity, content record, or URL state. The "model" is the
small set of derived values and transitions that govern the control's visibility, appearance, and
focus behavior. It exists only in memory for the lifetime of the current document.

## 1. Derived values

### 1.1 `ScrollPosition`

| Field | Type | Source | Rules |
| --- | --- | --- | --- |
| `offset` | `number` | `window.scrollY` (fallback `window.pageYOffset`) | Non-negative vertical offset of the document from its top. |
| `viewportHeight` | `number` | `window.innerHeight` | Current visible document height. Used as the one-viewport threshold. |

Validation:

- Both values are read from the platform; they are never supplied by content, URL, or storage.
- When `window` is unavailable (server render), no values are read and visibility resolves to
  `false`.

### 1.2 `ScrollVisibility`

```ts
type ScrollVisibility = 'hidden' | 'visible';
```

Derivation:

```text
visible  when offset >= viewportHeight
hidden   when offset <  viewportHeight
```

Rules:

- The comparison is strict at the boundary: exactly one viewport of scroll is visible.
- There is no time component, delay, scroll velocity, page identity, section boundary, or route
  branch.
- A document whose maximum scroll distance is less than `viewportHeight` can never become visible.
- The value is recomputed on every subscription notification; React re-renders only when the
  resulting label changes.
- The server snapshot is always `hidden`.

### 1.3 `ScrollToTopControl` view state

| Field | Type | Source | Rules |
| --- | --- | --- | --- |
| `isVisible` | `boolean` | `ScrollVisibility` store | Controls opacity, pointer events, `inert`, `aria-hidden`, and tab index. |
| `label` | `string` | `messages.common.scrollToTop` | Never hardcoded; reflects the active locale. |
| `reducedMotion` | `boolean` | `matchMedia('(prefers-reduced-motion: reduce)')` at activation time | Selects `'auto'` versus `'smooth'` scrolling. |

## 2. State transitions

| From | Trigger | To | Side effects |
| --- | --- | --- | --- |
| `hidden` | Initial render at `offset < viewportHeight`, or server snapshot | `hidden` | Button mounted, opacity 0, `inert`, `aria-hidden`, `tabIndex=-1`, no pointer events. |
| `hidden` | Direct load settles at `offset >= viewportHeight` | `visible` | Button becomes opaque, focusable once, exposed with its accessible name. |
| `hidden` | Scroll or viewport change crosses `offset >= viewportHeight` | `visible` | Same as above. |
| `visible` | Scroll or viewport change crosses `offset < viewportHeight` | `hidden` | Button becomes transparent, inert, hidden from assistive technology, and removed from tab order. If it contained focus, focus moves to the start of page content. |
| `visible` | Activation by mouse, touch, Enter, or Space | `hidden` (as the page returns to top) | Native scroll starts toward `top: 0`; focus moves to `#main-content` heading with `preventScroll`; no layout shift. |
| any | `resize` or `orientationchange` | Re-derived | Threshold uses the new `viewportHeight`; the control may appear or hide without a reload. |
| any | `pageshow` (including bfcache) | Re-derived | Matches the restored document position even if no scroll event fired. |
| any | `popstate` | Re-derived | Matches the destination history position. |
| any | Unmount of the application shell | Store disposed | All listeners removed; no leaks. |

Invariants:

- Exactly one `ScrollToTopControl` exists per document.
- The hidden state is never focusable and never exposed to assistive technology.
- Visibility never changes the document layout or the scroll position.
- The control never intercepts events outside its own target area.
- The control never parses the URL or branches on a page, product, route, or section.
- An open native `<dialog>` remains in the top layer above the control.

## 3. Persistence and lifecycle

| Concern | Decision |
| --- | --- |
| Persistence | None. No `localStorage`, `sessionStorage`, cookies, IndexedDB, URL parameters, or server state. |
| Lifetime | One external-store instance per mounted `App`; disposed on unmount. |
| Hydration | Server snapshot is `hidden`; the client re-reads the real position after hydration. |
| History | No history entries are created or modified; native scroll restoration is preserved. |
| Body scroll lock | Not read, changed, or bypassed; re-derived after restoration. |
| Multi-tab / cross-document | Each document owns its own control and state; nothing is shared across documents. |

## 4. Content and interface data

| Key | English | Spanish | Source |
| --- | --- | --- | --- |
| `common.scrollToTop` | `Scroll to top` | `Volver al inicio` | `src/shared/i18n/en.ts`, `src/shared/i18n/es.ts` |

No other user-facing text, image, metadata, or content record is introduced.
