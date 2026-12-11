# Phase 0 Research: Home Page Refinement

**Feature**: `specs/006-home-page-refinement/spec.md`
**Date**: 2026-12-03
**Status**: All planning unknowns resolved. Content and asset approval remains pending as recorded in
the specification.

## Research Scope

The specification left two owner-question items and several implementation choices open; the
decisions below close them:

- OQ-04 — where video enablement flags live and who approves them.
- OQ-06 — how review mode displays an unassigned product availability state.
- The mobile overlay, hamburger/X trigger, and open-state header composition.
- Language-selector flags, visible codes, and non-desktop placement.
- The three-level expansion mechanism, controls, and motion.
- The production vs. development-review content gate.
- The transition token needed by FR-057.
- The single-image Hero and equal-width mobile actions.

External research was used only for platform behavior: the Modern Web Guidance `dialog`,
`prevent-page-scroll-under-modal-dialog`, `accordion`, and `animate-to-intrinsic-sizes` guides.
No new dependency, library, or framework was evaluated as a candidate.

## Decision 1: Native `<dialog>` with an open-state mobile header bar

**Decision**: Use one native `<dialog>` element opened with `showModal()`. The dialog contains a
mobile header top bar that reproduces the closed header control cluster at the same coordinates: the
flag-plus-code language selector and the trigger in its X state. The top bar does not duplicate the
brand. The closed header's trigger is a hamburger icon button; the open-state trigger is the same
visible control position rendered in the dialog's top bar. The underlying header is inert, so
exactly one trigger and one selector are exposed; there is no separate bottom close button and no
second visible language selector.

**Rationale**:

- The native modal provides the top layer, background inertness, focus containment, Escape and
  platform back-gesture dismissal, and focus return to the invoker. The project does not rebuild or
  duplicate those behaviors.
- The native top layer makes the underlying page header inert. Rendering the open-state top bar
  inside the dialog is the simplest way to keep the trigger and language selector visible at the
  same position without adding a manual focus trap or making the header interactive above a modal.
- The dialog's top bar is the sole visible header state while open. The underlying header controls
  are inert, so exactly one trigger and one language selector are exposed to the user and the
  accessibility tree; the brand is not duplicated.
- `aria-modal`, `role="dialog"`, a manual focus trap, and manual `inert` toggling remain
  unnecessary and are explicitly avoided.
- The menu is a blocking, page-covering navigation surface, so it matches the modal dialog rule, not
  a popover or dropdown rule.
- The existing project has no headless UI, focus-trap, icon, or navigation dependency. Native
  elements and CSS/inline SVG preserve the no-dependency constraint.

**Alternatives considered**:

- **Portal the live header nodes into the dialog** — rejected: moving DOM nodes can lose focus and
  component state, and it complicates the dialog lifecycle for no user-visible benefit.
- **Keep the trigger in the inert header and add a separate close button** — rejected by FR-129:
  the trigger must remain the close control and no bottom close button may render.
- **Custom `div` with `role="dialog"` and a focus trap** — rejected: more code, more failure modes,
  and duplicated platform behavior.
- **Non-modal full-screen overlay** — rejected: the menu must contain focus and make the background
  inert; a non-modal overlay would require a manual trap and inert handling.
- **Popover API** — rejected: the menu blocks the page and needs modal semantics; popover is for
  non-blocking panels and menus.
- **Existing inline disclosure** — rejected by FR-011/FR-012: it is not full-screen and does not
  contain focus.

**Testing consequence**: jsdom 26 exposes `HTMLDialogElement` but not `showModal()` or `close()`.
A test-only shim in `src/test/` will toggle the `open` attribute and dispatch `close`/`cancel`
events. Production code uses the native API only. Tests assert focus return through the shim where
the shim models it, the open-state top bar contains one trigger and one language selector, no bottom
close button renders, and keyboard/Escape behavior follows the native contract.

## Decision 2: Do not lock root scrolling with `overflow: hidden` or `position: fixed`

**Decision**: Apply CSS scroll containment to the modal dialog and its backdrop:

```css
dialog:modal {
  overscroll-behavior: contain;
}

dialog::backdrop {
  overflow: hidden;
  overscroll-behavior: contain;
}
```

Do not mutate `html`/`body` overflow or position. Because the page is never scroll-locked, the
previous scroll position is preserved without restoration logic.

**Rationale**:

- The native modal makes the background inert but does not by itself prevent scroll chaining.
- Root overflow mutation removes the scrollbar, causes layout shift, can jump the scroll position,
  and breaks sticky positioning.
- The platform guide identifies `overscroll-behavior` on the dialog and backdrop as the modern
  technique. It is progressive enhancement: where a browser does not enforce it on non-scrollable
  containers, the dialog's own overflow still contains chaining, and the page remains inert.
- FR-016 requires that the previous scroll position be restored. Never changing the root scroll
  position satisfies that requirement more reliably than save/restore code.
- The dialog's own content scrolls on short viewports while the top bar remains available, so the
  navigation and Contact CTA stay reachable without clipping or hiding the trigger.

**Alternatives considered**:

- **`body { overflow: hidden }`** — rejected: layout shift and scroll-position reset risk.
- **`position: fixed` body lock with scroll restoration** — rejected: more code, sticky/focus
  regressions, and a known source of mobile visual jumps.
- **Manual scroll listeners** — rejected: unnecessary and difficult to test deterministically.
- **A fixed-height dialog with clipped content** — rejected: violates FR-131 and makes the menu
  unusable on short viewports.

**Residual risk**: Safari versions that do not enforce `overscroll-behavior` on a non-scrollable
backdrop may allow some scroll chaining. This is a progressive-enhancement limitation, not a
reason to reintroduce root overflow mutation. It must be checked during real-device validation.

## Decision 3: Accessible custom disclosure for the experience hierarchy

**Decision**: Build one reusable disclosure primitive with a native `<button>` carrying
`aria-expanded` and `aria-controls`, and a content panel that is removed from the accessibility tree
and tab order while collapsed. The button renders a chevron plus contextual text: a downward chevron
with `View details` (`Ver detalles`) when collapsed, and an upward chevron with `Hide details`
(`Ocultar detalles`) when expanded. The whole button is the interactive target. Use the primitive
independently at each employer, project, and achievement level.

**Rationale**:

- FR-056 and FR-133 explicitly require expanded/collapsed state through accessible attributes
  including `aria-expanded`, visible contextual text, and a single operable control; the custom
  button satisfies that literally.
- Each employer, project, and achievement is its own content unit with a heading. The platform guide
  recommends a custom accordion when each item needs its own heading, rather than putting headings
  inside `<summary>` where some screen readers drop them.
- Independent state per item directly implements FR-047, FR-050, and FR-053. No shared exclusive
  group is used.
- A single primitive keeps markup, focus, chevron rotation, and announcement behavior consistent
  across all three levels and avoids duplicated logic.

**Alternatives considered**:

- **Native `<details>/<summary>`** — strong default, but it does not set an `aria-expanded`
  attribute and conflicts with the explicit FR-056 requirement. It also complicates heading
  semantics for three nested levels.
- **One accordion with exclusive `name`** — rejected: the specification requires independent
  expansion and warns against closing other items.
- **Three bespoke disclosure implementations** — rejected: duplicated accessibility behavior and
  inconsistent state.
- **Text-only `+`/`−` controls** — rejected by FR-133: the approved treatment is a chevron plus
  contextual text, consistent across all levels.

**Motion**: Expansion and collapse animate the content height or an equivalent layout transition
together with a subtle opacity transition, and the chevron rotates consistently with the state. Both
directions are smooth. Proposed `motion.duration-fast` and `motion.easing-standard` tokens must be
added to `docs/design/design-system.md` and the matching CSS custom properties in
`src/app/styles/tokens.css` before implementation. Under `prefers-reduced-motion: reduce`, the
transition is removed and the state change is instantaneous. The transition must not delay access to
content, trap focus, clip content, or clip focus rings. No animation library is added.

## Decision 4: Video configuration lives in a typed feature module; the owner approves enablement

**Decision (closes OQ-04)**: Add
`src/features/video-introductions/model/videoConfig.ts` with:

- one general `enabled` flag;
- independent `en` and `es` enablement flags;
- the existing approval-gated asset record per language;
- an owner approval reference for the configuration record.

Production resolution requires `enabled && language.enabled && approved asset && approved copy`.
The owner is the only approver of the flags and assets; engineering may not enable a language in
production by changing a URL or by relying on file presence.

**Rationale**:

- FR-071/FR-072 require explicit general and per-language configuration.
- FR-080 requires availability to be an explicit decision, not inferred from a URL or file.
- The existing feature module already owns video content, publication, copy, and player behavior;
  adding configuration there keeps one source of truth.
- A typed record makes the four enablement combinations testable and keeps the approval workflow
  visible in review.

**Alternatives considered**:

- **Environment variables** — rejected: no hosting decision, no runtime configuration surface, and
  the static MVP has no server.
- **Filesystem/URL presence** — rejected explicitly by FR-080 and by the current resolver’s known
  weakness.
- **Content catalogue keys only** — rejected: mixing availability with translation copy hides the
  boolean enablement decision and makes per-language omission harder to test.

**Review vs. production**: Review mode may show provisional placeholders for an enabled language
with missing assets (FR-081). Production must omit that language and hide the section when no
enabled language is viable (FR-082).

## Decision 5: Production fails closed; review mode marks pending content

**Decision**: Production page resolution omits pending copy, facts, imagery, availability states,
and destinations. Development Review Mode supplies placeholder copy/assets and explicit pending
markers. `PendingContent` is a review marker, not a production substitute for missing content.

**Rationale**:

- FR-103, FR-106, FR-107, and SC-008 require production to contain no review placeholders presented
  as final content.
- The existing production page currently renders pending markers. That was acceptable while the
  page was a structural scaffold; this refinement makes the environment separation explicit.
- Keeping pending markers in the preview preserves honest design review without implying finished
  content.
- OQ-06 is resolved: an unassigned product state shows the neutral pending marker in review mode
  and is omitted in production.

**Alternatives considered**:

- **Keep pending markers in production** — rejected: it presents review-only content and makes the
  production page look unfinished rather than deliberately gated.
- **Invent placeholder marketing copy** — prohibited by the constitution and the specification.
- **Hide whole sections whenever any field is pending** — rejected: it would remove approved
  headings and navigation destinations. Omit only the dependent output.

## Decision 6: Product detail action is a discriminated union

**Decision**: Model the ecosystem detail action as either:

- `published` — an internal Walfolio product-detail link with an `href`; or
- `pending` — a visible non-link with `aria-disabled="true"`, no `href`, and a localized
  "Coming soon" / "Próximamente" label.

**Rationale**:

- FR-067 forbids linking directly to the product application.
- FR-069 requires the pending action to remain visible, disabled, and labeled, not a dead link.
- A discriminated union prevents a pending card from accidentally rendering an anchor and lets the
  shared `ProductCard` render the correct element without branching on strings.

**Alternatives considered**:

- **`detailLink: string | null`** — rejected: `null` currently means “render nothing”, which
  conflicts with the required visible disabled action.
- **Render a disabled `<a>` with no `href`** — rejected: an anchor without `href` is not reliably
  exposed as a disabled control; a `<button>` or `<span role="link">` with `aria-disabled` is
  clearer. The plan uses a non-link control with the localized label.

## Decision 7: Keep the existing static architecture and quality tooling

**Decision**: Reuse Vite MPA, Tailwind v4 tokens, Vitest/RTL, axe-core, and the existing
console/rejection guard. Add no dependency and no CI gate.

**Rationale**:

- The feature changes component behavior and content models, not the build or architecture.
- The constitution approves the stack and requires justification for new dependencies.
- The native dialog and custom disclosure are implementable with existing platform APIs.

**Alternatives considered**:

- **Headless UI / Radix / focus-trap library** — rejected: new dependency for behavior the platform
  already provides.
- **Animation library for disclosure** — rejected: CSS transition suffices and reduced motion is
  already handled globally.
- **Router or i18n library** — remains deferred and is not required by this refinement.

## Decision 8: Official flag-plus-code language options and non-desktop placement

**Decision**: Keep both language options visible. Render source-controlled inline SVG flags from a
verified official source with recorded provenance and license, together with the visible short code
`EN` or `ES`. The United States flag uses official 50-star/13-stripe geometry. The Spain flag uses
the civil red-yellow-red variant without the coat of arms. Preserve each flag's native aspect ratio
and do not crop or distort it; render both inside a 32 px × 16 px slot based on `space-6` × `space-4`,
centering the narrower flag so the controls remain aligned. Each option exposes an accessible name
containing the full language name and active state and indicates selection with `aria-pressed` or an
equivalent programmatic state. At every non-desktop width that shows the menu trigger, place the
language selector immediately to its left; desktop placement is unchanged.

**Rationale**:

- FR-135 requires both options visible, official flag geometry, visible codes, and a full accessible
  name; the code and name prevent reliance on flag imagery or color alone.
- A verified source reduces the risk of hand-drawn errors in the United States star field and in the
  Spanish proportions. Recording provenance and license keeps the asset honest and reviewable.
- Preserving native aspect ratio without cropping satisfies the approved fidelity direction. A fixed
  height and consistent slot width keep the two controls aligned even though the flags have different
  native widths.
- Inline SVG components render consistently, scale with text, and add no network request or
  dependency. They fit the existing no-dependency and performance constraints.
- The selector-beside-trigger grouping satisfies FR-130 and keeps the open-state trigger position
  stable when the overlay top bar reproduces the header.
- `aria-pressed` is already the existing language-switcher pattern and communicates the active
  option programmatically.

**Alternatives considered**:

- **Hand-authored simplified SVG** — rejected: cannot guarantee official geometry or proportions,
  especially the United States star field and Spain's civil-flag proportions.
- **Uniform 4:3 box with cover crop** — rejected: the chosen fidelity direction forbids cropping.
- **Uniform 4:3 box with contain and visible letterboxing** — viable but less polished than a
  32 px × 16 px slot that centers each flag at its native ratio.
- **Flags only** — rejected: violates the requirement not to rely exclusively on flag imagery.
- **Full visible language names** — valid but wider; the visible short code is the approved compact
  identifier.
- **Unicode flag emoji** — rejected: rendering is inconsistent across platforms and can produce
  missing glyphs.
- **Raster flag assets or an icon package** — rejected: extra requests or a dependency for two
  small glyphs.
- **Selector inside the overlay** — superseded: the header selector remains visible beside the
  trigger and the overlay renders no duplicate.

**Testing consequence**: Assert two visible options, the official United States and civil Spain flag
identity, the `EN`/`ES` code, the full accessible name and active state, the selector-beside-trigger
placement at non-desktop widths, and the absence of a duplicate selector in the open overlay.
Visually compare the rendered flags at the actual selector size against the verified source and
confirm no cropping or distortion.

## Decision 9: Mobile overlay navigation typography

**Decision**: Use `type.text-lg` (18 px) for mobile overlay navigation options as the initial target,
against the current `type.text-md` (16 px) navigation size, and increase vertical spacing with the
existing spacing scale. The computed navigation size must be between 17.6 px and 19.2 px. Keep
desktop navigation typography unchanged. Let the overlay content scroll on short viewport heights
while the top bar remains available.

**Rationale**:

- 18 px is a 12.5% increase, inside the approved 10–20% target, and uses an existing design-system
  token rather than a new arbitrary value.
- Increased spacing preserves the Airfolio typography style while improving touch separation.
- A scrollable overlay avoids clipping on short viewports and keeps the Contact CTA and navigation
  reachable.
- No new typography token is required unless visual validation rejects the existing scale.

**Alternatives considered**:

- **A new custom font size** — rejected: bypasses the token system without an approved need.
- **20 px or larger** — rejected: exceeds the approved initial target and risks wrapping/overflow.
- **No typography change** — rejected by FR-131.
- **Fixed-height overlay with clipped overflow** — rejected: makes the menu unusable on short
  screens.

**Testing consequence**: Assert the larger computed navigation size at mobile/tablet widths, the
increased spacing, unchanged desktop typography, and usability at short viewport heights with no
horizontal overflow.

## Decision 10: Single-image Hero and equal-width mobile actions

**Decision**: Remove the secondary abstract brush from the Hero view model and rendering. Keep the
personal photograph as the only visual element in the right column of the desktop two-column
composition, rebalancing size and alignment without adding a decorative replacement. On mobile,
stack the two section-navigation links vertically and make both occupy the same available width,
preserving the existing primary/secondary hierarchy and natural wrapping. Desktop action layout is
unchanged.

**Rationale**:

- The owner approved the single-image direction and explicitly prohibited an automatic decorative
  replacement.
- Keeping the verified two-column composition preserves the Airfolio hierarchy while allowing the
  portrait to occupy the visual column intentionally.
- Equal-width stacked actions on mobile improve touch targets and alignment without turning the
  links into unrelated buttons.
- Removing the brush also removes a decorative asset from the Hero without changing copy or
  photography.

**Alternatives considered**:

- **Keep the brush** — rejected by the approved refinement.
- **Replace the brush with another abstract asset** — rejected by the approved direction.
- **Collapse the Hero to one column on desktop** — rejected: unnecessary departure from the
  verified two-column composition.
- **Keep mobile actions inline with uneven widths** — rejected by FR-132.

**Testing consequence**: Assert exactly one Hero visual asset, no brush, the two-column desktop
composition, no empty-space or alignment defect at validated widths, and stacked equal-width mobile
actions with wrapping and unchanged desktop layout.

## Resolved Planning Questions

| Item | Resolution |
| --- | --- |
| OQ-04 — video configuration ownership | Typed feature configuration module; owner approves flags and assets; production requires approved assets and copy. |
| OQ-06 — review availability label | Neutral pending marker in Development Review Mode; omitted in production. Resolved by owner on 2026-12-03. |
| Mobile overlay platform | Native `<dialog>` modal; no manual trap/inert; open-state top bar reproduces the mobile header control cluster with one visible trigger and one visible language selector and no duplicate brand. |
| Scroll behavior | CSS `overscroll-behavior` containment; dialog content scrolls on short viewports; no root overflow mutation. |
| Language presentation | Verified official inline SVG flags (US 50 stars/13 stripes; civil Spain without coat of arms) plus visible `EN`/`ES` codes, full accessible names, active state; native aspect ratio with no crop; selector immediately left of the trigger at all non-desktop widths. |
| Mobile overlay typography | `type.text-lg` (18 px) initial target with increased spacing; computed size 17.6–19.2 px; desktop unchanged. |
| Hero composition | Portrait as the only visual; brush removed; two columns on desktop; equal-width stacked actions on mobile. |
| Three-level expansion | Reusable accessible button/panel disclosure with chevron plus `View details` / `Hide details`; independent state. |
| Production gating | Fail closed; preview markers only in Development Review Mode. |
| Motion | Proposed `motion.duration-fast` and `motion.easing-standard` tokens in the design system before use; height/layout, opacity, and chevron rotation; reduced motion disables it; no animation library. |
| Test environment | Test-only jsdom dialog shim; no production fallback. |
