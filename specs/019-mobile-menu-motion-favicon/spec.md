# Feature Specification: Mobile Menu Motion and Wal-Brand Favicon

**Feature Branch**: `feat/019-mobile-menu-motion-favicon`

**Created**: 2026-12-11

**Status**: Draft — awaiting owner review

**Input**: User description: "Add an expressive, high-quality open and close animation to the
full-screen mobile navigation menu and adopt the existing Wal-brand favicon. The animation must
feel deliberate and premium without delaying usability, preserve the native modal's accessibility
behavior, respect reduced-motion preferences, and use only owner-approved motion values. Desktop
navigation may receive a restrained hover/focus enhancement or be left unchanged. Navigation
structure, labels, destinations, and visual tokens must not change."

## Clarifications and Decision Record

No blocking `[NEEDS CLARIFICATION]` markers remain. The following owner-authorized defaults and
decisions are recorded and bound by the requirements below:

- **Favicon source**: the canonical source is `public/logo.svg`, supplied by the owner on
  2026-12-11 (32×32 SVG, `#0B1215` background, `#34D399` W mark, `aria-label="Walfolio"`). This
  resolves OD-1.
- **Motion values**: the menu reuses the owner-approved shared motion values as-is (500 ms reveal
  duration, 50 ms stagger step, 4-item cap, 200 ms maximum spread, `motion.easing-standard`
  `cubic-bezier(0.2, 0, 0, 1)`). No new duration, easing, offset, scale, or stagger value is
  introduced. This resolves OD-2.
- **Desktop scope**: a restrained hover and focus-visible enhancement proceeds using only approved
  motion values; it must not introduce an unapproved visual language or deviate from the verified
  reference. If it cannot meet these conditions, it is omitted and the omission documented. This
  resolves OD-3.
- **Dependencies**: no new runtime or development dependency.
- **Design status**: the reference shows no animation or interaction states; the menu choreography
  is a Proposed Walfolio extension, approved for design exploration by this owner request, and
  final visual acceptance occurs at review. OI-01 (interaction/motion guidelines) and OI-13
  (favicon/asset availability) remain open in the design documents; this specification does not
  mark them resolved.

## Clarifications

### Session 2026-12-11

- Q: How is the favicon resolved given the canonical Wal mark file was missing from the repository? → A: The owner added the canonical file at `public/logo.svg`.
- Q: Are the already-approved motion values reused for this menu animation, or is a menu-specific timing/easing required? → A: Reuse the approved values unchanged.
- Q: Is a subtle desktop hover/focus enhancement approved, or is the desktop navigation left unchanged? → A: The restrained hover/focus enhancement is approved using approved tokens.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Mobile menu opens and closes with polished motion (Priority: P1)

A visitor on a phone or tablet opens the full-screen navigation. The backdrop and panel enter
smoothly and the destinations appear in a restrained, deliberate sequence. When the visitor closes
the menu, the reverse motion completes before the menu leaves the screen. The visitor can interact
immediately; the motion never becomes something to wait for.

**Why this priority**: The mobile menu is the primary navigation path on small screens. A
high-quality transition is the core value of this feature and must not compromise navigation speed
or accessibility.

**Independent Test**: Open and close the menu on a mobile viewport using every supported close path
and verify the motion, focus behavior, and immediate usability without relying on any other story.

**Acceptance Scenarios**:

1. **Given** the menu is closed, **When** the visitor activates the menu trigger, **Then** the
   backdrop, panel, destinations, and contact action enter with the approved choreography and the
   destinations are usable immediately.
2. **Given** the menu is open, **When** the visitor activates the close control, **Then** the exit
   motion runs and the menu is removed only after it finishes, with focus returned to the trigger.
3. **Given** the menu is open, **When** the visitor presses Escape, **Then** the same exit motion
   runs once and focus returns to the trigger.
4. **Given** the menu is open, **When** the visitor selects a destination, **Then** the menu exits,
   the page moves to the destination, and focus lands on the destination target.
5. **Given** the menu is open below the desktop breakpoint, **When** the viewport crosses to the
   desktop layout, **Then** the menu exits without leaving an open modal or trapped focus.
6. **Given** the visitor prefers reduced motion, **When** the menu opens or closes by any path,
   **Then** no entrance or exit animation plays and the state changes immediately.
7. **Given** the visitor opens and closes rapidly, **When** a close is requested before the
   entrance finishes, **Then** the menu settles into a consistent state without getting stuck
   open, invisible, or partially mounted.

---

### User Story 2 - Browser identity on every published page (Priority: P2)

A visitor opens any published Walfolio page in either language and sees the Wal brand mark in the
browser tab and bookmarks, consistent with the Walday and Walplay products.

**Why this priority**: The favicon is required for a complete, trustworthy published site and
closes a visible branding gap, but it does not change the navigation experience.

**Independent Test**: Load each published English and Spanish page, including the not-found page,
and confirm the tab icon and theme color without navigating the menu.

**Acceptance Scenarios**:

1. **Given** any published page, **When** it loads in a browser, **Then** the Wal mark appears as
   the tab icon.
2. **Given** the English and Spanish versions of a page, **When** each loads, **Then** both use the
   same favicon and theme color.
3. **Given** the not-found page, **When** it loads, **Then** it also uses the approved favicon and
   remains non-indexable.
4. **Given** a browser that cannot render the vector icon, **When** the page loads, **Then** the
   page still loads without a broken or missing icon request that blocks rendering.

---

### User Story 3 - Desktop hover and focus affordance (Priority: P3)

A desktop pointer or keyboard user hovers or focuses a navigation control and receives a restrained,
consistent affordance expressed only with approved motion values and tokens. The enhancement must
not dilute or contradict the verified reference.

**Why this priority**: Desktop is secondary to the mobile menu but was approved for a restrained
enhancement. It is valuable only if it improves affordance without inventing a new visual language.

**Independent Test**: Review desktop navigation hover and focus-visible states; confirm the approved
restrained affordance and that the verified layout is unchanged.

**Acceptance Scenarios**:

1. **Given** a desktop pointer device, **When** the visitor hovers a navigation control, **Then**
   any movement or emphasis uses approved motion values and remains subtle.
2. **Given** keyboard navigation on desktop, **When** a navigation control receives focus, **Then**
   a visible focus indicator remains present and no layout shift occurs.
3. **Given** the enhancement cannot meet the approved tokens or the verified reference, **When** the
   desktop navigation renders, **Then** it is left unchanged and the omission is documented.

---

### Edge Cases

- Reduced-motion and print: no entrance or exit motion, and no close is delayed.
- Rapid toggling, or interrupting an entrance with a close: the menu must settle deterministically;
  no stuck open state, no invisible dialog, no orphaned focus.
- Animation completion that is never reported (background tab, interrupted transition,
  unsupported browser): the menu must still finish closing and restore focus through a bounded
  fallback.
- Closing by Escape, close control, destination selection, and desktop breakpoint crossing must all
  follow the same exit lifecycle.
- Destination selection must move focus to the target section after closing, not merely close the
  menu.
- The closed menu must not leave duplicate navigation links in the document or keep the background
  interactive while open.
- Short viewports with internally scrolling menu content must not clip the animation or create
  horizontal overflow.
- The menu is never animated on first page load or when it has never been opened.
- Both locales and every page that shares the header behave identically.
- Favicon requests must resolve for root and `/es/` paths, including prerendered pages and the
  not-found page; preview or development pages must not imply publication.

## Requirements *(mandatory)*

### Functional Requirements

**Mobile menu motion**

- **FR-001**: The system MUST provide an entrance animation for the full-screen mobile menu that
  sequentially reveals the backdrop, the panel, the navigation destinations, and the contact
  action.
- **FR-002**: The system MUST provide a matching exit animation that reverses the entrance for
  every close path.
- **FR-003**: The entrance MUST NOT block interaction; destinations and the contact action MUST be
  operable immediately after opening.
- **FR-004**: Motion MUST animate only opacity and transform and MUST NOT cause layout shift,
  horizontal scrolling, or a flash of unstyled content.
- **FR-005**: The exit MUST complete before the menu is dismissed and its content unmounted,
  except under reduced motion, where dismissal MUST be immediate.
- **FR-006**: Every close path — close control, Escape, destination selection, and crossing to the
  desktop breakpoint — MUST run the same exit lifecycle exactly once and MUST preserve focus
  return or destination focus.
- **FR-007**: The system MUST remain deterministic when a close interrupts an entrance or when two
  close requests occur; the menu MUST never remain stuck open, invisible, or partially mounted.
- **FR-008**: If the animation cannot complete or its completion is not reported, the system MUST
  still dismiss the menu within a bounded fallback interval and restore focus.
- **FR-009**: When `prefers-reduced-motion: reduce` is active, the system MUST skip all entrance
  and exit motion and MUST apply the open and close state immediately. Print MUST likewise omit
  motion.
- **FR-010**: The system MUST NOT animate the menu on first page load or when the menu has never
  been opened.
- **FR-011**: The trigger's hamburger and close states MUST remain synchronized with the menu
  state, including while the entrance or exit is running.
- **FR-012**: The motion MUST feel deliberate and premium; it MUST NOT be flashy, distracting, or
  slower than the approved values require.

**Preserved navigation behavior**

- **FR-013**: The system MUST preserve native modal semantics: top-layer presentation, inert
  background, contained focus, Escape dismissal, and focus return.
- **FR-014**: While the menu is open, exactly one close control MUST be exposed to assistive
  technology and the header trigger MUST NOT remain focusable or exposed.
- **FR-015**: While the menu is closed, it MUST leave no duplicate navigation links in the document.
- **FR-016**: The feature MUST NOT change navigation labels, destinations, information
  architecture, DOM order, or visual tokens.

**Motion token governance**

- **FR-017**: All motion values MUST come from owner-approved design tokens. No arbitrary or
  provisional value may be used as final.
- **FR-018**: If a menu-specific duration, easing, offset, scale, or stagger value is required, the
  specification MUST record it as an open decision, propose it for owner approval, and update the
  design system before implementation; implementation is blocked until then.

**Desktop navigation**

- **FR-019**: Desktop MUST provide a restrained hover and focus-visible affordance using only
  approved motion values.
- **FR-020**: The desktop enhancement MUST NOT alter the verified layout, introduce an unapproved
  visual language, or reduce focus visibility. If it cannot meet these conditions, it MUST be
  omitted and the omission documented.

**Favicon and browser identity**

- **FR-021**: The system MUST serve the approved Wal mark as the site favicon on every published
  page, in both locales.
- **FR-022**: The favicon reference MUST resolve from root and `/es/` URLs, including prerendered
  pages and the not-found page, without a failed icon request.
- **FR-023**: The system MUST expose a theme color matching the Wal products' approved dark surface
  (`#0B1215`).
- **FR-024**: An apple-touch or raster icon MAY be added only if an approved asset exists; the
  feature MUST NOT invent, redraw, or approximate one.
- **FR-025**: The feature MUST NOT create a new logo, wordmark, or brand identity, and MUST NOT
  replace the Wal mark with an unapproved variant.
- **FR-026**: The favicon and theme color MUST remain consistent between English and Spanish pages
  and must not imply publication of an unpublished page.

**Governance**

- **FR-027**: The feature MUST NOT mark OI-01, OI-13, or any other open design decision as
  resolved. The owner's decision to adopt the Wal mark is recorded here; the corresponding
  design-document status update is a separate, approval-gated follow-up.

### Key Entities

- **Menu presentation state**: The observable states of the mobile menu (closed, opening, open,
  closing) and the allowed transitions between them. Every close path must converge to closed;
  reduced motion collapses opening and closing to immediate transitions.
- **Motion profile**: The approved set of duration, easing, stagger, offset, and scale values that
  governs the entrance and exit, including the reduced-motion profile where all motion is
  suppressed.
- **Favicon asset**: The single approved Wal mark used for browser identity, its source file
  (`public/logo.svg`), and the published documents that reference it.
- **Published document**: An English or Spanish indexable page, plus the not-found page, that must
  expose the favicon and theme color.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of supported close paths (close control, Escape, destination selection, desktop
  breakpoint crossing) complete the exit and return focus correctly; no path leaves the menu
  mounted or open.
- **SC-002**: Under reduced motion, 100% of open and close actions change state with zero animation
  delay, and no close waits on motion.
- **SC-003**: Opening and closing the menu introduces no cumulative layout shift and no horizontal
  scrollbar on supported mobile and tablet widths.
- **SC-004**: A visitor can activate a menu destination immediately after opening; the entrance
  never blocks pointer or keyboard input.
- **SC-005**: The favicon loads successfully on 100% of published English and Spanish pages,
  including the not-found page, with no failed icon request.
- **SC-006**: The implementation adds no runtime or development dependency, and the measured
  bundle-size delta is reported to the owner.
- **SC-007**: Automated tests cover open, every close path, reduced motion, rapid interruption, the
  bounded fallback, and the one-trigger/no-duplicate-links invariant, with no new accessibility
  violations.
- **SC-008**: Manual keyboard and focus verification is completed at 390 px, 768 px, and 1440 px,
  and the owner accepts the motion as deliberate and premium rather than flashy.
- **SC-009**: Desktop navigation is visibly improved within the approved tokens and the verified
  layout; no unapproved visual change ships.

## Assumptions

- `public/logo.svg`, supplied by the owner, is the canonical favicon source.
- The existing shared motion values are sufficient for a first implementation; if the owner wants
  a distinct menu timing, that is a separate approval and not an assumed default.
- The header and modal menu are shared across all pages and locales, so a single change covers the
  entire site.
- Modern browsers with native modal support and `prefers-reduced-motion` are the baseline;
  unsupported animation completion must degrade to an immediate, usable state.
- No new dependency is needed; the feature uses the existing approved stack and platform
  capabilities.
- The favicon may be shipped as a vector asset; no raster icon is assumed to exist.
- `#0B1215` is the approved dark theme color inherited from the Wal products and does not
  introduce a new Walfolio visual identity.
- Design-document updates for OI-01 and OI-13 remain a separate owner-approved task; this
  specification neither performs nor implies them.

## Decisions and Dependencies

### Resolved Decisions

- **OD-1 — Canonical favicon source**: Resolved. The owner supplied `public/logo.svg` as the
  canonical mark.
- **OD-2 — Menu-specific motion values**: Resolved. The approved shared values are reused as-is;
  no new value is introduced.
- **OD-3 — Desktop enhancement**: Resolved. The restrained hover and focus-visible enhancement
  proceeds within approved tokens; it falls back to no change only if it cannot meet the approved
  tokens or the verified reference.

### Dependencies

- Spec 015 shared motion system and its approved values.
- Design-system motion tokens and the `prefers-reduced-motion` suppression rule.
- OI-01 (interaction and motion guidelines) and OI-13 (asset availability), which remain open.
- Existing navigation labels, destinations, and both locales.
