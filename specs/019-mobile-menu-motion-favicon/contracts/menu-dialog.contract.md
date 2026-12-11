# Contract: Mobile Menu Dialog (observable UI and focus behavior)

Scope: the shared header's mobile/tablet navigation dialog. The contract is expressed as observable
DOM, ARIA, focus, and timing behavior so Vitest + React Testing Library can assert it without
implementation coupling.

## DOM and ARIA

| Element | Required observable contract |
| --- | --- |
| Header trigger | `<button type="button" data-menu-trigger="true" aria-expanded aria-controls={navId}>`; `aria-expanded` is true while the menu is not `closed`; `aria-hidden="true"` and `tabIndex={-1}` while the menu is not `closed`; hidden at the desktop breakpoint (`desktop:hidden`). |
| Dialog | Native `<dialog id={navId} aria-label={dialogLabel}>`, opened with `showModal()`; no extra `role="dialog"`; `data-menu-phase` reflects `opening`, `open`, or `closing` while mounted. |
| Backdrop layer | Inside the dialog, before the panel: `aria-hidden="true"`, `data-menu-backdrop="true"`, pointer-inert, full-viewport, dimmed surface; the dialog and `::backdrop` are transparent. |
| Panel | Inside the dialog: `data-menu-panel="true"`, opaque full-height, contains the existing top bar, `<nav>`, destination list, and contact action in the existing DOM order. |
| Close control | Exactly one `[data-menu-close="true"]` while the menu is not `closed`; accessible name equals the close label. |
| Destinations | `nav > ul > li > a` for the four existing links; no added role, no duplicated link, no reorder, no label change. |
| Contact action | Exactly one existing contact link/button after the navigation list. |
| Closed menu | No dialog content, no destination links, and no close control remain in the document. |

Motion wrappers (`motion.div`, `motion.li`) MUST NOT add semantics, focusability, layout styles, or
heading structure. They may add `data-menu-layer` / `data-menu-item` attributes for animation and
tests.

## Close lifecycle

Every close path uses the same `closing` phase and finalizes once:

| Trigger | Intent | Focus after finalization |
| --- | --- | --- |
| Close control | `trigger` | Header trigger |
| Escape (`cancel` event) | `trigger` | Header trigger |
| Destination selection | `destination` | Target section (heading or focusable target) after the dialog closes; navigation/scroll still runs from the click |
| Viewport crosses `(min-width: 80rem)` | `desktop` | First desktop navigation link or header brand |
| External native `close` | `none` | Native focus return; no extra move |

Rules:

- The exit animation runs and the dialog remains mounted until the derived budget or the reduced
  motion path finalizes it (FR-005).
- A close request during `opening` interrupts the entrance and exits from the current visual state.
- A second close request during `closing` is a no-op; the first intent wins (FR-007).
- If animation completion is not reported, the derived budget still finalizes dismissal and focus
  restoration (FR-008).
- The dialog's native `cancel` event is prevented and routed through the lifecycle; Escape does not
  dismiss the dialog directly.
- Exactly one dismissal lifecycle runs per open cycle; no duplicate focus moves.

## Motion contract

- Entrance order: backdrop, then panel, then destinations, then contact action.
- Exit order is the reverse of the entrance, using the same approved values.
- Only `opacity` and `transform` are animated; no layout, size, filter, shadow, or scroll animation.
- No entrance animation on first page load or before the first open.
- The menu is usable immediately after opening: no overlay, pointer blocker, or delayed mount blocks
  the destinations or contact action.
- Under `prefers-reduced-motion: reduce`, no entrance/exit animation runs and open/close states apply
  immediately with no timer.
- In print, animated layers render fully visible with no transform/opacity animation.

## Timing constants (derived, not new tokens)

- Backdrop entrance delay: 0 ms.
- Panel entrance delay: 50 ms (one stagger step).
- Destination entrance delay: 50 ms + clamped group delay (50–200 ms).
- Contact entrance delay: 250 ms (panel delay + max spread).
- Exit delays: reverse of the entrance mapping.
- Completion budget: 750 ms (500 ms reveal + 50 ms step + 200 ms max spread).

## Accessibility and preserved behavior

- Native top-layer modal, inert background, contained focus, Escape dismissal, and focus return are
  preserved (FR-013).
- While open, exactly one close control is exposed and the header trigger is not focusable or
  exposed (FR-014).
- The focus-visible outline and minimum target sizes are unchanged.
- No navigation label, destination, information architecture, DOM order, or visual token changes
  (FR-016).
- Language switching inside the top bar continues to work and remains the only language control in
  the open menu.
- No duplicate destination links exist while the menu is closed (FR-015).

## Test assertions

- Open: dialog appears, entrance layers are present, all destinations and the contact action are
  operable immediately, and repeated opens do not duplicate content.
- Each close path: exit phase is observed, dismissal occurs only after the budget (or immediately
  under reduced motion), and the focus target is correct.
- Interruption: close during opening settles to `closed`; two close requests produce one lifecycle.
- Fallback: advancing the derived budget without animation completion still closes and restores
  focus.
- Reduced motion: open/close are synchronous; no close timer delay.
- Closed: no duplicate links; trigger state and accessible name are synchronized.
