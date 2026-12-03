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
- The mobile overlay mechanism.
- The three-level expansion mechanism.
- The production vs. development-review content gate.
- The transition token needed by FR-057.

External research was used only for platform behavior: the Modern Web Guidance `dialog`,
`prevent-page-scroll-under-modal-dialog`, `accordion`, and `animate-to-intrinsic-sizes` guides.
No new dependency, library, or framework was evaluated as a candidate.

## Decision 1: Native `<dialog>` for the full-screen mobile menu

**Decision**: Use one native `<dialog>` element opened with `showModal()`. The dialog contains the
vertical section navigation, the EN/ES language selector, and a close control. The trigger is a
native `<button>` with `aria-expanded` and `aria-controls`.

**Rationale**:

- The native modal provides the top layer, background inertness, focus containment, Escape and
  platform back-gesture dismissal, and focus return to the invoker. The project does not rebuild or
  duplicate those behaviors.
- `aria-modal`, `role="dialog"`, a manual focus trap, and manual `inert` toggling are unnecessary
  and are explicitly avoided.
- The menu is a blocking, page-covering navigation surface, so it matches the modal dialog rule, not
  a popover or dropdown rule.
- The existing project has no headless UI, focus-trap, or navigation dependency. The native element
  preserves the no-dependency constraint.

**Alternatives considered**:

- **Custom `div` with `role="dialog"` and a focus trap** — rejected: more code, more failure modes,
  and duplicated platform behavior.
- **Popover API** — rejected: the menu blocks the page and needs modal semantics; popover is for
  non-blocking panels and menus.
- **Existing inline disclosure** — rejected by FR-011/FR-012: it is not full-screen and does not
  contain focus.

**Testing consequence**: jsdom 26 exposes `HTMLDialogElement` but not `showModal()` or `close()`.
A test-only shim in `src/test/` will toggle the `open` attribute and dispatch `close`/`cancel`
events. Production code uses the native API only. Tests assert focus return through the shim where
the shim models it, and keyboard/Escape behavior through the native contract.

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

**Alternatives considered**:

- **`body { overflow: hidden }`** — rejected: layout shift and scroll-position reset risk.
- **`position: fixed` body lock with scroll restoration** — rejected: more code, sticky/focus
  regressions, and a known source of mobile visual jumps.
- **Manual scroll listeners** — rejected: unnecessary and difficult to test deterministically.

**Residual risk**: Safari versions that do not enforce `overscroll-behavior` on a non-scrollable
backdrop may allow some scroll chaining. This is a progressive-enhancement limitation, not a
reason to reintroduce root overflow mutation. It must be checked during real-device validation.

## Decision 3: Accessible custom disclosure for the experience hierarchy

**Decision**: Build one reusable disclosure primitive with a native `<button>` carrying
`aria-expanded` and `aria-controls`, and a content panel that is removed from the accessibility tree
and tab order while collapsed. Use it independently at each employer, project, and achievement
level.

**Rationale**:

- FR-056 explicitly requires expanded/collapsed state through accessible attributes including
  `aria-expanded`; the custom button satisfies that literally.
- Each employer, project, and achievement is its own content unit with a heading. The platform guide
  recommends a custom accordion when each item needs its own heading, rather than putting headings
  inside `<summary>` where some screen readers drop them.
- Independent state per item directly implements FR-047, FR-050, and FR-053. No shared exclusive
  group is used.
- A single primitive keeps markup, focus, and announcement behavior consistent across all three
  levels and avoids duplicated logic.

**Alternatives considered**:

- **Native `<details>/<summary>`** — strong default, but it does not set an `aria-expanded`
  attribute and conflicts with the explicit FR-056 requirement. It also complicates heading
  semantics for three nested levels.
- **One accordion with exclusive `name`** — rejected: the specification requires independent
  expansion and warns against closing other items.
- **Three bespoke disclosure implementations** — rejected: duplicated accessibility behavior and
  inconsistent state.

**Motion**: The panel may animate with a short opacity plus block-size/grid-row transition. A
Proposed `motion.duration-fast` token must be added to `docs/design/design-system.md` and
`src/app/styles/tokens.css` before implementation. Under `prefers-reduced-motion: reduce`, the
transition is removed and the state change is instantaneous. The transition must not delay access
to content, trap focus, or clip focus rings.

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

## Resolved Planning Questions

| Item | Resolution |
| --- | --- |
| OQ-04 — video configuration ownership | Typed feature configuration module; owner approves flags and assets; production requires approved assets and copy. |
| OQ-06 — review availability label | Neutral pending marker in Development Review Mode; omitted in production. Resolved by owner on 2026-12-03. |
| Mobile overlay platform | Native `<dialog>` modal; no manual trap/inert. |
| Scroll behavior | CSS `overscroll-behavior` containment; no root overflow mutation. |
| Three-level expansion | Reusable accessible button/panel disclosure; independent state. |
| Production gating | Fail closed; preview markers only in Development Review Mode. |
| Motion | Proposed `motion.duration-fast` token in the design system before use; reduced motion disables it. |
| Test environment | Test-only jsdom dialog shim; no production fallback. |
