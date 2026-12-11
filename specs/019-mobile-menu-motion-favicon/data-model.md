# Phase 1 Data Model: Mobile Menu Motion and Wal-Brand Favicon

This feature has no persisted data. The "entities" below are the runtime states, the approved motion
profile, the favicon asset, and the published document contract. Each rule maps to a requirement or
success criterion in [spec.md](./spec.md).

## 1. Menu Presentation State

The observable state of the full-screen mobile navigation.

| Field | Type | Notes |
| --- | --- | --- |
| `phase` | `'closed' \| 'opening' \| 'open' \| 'closing'` | Source of truth for rendering and animation. |
| `isOpen` | `boolean` | Exposed to the trigger as `phase !== 'closed'`; keeps the header trigger hidden and non-focusable until dismissal completes. |
| `dialogOpen` | `boolean` (native `dialog.open`) | Kept in sync with `showModal()`/`close()`; native modality persists through `closing`. |
| `closeIntent` | `{ kind: 'trigger' } \| { kind: 'destination'; href: string } \| { kind: 'desktop' } \| { kind: 'none' }` | Applied exactly once when the closing phase finalizes. |
| `contentMounted` | `boolean` | True for `opening`, `open`, and `closing`; false for `closed`. Prevents duplicate links while closed. |

### States and transitions

| From | Event | To | Side effects |
| --- | --- | --- | --- |
| `closed` | open trigger | `opening` | `showModal()`; mount content; start entrance; schedule phase advance. |
| `opening` | entrance budget reached | `open` | No user-visible change; prevents duplicate opens. |
| `opening` | close request | `closing` | Store intent; start reverse choreography; schedule finalization. |
| `open` | close request | `closing` | Store intent; start reverse choreography; schedule finalization. |
| `closing` | finalization (budget) | `closed` | `dialog.close()`; unmount content; apply focus intent. |
| `closing` | repeated close request | `closing` | No-op; first intent wins. |
| `closed` | close request | `closed` | No-op. |
| any | native `close` (external) | `closed` | Sync state; content unmounts; no extra focus move. |
| any | native `cancel` (Escape) | `closing` | `preventDefault()`; intent = trigger. |

### Invariants

- Every close path converges to `closed`; no path can leave `opening`, `open`, or `closing` stuck.
- `closing` is entered at most once per open cycle; repeated requests are idempotent (FR-007).
- `dialogOpen === true` whenever `phase !== 'closed'`; content is mounted exactly in those phases
  (FR-005, FR-015).
- Focus is applied only after `dialog.close()`, so the destination/desktop target wins over native
  focus return (FR-006).
- Reduced motion collapses `opening` and `closing` to immediate transitions; no timer is scheduled
  (FR-009, SC-002).
- The menu is never in an animated phase on first page load because the initial phase is `closed`
  and content is unmounted (FR-010).
- The header trigger is `aria-hidden` and `tabIndex={-1}` while `phase !== 'closed'`; the dialog
  exposes exactly one close control while open (FR-014).

## 2. Motion Profile

The approved set of values and derived delays. Every value is imported from
`src/features/section-motion/model/motionConstants.ts`; no menu-specific visual value exists.

| Token | Value | Use |
| --- | --- | --- |
| `motion.reveal-duration` | 500 ms | Entrance and exit duration of every animated layer. |
| `motion.reveal-offset` | 24 px | Panel/destination starting translate. |
| `motion.reveal-scale-start` | 0.98 | Panel starting scale. |
| `motion.stagger-step` | 50 ms | Panel delay and destination step. |
| `motion.stagger-max-items` | 4 | Destination index cap. |
| `motion.stagger-max-spread` | 200 ms | Maximum destination/contact delay offset. |
| `motion.easing-standard` | `cubic-bezier(0.2, 0, 0, 1)` | All eased transitions. |
| `motion.hover-lift` | 4 px | Desktop pointer/focus lift only. |

### Derived schedule (no new value)

| Layer | Entrance delay | Exit delay |
| --- | --- | --- |
| Backdrop | 0 ms | 200 ms |
| Panel | 50 ms | 50 ms |
| Destination 0–3 | 50 + `groupDelay(index)` (50–200 ms) | reverse of the entrance order, clamped to the same values |
| Contact action | 50 + 200 = 250 ms | 0 ms |
| Completion budget | 500 + 50 + 200 = **750 ms** | same budget |

Rules:

- `groupDelay(index) = min(groupIndex(index) * 50, 200)` with `groupIndex` clamped to 3 (FR-017).
- The budget is the maximum delay plus the reveal duration; it is a scheduling bound, not a new
  visual token (FR-008).
- Reduced motion sets every duration and delay to zero and bypasses the budget (FR-009).
- Only `opacity` and `transform` are animated; no layout, size, filter, or shadow animation
  (FR-004, FR-012).
- Print renders the layers fully visible with no transform/opacity animation.

## 3. Favicon Asset

| Field | Value | Validation |
| --- | --- | --- |
| Source | `public/logo.svg` | Owner-supplied canonical file; must remain unchanged. |
| Dimensions | 32 × 32, `viewBox="0 0 32 32"` | Matches the owner mark. |
| Background | `#0B1215`, rounded 8 px rect | Matches the approved dark surface. |
| Mark | `#34D399` W path, `aria-label="Walfolio"` | The only approved mark. |
| Published URL | `/logo.svg` | Root-absolute; resolves from root, `/es/`, and nested product URLs. |
| Build artifact | `dist/logo.svg` | Must exist after `vite build`. |

Rules:

- Exactly one `<link rel="icon" href="/logo.svg" type="image/svg+xml" />` per published document
  (FR-021, FR-022).
- Exactly one `<meta name="theme-color" content="#0B1215" />` per published document (FR-023).
- No apple-touch, mask, manifest, raster, or redrawn variant is added (FR-024, FR-025).
- No new brand identity or variant is created (FR-025).
- The same asset and theme color are used in both locales and on the not-found document (FR-026).
- Preview documents remain non-public and are not part of the contract.

## 4. Published Document

An English or Spanish document that must expose the favicon and theme color.

| Field | Type | Validation |
| --- | --- | --- |
| `path` | string | One of `/`, `/es/`, `/products/walday`, `/es/products/walday`, `/products/walplay`, `/es/products/walplay`, `/404.html`, `/es/404.html`. |
| `locale` | `'en' \| 'es'` | `lang` attribute must match the directory convention. |
| `prerendered` | boolean | True for the six indexable product/home documents; false for the 404 documents. |
| `robots` | `'index' \| 'noindex'` | Unchanged by this feature; 404 documents stay `noindex`. |
| `icon` | `/logo.svg` | Exactly one approved icon link. |
| `themeColor` | `#0B1215` | Exactly one theme-color meta. |

Rules:

- The favicon and theme color are identical for both locales (FR-026).
- No canonical, hreflang, description, share, or robots behavior changes (Principle X).
- The not-found document remains non-indexable and still satisfies the head contract.
- The build check validates every required document plus `dist/logo.svg` (SC-005).

## Relationships

- One **Menu Presentation State** consumes one **Motion Profile**; reduced motion selects the
  no-animation profile.
- One **Favicon Asset** is referenced by every **Published Document**; one published document has
  exactly one favicon reference and one theme color.
- The menu state and favicon are independent; both are shared across every page through the site
  header and the static document shells, so one implementation covers both locales and all pages.
