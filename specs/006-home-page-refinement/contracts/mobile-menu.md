# Contract: Mobile Menu

**Feature**: `specs/006-home-page-refinement/spec.md`
**Applies to**: `src/features/site-navigation/**`, `src/widgets/site-chrome/ui/SiteHeader.tsx`

## Trigger

- A native `<button>` is visible at mobile and tablet widths, below the desktop breakpoint
  (`< 1280 px`). The design system defines `breakpoint.desktop` as `>= 1280 px`; use that semantic
  breakpoint rather than the 768 px `md` default.
- The trigger has an accessible name, `aria-expanded` reflecting the open state, and
  `aria-controls` referencing the dialog.
- The trigger is hidden at desktop widths (`>= 1280 px`); the desktop navigation is inline.
- Focus returns to the trigger when the dialog closes.

## Dialog

- The overlay is a native `<dialog>` opened with `showModal()`.
- It covers the viewport and presents, in this order:
  - vertical section navigation;
  - the single Contact call to action;
  - one EN/ES language selector;
  - a close control.
- It has a meaningful accessible name via `aria-labelledby` or `aria-label`.
- It does not add `role="dialog"`, `aria-modal`, a manual focus trap, or manual `inert` toggling.
- The native modal supplies background inertness, focus containment, top-layer rendering, Escape
  dismissal, and focus return.

## Close Paths

- Close control closes the dialog.
- Escape closes the dialog.
- Selecting a section destination closes the dialog and moves focus to the destination heading.
- Closing without navigation returns focus to the trigger (native behavior; asserted in tests with
  the dialog shim).
- The page remains usable after every close path.

## Scroll Behavior

- The dialog and backdrop use `overscroll-behavior: contain`.
- The backdrop uses `overflow: hidden` so it becomes a non-scrollable scroll container.
- Root `html`/`body` overflow and position are not mutated.
- The previous scroll position is preserved because the page is never scroll-locked.

## Language Control

- The overlay contains exactly one language selector.
- While the overlay is open, the header language control is hidden.
- The overlay selector updates the page without a full reload and reports the active language.
- No duplicate language control is exposed while the overlay is open.

## Keyboard and Targets

- Every overlay control is reachable and operable by keyboard.
- Focus is visible and the order is logical.
- Touch targets meet `--layout-target-min` (44 px effective area).
- The close control is a native button with an accessible name.
- Reduced-motion preference does not break opening, closing, or focus behavior.

## Responsive Edge Cases

- Opening the menu while scrolled preserves the page.
- When the viewport reaches the desktop breakpoint (`>= 1280 px`) while the dialog is open, the
  dialog closes and focus moves to the first desktop navigation link (or the header brand when no
  navigation link is available). This prevents a hidden trigger from remaining in the tab order and
  avoids trapping the visitor in a mobile-only control.
- Long Spanish labels wrap without clipping.
- Escape and destination selection work at every supported width.

## Test Contract

- jsdom does not implement `showModal()`/`close()`; a test-only shim under `src/test/` toggles the
  `open` attribute and dispatches close/cancel events.
- Tests assert: trigger state, dialog contents including the single Contact action, close by
  control, close by Escape, close by destination with focus at the destination section start, focus
  return when closing without navigation, language switch, single language control, hidden header
  control, cross-breakpoint close, and the absence of background focus while open.
- `axe-core` runs over the open overlay with no unexpected violations. Native top-layer inertness
  and focus containment are confirmed by manual validation because jsdom cannot model them.
