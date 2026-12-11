# Contract: Mobile Menu

**Feature**: `specs/006-home-page-refinement/spec.md`
**Applies to**: `src/features/site-navigation/**`, `src/features/language-switcher/**`,
`src/widgets/site-chrome/ui/SiteHeader.tsx`

## Trigger

- A native `<button>` is visible at mobile and tablet widths, below the desktop breakpoint
  (`< 1280 px`). The design system defines `breakpoint.desktop` as `>= 1280 px`; use that semantic
  breakpoint rather than the 768 px `md` default.
- The trigger is a hamburger icon button positioned in the upper-right of the mobile header.
- The trigger has an accessible name that reflects the current action (`Open menu` while closed,
  `Close menu` while open), `aria-expanded` reflecting the open state, and `aria-controls`
  referencing the dialog.
- The trigger keeps the same position when the dialog opens, animates into an X close icon, and is
  the only close control. No separate bottom close button is rendered.
- The trigger is hidden at desktop widths (`>= 1280 px`); the desktop navigation is inline.
- Focus returns to the header trigger when the dialog closes.

## Dialog

- The overlay is a native `<dialog>` opened with `showModal()`.
- The open state renders a top bar that reproduces the mobile header control cluster at the same
  position: the flag-plus-code language selector and the trigger in its X state. It does not duplicate
  the brand. The underlying page header is inert, so exactly one trigger and one selector are
  exposed.
- Below the top bar the dialog presents, in this order:
  - vertical section navigation;
  - the single Contact call to action.
- The dialog body does not render an additional language selector and does not render a bottom close
  control. The top-bar selector and X trigger are the only visible language and close controls.
- The dialog has a meaningful accessible name via `aria-labelledby` or `aria-label`.
- It does not add `role="dialog"`, `aria-modal`, a manual focus trap, or manual `inert` toggling.
- The native modal supplies background inertness, focus containment, top-layer rendering, Escape
  dismissal, and focus return.

## Close Paths

- The hamburger/X trigger closes the dialog.
- Escape closes the dialog.
- Selecting a section destination closes the dialog and moves focus to the destination heading.
- Closing without navigation returns focus to the header trigger (native behavior; asserted in tests
  with the dialog shim).
- The page remains usable after every close path.

## Scroll Behavior

- The dialog and backdrop use `overscroll-behavior: contain`.
- The backdrop uses `overflow: hidden` so it becomes a non-scrollable scroll container.
- The dialog's content scrolls on short viewport heights while the top bar remains available.
- Root `html`/`body` overflow and position are not mutated.
- The previous scroll position is preserved because the page is never scroll-locked.

## Language Control

- At every non-desktop width, the language selector sits immediately to the left of the menu trigger.
- Both language options remain visible: the official United States flag (50 stars, 13 stripes) plus
  `EN`, and the civil Spain flag (red-yellow-red, no coat of arms) plus `ES`.
- Flags come from a verified official SVG source with recorded provenance/license. Each flag
  preserves its native aspect ratio, is not cropped or distorted, and renders inside a 32 px × 16 px
  slot using `space-6` × `space-4`.
- Each option exposes an accessible name containing the full language name and active state; flag
  imagery or color is never the only identifier.
- The selector updates the page without a full reload and reports the active language.
- While the overlay is open, the top-bar selector is the only visible language control; there is no
  duplicate selector below it.

## Typography and Spacing

- The open overlay uses `type.text-lg` (18 px) as the initial navigation target against the current
  `type.text-md` (16 px) mobile navigation size, with increased vertical spacing. The computed
  navigation size must be between 17.6 px and 19.2 px.
- Desktop navigation typography and spacing are unchanged.
- The overlay remains usable on smaller screens and short viewport heights without unnecessary
  overflow; content scrolls instead of clipping.

## Keyboard and Targets

- Every overlay control is reachable and operable by keyboard.
- Focus is visible and the order is logical.
- Touch targets meet `--layout-target-min` (44 px effective area).
- The trigger/close control is a native button with a meaningful accessible name.
- Reduced-motion preference does not break opening, closing, or focus behavior.

## Responsive Edge Cases

- Opening the menu while scrolled preserves the page.
- When the viewport reaches the desktop breakpoint (`>= 1280 px`) while the dialog is open, the
  dialog closes and focus moves to the first desktop navigation link (or the header brand when no
  navigation link is available). This prevents a hidden trigger from remaining in the tab order and
  avoids trapping the visitor in a mobile-only control.
- Long Spanish labels wrap without clipping.
- Short viewport heights keep the top bar available and allow the navigation to scroll.
- Escape and destination selection work at every supported width.

## Test Contract

- jsdom does not implement `showModal()`/`close()`; a test-only shim under `src/test/` toggles the
  `open` attribute and dispatches close/cancel events.
- Tests assert: trigger icon button state and changing accessible name, dialog contents including the
  single Contact action, exactly one exposed trigger and one language selector in the open top bar, no
  duplicate brand, no bottom close button, no duplicate language selector, official flag
  source/provenance and 32×16 no-crop rendering, the computed navigation size, close by the X trigger,
  close by Escape, close by destination with focus at the destination section start, focus return when
  closing without navigation, language switch, selector-beside-trigger DOM order, cross-breakpoint
  close, and the absence of background focus while open.
- `axe-core` runs over the open overlay with no unexpected violations. Native top-layer inertness
  and focus containment are confirmed by manual validation because jsdom cannot model them.
