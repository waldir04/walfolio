# Feature Specification: Remove Lightbox Alt-Derived Title

**Feature Branch**: `feat/020-remove-lightbox-title`

**Created**: 2026-12-11

**Status**: Draft

**Input**: User description: "Remove the visible alt-derived title from the open image lightbox on the Walday and Walplay product detail pages, keeping the image `alt`, dialog accessible name, position label, caption, controls, keyboard/focus behavior, scroll lock, and reduced-motion behavior intact, in both locales and at every supported width."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Read the viewer without a repeated title (Priority: P1)

A visitor opens any Walday or Walplay screenshot in the lightbox. The viewer no longer shows the image description again as a visible heading at the top; the position label and the approved caption remain, and the image area is no longer pushed down by a wrapping heading.

**Why this priority**: This is the reported problem. On mobile, the previous visible alt-derived heading wrapped across several lines and consumed space meant for the image. Removing it restores the intended balance of the viewer.

**Independent Test**: Open each image of both products in both locales at a mobile width and at the desktop reference width. Confirm no visible text repeats the `alt` value, while the image `alt` attribute is present, the position label is shown, and the caption is unchanged.

**Acceptance Scenarios**:

1. **Given** the Walday or Walplay gallery, **When** a visitor opens any image, **Then** no visible heading derived from the image `alt` appears in the lightbox.
2. **Given** an open lightbox, **When** the visitor looks at the header, **Then** the position label is still visible and the header shows no empty or collapsed text block at any supported width.
3. **Given** an open lightbox, **When** the visitor inspects the image, **Then** the localized `alt` attribute is still present so assistive technology can announce the description.
4. **Given** an open lightbox, **When** the visitor reads below the image, **Then** the approved locale-correct caption is still visible and unchanged.

---

### User Story 2 - Keep the accessible description and caption (Priority: P1)

A screen reader user or any visitor relying on the caption still receives the full description and the approved context. Removing the visible heading does not remove information; the `alt` and caption continue to carry it.

**Why this priority**: The change must not trade a visual fix for an accessibility regression. The caption is required by the approved gallery/lightbox contracts, and the `alt` is the accessible description.

**Independent Test**: With the viewer open, verify the dialog still has an accessible name, the image exposes localized `alt`, the position is announced, and the caption is present. Run an automated accessibility check on the open lightbox.

**Acceptance Scenarios**:

1. **Given** an open lightbox, **When** assistive technology reads the image, **Then** the localized `alt` is announced and the dialog exposes its existing accessible name.
2. **Given** an open lightbox, **When** automated accessibility checks run, **Then** there are no critical or serious violations and no essential information has been lost.
3. **Given** the gallery grid, **When** the visitor reads each item, **Then** the grid captions are still shown exactly as before.

---

### User Story 3 - Keep the viewer consistent and fully operable (Priority: P2)

A visitor can still switch locale, navigate, zoom, scroll, and close the viewer as before. The removal is consistent for both products, both locales, and every supported width, and it does not affect the gallery grid or the long-screenshot viewer.

**Why this priority**: The fix must apply uniformly and must not regress the controls or the `width-scroll-zoom` behavior that long captures depend on.

**Independent Test**: Open the viewer, switch locale in memory, navigate with previous/next, cycle zoom on a long capture, press Escape, close, and confirm focus returns to the exact opener. Repeat at mobile and desktop widths.

**Acceptance Scenarios**:

1. **Given** an open lightbox, **When** the locale changes in memory, **Then** the viewer stays open, localized text and the image update, and the visible title does not return.
2. **Given** the Walplay viewer, **When** a long capture is opened and zoomed, **Then** width-fit, internal vertical scrolling, 100/200/300% zoom, return-to-fit, and per-image zoom reset behave as before.
3. **Given** an open lightbox, **When** previous/next, Escape, or close is used, **Then** navigation, dismissal, focus containment, focus return to the opener, background scroll lock and restoration, and reduced-motion behavior are unchanged.
4. **Given** the gallery grid on either product, **When** the open lightbox has changed, **Then** the grid composition, captions, image sources, dimensions, and aspect ratios are unchanged.

---

### Edge Cases

- **Long `alt` text**: the `alt` may be a long sentence. It must remain the accessible description but must never render as visible text, so it cannot wrap and push the image area.
- **Very short or single-line `alt`**: removing the title must not leave a blank header row or an empty text block; only the position label and controls remain.
- **Mobile widths used in the report**: at the narrow widths where the heading previously wrapped, the header must stay compact and the image area must not be displaced by a title.
- **Desktop reference width**: no replacement title or new layout appears; the removal is identical to mobile.
- **Locale switch while open**: switching English ↔ Spanish updates all localized text without reintroducing the title, and clamps the index only if the new image set is shorter.
- **Missing caption in data**: existing behavior for a missing caption is unchanged; this specification neither adds nor removes captions.
- **Long capture at 200%/300% zoom**: the `width-scroll-zoom` mode must still scroll both axes and return to fit, with no new overflow or trapping.
- **Viewer resized or rotated while open**: the header must not collapse and the viewer must remain operable.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The open lightbox MUST NOT render the image `alt` text as visible text on Walday or Walplay, in either locale.
- **FR-002**: The image MUST keep its localized `alt` attribute so the description remains available to assistive technology.
- **FR-003**: The lightbox dialog MUST keep its existing accessible name; removing the visible title MUST NOT rename or unname the dialog.
- **FR-004**: The approved locale-correct caption MUST remain visible in the open lightbox and MUST remain unchanged in the gallery grid.
- **FR-005**: The header MUST preserve the position label and MUST NOT collapse or leave an empty text block after the title is removed, at every supported width.
- **FR-006**: The change MUST NOT introduce a replacement visible title, heading, or other newly visible descriptive text in the viewer.
- **FR-007**: The removal MUST apply at every supported width, from the reported mobile widths through the desktop reference width, so the viewer keeps one consistent structure.
- **FR-008**: A locale switch while the viewer is open MUST keep working, update the localized image and text, and MUST NOT reintroduce the title.
- **FR-009**: Close, previous, next, zoom/enlarge, return-to-fit, focus containment, focus return to the exact opener, Escape handling, background scroll lock and restoration, and reduced-motion behavior MUST remain unchanged.
- **FR-010**: The `width-scroll-zoom` mode MUST NOT regress, including width-fit, vertical scrolling of long captures, 100/200/300% zoom, two-axis scrolling, return-to-fit, and per-image zoom reset.
- **FR-011**: The gallery grid MUST remain unchanged, including composition, order, sources, dimensions, aspect ratios, and `figcaption` captions.
- **FR-012**: The open lightbox MUST have no critical or serious automated accessibility violations, MUST keep the dialog named, and MUST lose no essential information.
- **FR-013**: The change MUST NOT alter image sources, dimensions, aspect ratios, publication state, metadata, catalog records, indexability, design tokens, or dependencies.
- **FR-014**: Captions MUST NOT be shortened and approved English or Spanish copy, including `alt` text and captions, MUST NOT be edited by this specification.

### Key Entities

- **Lightbox viewer**: the open modal that shows one image, its position, its caption, and the controls.
- **Gallery image record**: the localized entry supplying the image source, `alt`, caption, dimensions, and aspect ratio used by both the grid and the viewer.
- **Locale**: English or Spanish; determines the localized `alt`, caption, image source, and controls text.
- **Product**: Walday (`fit` viewer) or Walplay (`width-scroll-zoom` viewer); both share the same viewer structure and both are in scope.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Across every image of both products in both locales, at the reported mobile widths and the desktop reference width, 0 viewers show alt-derived visible text.
- **SC-002**: 100% of opened images retain a non-empty localized `alt` attribute.
- **SC-003**: 100% of opened images show the approved locale-correct caption, and 100% of gallery grid items keep their `figcaption` captions.
- **SC-004**: The open lightbox has 0 critical and 0 serious automated accessibility violations in both locales, and the dialog remains named.
- **SC-005**: 100% of exercised interactions pass: previous/next, zoom cycle and return-to-fit, Escape, close, focus containment, focus return to the opener, and scroll lock/restoration.
- **SC-006**: At every supported width, the header shows the position label and 0 empty or collapsed text blocks after the title is removed.
- **SC-007**: A locale switch while the viewer is open completes with the viewer preserved, localized text updated, and 0 reappearances of the title.
- **SC-008**: The gallery grid shows 0 changes to composition, image presentation, or captions.

## Recorded Decisions

1. **No replacement title.** The visible alt-derived heading is removed outright. No new title, heading, or substitute visible text is added, and the dialog keeps its existing accessible name.
2. **Caption stays visible and is not shortened.** The bottom caption remains the only visible descriptive text in the viewer. It is required by the approved gallery/lightbox contracts — spec 010 section 2 and GL-3 for Walplay, and the equivalent Walday requirements — and shortening or editing it is out of scope.
3. **Removal applies everywhere.** The title is removed on both products, in both English and Spanish, at every supported width, not only on mobile. Desktop keeps the same reduced structure and gains no replacement layout.

## Assumptions

- The supported validation widths are 375×667, 768×900, 1024×900, 1280×900, and 1440×900, following the existing product-detail validation matrix; the desktop reference width is 1440×900.
- The single shared lightbox component serves both products; no product-specific fork is required for this removal.
- The image `alt` and caption continue to come from the approved localized catalog records, which are not modified.
- The caption requirement remains authoritative and is preserved; this specification changes only whether the `alt` is also rendered as visible text.
- No publication, metadata, indexability, design-token, or dependency change is part of this work.
