# Feature Specification: Card Interaction, Visual Hierarchy, Hero Action Symmetry, and Content Structure Refinement

**Feature Branch**: `feat/017-card-interaction-and-layout-polish`

**Created**: 2026-12-09

**Status**: Draft

**Input**: User description: "Refine card interaction, Professional Experience visual hierarchy, Hero action symmetry, technology badges, audience lists, row rhythm, and Wal Ecosystem link presentation. Add a pointer hover response to product-detail Feature cards, architecture diagram node cards, and process steps; show Technology entries as badges; make cards in the same row share a consistent height in Features & Capabilities and Home Skills & Capabilities; render Who It's For as a real list instead of inline hyphens; keep Wal Ecosystem images and link-only card access unchanged while improving the Explore project link visually; strengthen the Professional Experience hierarchy while preserving or improving its existing expand and collapse animation; keep the Explore the Wal Ecosystem and Professional Experience Hero buttons symmetrically sized at every resolution."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Perceive a consistent hover response on product-detail content cards (Priority: P1)

As a visitor using a mouse or trackpad, I want Feature cards, architecture diagram nodes, and process steps to respond subtly when I point at them, so the product pages feel cohesive and considered without implying that static content is clickable.

**Why this priority**: It is the primary requested visual refinement and affects three regions of both product detail pages.

**Independent Test**: Open Walday and Walplay in a pointer-capable browser, hover each Feature card, each architecture node, and each process step, and confirm a subtle visual response that does not navigate, change the cursor to a link, or make static content keyboard-focusable.

**Acceptance Scenarios**:

1. **Given** a pointer-capable device, **When** the visitor hovers a Feature & Capabilities card, **Then** the card responds with the approved restrained hover treatment while the cursor remains a default arrow.
2. **Given** a pointer-capable device, **When** the visitor hovers an architecture diagram node, **Then** the node responds without breaking its visual relationship to the diagram connectors or obscuring the emphasized node state.
3. **Given** a pointer-capable device, **When** the visitor hovers a Design and Development Process step, **Then** the step responds without moving its left rule and without interfering with the artifact link inside it.
4. **Given** a touch device, **When** the visitor taps or scrolls, **Then** no sticky hover state remains.
5. **Given** a reduced-motion preference, **When** the visitor hovers any of these elements, **Then** no movement occurs.
6. **Given** keyboard navigation, **When** the visitor tabs through the page, **Then** static cards and steps are not added to the tab order and existing artifact links keep their own focus state.

---

### User Story 2 - Read Who It's For as a proper list (Priority: P1)

As a visitor reading a product introduction, I want the Who It's For content to appear as a lead paragraph, a bulleted list, and a closing paragraph, so I can scan the audience criteria instead of reading inline hyphens.

**Why this priority**: The current rendering produces visible "- " artifacts and collapses the intended structure, which is a content-formatting and readability defect in both locales.

**Independent Test**: Open both product pages in English and Spanish and confirm the Who It's For block shows a lead paragraph, five list items, and a closing paragraph, with no literal "- " markers and with list semantics exposed to assistive technology.

**Acceptance Scenarios**:

1. **Given** the Walday page in English, **When** the visitor reads Who It's For, **Then** the block shows a lead paragraph, a five-item bulleted list, and a closing paragraph.
2. **Given** the Walplay page in Spanish, **When** the visitor reads Para quién es, **Then** the same structure appears with Spanish copy unchanged.
3. **Given** a screen reader, **When** it reaches Who It's For, **Then** the bullets are announced as a list with the correct item count.
4. **Given** an absent audience value, **When** the page renders, **Then** the heading and block remain omitted as they are today.

---

### User Story 3 - Keep expand and collapse motion smooth and accessible (Priority: P1)

As a visitor expanding or collapsing experience details, I want the current animation quality preserved or improved, so content never jumps, flickers, clips, or becomes inaccessible during the transition.

**Why this priority**: The hierarchy work changes surfaces, spacing, and nesting; any of those can regress the existing disclosure animation if not explicitly protected.

**Independent Test**: Expand and collapse every employer, project, and achievement at desktop, tablet, and mobile widths; confirm the panel opens and closes smoothly, the chevron rotation stays synchronized, nested content does not jump, and reduced-motion users receive an immediate state change.

**Acceptance Scenarios**:

1. **Given** a collapsed disclosure, **When** it expands, **Then** the current height/layout and opacity transition remains smooth or is improved, with no visible jump or flicker.
2. **Given** an expanded disclosure, **When** it collapses, **Then** content is removed from view without briefly overflowing, clipping, or shifting adjacent cards.
3. **Given** the disclosure control, **When** the panel toggles, **Then** the chevron rotation stays synchronized with the panel state.
4. **Given** a reduced-motion preference, **When** the visitor toggles a disclosure, **Then** the new state appears immediately and all content remains available.
5. **Given** nested project or achievement disclosures, **When** they open inside an open employer, **Then** the parent card grows smoothly and the focus ring is not clipped.
6. **Given** rapid repeated toggling, **When** the visitor toggles a disclosure several times, **Then** the final state is consistent and no content is duplicated, lost, or left partially visible.

---

### User Story 4 - Compare cards with aligned heights in the same row (Priority: P2)

As a visitor scanning Features & Capabilities or Home Skills & Capabilities, I want cards in the same row to share a consistent height and distribute their content well, so the layout reads as deliberate rather than ragged or hollow.

**Why this priority**: It improves scanning and visual rhythm, but it is a refinement of existing content rather than a new capability.

**Independent Test**: At tablet and desktop widths, compare cards in the same row on the Home Skills section and in each product Feature state group; confirm shared row height, bottom-aligned metadata, no clipped content, and no fixed-height truncation when Spanish copy expands.

**Acceptance Scenarios**:

1. **Given** a row with multiple cards of different content lengths, **When** the row renders, **Then** all cards in that row share a common top and bottom edge.
2. **Given** a card with less text than its neighbor, **When** the row is equalized, **Then** the spare space is absorbed inside the card and its trailing metadata stays aligned with the other cards' trailing metadata.
3. **Given** a single-column mobile layout, **When** cards stack, **Then** each card keeps its natural content height and no artificial empty space is added.
4. **Given** longer Spanish copy, **When** the row renders, **Then** the row grows to fit the content with no clipping, overlap, or fixed height.
5. **Given** a Feature state group with only one card, **When** it renders, **Then** no comparison row is implied.

---

### User Story 5 - Scan technologies as recognizable tags (Priority: P2)

As a visitor reading Technical Implementation, I want each technology in the Technology subsection to appear as a badge, so I can scan the stack quickly instead of reading a bulleted prose list.

**Why this priority**: It improves scannability and aligns the product page with the tag treatment already used elsewhere, but it does not change the underlying information.

**Independent Test**: Open Technical Implementation on both products and confirm every Technology entry appears as a badge within its category, wraps at narrow widths, and remains exposed as a list to assistive technology.

**Acceptance Scenarios**:

1. **Given** the Technology subsection, **When** it renders, **Then** each technology appears as a distinct badge and the category label remains visible above its group.
2. **Given** a long technology name or a narrow viewport, **When** badges wrap, **Then** no horizontal overflow occurs and no text is truncated.
3. **Given** a screen reader, **When** it reaches a Technology group, **Then** the technologies are announced as list items in their existing order.
4. **Given** both locales, **When** the subsection renders, **Then** badge text uses the approved localized label without alteration.

---

### User Story 6 - Recognize the Explore project action without changing card access (Priority: P2)

As a visitor in the Wal Ecosystem, I want the Explore project link to look clearly like the card's navigation action, while only that link remains clickable, so I can find the action without accidentally navigating when I click the image or empty card space.

**Why this priority**: It improves the visual affordance of the card's only navigation control while preserving the approved access model.

**Independent Test**: On the Home page, hover, focus, and activate the Explore project link on each published product; confirm the link is visually distinct, aligned to the card footer, and the only clickable element, and that clicking the image or card body does nothing.

**Acceptance Scenarios**:

1. **Given** a published product card, **When** it renders, **Then** the Explore project link is visually distinct with a trailing directional indicator and is aligned to the card footer.
2. **Given** a pointer hovering the link, **When** the hover state applies, **Then** the directional indicator shifts subtly and the link remains the only element that triggers navigation.
3. **Given** a pointer hovering the image or empty card area, **When** the visitor clicks, **Then** no navigation occurs and the cursor does not become a link cursor.
4. **Given** keyboard focus on the link, **When** it receives focus, **Then** the focus indicator is clearly visible and the same subtle motion is available without affecting reduced-motion users.
5. **Given** a pending product, **When** its card renders, **Then** it keeps the existing non-interactive pending state and does not gain the link treatment.
6. **Given** the images in the Wal Ecosystem, **When** the page renders, **Then** their sources, dimensions, proportions, and framing remain exactly as they are today.

---

### User Story 7 - Scan Professional Experience as a clear visual hierarchy (Priority: P2)

As a visitor reviewing professional experience, I want employer, client-project, and achievement levels to be visually distinct, with role and dates easy to scan and long prose kept readable, so I can understand the career progression without the nested content blurring together.

**Why this priority**: The current hierarchy is correct in content but visually flat: white cards contain other white cards, metadata competes with the role, and expanded prose spans the full container width.

**Independent Test**: Open the Home Professional Experience section on desktop, tablet, and mobile; expand Globant and one of its projects; confirm employer, project, and achievement levels remain visually distinguishable, dates are scannable while collapsed, expanded prose respects a readable measure, and nested content stays readable at narrow widths.

**Acceptance Scenarios**:

1. **Given** the experience section, **When** the visitor scans the collapsed cards, **Then** organization, role title, location, and date range have a clear hierarchy and the date range is easy to compare across employers.
2. **Given** an expanded employer card, **When** its projects and achievements render, **Then** each level is visually distinct through surface, border, spacing, or a structural accent, not through color alone.
3. **Given** an expanded employer with several projects, **When** the visitor scrolls, **Then** the active employer remains identifiable and project boundaries remain clear.
4. **Given** a long employer description, **When** it expands, **Then** prose stays within a readable measure while technologies and project content may use the available width.
5. **Given** the 375 px layout, **When** employer and project content nest, **Then** text remains readable, no horizontal overflow appears, and the inner padding does not collapse the reading measure.
6. **Given** a disclosure control, **When** it is collapsed or expanded, **Then** its text-plus-chevron affordance stays consistent and clearly associated with its panel.

---

### User Story 8 - See the two Hero actions as a balanced pair (Priority: P2)

As a visitor landing on the Home page, I want the Explore the Wal Ecosystem and Professional Experience buttons to share the same width and height at every resolution, so the primary action pair looks deliberate instead of lopsided.

**Why this priority**: The buttons currently share equal width only when stacked; side by side, each sizes to its own label, so the longer localized label makes the pair visually unbalanced.

**Independent Test**: At 375, 640, 768, 1024, 1280, and 1440 px, in English and Spanish, measure both Hero action buttons while stacked and while inline; confirm equal width and height, no truncation, and no size change on hover or focus.

**Acceptance Scenarios**:

1. **Given** a narrow viewport where the actions stack, **When** the Hero renders, **Then** both actions occupy the same full width and height.
2. **Given** a viewport where the actions sit side by side, **When** the Hero renders, **Then** both actions have equal width and equal height regardless of label length.
3. **Given** the longest localized label, **When** the pair renders at a supported width, **Then** both labels fit without truncation, ellipsis, or horizontal overflow; if they cannot fit side by side, both actions stack at equal width.
4. **Given** either action, **When** it is hovered, focused, or pressed, **Then** its rendered size does not change and the pair does not shift.
5. **Given** 200% text zoom, **When** the Hero renders, **Then** the actions remain equally sized or stack together, with no horizontal scrolling.
6. **Given** both actions, **When** the pair renders, **Then** the primary filled style and the secondary outlined style remain visually distinct even though their dimensions are equal.

---

### Edge Cases

- A Feature state group contains a single card; equal-height behavior must not create an artificial row or force a height.
- One card has a long description and another has a short one; the short card must not leave a dead block of empty space at the very bottom.
- Spanish copy expands beyond English; rows must grow, not clip or introduce internal scrolling.
- A technology label is longer than the available column width; the badge must wrap or break safely.
- An architecture node is the emphasized node; hover must not erase or confuse that emphasis.
- A process step contains an artifact link; hovering the step must not replace or obscure the link's own hover and focus treatment.
- The visitor uses a touch device; no hover response may remain after tapping.
- The visitor prefers reduced motion; no translation or transition may run.
- The audience value is absent; the Who It's For block remains completely omitted.
- A product detail page is pending; the Explore project link treatment must not apply to a non-navigation state.
- The page is viewed at 375, 768, 1024, 1280, and 1440 px, in both English and Spanish; no horizontal overflow or clipped focus ring may appear.
- Globant is expanded with its five client projects; the employer, project, and achievement levels must remain distinguishable at every scroll position.
- Several employers are expanded at once; each open card must remain identifiable and adjacent cards must not shift unexpectedly when another toggles.
- A long Spanish role title, location, or project name wraps without colliding with the date range or the disclosure control.
- A nested project or achievement receives keyboard focus; its focus ring must remain visible and must not be clipped by the parent card's overflow or animation container.
- The visitor toggles disclosures rapidly; the final expanded or collapsed state must be consistent, and no panel content may be duplicated, lost, or left partially visible.
- The visitor zooms text to 200%; hierarchy, dates, disclosure controls, and nested content must remain readable without horizontal scrolling.
- The page is printed; expanded and collapsed content must remain complete and readable according to the existing print behavior.
- The Spanish Hero labels are longer than the English ones; the shared size must accommodate the longest localized label at each breakpoint.
- At an intermediate width the two labels cannot fit side by side without wrapping; both actions must stack together at equal width instead of one wrapping alone.
- One Hero label wraps to two lines while the other stays on one; both buttons must still share the same height.
- The visitor uses 200% text zoom or a narrow viewport; the actions must remain equally sized or stack together without horizontal scrolling.
- The primary or secondary Hero action receives keyboard focus; the focus ring must remain visible and must not affect either button's size.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Product-detail Feature & Capabilities cards MUST show a restrained pointer-only hover response on hover-capable devices.
- **FR-002**: Architecture diagram node cards MUST show a restrained pointer-only hover response that preserves connector alignment and the distinction of the emphasized node.
- **FR-003**: Each Design and Development Process step MUST show a restrained pointer-only hover response without moving its left rule or interfering with its artifact link.
- **FR-004**: Static content cards and process steps MUST NOT become keyboard-focusable, MUST NOT use a link cursor, and MUST NOT be presented as navigation controls solely to show a hover state.
- **FR-005**: Hover responses MUST be absent on touch-only input and under a reduced-motion preference, with all content remaining fully visible.
- **FR-006**: The Technology subsection MUST display every technology as a distinct badge while preserving its category grouping.
- **FR-007**: Technology badges MUST wrap without horizontal overflow, truncation, or loss of reading order at supported widths and in both locales.
- **FR-008**: Technology entries MUST remain exposed as list items in their approved order.
- **FR-009**: Feature & Capabilities cards within the same row MUST share a consistent height when multiple cards occupy that row.
- **FR-010**: Home Skills & Capabilities cards within the same row MUST follow the same equal-height policy.
- **FR-011**: Equal-height cards MUST distribute spare space inside the card and keep trailing metadata aligned, rather than leaving an unused block at the bottom.
- **FR-012**: Equal-height behavior MUST be content-driven; no fixed height may truncate copy, and rows MUST expand for longer Spanish content.
- **FR-013**: Equal-height behavior MUST NOT alter single-column mobile cards beyond their natural content height.
- **FR-014**: Who It's For MUST render as a lead paragraph, a bulleted list, and a closing paragraph in both locales.
- **FR-015**: Who It's For MUST NOT expose literal hyphen markers as visible body text.
- **FR-016**: The Who It's For structure MUST be exposed to assistive technology as paragraphs and a list with the correct item count.
- **FR-017**: The existing behavior of omitting Who It's For, including its heading and spacing, when no audience content exists MUST be preserved.
- **FR-018**: The only navigation control in a Wal Ecosystem product card MUST remain the existing Explore project link; the image, title, description, availability, and empty card space MUST NOT trigger navigation.
- **FR-019**: The Explore project link MUST remain visually distinct with a trailing directional indicator, a readable underline treatment, and footer alignment within the card.
- **FR-020**: The link's hover and keyboard-focus states MUST include the same subtle directional movement, and that movement MUST be removed under reduced motion.
- **FR-021**: The directional movement MUST respond only to the link's own hover and focus, not to hover anywhere in the card.
- **FR-022**: Pending product cards MUST keep their existing non-interactive state and MUST NOT gain link styling, directional movement, or a link cursor.
- **FR-023**: All changes MUST preserve existing visible focus indicators, text contrast, minimum target size, and semantic structure.
- **FR-024**: The Wal Ecosystem images MUST remain unchanged in source, dimensions, proportions, framing, and cropping.
- **FR-025**: Professional Experience MUST present employer, client-project, and achievement levels as visually distinct hierarchy levels using surface, border, spacing, typography, or a structural accent, not color alone.
- **FR-026**: The collapsed employer summary MUST establish a clear hierarchy among organization, role title, location, and date range so the date range can be compared across employers without expanding.
- **FR-027**: Expanded employer prose MUST respect a readable measure, while technologies and project content MAY use the available width.
- **FR-028**: The disclosure control MUST remain a text-plus-chevron affordance, remain clearly associated with its panel, and keep a consistent placement and typography across employer, project, and achievement levels.
- **FR-029**: An expanded employer or project MUST have a subtle active state that makes the open card identifiable without relying on color alone.
- **FR-030**: At 375 px, nested employer, project, and achievement content MUST preserve a readable measure and MUST NOT introduce horizontal overflow.
- **FR-031**: The existing expand and collapse animation MUST be preserved or improved, keeping the panel's height/layout and opacity transition coherent with the chevron state.
- **FR-032**: Expanding or collapsing MUST NOT produce a visible jump, flicker, content clipping, or unexpected shift of adjacent cards.
- **FR-033**: The chevron rotation MUST stay synchronized with the panel state through the full transition.
- **FR-034**: Opening a nested project or achievement inside an open employer MUST let the parent card grow smoothly without breaking the parent's own state.
- **FR-035**: Under `prefers-reduced-motion: reduce`, the state change MUST be immediate, with no height, opacity, or chevron transition, and all content MUST remain available.
- **FR-036**: Collapsed panels MUST remain out of the tab order and accessibility tree, and expanded content MUST become available, preserving the current disclosure semantics.
- **FR-037**: The disclosure control's focus ring MUST remain visible and unclipped at every nesting level.
- **FR-038**: Rapid repeated toggling MUST leave a consistent final state with no duplicated, lost, or partially visible content.
- **FR-039**: Any animation improvement MUST reuse the existing motion tokens and easing; no new motion token, animation library, or runtime dependency may be introduced.
- **FR-040**: The Professional Experience visual refinement MUST NOT change approved copy, invent projects, roles, dates, locations, organizations, brand marks, or achievements.
- **FR-041**: Professional Experience cards MUST NOT be forced to a uniform height; the section remains a stacked hierarchy whose cards grow with content.
- **FR-042**: Print output MUST continue to expose complete, readable content according to the existing behavior.
- **FR-043**: The two Hero actions MUST render at equal width and equal height at every supported resolution.
- **FR-044**: When stacked, both Hero actions MUST occupy the same full width and height.
- **FR-045**: When side by side, both Hero actions MUST share equal widths and heights regardless of label length or locale.
- **FR-046**: The shared action size MUST accommodate the longest localized label at that breakpoint; if both labels cannot fit side by side without truncation or overflow, both actions MUST stack together at equal width.
- **FR-047**: Hover, focus, active, and pressed states MUST NOT change either action's rendered size or shift the pair.
- **FR-048**: The primary and secondary visual variants, action order, labels, destinations, and anchor semantics MUST remain unchanged even though the dimensions are equal.
- **FR-049**: At 200% text zoom and at narrow viewports, the actions MUST remain equally sized or stack together without horizontal scrolling.
- **FR-050**: The shared size MUST be content-driven and locale-safe; it MUST NOT be hard-coded to an English-only label width or require truncation.
- **FR-051**: The focus ring of either Hero action MUST remain visible and unclipped at every resolution.

### Key Entities

- **Capability card**: A product-detail or Home card with a title, description, optional status, and optional technology metadata; it must support row-level height alignment.
- **Architecture node card**: A non-interactive node in the Technical Implementation diagram with a label, optional description, and optional emphasized state.
- **Process step**: A numbered Design and Development Process entry with a title, body, optional artifact link, and a structural left rule.
- **Technology badge**: The visual tag for one technology entry, still part of an ordered list within a category.
- **Audience block**: The Who It's For content composed of a lead paragraph, an unordered list, and a closing paragraph.
- **Ecosystem product card**: A Home card with an approved product image, textual information, availability, and one existing Explore project link.
- **Employer card**: A Professional Experience entry with organization, role, optional location and date range, expandable description, technologies, and optional client projects; it is the outer level of the experience hierarchy.
- **Client-project card**: A nested disclosure inside an employer with a client name, optional context, period, technologies, responsibilities, and achievements.
- **Achievement disclosure**: The innermost experience level, with a title and expandable description.
- **Disclosure control**: The existing text-plus-chevron button that toggles an employer, project, or achievement panel and remains associated with that panel.
- **Hero action pair**: The two primary Hero anchors, Explore the Wal Ecosystem and Professional Experience, which keep distinct visual variants while sharing equal rendered width and height.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: On pointer-capable devices, 100% of Feature cards, architecture nodes, and process steps show the approved hover response; the same elements show no persistent hover response after touch input.
- **SC-002**: Under reduced-motion preferences, 0 hover responses include translation or animation.
- **SC-003**: In every multi-card row at tablet and desktop widths, cards share a common top and bottom edge, and trailing metadata aligns across the row.
- **SC-004**: 0 cards clip, overlap, or truncate content at 375, 768, 1024, 1280, or 1440 px in either locale.
- **SC-005**: The Who It's For block contains 0 visible literal "- " markers and exposes 5 list items per product in both locales.
- **SC-006**: 100% of Technology entries render as badges while remaining announced as list items.
- **SC-007**: 0 horizontal overflow occurs in Technical Implementation or the audience block at 375 px in either locale.
- **SC-008**: Each Wal Ecosystem product card contains exactly 1 interactive navigation control, and activating the image or card body performs 0 navigations.
- **SC-009**: The Explore project link retains a visible focus indicator and meets the project's WCAG 2.2 AA contrast target in its default, hover, and focus states.
- **SC-010**: The Home page layout shift caused by the refinement is 0 for the image blocks, because the images and their framing are unchanged.
- **SC-011**: All existing behavior for pending products, absent audience content, keyboard navigation, print, and no-JavaScript rendering remains unchanged.
- **SC-012**: In a grayscale review of the expanded experience section, employer, client-project, and achievement levels remain distinguishable in 100% of inspected states without relying on color alone.
- **SC-013**: 100% of employer cards show organization, role, location, and date range in a hierarchy that lets a reviewer compare dates without expanding any card.
- **SC-014**: 0 expanded employer paragraphs exceed the approved reading measure at 768 px and above.
- **SC-015**: Across all employer, project, and achievement disclosures at 375, 768, and 1440 px, 0 visible jumps, flickers, clipped content, or unexpected adjacent-card shifts occur during expand and collapse.
- **SC-016**: After 20 rapid toggle cycles on a disclosure, the final state is consistent in 100% of runs, with no duplicated, lost, or partially visible content.
- **SC-017**: Under reduced motion, 100% of disclosures change state immediately with 0 height, opacity, or chevron transition, and all content remains available.
- **SC-018**: 100% of disclosure controls at every nesting level show a visible, unclipped focus ring in keyboard review.
- **SC-019**: At 375 px and at 200% text zoom, 0 horizontal overflow occurs in Professional Experience, and nested content remains readable.
- **SC-020**: The refinement introduces 0 changes to approved copy, 0 invented experience content, and 0 new visual patterns outside the approved design language; reviewers confirm the section remains consistent with the rest of the site.
- **SC-021**: At 375, 640, 768, 1024, 1280, and 1440 px, in both locales, the two Hero actions measure within 1 px of each other in both width and height.
- **SC-022**: When the Hero actions stack, both occupy 100% of the available action width and the same height.
- **SC-023**: When the Hero actions sit side by side, 0 visible asymmetry remains between their widths or heights.
- **SC-024**: 0 Hero action labels are truncated, ellipsized, or horizontally overflow at the supported widths, including the longest Spanish label.
- **SC-025**: Hover, focus, active, and pressed states produce 0 measurable size change and 0 layout shift in either action.
- **SC-026**: At 200% text zoom, the Hero actions remain equally sized or stack together, with 0 horizontal scrolling.
- **SC-027**: The primary and secondary Hero variants remain visually distinct in 100% of reviewed states despite equal dimensions.

## Out of Scope

- Re-exporting, resizing, cropping, letterboxing, or otherwise changing the Wal Ecosystem images.
- Making the whole ecosystem card or its image clickable.
- Rewriting approved English or Spanish copy.
- Applying the Who It's For paragraph/list treatment to The Challenge or any other section.
- Adding new sections, navigation, analytics, backend behavior, design tokens, or dependencies.
- Redesigning the product cards, capability cards, or architecture diagram beyond the behaviors specified above.
- Introducing a timeline rail, date column, or other new Professional Experience layout language; that remains a separate design decision.
- Replacing the text-plus-chevron disclosure with a chevron-only control, a whole-summary click target, or a different interaction model.
- Reverting Professional Experience to the reference 2×2 role grid, a side photograph, or a card layout that removes the employer → project → achievement hierarchy.
- Adding organization brand marks, invented icons, or decorative imagery that is not owner-approved.
- Forcing uniform card heights across employer cards or changing the approved content depth.
- Changing the Hero action labels, destinations, order, visual variants, or anchor behavior.
- Adding a third Hero action, a new CTA, or a new Hero layout.
- Making both Hero actions stretch across the entire text column when side by side if that would overpower the Hero composition.

## Assumptions

- Hover responses on static content are decorative affordances; only existing links are interactive.
- The approved 4 px pointer-only lift vocabulary is the default hover treatment, adjusted where needed so process-step rules, artifact links, and architecture connectors remain visually intact.
- Equal height means equal height within the same grid row, not a global card height; content growth always wins over uniformity.
- The trailing metadata of a capability card is its status or technology tags, whichever the card displays last.
- The Who It's For copy already contains the intended paragraph breaks and five bullet items; only its presentation changes.
- The Explore project link keeps its existing label and pending-state copy; no visible text change is required.
- The design references do not show hover or focus states; the refined interaction states are implementation decisions subject to owner approval and design-system governance.
- Existing motion tokens, spacing tokens, colors, and focus treatment are sufficient; no new token or dependency is required.
- Extending hover-lift beyond the gallery requires a documented decision update because the current product-motion decision limits it to gallery items.
- Home and product detail pages share the same card content rules, so the equal-height policy applies to both but is evaluated per row.
- Validation covers English and Spanish at 375, 768, 1024, 1280, and 1440 px; automated tests cannot replace visual and keyboard verification.
- D-015 remains authoritative for the employer → project → achievement hierarchy and the text-plus-chevron disclosure control; this refinement changes presentation, not the approved interaction model.
- The current disclosure markup, panel transition, and motion tokens are the baseline; any visual change must preserve or improve them rather than replacing them with a different animation approach.
- The default control remains the approved text-plus-chevron affordance; moving its placement or changing its alignment requires a documented decision update before implementation.
- Existing typography, spacing, surface, border, and reading-measure tokens are sufficient; no new token is required.
- Professional Experience remains a stacked hierarchy and is intentionally excluded from the equal-height policy used by grid-based capability cards.
- The hierarchy may use surface, border, spacing, typography, or a structural accent, but must remain consistent with the Airfolio-derived design language.

- "Symmetric" means equal rendered width and height for the two Hero actions, not identical visual styling; the primary stays filled and the secondary stays outlined.
- The existing D-015 mobile behavior of stacking the Hero actions at equal width is extended to every resolution where they appear as a pair.
- The shared size is content-driven and responsive; the layout may keep the actions stacked at an intermediate width when the longest localized label cannot fit side by side without truncation.
- Both actions remain native anchors with their current labels, destinations, order, minimum target size, focus treatment, and variants.
- The equal-width pair is not required to fill the entire Hero text column; it must look balanced without overpowering the headline and supporting copy.
- Existing spacing, radius, and layout tokens are sufficient; no arbitrary English-only width or new token is introduced.

