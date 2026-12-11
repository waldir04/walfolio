# Feature Specification: Global Scroll to Top Button

**Feature Branch**: `feat/013-scroll-to-top-button`

**Created**: 2026-12-09

**Status**: Draft — revised for global application scope; awaiting owner review

**Input**: User description: "Update the specification so the Scroll to Top button is available across all Walfolio pages that contain meaningful vertical scrolling, implemented at a shared application level, with visibility derived from the current document scroll position rather than a page-specific Hero section, and with correct behavior across direct loads, internal navigation, and browser history navigation."

## Revision History

| Date | Change |
| --- | --- |
| 2026-12-09 | Initial Home-only specification: visibility tied to the Home Hero and a single page composition. |
| 2026-12-09 | Revised to global application scope: shared-level implementation, generic scroll-position threshold, navigation/history correctness, and preservation of galleries, lightboxes, anchors, and other page interactions. |

## Clarifications

### Session 2026-12-09

No owner clarifications are required. The revised requirement resolves the previous Home-only scope
and the page-specific Hero dependency. The remaining open details are recorded as assumptions with
reasonable defaults, including the scroll threshold and the meaning of "meaningful vertical
scrolling."

## 1. Purpose and Scope

### 1.1 What this feature is

This is a **global navigation aid** for the Walfolio site. Every published page that contains
meaningful vertical scrolling offers a small floating control that returns the visitor to the top of
the current document in one activation.

The control is implemented once at the shared application-composition level and reused by every
applicable page. It does not depend on a page-specific Hero section, route name, product identity, or
page component. It uses the same appearance, positioning, accessibility, interaction, motion, and
visibility behavior everywhere.

### 1.2 What this feature delivers

1. One shared control available on Home, Walday detail, Walplay detail, and any project detail page
   added now or later.
2. Visibility derived from the current document scroll position and a generic, position-based
   threshold, never from a page-specific section such as the Home Hero.
3. Hidden state at the top of every page and on pages without meaningful vertical scrolling.
4. One-activation return to the top of the current page, using native smooth scrolling unless the
   visitor prefers reduced motion.
5. Correct state after direct page loads, internal navigation, browser back/forward navigation, page
   restoration, viewport changes, and any future client-side route transitions.
6. A semantic, keyboard-operable, bilingual control with a visible focus indicator and an accessible
   name in English and Spanish.
7. Responsive placement that respects mobile safe areas and does not obstruct navigation, anchors,
   galleries, lightboxes, the mobile menu, the language selector, the footer, or other interactive
   content.

### 1.3 What this feature does not deliver

- Individual copies of the control inside page components.
- Visibility tied to the Home Hero or to any other page-specific section.
- A client-side router, route architecture, or navigation redesign.
- Home section reveal animations or any other motion feature; those belong to a separate
  specification.
- Motion or GSAP, any animation library, or any new runtime dependency.
- A redesign of any page, section, navigation element, gallery, or lightbox.
- New design tokens, colors, typography, spacing, radii, shadows, or component variants.
- Changes to product content, page metadata, section order, fragment destinations, or publication
  state.
- Unrelated refactoring or visual improvements.

## 2. Repository Analysis and Baseline

This section records repository evidence inspected before revising the specification. It is context,
not a requirement. Requirements are defined in §5.

### 2.1 Authoritative sources reviewed

1. `.specify/memory/constitution.md` — engineering, accessibility, internationalization, dependency,
   testing, and architecture principles.
2. `docs/product-overview.md` — product scope and MVP boundaries.
3. `docs/design/design-system.md` — tokens, buttons, motion, responsive breakpoints, and
   accessibility notes.
4. `docs/design/implementation-decisions.md` — responsive status, safe-area guidance, and open items.
5. `AGENTS.md` — repository workflow, design fidelity, and validation rules.
6. Existing Home, product detail, not-found, navigation, gallery, and lightbox implementations and
   their tests.

### 2.2 Observed current state (inspected 2026-12-09)

| Area | Observed state | Relevance to this feature |
| --- | --- | --- |
| Application model | React and TypeScript, static multi-page build, Vite, Tailwind CSS v4, approved stack only | The control must fit the existing component and styling conventions and add no dependency |
| Shared composition | Production entries for Home, Walday, Walplay, the not-found page, and their Spanish variants render through one shared application composition that supplies the locale context | This is the natural shared level for a single control used by every page |
| Page composition | Home and product pages each compose their own header, main landmark, sections, and footer | The control must be shared above them rather than copied into each page |
| Product detail pages | Walday and Walplay render long, multi-section pages with galleries, technical content, process content, links, and adjacent-project navigation | They are in scope and are long enough to require a scroll-to-top aid |
| Home page | Long ordered landing page with the Hero, Skills, About, Experience, Ecosystem, optional Video and Life, Contact, and Footer | It remains in scope, but visibility no longer depends on its Hero |
| Navigation model | Static multi-page links; a native-dialog mobile menu; a language selector that navigates to the paired URL; a skip link; in-page fragment links | The control must not alter or duplicate any of these behaviors |
| Routing model | Static multi-page documents; no client-side router is configured; internal links load a new document | History navigation and page restoration must be handled; future client-side routing must not require per-page copies |
| Existing scroll behavior | In-page anchor focus and scroll handling; a viewport-observation hook for media; a native-dialog lightbox that locks body scrolling and restores the prior scroll position | The control must coexist with these without duplicating or interrupting them |
| Existing floating controls | No persistent floating control exists | Bottom-right placement is available, but it must avoid content, galleries, lightboxes, and safe areas |
| Design tokens | Semantic color, spacing, radius, shadow, layout, target-size, and motion tokens exist in one token source | Existing tokens cover a minimal circular control; no token change is proposed |
| Icon convention | The project uses Lucide-style 24×24 inline icon geometry in one shared set and also uses the existing Lucide React dependency for capability icons | The upward-arrow icon must follow the established convention and remain decorative |
| Internationalization | One complete English catalogue and a partial Spanish catalogue resolved per key; structural control labels are already translated | The accessible name must come from the catalogue in both locales |
| Accessibility practice | Semantic controls, 44 px minimum targets, visible focus, reduced-motion handling, and axe checks are established | The new control must meet the same bar |
| Motion practice | A short-duration token, standard easing token, and a global reduced-motion suppression exist | Visibility and scrolling motion must respect these |
| Responsive practice | Mobile, tablet, and desktop breakpoints are defined; tablet and mobile are Proposed, not verified | Placement must be validated at supported widths on every applicable page |
| Testing | Vitest, React Testing Library, axe, contract tests, and a controllable IntersectionObserver double exist; no browser end-to-end framework is configured | Automated coverage is feasible; the complete cross-page journey needs manual browser validation |

### 2.3 Reuse decisions

- Reuse the shared application composition used by every page instead of adding the control to each
  page component.
- Reuse the existing token source, icon conventions, translation catalogue, focus treatment,
  target-size token, and reduced-motion handling.
- Reuse the current document scroll position as the single source of visibility.
- Reuse native browser scrolling and history behavior instead of adding a router or scrolling
  library.
- Reuse the established test double for viewport observation where needed instead of inventing
  scroll-timing simulations.
- Do not introduce a new scroll library, animation library, state manager, global event system, or
  page-specific variant.

## 3. User Scenarios & Testing *(mandatory)*

### User Story 1 — Return to the top from any long Walfolio page (Priority: P1)

A visitor who has scrolled deep into Home, Walday, Walplay, or any future project detail page wants to
return to the beginning without manually scrolling back through every section. The same familiar
control is available and behaves identically on every long page.

**Why this priority**: This is the core value of the feature. A control limited to one page does not
satisfy the global requirement.

**Independent Test**: Load Home, Walday, and Walplay independently, place each page below the
visibility threshold, activate the control by mouse, touch, and keyboard, and confirm each page
returns to its top.

**Acceptance Scenarios**:

1. **Given** the visitor is below the threshold on Home, **When** they activate the control,
   **Then** Home returns to its beginning.
2. **Given** the visitor is below the threshold on Walday detail, **When** they activate the control,
   **Then** Walday detail returns to its beginning.
3. **Given** the visitor is below the threshold on Walplay detail, **When** they activate the control,
   **Then** Walplay detail returns to its beginning.
4. **Given** a new project detail page is added later, **When** it contains meaningful vertical
   scrolling, **Then** it exposes the same control without page-specific control code.
5. **Given** any applicable page, **When** the page returns to the top, **Then** the control is
   hidden.

---

### User Story 2 — See the control only after meaningful scrolling (Priority: P1)

A visitor at the top of any page sees an uncluttered layout. The control appears only after the
current document has been scrolled beyond a reasonable position threshold, and it disappears again
when the visitor returns to the top. Pages that cannot scroll meaningfully never show it.

**Why this priority**: Visibility based on the current scroll position is an explicit requirement
and replaces the previous page-specific Hero rule.

**Independent Test**: With controllable viewport and scroll state, assert that the control is hidden
at the top, appears at or beyond the threshold, hides below the threshold, and never appears on a
page that cannot scroll at least the threshold distance.

**Acceptance Scenarios**:

1. **Given** any applicable page is at the top, **When** it renders, **Then** the control is not
   visible, not focusable, and not exposed to assistive technology.
2. **Given** the document scroll position is below the threshold, **When** the visitor scrolls,
   **Then** the control stays hidden.
3. **Given** the document scroll position is at or beyond the threshold, **When** the visitor
   scrolls, **Then** the control becomes visible.
4. **Given** the control is visible, **When** the visitor returns below the threshold or to the top,
   **Then** the control hides again.
5. **Given** a page cannot scroll at least the threshold distance, **When** the visitor views it,
   **Then** the control never appears.
6. **Given** the visibility state changes, **When** the control appears or disappears, **Then** no
   surrounding content moves and no layout shift occurs.

---

### User Story 3 — Operate the control accessibly and with reduced motion (Priority: P1)

A keyboard, assistive-technology, or motion-sensitive visitor can understand, reach, and activate
the control on any applicable page, without the control interfering with galleries, lightboxes, the
mobile menu, or other interactive components.

**Why this priority**: Accessibility and reduced-motion support are mandatory engineering
requirements, and the control must preserve existing interactive experiences.

**Independent Test**: On Home, Walday, and Walplay, verify the accessible name and focus indicator,
activate the control with the keyboard, assert focus ends at the top of the current page, rerun with
a reduced-motion preference, and confirm that an open lightbox or mobile menu remains unaffected.

**Acceptance Scenarios**:

1. **Given** the control is visible on any applicable page, **When** the visitor inspects it,
   **Then** it is a semantic button with an accessible name and a decorative upward-arrow icon.
2. **Given** the visitor tabs through a page, **When** the control is visible, **Then** it is
   reached once, shows a visible focus indicator, and can be activated with Enter or Space.
3. **Given** the visitor prefers reduced motion, **When** they activate the control, **Then** the
   page returns to the top without smooth animation.
4. **Given** the visitor does not prefer reduced motion, **When** they activate the control,
   **Then** the page returns to the top with smooth scrolling.
5. **Given** the control is activated or becomes hidden, **When** focus must move, **Then** focus
   lands at the beginning of the current page content and is not lost to a hidden control.
6. **Given** the mobile menu or an image lightbox is open, **When** the visitor navigates, **Then**
   the control remains behind the modal overlay, is not reachable, and does not interfere with the
   overlay or its focus management.
7. **Given** a modal overlay closes, **When** the page returns to its prior scroll position, **Then**
   the control's visibility matches that position.

---

### User Story 4 — Trust the control across navigation and history (Priority: P1)

A visitor can load any page directly, move between pages through internal links, use browser
back/forward, restore a cached page, or use a future client-side route transition, and the control
always reflects the current document's scroll position without stale state or duplicates.

**Why this priority**: The global requirement explicitly includes direct loading, internal
navigation, browser history navigation, and client-side route transitions.

**Independent Test**: Load each page directly, navigate between pages through internal links, use
back/forward, dispatch page-restore and popstate events, change the viewport, and assert that the
control's state always matches the current scroll position and that only one control exists.

**Acceptance Scenarios**:

1. **Given** a visitor opens a page directly below the threshold, **When** the page settles,
   **Then** the control is visible and matches the loaded scroll position.
2. **Given** a visitor opens a page directly at the top, **When** the page settles, **Then** the
   control is hidden.
3. **Given** a visitor moves from one page to another through an internal link, **When** the new page
   settles, **Then** the control reflects the new page's scroll position and no stale state carries
   over.
4. **Given** a visitor uses browser back or forward, **When** the destination page is restored,
   **Then** the control matches the restored scroll position.
5. **Given** a page is restored from the browser's back/forward cache, **When** it becomes active,
   **Then** the control re-evaluates and matches the restored scroll position.
6. **Given** a future client-side route transition is introduced, **When** the route changes,
   **Then** the shared control remains correct and is not duplicated or re-added per page.
7. **Given** the viewport is resized or the device orientation changes, **When** the viewport height
   changes, **Then** the threshold and visibility are re-evaluated.

---

### User Story 5 — Understand the control in the active language (Priority: P2)

An English-speaking or Spanish-speaking visitor receives the accessible name in the active document
language on every applicable page.

**Why this priority**: Bilingual parity is an approved product requirement. A control whose name is
only available in one language fails the Spanish experience.

**Independent Test**: Render Home, Walday, and Walplay in English and Spanish, assert the accessible
name in each, and confirm that an in-memory locale change updates the name without hiding or
resetting the control.

**Acceptance Scenarios**:

1. **Given** the active language is English, **When** the control is visible, **Then** its accessible
   name is "Scroll to top".
2. **Given** the active language is Spanish, **When** the control is visible, **Then** its accessible
   name is "Volver al inicio".
3. **Given** the control is visible and the active locale changes without a full reload, **When** the
   locale changes, **Then** the accessible name updates immediately without changing visibility.
4. **Given** a full-page language navigation, **When** the paired page loads, **Then** the control's
   name reflects the destination language.
5. **Given** the component is inspected, **When** its source is reviewed, **Then** the label is read
   from the shared catalogue and not hardcoded.

---

### User Story 6 — Use the control at any supported width on every page (Priority: P2)

A desktop, tablet, or mobile visitor can comfortably reach the control with a thumb or pointer on
Home, Walday, Walplay, or a future project page, and the control does not cover important content or
existing controls.

**Why this priority**: The control is only useful if it is reachable and does not degrade the
existing responsive experience on any page.

**Independent Test**: Render each applicable page at mobile, tablet, and desktop widths, scroll below
the threshold, and verify that the control is fully inside the safe viewport, reachable, and not
overlapping existing interactive content. Confirm the same in a real browser.

**Acceptance Scenarios**:

1. **Given** a supported desktop width, **When** the control is visible, **Then** it sits in the
   bottom-right area without covering navigation, language, footer, gallery, or section actions.
2. **Given** a supported tablet width, **When** the control is visible, **Then** it remains reachable
   and does not obstruct those controls.
3. **Given** a supported mobile width, **When** the control is visible, **Then** its full target area
   remains inside the viewport and clear of device unsafe areas.
4. **Given** any applicable page, **When** the visitor uses the existing navigation, language
   selector, gallery, or lightbox, **Then** those controls continue to work normally.

---

## 4. Edge Cases

- **Page shorter than the threshold**: the control never becomes visible because the document cannot
  scroll far enough; this includes pages whose total scrollable distance is less than one viewport.
- **Page exactly at the threshold**: the control becomes visible at the threshold and hides below it;
  a small tolerance may be used to prevent flicker without contradicting the behavior.
- **Direct load below the threshold**: the control matches the initial scroll position after landing,
  without requiring an extra scroll.
- **Direct load at the top**: the control is hidden immediately.
- **Internal navigation between pages**: the destination page evaluates its own scroll position; a
  visible control from the previous page does not persist as stale state.
- **Browser back/forward**: the control re-evaluates when the destination page becomes active,
  including full-document navigation and cached-page restoration.
- **Back/forward cache restore**: no scroll event may fire during restoration; the control must still
  re-evaluate on page activation.
- **Future client-side route transition**: the shared control remains mounted at the application
  level, re-evaluates on the route change, and is not duplicated or lost.
- **Viewport resize or orientation change**: the threshold, based on the current viewport height, is
  re-evaluated.
- **Return to top by the control**: the control hides as the page returns below the threshold; focus
  must not remain on a hidden control.
- **Return to top by other means while the control has focus**: if the control becomes hidden while
  focused, focus moves to the beginning of the current page content rather than being lost.
- **Mobile menu open**: the control is behind the modal overlay and is not reachable.
- **Image lightbox open**: the control is behind the top-layer viewer and is not reachable; gallery
  navigation, zoom, and scroll locking remain unaffected.
- **Body scroll lock**: while an overlay locks document scrolling, the control does not change the
  locked position or interfere with restoration on close.
- **Locale change**: the accessible name follows the active language; a full-page language navigation
  loads the paired page with the correct label.
- **Reduced motion enabled**: activation is immediate; no smooth animation is observed.
- **Zoom or large text**: because the control is icon-only, the icon remains centered and the target
  area remains at least the project minimum.
- **Smooth scrolling unsupported**: the page still reaches the top; the experience degrades to an
  immediate return rather than failing.
- **Existing anchors and skip link**: because the control is an overlay and does not intercept
  keyboard focus, existing fragment navigation and skip behavior remain unaffected.
- **Duplicate placement risk**: if the control were placed at both the shared level and a page level,
  two controls could appear; the implementation must be verifiably single-instance.

## 5. Requirements *(mandatory)*

### 5.1 Global Scope and Placement

- **FR-001**: The control MUST be available on every published Walfolio page that contains meaningful
  vertical scrolling, including Home, Walday detail, Walplay detail, and any project detail page
  added now or later.
- **FR-002**: The control MUST be implemented once at a shared application-composition level that
  wraps every published page. It MUST NOT be added separately to individual page components.
- **FR-003**: Adding a new page or project detail page MUST NOT require adding a copy of the control;
  the new page inherits the shared control automatically.
- **FR-004**: Exactly one control instance MUST exist per document at any time.
- **FR-005**: Appearance, positioning, accessible name logic, interaction, focus behavior, motion
  behavior, and visibility threshold MUST be identical on every applicable page.
- **FR-006**: The control's presence or behavior MUST NOT branch on page identity, product id, route,
  or a page-specific section. Only the active language may change the accessible name.

### 5.2 Visibility and Threshold

- **FR-007**: The control MUST be hidden whenever the current document is at the top.
- **FR-008**: The control MUST become visible only when the current document scroll position is at or
  beyond a reasonable, position-based threshold measured from the document top.
- **FR-009**: The threshold MUST be one full viewport height — the current visible document height —
  or a documented equivalent position-based value that produces the same user-facing behavior.
- **FR-010**: Visibility MUST be derived from the current document scroll position or a reliable
  equivalent. It MUST NOT depend on elapsed time, a fixed delay, a page-specific Hero section, or
  any page-specific section boundary.
- **FR-011**: The control MUST become hidden again when the visitor returns below the threshold,
  including when they return to the top by any means.
- **FR-012**: If the document cannot scroll at least the threshold distance, the control MUST remain
  hidden and MUST NOT be focusable for the entire visit. Such a page does not have meaningful
  vertical scrolling for this feature.
- **FR-013**: Visibility MUST be re-evaluated when the viewport height changes, including resize and
  orientation change, because the threshold is viewport-relative.
- **FR-014**: Visibility MUST update without a page reload and without requiring the visitor to take
  an action other than scrolling or changing the viewport.
- **FR-015**: The control MUST NOT reserve space in the document flow and MUST NOT cause layout
  shifts or movement of surrounding content when it appears or disappears.
- **FR-016**: The visibility transition MUST be subtle and MUST respect the visitor's
  reduced-motion preference. It MUST NOT bounce, overshoot, or animate surrounding content.

### 5.3 Appearance and Positioning

- **FR-017**: The control MUST be a minimal floating circular button positioned in the bottom-right
  area of the viewport.
- **FR-018**: The control MUST use the existing Walfolio palette, semantic design tokens, radius,
  spacing, and shadow conventions. It MUST NOT introduce a new visual style, raw visual values, or
  new tokens.
- **FR-019**: The control MUST show the `arrow-up` icon using the project's existing icon
  conventions. The icon MUST be decorative and MUST NOT be the only source of the control's
  accessible name.
- **FR-020**: The control MUST provide at least the project's minimum interactive target size of
  44 px, including padding, at every supported width.
- **FR-021**: The control MUST remain fully inside the visible viewport and clear of mobile device
  unsafe areas, respecting safe-area insets where the browser exposes them.
- **FR-022**: The control MUST provide visible hover, focus-visible, and active states.
- **FR-023**: The control MUST maintain sufficient contrast for its icon, focus indicator, and
  interactive states against every surface it can float over, meeting the project's internal WCAG
  2.2 AA target.
- **FR-024**: The control MUST NOT overlap the header navigation, the language selector, the mobile
  menu trigger or dialog, the footer links, footer legal text, gallery controls, lightbox controls,
  anchor targets, or other interactive content at supported widths.
- **FR-025**: The control MUST present the same visual treatment and placement on every applicable
  page; no page-specific visual variant is permitted.

### 5.4 Accessibility

- **FR-026**: The control MUST be a semantic `button` element, not a link or a generic clickable
  element.
- **FR-027**: The control MUST have an accessible name sourced from the shared translation catalogue:
  "Scroll to top" in English and "Volver al inicio" in Spanish.
- **FR-028**: The accessible name MUST reflect the active document language. If the active locale
  changes without a full reload, the name MUST update immediately without hiding or resetting the
  control.
- **FR-029**: The label MUST NOT be hardcoded in the component.
- **FR-030**: The control MUST be operable by mouse, touch, and keyboard. Enter and Space MUST
  activate it when focused.
- **FR-031**: When the control is visible, keyboard focus MUST reach it exactly once in a logical
  order and MUST show a visible focus indicator.
- **FR-032**: When the control is not visible or is not applicable, it MUST NOT be in the keyboard tab
  order and MUST NOT be exposed to assistive technology.
- **FR-033**: Activating the control MUST return the current document to its very beginning, revealing
  the page's header and primary content.
- **FR-034**: After activation, focus MUST move to the beginning of the current page content — the
  page's primary heading or an equivalent top focus target — so keyboard users are not stranded on a
  control that is becoming hidden.
- **FR-035**: If the control becomes hidden while it contains focus, focus MUST move to the beginning
  of the current page content rather than being lost.
- **FR-036**: The control MUST NOT create a keyboard trap, steal focus on page load, or interfere
  with the skip link, anchor-focus behavior, or any other existing focus management.

### 5.5 Interaction and Motion

- **FR-037**: Activation MUST use the browser's native scrolling behavior. It MUST NOT introduce a
  scrolling library or a custom animation engine.
- **FR-038**: When the visitor does not prefer reduced motion, activation MUST scroll smoothly.
- **FR-039**: When the visitor prefers reduced motion, activation MUST move to the top without smooth
  animation.
- **FR-040**: The control MUST NOT change the document scroll position merely by appearing,
  disappearing, receiving focus, or losing focus.
- **FR-041**: The control MUST NOT block, intercept, or duplicate events outside its own target area.
- **FR-042**: The control MUST preserve the browser's existing scroll restoration behavior.

### 5.6 Navigation, History, and Route Correctness

- **FR-043**: On initial load, including a direct load, deep link, reload, or restored history entry,
  the control's initial state MUST match the current document scroll position.
- **FR-044**: After internal navigation to another page, the destination page's control MUST reflect
  that page's scroll position; no stale visible or hidden state may carry over.
- **FR-045**: After browser back or forward navigation, the control MUST re-evaluate when the
  destination page becomes active and MUST match its restored scroll position.
- **FR-046**: When a page is restored from the browser's back/forward cache, the control MUST
  re-evaluate and match the restored scroll position even if no scroll event is emitted.
- **FR-047**: If a client-side route transition is introduced, the shared control MUST remain correct
  across the transition, MUST re-evaluate against the new document or scroll state, and MUST NOT be
  duplicated or require per-page code.
- **FR-048**: The control MUST be page-agnostic and MUST NOT parse or branch on the current URL path
  to decide whether or how to render.
- **FR-049**: The control MUST update its accessible name and any language-dependent behavior when
  the active locale changes, whether through a full-page language navigation or an in-memory locale
  change.

### 5.7 Preservation of Existing Behavior

- **FR-050**: The control MUST NOT change the main navigation, language selector, mobile menu, skip
  link, fragment links, anchor focus, section order, heading hierarchy, page metadata, galleries,
  lightboxes, or any other existing interactive component.
- **FR-051**: While any modal overlay — including the mobile menu or image lightbox/viewer — is open,
  the control MUST remain behind the modal's top layer, MUST NOT be reachable, and MUST NOT appear
  above or interfere with the overlay.
- **FR-052**: The control MUST NOT change the body scroll lock, scroll restoration, or focus-return
  behavior of an existing modal overlay. After the overlay closes, the control MUST re-evaluate
  against the restored scroll position.
- **FR-053**: The control MUST NOT alter document landmarks, heading levels, section order, fragment
  targets, or page content.
- **FR-054**: All existing navigation, language, anchor, gallery, lightbox, responsive, and
  accessibility tests and contracts MUST continue to pass.

### 5.8 Performance, Cleanup, and Dependencies

- **FR-055**: The control MUST use a single efficient visibility mechanism and MUST NOT add duplicate
  global scroll listeners or perform expensive layout work on every scroll event.
- **FR-056**: Any observer, listener, or timer registered by the control MUST be cleaned up when the
  control is unmounted or when the shared application composition is torn down.
- **FR-057**: Visibility state changes MUST occur only when the visibility result changes, avoiding
  unnecessary component re-renders.
- **FR-058**: The feature MUST NOT introduce a new runtime dependency, animation library, scrolling
  library, router, or state manager.

### 5.9 Design and Technical Constraints Inherited from the Request

- Use the existing Lucide icon conventions and the `arrow-up` icon.
- Prefer native browser scrolling over a separate scrolling library.
- Do not introduce Motion, GSAP, or any animation library for this feature.
- Keep the control small and reusable; do not create speculative abstractions.
- Avoid unnecessary global event listeners, duplicated scroll handling, and expensive scroll
  calculations.
- Avoid layout shifts and unnecessary component re-renders.
- Do not modify unrelated page sections or redesign existing components.

### 5.10 Validation Requirements

- Automated coverage MUST include: hidden at the top on Home, Walday, and Walplay; visible after the
  threshold on each; hidden again after returning to the top; threshold transitions in both
  directions; short-page behavior; direct load at the top and below the threshold; internal
  navigation state; back/forward and cached-page restoration; viewport resize; reduced-motion
  behavior; smooth-motion behavior; accessible name in English and Spanish; keyboard reachability
  and activation; hidden state removed from focus and assistive technology; focus transfer after
  activation; single-instance placement; and non-interference with the mobile menu and image
  lightbox.
- Structural or contract coverage MUST verify that the control is supplied by the shared application
  composition and not by individual page components, so a future page inherits it without per-page
  copies.
- Existing contract checks for tokens, target size, style governance, translations, and
  accessibility MUST continue to pass.
- An automated accessibility scan MUST report no violations for the control in its visible state on
  each applicable page.
- Manual browser validation MUST cover Home, Walday, and Walplay in English and Spanish, at mobile,
  tablet, and desktop widths (375, 768, 1024, 1280, and 1440 px), with direct page loads, internal
  navigation, browser back and forward, reduced-motion mode, keyboard-only operation, touch
  activation, safe-area behavior, and open mobile menus and lightboxes.
- No browser end-to-end framework exists in the repository. If one is introduced before
  implementation, the complete scroll-and-activate journey MUST be covered on all three pages;
  otherwise the manual browser validation above is required.

## 6. Success Criteria *(mandatory)*

### 6.1 Measurable Outcomes

- **SC-001**: On Home, Walday, and Walplay, in English and Spanish, the control is not visible,
  focusable, or exposed to assistive technology at the top of the document.
- **SC-002**: On each of those pages, the control becomes visible at or beyond the threshold and is
  hidden below it, with zero contradictory states.
- **SC-003**: A visitor below the threshold can return to the beginning of the current page with
  exactly one activation, using mouse, touch, or keyboard, on every applicable page.
- **SC-004**: A page that cannot scroll at least the threshold distance never displays the control
  and never exposes it to keyboard or assistive-technology users.
- **SC-005**: After direct loading, internal navigation, browser back/forward, and cached-page
  restoration, the control's state matches the current scroll position in 100% of checks, with no
  stale state.
- **SC-006**: Exactly one control instance exists per page; no duplicate is found on any applicable
  page.
- **SC-007**: Adding a new project detail page requires zero per-page control copies; the shared
  control is inherited automatically.
- **SC-008**: A keyboard-only visitor can reach the control once, see a focus indicator, activate it,
  and land with focus at the beginning of the current page content, with no keyboard trap and no
  focus lost to a hidden element.
- **SC-009**: With reduced motion enabled, every activation reaches the top without smooth animation;
  with reduced motion disabled, activation is smooth.
- **SC-010**: The accessible name matches the active language in 100% of checks: "Scroll to top" in
  English and "Volver al inicio" in Spanish, on every applicable page.
- **SC-011**: At 375, 768, 1024, 1280, and 1440 px, the full target area stays inside the viewport,
  clear of unsafe areas, and does not overlap navigation, language, footer, gallery, lightbox, or
  section actions on any applicable page.
- **SC-012**: Existing navigation, language switching, section anchors, skip link, galleries,
  lightboxes, mobile menu, and page content remain functional; the existing test suite passes
  unchanged.
- **SC-013**: Revealing or hiding the control moves no surrounding content: the before/after layout
  positions of existing page content are identical.
- **SC-014**: The feature adds no runtime dependency, router, animation library, or scrolling
  library.

## 7. Assumptions

- **Threshold**: The chosen threshold is one full viewport height of vertical scroll from the
  document top. "Meaningful vertical scrolling" means the document can scroll at least that far. This
  is a reasonable default that is simple, viewport-relative, and consistent across pages; it can be
  tuned only by an explicit owner decision, not by a per-page override.
- **Current routing model**: The current site is a static multi-page site with no client-side
  router. Internal links load a new document. The client-side route transition requirement is
  therefore forward-compatible: the shared control must remain correct if such a router is
  introduced, without per-page copies.
- **Shared application level**: The existing application composition that wraps every published page
  and supplies the locale context is the appropriate shared level for the single control. The
  implementation plan will confirm the exact placement.
- **History restoration**: Browser back/forward may perform a full-document navigation or restore a
  page from cache. Both cases must re-evaluate the control against the restored scroll position.
- **Focus destination**: Moving focus to the current page's primary heading (or an equivalent top
  focus target) after activation is the chosen accessibility behavior. It preserves keyboard
  orientation when the control hides and does not create a visible focus ring for pointer users.
- **Hidden state**: The hidden control is removed from the tab order and the accessibility tree; it
  is not merely transparent while remaining focusable.
- **Short pages**: The not-found page and any other page are governed by the same threshold. A page
  that cannot scroll at least the threshold distance simply never shows the control; no page-specific
  exclusion is required.
- **Development previews**: Development preview pages are not production pages. If they reuse the
  shared application composition, they may render the control, but that is not a production
  obligation.
- **Visual treatment**: The exact token combination for the circular control is an implementation
  choice constrained to existing tokens. No token change is proposed, and no new visual style is
  introduced.
- **Responsive status**: Tablet and mobile layouts are Proposed, not verified reference designs.
  They must be validated visually rather than claimed as pixel fidelity.
- **Motion**: Reduced motion is determined from the visitor's browser or operating-system
  preference at the time of activation.
- **Safe areas**: Where the browser exposes safe-area insets, they are respected; where it does not,
  the control falls back to the normal spacing token.
- **Language behavior**: Production language switching navigates to the paired page. The
  in-memory locale switch exercised in tests and development previews must still update the label
  without a reload.
- **Testing infrastructure**: No browser end-to-end framework is configured. Automated component,
  integration, contract, and accessibility tests are augmented by manual browser validation across
  the three named pages.
- **Threshold stability**: A small tolerance around the threshold may be used to prevent flicker, as
  long as the control remains hidden below the threshold and visible at or beyond it.
- **No new content**: The feature introduces one structural control label in each locale; it does
  not introduce editorial copy, imagery, metrics, or product claims.

## 8. Dependencies, Risks, and Open Decisions

### 8.1 Dependencies

- The shared application composition used by Home, product detail pages, and future pages remains
  available as the single placement point.
- The shared translation catalogue remains the source of the accessible name in both locales.
- The existing token source, icon convention, target-size token, focus treatment, and
  reduced-motion treatment remain the design and accessibility foundation.
- The existing Vitest, React Testing Library, axe, and viewport-observer test infrastructure remain
  available for validation.
- Existing page scroll behavior, anchor focus, gallery, lightbox, mobile menu, and language links
  remain functional and must not be replaced.

### 8.2 Risks

- **Shared-level placement cost**: the current pages compose their own chrome, so the control must be
  added at a level that wraps them without restructuring every page. Mitigation: confirm the shared
  composition during planning and add a structural contract that prevents per-page copies.
- **History and cache restoration**: no scroll event may fire when a page is restored. Mitigation:
  re-evaluate on page activation and history events, not only on scroll.
- **Future client-side routing**: a router could remount the shell or preserve it. Mitigation: place
  the control at the shared level and re-evaluate on route changes without relying on page
  components.
- **Body scroll lock**: overlays lock scrolling and restore the prior position. Mitigation: never
  modify the lock or restoration, and re-evaluate after an overlay closes.
- **Overlap with galleries and lightboxes**: a fixed bottom-right control can cover gallery controls
  or the viewer at some widths. Mitigation: verify every applicable page at supported widths and keep
  the control behind modal top layers.
- **Focus loss after activation**: hiding a focused control can strand keyboard users. Mitigation:
  move focus to the current page's top focus target after activation and whenever a focused control
  is hidden.
- **Threshold flicker**: rapid scrolling around the threshold can cause rapid toggling. Mitigation:
  use a single efficient visibility mechanism and, if needed, a small tolerance that does not
  contradict the visibility requirement.
- **Contrast over varied surfaces**: the control floats over light and navy sections. Mitigation:
  validate the chosen token combination and focus indicator against every surface it can cover.

### 8.3 Open decisions

None block specification approval. Exact token selection, transition timing, any threshold
tolerance, and the precise set of page-activation events are implementation decisions constrained by
this specification and the design system. They do not require a new design token or an owner
decision unless they would change the established visual language or the defined user-facing
behavior.

## 9. Scope Boundaries

Do not, as part of this feature:

- Add a separate control copy inside any page component.
- Tie visibility to the Home Hero or any other page-specific section.
- Implement Home section reveal animations.
- Introduce a router, Motion, GSAP, or any animation or scrolling library.
- Redesign any page, Hero, section, navigation element, gallery, or lightbox.
- Change the main navigation behavior, section order, or fragment destinations.
- Modify product content, page metadata, publication state, or project detail page content.
- Introduce unrelated refactoring or visual improvements.
- Add a new design token or change an existing one.
- Add backend, analytics, authentication, CMS, or tracking functionality.
