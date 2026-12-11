# Phase 0 Research: Remove Lightbox Alt-Derived Title

**Feature**: `020-remove-lightbox-title`  
**Date**: 2026-12-11

No `NEEDS CLARIFICATION` items remain in the plan's Technical Context. The feature description
supplied scope, products, locales, widths, and the preserved behaviors, so research focused on the
few safe implementation choices.

## R-1: What exactly is the visible title?

- **Decision**: The visible title is the `<p className="font-heading text-h6 text-navy-800">{image.alt}</p>`
  inside the header's text column in `src/features/product-gallery/ui/ImageLightbox.tsx`. Remove
  only that element.
- **Rationale**: It is the only place the `alt` value is rendered as visible text. Both presentation
  branches already put the localized `alt` on the `<img>` element, so the description is preserved
  for assistive technology.
- **Alternatives considered**:
  - Hide it with `sr-only`: rejected. It would keep duplicated text in the accessibility tree and
    add no value over the `alt` attribute.
  - CSS-hide only at mobile widths: rejected. The spec requires one consistent structure at all
    widths and desktop must not gain a replacement.
  - Promote the caption into the header: rejected. That changes layout and is out of scope.

## R-2: How to keep the header from collapsing or looking empty

- **Decision**: Keep the existing header wrapper and position-label paragraph. Delete only the title
  paragraph, leaving the wrapper with one visible child (`positionLabel`), the zoom controls
  (Walplay only), and the close control.
- **Rationale**: `.lightbox-layout` uses grid rows `auto minmax(0, 1fr) auto`; the header row is
  `auto`, so removing the title naturally shrinks the row. The position label keeps the row
  non-empty. No layout class or token change is needed.
- **Alternatives considered**:
  - Collapse the wrapper into a single row: rejected. It is an unnecessary layout change with no
    visual requirement.
  - Remove the text column entirely: rejected. It would also remove the required visible position
    label.
  - Replace the title with an empty spacer: rejected. It would waste height and contradict the fix.

## R-3: Does any approved contract require a visible alt heading?

- **Decision**: No. Spec 010 section 2 requires a visible localized caption and localized alt text;
  GL-3 requires locale-correct `src`, dimensions, aspect ratio, `alt`, and caption. The lightbox
  behavior contract requires a visible position indicator, an accessible dialog name, controls, and
  focus/scroll behavior. No clause requires the `alt` to be visible as a heading.
- **Rationale**: The caption remains the visible descriptive text; the `alt` remains the accessible
  description. Removing the duplicate heading satisfies both contracts.
- **Alternatives considered**: Treating the heading as part of the contract and seeking an amendment.
  Rejected: no contract line requires it, and the feature explicitly scopes the removal.

## R-4: Which tests can regress?

- **Decision**: Add explicit regression assertions and rely on existing suites for behavior:
  - `ImageLightbox.test.tsx`: assert the open viewer does not expose the `alt` as visible text,
    the `<img>` still has the `alt`, the position remains, and the caption remains.
  - `ProductGallery.test.tsx`: assert grid `figcaption` captions are still present.
  - `accessibility.test.tsx`: existing open-lightbox `axe` checks continue to run; confirm the
    dialog remains named.
  - Walday/Walplay contract suites: their `alt`, caption, position, zoom, focus, and locale-change
    assertions already cover the preserved behavior and do not depend on the heading.
- **Rationale**: The existing tests query images by accessible name (`getByRole('img', { name })`),
  which comes from `alt`, not from the visible heading. No existing test asserts that the heading
  text is visible, so the deletion should not break them.
- **Alternatives considered**: Adding a new dedicated test file. Rejected: colocated regression
  assertions are simpler and match the project's testing conventions.

## R-5: Locale switching while open

- **Decision**: No change. `image.alt` and `image.caption` already re-resolve from the active
  locale; deleting the heading means there is no title to reintroduce. Existing locale-change
  contract tests already assert the updated `alt`, caption, and position.
- **Rationale**: The removal is independent of locale state and does not add memoization or cached
  text.
- **Alternatives considered**: Add a locale-specific guard. Rejected: unnecessary and would add
  complexity.

## R-6: Validation approach and tooling

- **Decision**: Use the canonical scripts — `npm run lint`, `npm run format:check`,
  `npm run typecheck`, `npm test`, `npm run build` — plus the existing axe suites. Do not add new
  dependencies or config. Visual evidence is captured from the running implementation at 375×667
  and 1440×900 for Walday and Walplay in both locales.
- **Rationale**: This matches the constitution's quality gates and avoids tooling drift.
- **Alternatives considered**: Adding a visual-regression tool. Rejected: outside approved scope and
  dependency policy.
