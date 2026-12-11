# Feature Specification: Product Detail Motion and Visual Polish for Walday and Walplay

**Feature Branch**: `feat/016-product-detail-motion`

**Created**: 2026-12-09

**Status**: Draft — awaiting owner review

**Input**: User description: "Create a new feature specification for Product Detail Motion and Visual Polish for Walday and Walplay. Spec 016 depends on spec 015 for shared motion tokens, the section-level reveal contract, and the one-observer rule. It applies only to the Walday and Walplay product detail pages in English and Spanish, and delivers product-specific, deliberately restrained polish for the hero, gallery grid, gallery lightbox, architecture diagram, features, process, links, and sibling navigation."

## Clarifications and Decision Record

No blocking clarification remains. The following owner-authorized defaults are recorded and bound by
the requirements; they are not open questions:

- **Dependency**: Spec 016 consumes spec 015's shared motion tokens, section-level reveal contract,
  and one-observer rule. It does not redefine them, re-implement them, or add a second reveal system.
- **New dependency**: None. The existing approved animation runtime is reused; no new animation
  library is added.
- **Bundle budget**: No gzip budget is approved in advance. Spec 016 must measure and report the
  gzip delta per product entry, separating shared from page-specific chunks; the owner decides
  acceptance after measurement.
- **Region opt-out**: None. Every listed region (hero, gallery grid, gallery lightbox, architecture
  diagram, features, process, links, sibling navigation) remains in scope. Adding new regions is out
  of scope.
- **Product-specific token**: Not required by default. Spec 016 reuses the 015 tokens. A
  product-specific token is permitted only with explicit justification, prior documentation in
  `docs/design/design-system.md`, and a token contract test.
- **Lightbox recipe**: Opacity fade only by default. A translate of at most `8 px` is permitted only
  if it uses an approved, documented token; the default recipe uses no translate. No dual-layer
  crossfade, directional slide, backdrop animation, or custom focus handling.
- **Scale**: Reused `0.98 → 1` is reserved for the hero portrait. The lightbox viewer content may use
  scale only if approved later; the default lightbox recipe does not use it.
- **Home**: Explicitly out of scope. Any Home change belongs to spec 015.

## 1. Purpose and Scope

### 1.1 What this feature is

A **presentation-only motion enhancement for the two product detail pages**. It adds restrained,
product-shaped choreography on top of the shared motion system delivered by spec 015, while leaving
content, structure, routes, behavior, and Home untouched.

Motion is polish, not content. Walday and Walplay must remain fully readable, navigable, operable,
and accessible when motion is absent, unsupported, skipped, reduced, or disabled.

### 1.2 What this feature delivers

1. A product hero sequence of at most four groups, with a fade/scale portrait.
2. A gallery grid item fade/translate stagger, plus pointer-only hover lift.
3. A simple fade for the gallery lightbox viewer content on open, close, and image change.
4. Architecture diagram node fade/translate stagger, orchestrated from the existing 015 Technical
   section visibility, with no connector drawing.
5. Features and process item fade/translate stagger, orchestrated from the existing 015 section
   visibility, with no per-line motion.
6. Links and sibling navigation left with static hover/focus styling only; no new motion.
7. Once-only behavior, no replay, no inverse animation, no hidden destination content, and no layout
   shift.
8. Full reduced-motion, no-JavaScript, prerendered, and print safety.
9. English/Spanish parity in eligibility, order, timing, and final state.
10. Reuse of the approved motion tokens, with a token contract test and a durable decision record.
11. Measured and reported gzip deltas for both product entries, separating shared and page-specific
    chunks.

### 1.3 What this feature does not deliver

- The Home page and its 015 choreography, including the Home hero, Home sections, and Home
  content-level recipes.
- New or changed product copy, content, images, routes, metadata, section order, or section
  eligibility.
- Connector-draw animation, SVG path animation or restructuring, per-edge animation, or diagram
  redesign.
- Custom lightbox focus logic, manual focus traps, custom Escape handling, backdrop animation,
  dual-layer crossfade, directional slides, or a new interaction model.
- Autoplay, carousel, video, audio, or any new media behavior.
- A new animation library, runtime dependency, backend, CMS, authentication, analytics, tracking,
  page transitions, view transitions, scroll-linked animation, parallax, blur/filter entrances, 3D,
  or continuous requestAnimationFrame loops.
- A reduced gzip budget or any unmeasured performance claim.

### 1.4 Relationship to spec 015

Spec 015 is a hard dependency. Spec 016:

- consumes the shared section-level reveal and its tokens;
- uses the existing parent visibility state for item orchestration;
- keeps the one-visibility-trigger-per-section rule;
- adds a section trigger only where 015 deliberately excluded the region (the gallery grid and the
  product hero), and only as described in this specification;
- does not create a second section fade, a second boundary, or a nested observer for a section
  already wrapped by a 015 boundary;
- does not modify spec 015's tasks, Home choreography, or completed history.

Where this specification and spec 015 differ for product regions, this specification refines the
product-specific motion only. Shared values remain owned by spec 015.

## 2. Baseline and Authoritative Sources

This specification was prepared after reviewing:

1. `.specify/memory/constitution.md` — token governance, accessibility, testing, dependency,
   architecture, documentation, and quality-gate rules.
2. `AGENTS.md` — branch, commit, design-fidelity, implementation, and validation rules.
3. `docs/product-overview.md` — product scope, Walday and Walplay detail pages, bilingual parity, and
   the out-of-scope list.
4. `docs/design/design-reference.md` — verified reference observations, including the absence of
   reference animation.
5. `docs/design/design-system.md` §9 — approved 015 motion tokens and the existing motion rules.
6. `docs/design/component-inventory.md` — section, card, gallery, and diagram component context.
7. `docs/design/implementation-decisions.md` — responsive proposals, open items, and adaptation
   decisions.
8. Existing product, gallery, lightbox, architecture, responsive, accessibility, prerender, and
   production-gating contracts under `specs/003`, `007`, `008`, `009`, `010`, `011`, and `013`.
9. `specs/015-shared-motion-system/` — the shared motion contract, one-observer rule, token set, and
   product section-level adoption.

Observed baseline relevant to this specification:

- Both product pages render a hero, Overview, Gallery, Features, Technical (with an accessible
  architecture diagram on Walday and Walplay), Process, Project Links, and Sibling Navigation, with
  conditional sections omitted entirely when absent.
- Spec 015 already applies one section-level entrance to Overview, Features, Technical, Process,
  Links, and Sibling Navigation. It deliberately excludes the product hero and the gallery.
- The gallery is a unified, ordered screenshot set with an aspect-ratio-preserving composition and a
  native `<dialog>` lightbox. The lightbox owns focus containment, Escape, Left/Right navigation,
  disabled boundaries, position announcement, background scroll lock/restore, exact-opener focus
  return, and data-driven fit versus width-scroll-zoom presentations.
- The architecture diagram is an accessible HTML/CSS renderer with five nodes on Walplay and four on
  Walday, localized labels and descriptions, connectors, and an accessible text equivalent.
- The site is static and prerendered; initial HTML contains the content.
- English and Spanish use the same components, section order, identifiers, and interaction model.

## 3. User Scenarios & Testing *(mandatory)*

### User Story 1 — Experience restrained, product-shaped polish without losing content (Priority: P1)

A visitor opens Walday or Walplay and sees the hero settle into place, then sees the gallery,
architecture, features, and process content arrive with a calm, consistent rhythm as they scroll.
The motion follows the content shape, never calls attention to itself, and always leaves the page in
its normal layout.

**Why this priority**: This is the primary visual value of the feature. If the result is busy,
delayed, inconsistent, or content-hiding, the enhancement has failed regardless of implementation
quality.

**Independent Test**: Load Walday and Walplay in English and Spanish, review the hero sequence, then
scroll through every in-scope region and confirm the choreography matches §6, stays within the
complexity budget, and ends in the normal layout position.

**Acceptance Scenarios**:

1. **Given** a fresh top-of-page load with no hash, **When** the product hero appears, **Then** its
   title, description/metadata, actions, and portrait settle in a sequence of no more than four
   groups, and the portrait uses fade/scale only.
2. **Given** the gallery grid enters the viewport, **When** it crosses the visibility threshold,
   **Then** its items fade and translate in a capped stagger and no item remains hidden afterward.
3. **Given** the Technical section enters the viewport, **When** it reveals, **Then** the
   architecture nodes fade and translate in a capped stagger from the existing section visibility,
   with no connector drawing.
4. **Given** the Features or Process section enters the viewport, **When** it reveals, **Then** its
   items fade and translate in a capped stagger, with no per-line motion.
5. **Given** any in-scope region completes its entrance, **When** the layout is inspected, **Then**
   the final geometry matches the non-animated layout exactly.

---

### User Story 2 — Use the lightbox with simple, accessible transitions (Priority: P1)

A visitor opens a gallery screenshot, navigates between images, zooms, and closes the viewer. The
viewer content fades simply, the native dialog behavior is unchanged, and focus returns to the exact
screenshot that opened it.

**Why this priority**: The lightbox is an existing interactive surface. Any motion must not weaken its
focus, keyboard, screen-reader, zoom, or scroll behavior.

**Independent Test**: Open the lightbox from several screenshots, navigate with Left/Right and the
controls, cycle zoom levels, close with the close control and Escape, and assert focus return and
unchanged preserved behavior.

**Acceptance Scenarios**:

1. **Given** a gallery screenshot control, **When** the visitor activates it, **Then** the viewer
   content fades in simply, with no directional slide, no dual-layer crossfade, and no backdrop
   animation.
2. **Given** the viewer is open, **When** the visitor navigates to another image, **Then** the new
   image may fade through simply and the position announcement, disabled boundaries, zoom reset, and
   fit/scroll behavior remain correct.
3. **Given** any close path, **When** the viewer closes, **Then** the content fades out simply and
   focus returns to the exact opener.
4. **Given** reduced motion, **When** the viewer opens, changes image, or closes, **Then** the viewer
   content appears or disappears immediately with no fade, translation, transition, or delay.

---

### User Story 3 — Never lose content, replay motion, or wait to use a destination (Priority: P1)

A visitor who scrolls away and back, opens a section hash, refreshes at a section, uses back/forward,
or switches language never sees content disappear, never waits for motion before reading, and never
sees the same entrance replay during the visit.

**Why this priority**: A hidden or replayed section is a functional and trust failure, not a visual
preference.

**Independent Test**: Reveal every region, scroll away and back, load and refresh each product hash,
arrive from Home at a product hash, use back/forward, and switch locale; assert immediate visibility
and no replay.

**Acceptance Scenarios**:

1. **Given** a region has revealed, **When** the visitor scrolls away and returns, **Then** it stays
   visible and does not animate again.
2. **Given** a product URL with a section hash, **When** the page paints, **Then** the destination is
   visible immediately with no entrance animation and no wait for a visibility event.
3. **Given** the visitor changes between English and Spanish, **When** localized text replaces the
   previous text, **Then** reveal state, order, and final layout are preserved and nothing replays.

---

### User Story 4 — Use both product pages with reduced motion, no JavaScript, or assistive technology (Priority: P1)

A motion-sensitive, keyboard, screen-reader, low-powered-device, or no-JavaScript visitor can read and
operate Walday and Walplay without entrance motion, hidden content, focus changes, or new
accessibility barriers.

**Why this priority**: Accessibility and graceful degradation are mandatory and outweigh visual
polish.

**Independent Test**: Render both product pages with reduced motion, with JavaScript unavailable, and
with print media; inspect focus, reading order, landmarks, target sizes, gallery fallbacks,
architecture text equivalence, and automated accessibility results.

**Acceptance Scenarios**:

1. **Given** the visitor prefers reduced motion, **When** any product page loads or a region enters
   the viewport, **Then** all content is immediately visible with no stagger, scale, translation, or
   entrance transition.
2. **Given** JavaScript is disabled, blocked, or fails during hydration, **When** a prerendered
   product page is viewed, **Then** all content remains visible and readable with no animation
   dependency.
3. **Given** the page is printed, **When** print styles apply, **Then** all sections are fully
   visible and no section is clipped, offset, or hidden by motion state.
4. **Given** a keyboard or screen-reader visitor navigates, **When** regions reveal or the lightbox
   opens, **Then** reading order, focus order, focus visibility, headings, landmarks, accessible
   names, and target sizes are unchanged.
5. **Given** automated accessibility checks run on both product pages, **When** the motion is
   present, **Then** no new critical or serious violation is introduced.

---

### User Story 5 — Keep the product pages fast, stable, and calm (Priority: P2)

A visitor on mobile or a lower-powered device gets a smooth, short experience that does not shift
layout, does not create excess observers, does not animate large image bitmaps, and does not load
motion code on pages that do not use it.

**Why this priority**: The product pages are content-focused; performance and restraint are part of
the design.

**Independent Test**: Measure observer counts, layout stability, animated properties, and production
gzip deltas for both product entries, separating shared and page-specific chunks.

**Acceptance Scenarios**:

1. **Given** any in-scope region, **When** it reveals, **Then** only opacity and transform change and
   no layout shift is attributable to the motion.
2. **Given** all regions have revealed, **When** observer state is inspected, **Then** no reveal
   observation remains attached and no scroll, resize, or orientation listener was added for motion.
3. **Given** the production build, **When** Walday and Walplay entries are measured, **Then** the
   gzip delta is reported with shared and page-specific chunks separated and no unapproved budget is
   claimed.

## 4. Edge Cases

- **Hero on a fresh top-of-page load**: the sequence runs once and is not re-armed or replayed by
  locale changes, hydration retries, or re-renders.
- **Hero on a section hash**: when a product URL contains a section hash, the hero does not run an
  entrance; the destination is immediately usable.
- **Hero on back/forward restore**: no replay.
- **Hero with only one action**: the sequence adapts to the available action groups without creating
  empty stagger steps.
- **Gallery with one, two, three, four, or more images**: the stagger cap applies; extra images join
  the final batch; no image is duplicated or fabricated to fill a slot.
- **Gallery image failure**: the existing aspect-ratio frame and failure fallback are preserved; the
  motion does not mask or replace the fallback.
- **Gallery in reduced motion or print**: no idle motion, no stagger, no hidden item.
- **Lightbox opened at 300% zoom or with a long scrolling capture**: zoom, internal scrolling, and
  controls remain usable; image change resets zoom to 100% as before; motion does not resize the
  dialog or the image area.
- **Lightbox close via Escape, close control, or native dismissal**: focus returns to the exact
  opener on every path; fade-out does not delay focus return beyond the existing behavior.
- **Lightbox in reduced motion**: the viewer content is immediate; no fade, translate, or transition.
- **Lightbox while locale changes**: the existing approved locale-switch behavior is preserved; no
  replay.
- **Architecture with an absent diagram**: the Technical section reveals normally; no empty node
  wrapper, placeholder, or reserved space is introduced.
- **Architecture with four nodes (Walday) or five nodes (Walplay)**: the stagger cap applies; the
  node count, labels, relationships, directions, and accessible text equivalent are unchanged.
- **Features or Process with more than four items**: extras join the final batch; no per-line motion.
- **Links or sibling navigation**: no new motion is added; the 015 section entrance and existing
  hover/focus styling remain unchanged.
- **Section already in the initial viewport**: no scroll-triggered arming and no hidden first frame;
  the hero is the only approved mount-time exception.
- **Rapid scroll or entering and leaving before completion**: the region still ends visible at its
  final position.
- **Threshold boundary**: no flicker or hidden/visible toggling.
- **Very short or very tall viewport**: the approved visibility threshold remains reliable.
- **Touch or hybrid device**: hover lift does not stick or replay; no information depends on hover.
- **Focus on a revealing element**: focus is not moved, hidden, or made invisible by the entrance.
- **Reduced motion becomes active after load**: any pending entrance completes immediately to the
  final visible state.
- **JavaScript unavailable or hydration failure**: the prerendered content is visible.
- **Print**: all content is visible with no transform or opacity side effects.
- **StrictMode double effect, re-render, or duplicate render**: no duplicate observers, duplicate
  sequences, or replays.
- **Multiple tabs**: each page visit has independent one-time state; no cross-tab storage is added.

## 5. Requirements *(mandatory)*

### 5.1 Dependency, scope, and preserved behavior

- **FR-001**: The feature MUST consume spec 015's shared motion contract, tokens, and one-observer
  rule. It MUST NOT redefine, duplicate, or replace the shared section reveal.
- **FR-002**: The feature MUST apply only to the Walday and Walplay product detail pages in English
  and Spanish. The Home page and its 015 choreography MUST NOT change.
- **FR-003**: The feature MUST reuse the existing approved animation runtime and MUST NOT add a new
  animation library or other runtime dependency.
- **FR-004**: The feature MUST preserve product content, section order, routes, metadata, landmarks,
  heading hierarchy, reading order, focus behavior, and native dialog semantics.
- **FR-005**: The feature MUST preserve gallery image failure fallbacks, aspect-ratio frames, loading,
  `srcSet`, and `sizes`, and MUST NOT animate the image bitmaps themselves.
- **FR-006**: The feature MUST preserve architecture semantics, the node and relationship set, and
  the accessible text equivalent for Walday's four nodes and Walplay's five nodes.
- **FR-007**: The feature MUST preserve links and sibling navigation behavior, focus indicators, and
  target sizes.
- **FR-008**: An effect MUST NOT require new semantic DOM structure, new persistent state, extra
  observers, scroll listeners, SVG path work, dual image layers, or a new interaction model. When an
  effect would need any of these, the simpler adjacent approved effect MUST be used or the effect
  omitted.
- **FR-009**: Eligibility, order, timing, and final state MUST be identical for Walday and Walplay
  and for English and Spanish. Motion behavior MUST NOT branch on product identifier.

### 5.2 Complexity and effect budget

- **FR-010**: The feature MUST use no more than four distinct effect types: section entrance
  (inherited from 015), item fade/translate, scale, and hover lift.
- **FR-011**: Section-level entrance MUST come from spec 015: opacity, `24 px` vertical offset, and
  `0.98 → 1` scale. Spec 016 MUST NOT introduce a second section-level entrance, a second section
  boundary, or a second section fade for a section already wrapped by a 015 boundary.
- **FR-012**: Product item choreography MUST animate opacity and vertical translation only. Per-item
  scale MUST NOT be used.
- **FR-013**: Stagger MUST use one `50 ms` step, MUST be capped at four items, MUST NOT exceed
  `200 ms` total spread, and all additional items MUST join the final batch.
- **FR-014**: Per-word, per-letter, per-line, and per-paragraph motion MUST NOT be used.
- **FR-015**: Page transitions, view transitions, scroll-linked animation, parallax, blur, filters,
  3D, background animation, and continuous requestAnimationFrame loops MUST NOT be used.
- **FR-016**: Only opacity and transform may animate. Width, height, margin, padding, top, left, grid
  geometry, and any other layout-affecting property MUST NOT animate.
- **FR-017**: When an effect is uncertain, the smaller effect or no effect MUST be chosen.

### 5.3 Region choreography

- **FR-018**: The product hero MUST use one mount-time sequence of at most four stagger groups
  covering title, description/metadata, actions, and portrait. The portrait MUST use fade/scale only
  and MUST NOT translate vertically. The sequence MUST run once per fresh top-of-page load and MUST
  be suppressed for a section hash, reduced motion, no-JavaScript/prerendered output, print, and
  history restore. It MUST adapt to available actions without empty stagger steps.
- **FR-019**: Overview and section headings MUST use the reveal inherited from spec 015. Spec 016
  MUST NOT add a product-specific variant, wrapper, or second reveal to them.
- **FR-020**: The gallery grid MUST use exactly one section visibility trigger and a capped item
  fade/translate stagger of at most four items. It MUST have no idle motion and no per-item observer.
  Hover lift is permitted only under `(hover: hover)` and `(pointer: fine)`.
- **FR-021**: The architecture diagram MUST use node fade/translate staggered up to four nodes,
  orchestrated from the existing 015 Technical section visibility. It MUST NOT add a connector draw,
  SVG restructuring, per-edge animation, a second observer, or a second section fade.
- **FR-022**: Features and Process MUST use item fade/translate staggered up to four items,
  orchestrated from their existing 015 section visibility. They MUST NOT add per-line motion, a
  second observer, or a second section fade.
- **FR-023**: Project Links and Sibling Navigation MUST receive no new motion from spec 016. Their
  static hover/focus styling and their 015 section-level entrance MUST remain unchanged.

### 5.4 Gallery lightbox

- **FR-024**: The lightbox viewer content MUST fade simply on open and close. A translate of at most
  `8 px` MAY be used only if it uses an approved, documented token; the default recipe uses opacity
  only. Dual-layer crossfade, full directional slide, and backdrop animation MUST NOT be used.
- **FR-025**: On image change, a simple fade-through MAY be used, with or without a translate of at
  most `8 px`. A full directional slide MUST NOT be used.
- **FR-026**: The feature MUST preserve the native `<dialog>`, modal focus containment, Escape
  behavior, focus return to the exact opener, Left/Right navigation, disabled boundaries, visible
  and announced position, background scroll lock and restore, fit and width-scroll-zoom
  presentations, and zoom reset behavior.
- **FR-027**: Lightbox motion MUST NOT delay opening or closing, block interaction, replace native
  focus behavior, or require custom focus or Escape handling.
- **FR-028**: Lightbox motion MUST respect reduced motion and print; the final state MUST be
  immediate when motion is removed.

### 5.5 Once-only behavior, navigation, and locale

- **FR-029**: Entrance motion MUST be once-only per page visit. There MUST be no replay, no inverse
  animation, and no reset on scroll return, re-render, locale change, conditional-section change, or
  history restore.
- **FR-030**: A hash destination MUST be visible and usable immediately, without waiting for a
  visibility event or animation completion. The hero sequence MUST be suppressed for a hash
  destination.
- **FR-031**: The existing anchor-navigation and focus-transfer owner MUST remain the single owner of
  hash scrolling and focus behavior. The motion system MUST NOT scroll, focus, delay navigation, or
  add a timeout.
- **FR-032**: English and Spanish MUST have the same eligibility, order, timing, and final state.
  Locale switching MUST NOT hide, reset, re-arm, or replay a region.
- **FR-033**: Conditional or absent sections MUST NOT create a motion wrapper, placeholder, or
  reserved space, and adjacent order MUST be unchanged.

### 5.6 Accessibility, reduced motion, no-JavaScript, and print

- **FR-034**: `prefers-reduced-motion: reduce` MUST remove stagger, scale, translation, and entrance
  transitions; content MUST appear immediately in its final state. A preference change after load
  MUST immediately complete any pending entrance.
- **FR-035**: Prerendered and no-JavaScript output MUST remain fully visible. The server output MUST
  NOT contain hidden opacity, translation, visibility, or display styles for motion.
- **FR-036**: Print output MUST be fully visible, with no motion state hiding, clipping, or offsetting
  content.
- **FR-037**: Motion MUST NOT move focus, remove focusable elements, hide focus indicators, or make
  focus invisible. Reading order, landmark structure, heading order, accessible names, and the
  accessibility tree MUST be unchanged.
- **FR-038**: Hover and focus states MUST NOT be the only way to perceive information. Focus
  indicators and existing target sizes MUST be preserved, and the motion MUST NOT introduce new
  critical or serious accessibility violations.

### 5.7 Tokens and documentation

- **FR-039**: The feature MUST reuse the spec 015 tokens by default: `motion.reveal-duration`
  (`500 ms`), `motion.reveal-offset` (`24 px`), `motion.reveal-threshold` (`20%`),
  `motion.reveal-scale-start` (`0.98`), `motion.stagger-step` (`50 ms`),
  `motion.stagger-max-items` (`4`), `motion.stagger-max-spread` (`200 ms`), and `motion.hover-lift`
  (`4 px`), with `motion.easing-standard`.
- **FR-040**: A product-specific token is not required. Any new or changed duration, stagger step,
  scale, or distance MUST be documented in `docs/design/design-system.md` before implementation,
  justified explicitly, and enforced by a token contract test. Arbitrary values MUST NOT bypass the
  token system.
- **FR-041**: A token contract test MUST assert parity among the documentation, the semantic token
  definitions, and the typed constants used by the motion system.
- **FR-042**: `docs/product-overview.md`, the constitution, and unrelated design decisions MUST NOT
  be changed as a side effect of this feature.
- **FR-043**: A durable decision record MUST capture the product-specific motion choices and the
  rejected heavier alternatives: connector drawing, dual-layer crossfade, directional slides,
  backdrop animation, and custom lightbox focus logic.

### 5.8 Testing and validation

- **FR-044**: Existing accessibility, gallery, lightbox, architecture, responsive, prerender, and
  production-gating contract tests MUST remain green with zero new warnings or unhandled rejections.
- **FR-045**: Automated tests MUST cover lightbox open, close, image navigation, zoom-mode
  transitions, the exact-opener focus return, reduced motion, no-JavaScript visibility, print
  visibility, both products, and both locales.
- **FR-046**: Automated tests MUST verify the one-observer-per-section rule, the absence of nested or
  per-item observers, observer cleanup after reveal, and the absence of a second section fade or
  second boundary per product section.
- **FR-047**: Automated tests MUST cover the hero sequence and its suppression cases, gallery stagger
  caps, architecture node stagger, Features and Process stagger caps, and the absence of new motion
  on Links and Sibling Navigation.
- **FR-048**: Visual validation MUST cover `375`, `768`, `1024`, `1280`, and `1440 px`, in English
  and Spanish, on Walday and Walplay, and MUST confirm no unexpected overflow, clipping, or layout
  shift attributable to motion.
- **FR-049**: A production build measurement MUST report the gzip delta for the Walday and Walplay
  entries separately, splitting shared chunks from page-specific chunks.
- **FR-050**: No gzip budget may be claimed as approved. The measured values MUST be recorded and
  presented to the owner for acceptance before release.

### 5.9 Performance and dependency discipline

- **FR-051**: The feature MUST NOT animate large image bitmaps. Transforms MUST apply to wrappers or
  content, and image appearance MUST use content fades.
- **FR-052**: The feature MUST NOT create duplicate observers, unnecessary re-renders, or repeated
  animation work across duplicate renders, locale changes, or conditional-section changes.
- **FR-053**: The feature MUST NOT introduce layout shift, scroll jank, or a visible reflow at the
  reveal boundary.

## 6. Design Direction Required for Planning

### 6.1 Region choreography matrix

| Region | Trigger | Choreography | Effects | Exclusions |
| --- | --- | --- | --- | --- |
| Product hero | One mount-time sequence (fresh top load only) | Up to 4 groups: title; description/metadata; actions; portrait | Item fade/translate; fade/scale for portrait | No scroll arming; no replay on locale, history, or hash; suppressed for hash |
| Overview and section headings | 015 section trigger | Inherited reveal only | Section entrance (015) | No product-specific variant or second fade |
| Gallery grid | One section trigger | Up to 4 item batches | Item fade/translate; hover lift | No idle motion; no per-item observer |
| Gallery lightbox | Native dialog open/close; optional image change | Content fade; optional fade-through | Simple fade | No dual layer, slide, backdrop animation, custom focus |
| Architecture diagram | Existing 015 Technical visibility | Up to 4 node batches | Item fade/translate | No connector draw, SVG restructure, per-edge, second observer |
| Features | Existing 015 visibility | Up to 4 item batches | Item fade/translate | No per-line motion; no second observer |
| Process | Existing 015 visibility | Up to 4 item batches | Item fade/translate | No per-line motion; no second observer |
| Project Links | 015 section trigger | Inherited reveal only | None added by 016 | No new motion; static hover/focus |
| Sibling Navigation | 015 section trigger | Inherited reveal only | None added by 016 | No new motion; static hover/focus |

### 6.2 Effect budget

| Effect | Allowed | Where | Token source |
| --- | --- | --- | --- |
| Section entrance | Yes, inherited | Overview, Technical, Features, Process, Links, Sibling Navigation via 015 | 015 tokens |
| Item fade/translate | Yes | Hero groups, gallery items, architecture nodes, Features and Process items | 015 tokens |
| Scale | Yes, restricted | Hero portrait only (`0.98 → 1`) | `motion.reveal-scale-start` |
| Hover lift | Yes, restricted | Gallery items only, pointer-only | `motion.hover-lift` |
| Crossfade | No | — | — |
| Connector draw | No | — | — |
| Directional slide | No | — | — |
| Backdrop animation | No | — | — |
| Page/view transition | No | — | — |
| Scroll-linked/parallax/blur/filter/3D | No | — | — |

### 6.3 Final visual contract

| Property | Initial (armed) | Final |
| --- | --- | --- |
| opacity | 0 | 1 |
| translateY | 24 px | 0 |
| scale | 0.98 (hero portrait only) | 1 |
| duration | 500 ms | — |
| easing | `cubic-bezier(0.2, 0, 0, 1)` | — |
| stagger step | 50 ms | — |
| stagger cap | 4 items | — |
| total stagger spread | at most 200 ms | — |
| hover lift | pointer-only, 4 px, transform only | — |
| lightbox | opacity fade; optional approved ≤8 px translate | — |
| layout geometry | unchanged | identical to non-animated layout |

Reduced motion, no-JavaScript, prerendered output, and print show the final state immediately, with no
initial hidden state.

### 6.4 Observer and boundary ownership

| Region | Section boundary owner | Observers | Item orchestration source |
| --- | --- | --- | --- |
| Product hero | 016 mount-time sequence | 0 visibility observers | Mount decision only |
| Overview | 015 | 015's one | None |
| Gallery grid | 016 | Exactly 1 | Gallery parent visibility |
| Technical / architecture | 015 | 015's one | 015 Technical parent visibility |
| Features | 015 | 015's one | 015 Features parent visibility |
| Process | 015 | 015's one | 015 Process parent visibility |
| Links | 015 | 015's one | None |
| Sibling navigation | 015 | 015's one | None |

No region may have more than one section boundary, more than one visibility trigger, or a nested
observer. Item motion never owns a visibility trigger.

## 7. Success Criteria *(mandatory)*

### 7.1 Measurable Outcomes

- **SC-001**: The product hero runs exactly once per fresh top-of-page load, in both products and
  both locales, with no more than four stagger groups and a fade/scale-only portrait; it does not run
  on a hash load or history restore, and creates no empty stagger step.
- **SC-002**: 100% of gallery grid items are visible after reveal; the stagger never exceeds four
  items or 200 ms total spread, all additional items join the final batch, and no idle motion is
  observed.
- **SC-003**: The lightbox viewer content fades on open and close with zero dual-layer crossfade,
  zero directional slide, zero backdrop animation, and no more than one optional approved fade-through
  per image change.
- **SC-004**: 100% of preserved lightbox behavior remains intact for both products and both locales:
  native dialog, focus containment, exact-opener focus return, Escape, Left/Right navigation,
  disabled boundaries, position announcement, background scroll lock/restore, fit and
  width-scroll-zoom presentations, and zoom reset; zero regressions are observed.
- **SC-005**: Architecture nodes reveal in a stagger of at most four nodes and at most 200 ms in both
  products; zero connector drawing, SVG restructuring, per-edge animation, second observer, or second
  section fade is observed; Walday's four nodes and Walplay's five nodes, their relationships, and the
  accessible text equivalent are unchanged.
- **SC-006**: Features and Process items reveal in a stagger of at most four items and at most 200 ms
  in both products; zero per-line motion, extra observer, or second section fade is observed, and
  content order and headings are unchanged.
- **SC-007**: Project Links and Sibling Navigation receive zero new motion from spec 016; their
  static hover/focus styling and 015 section-level entrance are unchanged in both locales.
- **SC-008**: Zero replays or inverse animations are observed after scrolling away and returning,
  switching locale, changing conditional sections, re-rendering, or using back/forward.
- **SC-009**: 100% of hash destinations on both product pages are visible at first usable paint, with
  zero waiting for a visibility event, zero entrance animation on the destination, and the hero
  sequence suppressed.
- **SC-010**: Only opacity and transform animate; measured layout shift attributable to motion is
  zero, and the final geometry matches the non-animated baseline on both products.
- **SC-011**: With reduced motion active, 100% of product content is visible immediately with zero
  stagger, scale, translation, or transition duration; a preference change after load leaves zero
  hidden or offset content; the lightbox is immediate.
- **SC-012**: With JavaScript disabled or hydration failed, 100% of prerendered content on both
  product pages is visible and readable; the initial HTML contains no hidden motion styles.
- **SC-013**: In print, 100% of sections on both product pages are fully visible, with zero clipped,
  offset, or hidden content.
- **SC-014**: The four product-page and locale combinations show identical eligibility, order,
  timing, and final state; locale switching causes zero reveals, re-arms, or hidden states.
- **SC-015**: Across `375`, `768`, `1024`, `1280`, and `1440 px`, for both products and both locales,
  every combination shows no unexpected horizontal overflow, clipping, or layout shift attributable
  to motion.
- **SC-016**: Focus order, focus visibility, reading order, headings, landmarks, accessible names,
  and target sizes are unchanged; automated accessibility checks report zero new critical or serious
  violations on both product pages, including the open lightbox.
- **SC-017**: Hover lift applies only on hover-capable fine-pointer devices; touch devices show no
  sticky lift, and all information remains available without hover or focus.
- **SC-018**: Each product region has at most one visibility trigger and at most one section boundary;
  zero nested observers, zero per-item observers, zero second section fades, and zero active reveal
  observations after all regions reveal.
- **SC-019**: A static and behavioral review confirms zero page transitions, view transitions,
  scroll-linked animation, parallax, blur/filter entrances, 3D, or continuous animation loops; no
  effect needs new DOM structure, extra state, extra observers, scroll listeners, SVG path work, dual
  image layers, or a new interaction model.
- **SC-020**: Token contract tests pass with 100% parity among `design-system.md`, the semantic token
  definitions, and the typed motion constants; zero arbitrary durations, offsets, scales, stagger
  values, or easings are introduced, and any product-specific token has prior documentation and
  explicit justification.
- **SC-021**: Product content, section order, routes, metadata, landmarks, heading hierarchy, reading
  order, gallery fallbacks, aspect ratios, loading, `srcSet`, `sizes`, architecture semantics, and
  accessible text equivalents are unchanged; a content and structure diff shows zero changes.
- **SC-022**: The existing accessibility, gallery, lightbox, architecture, responsive, prerender, and
  production-gating test suites remain green with zero new warnings or unhandled rejections; the new
  coverage for lightbox, navigation, zoom transition, focus return, reduced motion, no-JS, print,
  both products, and both locales passes.
- **SC-023**: Production measurement reports the gzip delta for the Walday and Walplay entries with
  shared and page-specific chunks separated; no budget is claimed as approved; the measured values
  are recorded and presented to the owner.
- **SC-024**: Large image bitmaps are not animated; transforms apply to wrappers or content and image
  appearance uses content fades; zero scroll jank or reflow is observed at reveal boundaries.

## 8. Key Entities

- **Product Motion Region**: One in-scope product page area (hero, gallery grid, lightbox,
  architecture, features, process, links, sibling navigation) with its approved trigger and
  choreography.
- **Motion Effect**: One approved visual behavior: section entrance (inherited), item fade/translate,
  scale (hero portrait only), or hover lift.
- **Choreography Recipe**: A content-shaped plan for a region: mount-time sequence, section-only
  reveal, capped item stagger, or static-only.
- **Reveal Ownership**: The assignment of the single visibility trigger or mount-time decision and
  the single section boundary for each region.
- **Motion Token Set**: The 015 semantic values reused by spec 016, documented and enforced by a
  token contract test.
- **Preserved Lightbox Contract**: The existing native dialog behavior that motion must not weaken:
  focus containment, exact-opener return, Escape, navigation, boundaries, announcement, scrolling,
  and zoom.
- **Bundle Measurement Record**: The reported gzip delta per product entry, separated into shared and
  page-specific chunks, awaiting owner acceptance.

## 9. Dependencies and Assumptions

### 9.1 Dependencies

- Spec 015's shared motion contract, token set, section-level reveal, and one-observer rule.
- The existing approved animation runtime and product page composition.
- The existing gallery, lightbox, architecture, navigation, locale, prerender, print, reduced-motion,
  and testing infrastructure.
- The existing product content records and section order for Walday and Walplay in both locales.

### 9.2 Assumptions

- Spec 015 is implemented and stable before spec 016 begins; spec 016 does not backfill 015.
- The owner requested product-specific polish for exactly the listed regions; adding regions is out
  of scope.
- The product hero is a mount-time exception, like the Home hero, and inherits the same suppression
  rules for hash, reduced motion, no-JavaScript, print, and history restore.
- The gallery grid receives one section trigger because spec 015 deliberately excluded it.
- Overview, Technical, Features, Process, Links, and Sibling Navigation keep their 015 section-level
  entrance; spec 016 adds item motion only inside eligible regions and never a second section fade.
- Item motion may layer inside an existing 015 boundary; the 015 boundary remains the single
  section-level fade owner, and item motion owns no visibility trigger.
- Scale is used only on the hero portrait. The lightbox default is fade only, so no product-specific
  scale token is introduced.
- The lightbox default uses opacity only and therefore needs no new distance token. Any optional
  `8 px` translate requires a documented, justified token before implementation.
- Reusing the 015 token set is sufficient; no product-specific token is required by default.
- No numeric gzip budget is approved in advance; measurement precedes the owner decision.
- Existing content, section order, routes, metadata, and page architecture are fixed and are not
  changed by this feature.
