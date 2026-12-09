# Feature Specification: Shared Motion System and Home Visual Polish

**Feature Branch**: `feat/015-shared-motion-system`

**Created**: 2026-12-09

**Status**: Draft — awaiting owner review

**Input**: User description: "Create a new feature specification for a Shared Motion System and Home Visual Polish. Spec 014 delivered the baseline one-time Home section reveal. This owner-approved enhancement adds a shared, page-agnostic motion contract, refined Home content-level choreography, and section-level reveal adoption on product pages without product-specific motion."

## Clarifications and Decision Record

No blocking clarification remains. The following owner-authorized defaults are recorded and bound by
the requirements; they are not open questions:

- **Initial scale**: `0.98` → `1` for the base entrance.
- **Stagger**: one step of `50 ms`, capped at `4` staggered items and a hard total spread of `200 ms`;
  extra items join the final batch.
- **Retained 014 values**: `500 ms` duration, `24 px` vertical offset, `20%` visibility threshold, and
  `motion.easing-standard` (`cubic-bezier(0.2, 0, 0, 1)`).
- **Hover lift**: `4 px` upward transform, pointer-only (`hover: hover` and `pointer: fine`), reusing
  the standard easing and the existing fast duration.
- **Eligible product sections**: Overview, Features, Technical, Process, Project Links, and Sibling
  Navigation. Product Hero and Gallery are excluded from this specification and belong to spec 016.
- **Bundle budget**: none is approved in advance. The feature must measure and report the gzip delta;
  the owner decides acceptance after measurement.

This feature explicitly supersedes named requirements and values from spec 014, as recorded in §1.4.
It does not modify spec 014's completed tasks or rewrite its history.

## 1. Purpose and Scope

### 1.1 What this feature is

A **presentation-only motion enhancement** with two parts:

1. A shared, page-agnostic reveal and motion contract that any eligible page section can consume
   without owning Home-specific logic or duplicating it.
2. Refined Home visual polish built on that contract: a coherent, restrained entrance vocabulary with
   content-shaped choreography, replacing the single uniform section fade of spec 014.

Motion is polish, not content. Every page must remain fully readable, navigable, and operable when
motion is absent, unsupported, skipped, reduced, or disabled.

### 1.2 What this feature delivers

1. One shared motion contract consumed by Home and by eligible product sections.
2. One base entrance effect: opacity, vertical offset, and a subtle scale.
3. At most four effect types across the feature: entrance, scale, crossfade, hover lift. This feature
   uses entrance, subtle scale, and hover lift; crossfade is not used because it would require new
   state.
4. Home content-level choreography for Hero, Skills, About, Experience, Ecosystem, Video
   Introductions, Life Outside Code, and Contact.
5. Section-level reveal adoption on eligible product sections, with no product-specific motion.
6. One-time behavior, no replay, no inverse animation, no hidden destination content, and no layout
   shift.
7. Full reduced-motion, no-JavaScript, prerendered, and print safety.
8. English/Spanish parity in eligibility, order, timing, and final state.
9. New and revised semantic motion tokens documented before implementation and verified by contract
   tests.
10. A durable decision record covering the chosen system and the rejected heavier alternatives.

### 1.3 What this feature does not deliver

- Product-specific polish: product hero, gallery, lightbox, architecture connector drawing, feature
  interactions, process visualization, or link-card motion. Those belong to spec 016.
- New content, copy, sections, routes, metadata, page architecture, or section order.
- A new animation library or any new runtime dependency. Spec 014's approved library is reused.
- Page transitions, view transitions, scroll-linked animation, parallax, blur, filters, 3D, or
  continuous animation loops.
- Animation of the header, footer, navigation overlays, skip link, scroll-to-top control, video
  player, poster, or language selector.
- A backend, CMS, authentication, analytics, tracking, autoplay, carousel, video, or audio behavior.
- Changes to spec 014's completed task history.

### 1.4 Supersession of spec 014

This specification is a new owner-approved enhancement, not a bug fix. The following 014 requirements
and values are superseded **in this feature's documents only**. Spec 014's tasks remain completed and
unmodified; the implementation of this feature must follow this specification where the two differ.

| Spec 014 item | Previous rule | Status under spec 015 | New authority |
| --- | --- | --- | --- |
| FR-001 | Reveal applies only to the Home page | Superseded | FR-001, FR-034: shared contract with product section adoption |
| FR-003 | Hero must not use an entrance | Superseded | FR-023, FR-024: Hero choreography with portrait fade/scale |
| FR-013 | The reveal must not include scaling | Superseded | FR-014: subtle `0.98` → `1` scale |
| FR-017 | No section-specific visual variants | Superseded | FR-023–FR-031: content-shaped choreography within one vocabulary |
| FR-019 / FR-020 | Section container is the unit; one cohesive entrance by default | Partially superseded | Section trigger retained; parent-orchestrated item stagger permitted (FR-007, FR-016, FR-017) |
| FR-021 | Stagger must not be enabled | Superseded | FR-016, FR-017: capped, parent-orchestrated stagger |
| FR-059 and contract §9 | Motion must not be imported by product pages | Superseded for section-level reveal only | FR-001, FR-034–FR-037 |
| Contract §4 | No scaling and no stagger | Superseded | §6 visual contract and FR-014–FR-017 |
| Token set | Duration 500 ms, offset 24 px, threshold 20%, standard easing | Extended, not removed | FR-059–FR-061 add initial scale, stagger, and hover-lift tokens; retained values are confirmed |

Retained without change from 014: one-time behavior, no replay, no layout shift, reduced-motion
safety, no-JS/prerender visibility, print visibility, hash/destination protection, one observer per
section, observer cleanup, focus preservation, and locale parity.

## 2. Baseline and Authoritative Sources

The specification was prepared after reviewing:

1. `.specify/memory/constitution.md` — token governance, accessibility, testing, dependency,
   architecture, documentation, and quality-gate rules.
2. `AGENTS.md` — branch, commit, design-fidelity, implementation, and validation rules.
3. `docs/product-overview.md` — approved Home sections, order, conditional content, and product-page
   scope.
4. `docs/design/design-reference.md` — verified reference observations, including the absence of
   reference animation.
5. `docs/design/design-system.md` §9 — existing motion tokens and the approved 014 reveal values.
6. `docs/design/component-inventory.md` — section and card boundaries reused by the motion system.
7. `docs/design/implementation-decisions.md` — responsive proposals, OI-01, OI-16, and Open Items.
8. `specs/014-home-section-reveal-animations/` — spec, plan, tasks, contract, and quickstart,
   including the owner-approved 500 ms / 24 px / 20% / standard-easing baseline.

Observed baseline relevant to this specification:

- Home and product sections share section primitives and stable section identifiers.
- Product pages already render Overview, Gallery, Features, Technical, Process, Links, and Sibling
  Navigation sections; Hero and Gallery have existing interactive and visual behavior owned by 016.
- The site is static and prerendered; the initial HTML contains the content.
- Anchor navigation and focus transfer are owned by one existing navigation mechanism.
- English and Spanish use the same components, section order, identifiers, and interaction model.
- Spec 014 introduced one-time section reveal behavior; this feature extends and refines it.

## 3. User Scenarios & Testing *(mandatory)*

### User Story 1 — Experience polished, coherent Home choreography (Priority: P1)

A visitor scrolling the Home page sees the Hero and each content section arrive with a restrained,
consistent motion language. The choreography follows the content shape: a short Hero sequence, card
groups that settle in together, and paired copy/image reveals. Nothing feels busy, delayed, or
decorative for its own sake.

**Why this priority**: This is the primary visual value of the feature. If the result is not coherent,
subtle, and content-first, the enhancement has failed regardless of implementation quality.

**Independent Test**: Load Home in English at the top, review the Hero sequence, scroll through every
eligible section, and confirm each section's choreography matches §6, stays within the complexity
budget, and ends in the normal layout position.

**Acceptance Scenarios**:

1. **Given** a fresh Home load at the top with no hash, **When** the Hero appears, **Then** its
   heading, body, action group, and portrait settle in a short sequence of no more than four stagger
   groups, and the portrait uses fade/scale only.
2. **Given** a Home content section enters the viewport, **When** it crosses the visibility
   threshold, **Then** the section reveals once using the shared entrance and the choreography in §6.
3. **Given** a card group is eligible for stagger, **When** it reveals, **Then** no more than four
   items are staggered, the total stagger spread is at most 200 ms, and any extra items join the
   final batch.
4. **Given** the reveal has completed, **When** the layout is inspected, **Then** the final geometry
   matches the non-animated layout exactly and no residual offset remains.

---

### User Story 2 — Never lose content, replay motion, or wait to use a destination (Priority: P1)

A visitor who scrolls away and back, opens a section hash, refreshes at a section, uses back/forward,
or switches language never sees content disappear, never waits for motion before reading, and never
sees the same entrance replay during the visit.

**Why this priority**: A hidden or replayed section is a functional and trust failure, not a visual
preference.

**Independent Test**: Reveal every section, scroll away and back, load and refresh each Home hash,
arrive from a product page at `/#section`, use back/forward, and switch locale; assert immediate
visibility and no replay.

**Acceptance Scenarios**:

1. **Given** a section has revealed, **When** the visitor scrolls away and returns, **Then** it stays
   visible and does not animate again.
2. **Given** the visitor opens a Home URL with a section hash, **When** the page paints, **Then** the
   destination is visible immediately with no entrance animation and no wait for a visibility event.
3. **Given** the visitor uses back or forward, **When** the document is restored, **Then** previously
   revealed content is not hidden or replayed.
4. **Given** the visitor changes between English and Spanish, **When** localized text replaces the
   previous text, **Then** reveal state, order, and final layout are preserved and nothing replays.

---

### User Story 3 — Use every page with reduced motion, no JavaScript, or assistive technology (Priority: P1)

A motion-sensitive, keyboard, screen-reader, low-powered-device, or no-JavaScript visitor can read and
operate Home and product pages without entrance motion, hidden content, focus changes, or new
accessibility barriers.

**Why this priority**: Accessibility and graceful degradation are mandatory and outweigh visual
polish.

**Independent Test**: Render Home and product pages with reduced motion, with JavaScript unavailable,
and with print media; inspect focus, reading order, landmarks, target sizes, and automated
accessibility results.

**Acceptance Scenarios**:

1. **Given** the visitor prefers reduced motion, **When** any page loads or a section enters the
   viewport, **Then** all content is immediately visible with no stagger, scale, translation, or
   entrance transition.
2. **Given** JavaScript is disabled, blocked, or fails during hydration, **When** a prerendered page
   is viewed, **Then** all content remains visible and readable with no animation dependency.
3. **Given** the page is printed, **When** print styles apply, **Then** all sections are fully visible
   and no section is clipped, offset, or hidden by motion state.
4. **Given** a keyboard or screen-reader visitor navigates, **When** sections reveal, **Then** reading
   order, focus order, focus visibility, headings, landmarks, and target sizes are unchanged.
5. **Given** automated accessibility checks run on Home and product pages, **When** the motion system
   is present, **Then** no new critical or serious violation is introduced.

---

### User Story 4 — See consistent section-level motion on product pages (Priority: P2)

A visitor moving from Home to Walday or Walplay sees the same restrained section entrance on eligible
product sections. Product-specific content behavior remains exactly as it was, and no product page
invents its own motion language.

**Why this priority**: Shared motion coherence is the point of the feature; product pages must consume
the contract rather than copy Home behavior.

**Independent Test**: Load Walday and Walplay in English and Spanish, reveal every eligible product
section, and confirm section-level entrances, preserved interactive behavior, and no product-id
branching.

**Acceptance Scenarios**:

1. **Given** an eligible product section is below the viewport, **When** it enters at the threshold,
   **Then** it reveals once with the shared section-level entrance and no item-level choreography.
2. **Given** the product page hero and gallery, **When** the page loads and is used, **Then** this
   feature adds no motion to them.
3. **Given** Walday or Walplay in either locale, **When** eligible sections reveal, **Then**
   eligibility, order, timing, and final state are identical and not selected by product identifier.

---

### User Story 5 — Keep the experience fast, stable, and visually calm (Priority: P2)

A visitor on mobile or a lower-powered device gets a smooth, short experience that does not shift
layout, does not create excess observers, does not load motion code on pages that do not use it, and
does not make the interface feel busy.

**Why this priority**: The site is content-focused; performance and restraint are part of the design.

**Independent Test**: Measure observer behavior, layout stability, and production gzip deltas for Home
and product entries, separating shared from page-specific chunks.

**Acceptance Scenarios**:

1. **Given** any eligible section, **When** it reveals, **Then** only opacity and transform change and
   no layout shift is attributable to the motion system.
2. **Given** all sections have revealed, **When** observer state is inspected, **Then** no reveal
   observation remains attached and no scroll, resize, or orientation listener was added for motion.
3. **Given** the production build, **When** Home and product entries are measured, **Then** the gzip
   delta is reported with shared and page-specific chunks separated and no unapproved budget is
   claimed.

## 4. Edge Cases

- **Hero on a fresh top-of-page load**: the Hero sequence runs once; it must not be re-armed or
  replayed by locale changes, hydration retries, or re-renders.
- **Hero on a hash destination**: when a Home URL contains a section hash, the Hero does not run an
  entrance; the page and destination are immediately usable.
- **Hero on back/forward restore**: no replay.
- **Hero with no GitHub link**: the Hero sequence adapts to the available action groups without
  creating empty stagger steps.
- **Section already in the initial viewport**: no scroll-triggered arming and no hidden first frame;
  the Hero is the only approved mount-time exception.
- **Direct hash load and refresh at a section**: the destination is visible on the first usable
  paint.
- **Cross-page `/#section` arrival**: the destination section is visible immediately; focus transfer
  follows the existing navigation behavior.
- **In-page hash change to an unrevealed section**: the destination bypasses any hidden state.
- **Back/forward cache restore**: previously revealed sections stay visible.
- **Locale switching**: text is replaced in place; no reveal resets, replays, or hides.
- **Conditional Video Introductions**: present or absent, no placeholder, wrapper, or reserved space
  is introduced for motion.
- **Conditional Life Outside Code**: present or absent, adjacent order and reveal behavior are
  unchanged.
- **Reduced motion becomes active after load**: any pending entrance completes immediately to the
  final visible state.
- **Reduced motion is active for the Hero**: no Hero sequence runs.
- **JavaScript unavailable or hydration failure**: the prerendered content is visible.
- **Print**: all content is visible with no transform or opacity side effects.
- **Rapid scroll or entering and leaving before completion**: the section still ends visible at its
  final position.
- **Threshold boundary**: no flicker or hidden/visible toggling.
- **Very short or very tall viewport**: the 20% threshold remains reliable.
- **Development duplicate effects or duplicate renders**: no duplicate observers, duplicate sequences,
  or replays.
- **Card group larger than four items**: extra items join the final batch rather than extending the
  stagger spread.
- **Touch device**: hover lift does not stick or replay; no information depends on hover.
- **Focus on a revealing element**: focus is not moved, hidden, or made invisible by the entrance.
- **Product gallery, lightbox, or architecture diagram in view**: this feature does not observe,
  animate, or alter them.
- **Product page with an absent optional section**: adjacent eligible sections keep their order.
- **Observer leak**: after reveal, a section is not observed again.
- **Multiple tabs**: each page visit has independent one-time state; no cross-tab storage is added.

## 5. Requirements *(mandatory)*

### 5.1 Shared motion contract

- **FR-001**: The feature MUST provide one page-agnostic reveal and motion contract consumed by Home
  and by eligible product sections.
- **FR-002**: The contract MUST define eligibility, the visibility trigger, once-only state,
  reduced-motion behavior, no-JavaScript and print behavior, final-state guarantees, and the approved
  choreography recipe interface.
- **FR-003**: Home MUST NOT own product-specific motion logic, and product pages MUST NOT copy or
  reimplement Home reveal logic.
- **FR-004**: Eligibility MUST be determined by a semantic section role or approved eligibility
  configuration, never by branching on a product identifier.
- **FR-005**: An effect MUST NOT require new semantic DOM structure, new persistent state, additional
  observers, scroll listeners, SVG path work, or a new interaction model. When an effect would need
  any of these, the simpler adjacent approved effect MUST be used or the effect omitted.
- **FR-006**: The feature MUST preserve section order, content, landmarks, heading hierarchy, reading
  order, focus order, navigation, locale behavior, and existing interactive components.
- **FR-007**: Each eligible section MUST have at most one visibility trigger. Item stagger MUST be
  orchestrated by the section parent, not by per-item visibility observers.
- **FR-008**: The feature MUST NOT create nested observers or one observer per card, item, word, line,
  or paragraph.
- **FR-009**: A section's reveal observation MUST be released after its first reveal; after all
  eligible sections reveal, no reveal observation remains active.
- **FR-010**: Entrance motion MUST be once-only per page visit: no replay, no inverse animation, and
  no reset on scroll return, re-render, locale change, or conditional-section change.
- **FR-011**: No scroll-triggered hidden state may be applied at mount to a section already in the
  viewport. The Hero is the single approved mount-time entrance exception; it MUST be suppressed for
  a section hash, reduced motion, no-JavaScript/prerendered output, print, and history restore.
- **FR-012**: Motion MUST NOT animate width, height, margin, padding, top, left, grid geometry, or any
  other layout-affecting property. Only opacity and transform may animate.

### 5.2 Motion vocabulary and complexity budget

- **FR-013**: The feature MUST use no more than four effect types: entrance, scale, crossfade, and
  hover lift. This feature uses entrance, subtle scale, and hover lift; crossfade MUST NOT be used
  unless it requires no new state.
- **FR-014**: The base entrance MUST animate opacity from 0 to 1, translateY from 24 px to 0, and
  scale from 0.98 to 1, over 500 ms with `motion.easing-standard`.
- **FR-015**: A fade/scale variant MAY be used only where specified (Hero portrait, paired photo or
  image), animating opacity and scale without vertical translation.
- **FR-016**: Stagger MUST use one 50 ms step. The total stagger spread MUST NOT exceed 200 ms.
- **FR-017**: Stagger MUST be capped at four items. Any additional items MUST join the final batch
  without extending the spread.
- **FR-018**: Per-word, per-letter, per-line, and per-paragraph motion MUST NOT be used.
- **FR-019**: Page transitions, view transitions, scroll-linked animation, parallax, blur, filters,
  3D, and continuous requestAnimationFrame loops MUST NOT be used.
- **FR-020**: Hover lift MUST animate transform only, MUST NOT exceed 4 px, MUST be pointer-only
  (`hover: hover` and `pointer: fine`), MUST reuse the standard easing and existing fast duration,
  and MUST NOT be the only way to perceive any information.
- **FR-021**: All motion values MUST come from semantic tokens. Arbitrary durations, offsets, scales,
  stagger values, or easings MUST NOT bypass the token system.
- **FR-022**: When an effect is uncertain, the smaller effect or no effect MUST be chosen.

### 5.3 Home choreography

- **FR-023**: The Hero MUST use a short sequence of at most four stagger groups covering the title,
  body copy, action group (primary and secondary actions plus the GitHub link when present), and
  portrait.
- **FR-024**: The Hero portrait MUST use fade/scale only and MUST NOT translate vertically.
- **FR-025**: Skills and Capabilities MUST reveal as a section, stagger at most four card items, and
  apply hover lift to cards.
- **FR-026**: About Me MUST use a coordinated two-part reveal of copy and photograph.
- **FR-027**: Professional Experience MUST stagger employer cards within the four-item and 200 ms
  limits. The existing disclosure/accordion behavior MUST remain untouched and MUST NOT be animated
  by this feature.
- **FR-028**: The Wal Ecosystem MUST stagger its two product cards and apply hover lift to cards.
- **FR-029**: Video Introductions MUST use a section-level reveal only. The player, poster, and
  language selector MUST NOT be animated, observed, or otherwise altered.
- **FR-030**: Life Outside Code MUST use a coordinated two-part reveal of copy and image.
- **FR-031**: Contact MUST use a short stagger of two to three action items.
- **FR-032**: The header, footer, skip link, and scroll-to-top control MUST NOT be animated. Navigation
  overlays MUST NOT be animated by this feature.
- **FR-033**: The Home choreography in FR-023 through FR-031 MUST be identical in eligibility, order,
  timing, and final state in English and Spanish.

### 5.4 Product section-level adoption

- **FR-034**: Eligible product sections are Overview, Features, Technical, Process, Project Links,
  and Sibling Navigation.
- **FR-035**: Product adoption in this specification MUST be limited to one section-level entrance per
  eligible section; product item-level choreography, gallery motion, lightbox motion, and
  architecture drawing MUST NOT be added.
- **FR-036**: Product Hero and product Gallery MUST be excluded from this feature's motion and remain
  under spec 016 and existing behavior.
- **FR-037**: Product eligibility MUST be identical for Walday and Walplay and MUST NOT branch on
  product identifier.
- **FR-038**: Existing product interactions, including gallery, lightbox, disclosure, links, and
  sibling navigation, MUST preserve their current behavior, focus handling, and accessibility.
- **FR-039**: Product pages MUST consume the shared contract; they MUST NOT copy Home components,
  Home state, or Home-specific choreography.
- **FR-040**: Conditional or absent product sections MUST NOT create an animation wrapper,
  placeholder, or reserved space.

### 5.5 Navigation, refresh, history, and locale

- **FR-041**: A hash destination MUST be visible and usable immediately, without waiting for a
  visibility event or animation completion.
- **FR-042**: A hash destination MUST bypass any armed or hidden state and be marked visible.
- **FR-043**: Loading or refreshing a URL with a section hash MUST show the destination on the first
  usable paint.
- **FR-044**: Back and forward navigation MUST NOT hide or replay previously revealed content.
- **FR-045**: In-page hash changes MUST NOT leave the destination hidden while waiting for motion.
- **FR-046**: The existing anchor-navigation and focus-transfer owner MUST remain the single owner of
  hash scrolling and focus behavior. The motion system MUST NOT scroll, focus, delay navigation, or
  add a timeout.
- **FR-047**: The feature MUST NOT alter the URL hash, browser history, existing focus behavior, or
  locale navigation.
- **FR-048**: English and Spanish MUST have the same eligibility, order, timing, and final state.
  Locale switching MUST NOT hide, reset, or replay a section.
- **FR-049**: Conditional Video Introductions and Life Outside Code MUST keep their current rendering
  rules; present or absent, no motion wrapper, placeholder, or order change is introduced.

### 5.6 Accessibility, reduced motion, no-JavaScript, and print

- **FR-050**: `prefers-reduced-motion: reduce` MUST remove stagger, scale, translation, and entrance
  transitions; content MUST appear immediately in its final state.
- **FR-051**: A reduced-motion preference change after load MUST immediately complete any pending
  entrance; no content may remain hidden, transparent, or offset.
- **FR-052**: Prerendered and no-JavaScript output MUST remain fully visible. The server output MUST
  NOT contain hidden opacity, translation, visibility, or display styles for motion.
- **FR-053**: Print output MUST be fully visible, with no motion state hiding, clipping, or offsetting
  content.
- **FR-054**: Motion MUST NOT move focus, remove focusable elements, hide focus indicators, or make
  focus invisible.
- **FR-055**: Reading order, landmark structure, heading order, accessible names, and the
  accessibility tree MUST be unchanged by motion.
- **FR-056**: Hover and focus states MUST NOT be the only way to perceive information; all content
  MUST remain available without hover.
- **FR-057**: Focus indicators and existing target sizes MUST be preserved, including at least the
  existing minimum target size.
- **FR-058**: Motion MUST NOT alter normal contrast or make content unreadable during the transition.
  Automated accessibility checks MUST show no new critical or serious violations.

### 5.7 Tokens and documentation

- **FR-059**: Before implementation, `docs/design/design-system.md` MUST document the revised and new
  semantic motion tokens: `motion.reveal-duration` (500 ms, retained), `motion.reveal-offset` (24 px,
  retained), `motion.reveal-threshold` (20%, retained), `motion.reveal-scale-start` (0.98),
  `motion.stagger-step` (50 ms), `motion.stagger-max-items` (4), `motion.stagger-max-spread` (200 ms),
  and `motion.hover-lift` (4 px). `motion.easing-standard` MUST be reused.
- **FR-060**: The tokens MUST be exposed as semantic CSS custom properties and consumed by the motion
  system. Code constants, CSS values, and documentation MUST remain in sync.
- **FR-061**: Contract tests MUST parse the CSS tokens and documentation and assert equality with the
  typed constants used by the shared motion system.
- **FR-062**: A durable architecture decision record MUST record the shared motion system, the
  complexity budget, the chosen values, and the rejected heavier alternatives: parallax, scroll-linked
  motion, blur/filter entrances, 3D, and view transitions.
- **FR-063**: The relevant open item, including OI-01, MUST be updated to reflect the resolved motion
  values and the remaining limitations. Unrelated open decisions MUST NOT be changed.
- **FR-064**: The supersession recorded in §1.4 MUST appear in this specification's plan and decision
  record. Spec 014's completed tasks MUST NOT be edited.
- **FR-065**: `docs/product-overview.md`, the constitution, and unrelated design decisions MUST NOT be
  changed as a side effect of this feature.

### 5.8 Testing and validation

- **FR-066**: Existing accessibility, responsive, prerender, gallery, architecture, and
  production-gating contract tests MUST remain green.
- **FR-067**: Automated tests MUST cover Home per-section choreography, including Hero groups, card
  stagger caps, two-part reveals, hover-lift eligibility, and the exclusion of the header, footer,
  skip link, scroll-to-top, video player, poster, and language selector.
- **FR-068**: Automated tests MUST verify the one-observer-per-section rule, the absence of nested
  observers, and observer cleanup after reveal.
- **FR-069**: Automated tests MUST verify reduced motion, no-JavaScript/prerendered visibility, print
  visibility, hash destinations, refresh, back/forward, and locale switching.
- **FR-070**: Automated tests MUST verify product section-level adoption and the absence of product
  item-level choreography, gallery motion, lightbox motion, and architecture drawing.
- **FR-071**: Automated tests MUST verify that no product-identifier branching selects motion
  behavior.
- **FR-072**: Automated tests MUST verify token parity between documentation, CSS, and typed
  constants.
- **FR-073**: Visual validation MUST cover 375, 768, 1024, 1280, and 1440 px in English and Spanish,
  and MUST confirm no unexpected overflow, clipping, or layout shift.
- **FR-074**: A production build measurement MUST report the gzip delta for Home and product entries
  separately, splitting shared chunks from page-specific chunks.
- **FR-075**: No gzip budget may be claimed as approved. The measured values MUST be recorded and
  presented to the owner for acceptance before release.
- **FR-076**: A visual review MUST confirm the effect is subtle, coherent, and restrained on desktop
  and mobile, and that no effect exceeds the complexity budget.

### 5.9 Performance and dependency discipline

- **FR-077**: The feature MUST reuse spec 014's approved animation dependency and MUST NOT add a new
  animation library or other runtime dependency.
- **FR-078**: Pages that do not adopt the motion system MUST NOT load motion code or pay its runtime
  cost.
- **FR-079**: The feature MUST NOT create duplicate observers, unnecessary re-renders, or repeated
  animation work across duplicate renders, locale changes, or conditional-section changes.
- **FR-080**: The feature MUST NOT introduce layout shift, scroll jank, or a visible reflow at the
  reveal boundary.

## 6. Design Direction Required for Planning

### 6.1 Home choreography matrix

| Section | Trigger | Choreography | Effects | Exclusions |
| --- | --- | --- | --- | --- |
| Hero | Single mount-time exception (FR-011) | Up to 4 stagger groups: heading; body; action group; portrait | Entrance; fade/scale for portrait | No scroll arming; no replay on locale, history, or hash |
| Skills | One section trigger | Up to 4 card batches | Entrance; hover lift | No per-card observer |
| About | One section trigger | Two-part copy/photo reveal | Entrance; fade/scale for photo | No extra state |
| Experience | One section trigger | Employer cards in up to 4 batches | Entrance | Accordion/disclosure untouched |
| Ecosystem | One section trigger | Two product cards | Entrance; hover lift | No per-card observer |
| Video Introductions | One section trigger | Section-level only | Entrance | Player, poster, selector not animated |
| Life Outside Code | One section trigger | Two-part copy/image reveal | Entrance; fade/scale for image | No extra state |
| Contact | One section trigger | Two to three actions | Entrance | No per-item observer |
| Header, footer, skip link, scroll-to-top | None | None | None | Entirely excluded |

### 6.2 Product section eligibility matrix

| Product section | Section-level reveal | Content-level motion in 015 |
| --- | --- | --- |
| Overview | Yes | No |
| Features | Yes | No |
| Technical | Yes | No; architecture connector belongs to 016 |
| Process | Yes | No |
| Project Links | Yes | No |
| Sibling Navigation | Yes | No |
| Product Hero | No | Owned by 016 |
| Gallery / Lightbox | No | Owned by 016 |
| Header / Footer | No | Excluded |

### 6.3 Final visual contract

| Property | Initial | Final |
| --- | --- | --- |
| opacity | 0 | 1 |
| translateY | 24 px | 0 |
| scale | 0.98 | 1 |
| duration | 500 ms | — |
| easing | `cubic-bezier(0.2, 0, 0, 1)` | — |
| stagger step | 50 ms | — |
| stagger cap | 4 items | — |
| total stagger spread | at most 200 ms | — |
| hover lift | pointer-only, 4 px, transform only | — |
| layout geometry | unchanged | identical to non-animated layout |

Reduced motion, no-JavaScript, prerendered output, and print show the final state immediately, with no
initial hidden state.

## 7. Success Criteria *(mandatory)*

### 7.1 Measurable Outcomes

- **SC-001**: 100% of eligible Home sections (Skills, About, Experience, Ecosystem, Video when
  published, Life when published, Contact) reveal once after entering the viewport, in both English
  and Spanish, with zero hidden sections observed at any point after reveal.
- **SC-002**: The Hero sequence completes within its four-group limit and runs exactly once per fresh
  top-of-page load, in both locales; it does not run on a section-hash load or history restore.
- **SC-003**: Zero section replays are observed after scrolling away and returning, switching
  locale, changing conditional sections, or using back/forward.
- **SC-004**: With reduced motion active, 100% of Home and product section content is visible
  immediately, with zero stagger, scale, translation, or transition duration; a preference change
  after load leaves zero hidden or offset content.
- **SC-005**: With JavaScript disabled or a failed hydration, 100% of prerendered Home and product
  content is visible and readable; the initial HTML contains no hidden motion styles.
- **SC-006**: In print, 100% of sections are fully visible, with zero clipped, offset, or hidden
  content.
- **SC-007**: Every Home hash destination and every eligible product section loaded with a hash is
  visible at first usable paint, with zero waiting for a visibility event and zero entrance animation.
- **SC-008**: Refreshing at a section and restoring through back/forward show the destination and
  surrounding content visible, with zero replay.
- **SC-009**: English and Spanish pages show identical eligibility, section order, timing, and final
  state; locale switching causes zero reveals, re-arms, or hidden states.
- **SC-010**: Across 375, 768, 1024, 1280, and 1440 px in both locales, all 10 combinations show no
  unexpected horizontal overflow, clipping, or layout shift attributable to motion.
- **SC-011**: The shared contract enforces at most one visibility trigger per eligible section, zero
  nested observers, zero per-item observers, and zero active reveal observations after all sections
  reveal.
- **SC-012**: Stagger never exceeds four items or 200 ms total spread; all additional items join the
  final batch.
- **SC-013**: Only opacity and transform animate; measured layout shift attributable to the motion
  system is zero, and final geometry matches the non-animated baseline.
- **SC-014**: 100% of eligible product sections on Walday and Walplay, in both locales, receive exactly
  one section-level entrance and zero content-level choreography; Hero and Gallery receive zero motion
  from this feature.
- **SC-015**: No motion behavior is selected by product identifier; a static review and automated test
  find zero product-ID branches in motion eligibility.
- **SC-016**: Focus order, focus visibility, reading order, headings, landmarks, and target sizes are
  unchanged; automated accessibility checks report zero new critical or serious violations on Home
  and product pages.
- **SC-017**: Token contract tests pass with 100% parity among `design-system.md`, semantic CSS custom
  properties, and typed motion constants.
- **SC-018**: Production measurement reports the gzip delta for Home and product entries with shared
  and page-specific chunks separated; pages that do not adopt the system load zero additional motion
  bytes; the measured values are recorded and the owner approval decision is documented before
  release.
- **SC-019**: Hover lift applies only on hover-capable fine-pointer devices; touch devices show no
  sticky lift, and all information remains available without hover or focus.
- **SC-020**: A static and behavioral review confirms zero page transitions, view transitions,
  scroll-linked animation, parallax, blur/filter entrances, 3D, and continuous animation loops; no
  effect needs new DOM structure, extra state, extra observers, scroll listeners, SVG path work, or a
  new interaction model.
- **SC-021**: The existing accessibility, responsive, prerender, gallery, architecture, and
  production-gating test suites remain green with zero new warnings or unhandled rejections.

## 8. Key Entities

- **Motion Effect**: One approved visual behavior from the vocabulary: entrance, scale, crossfade, or
  hover lift. Each has eligibility, token values, and a final state.
- **Reveal Policy**: The rules that decide whether a section is armed, immediately visible, or
  excluded, based on eligibility, viewport position, hash destination, history restore, reduced
  motion, and output mode.
- **Choreography Recipe**: A content-shaped plan for a section: single entrance, two-part sequence, or
  capped item stagger. It references only approved effects and tokens.
- **Motion Token Set**: The semantic values documented in the design system and exposed as CSS custom
  properties, shared by code and contract tests.
- **Reveal State**: The observable state of a section boundary: armed, revealing, visible, or idle.
  State is presentation-only and cannot change content or navigation.
- **Adoption Manifest**: The approved mapping of page roles to eligible section roles, with no product
  identifier branching.

## 9. Dependencies and Assumptions

### 9.1 Dependencies

- Spec 014's approved animation runtime and one-time reveal baseline.
- Existing section primitives, stable section identifiers, and the shared Home/product composition.
- Existing anchor navigation and focus-transfer behavior.
- Existing locale provider, translation catalogues, and conditional-section resolution.
- Existing prerender, print, reduced-motion, and testing infrastructure.

### 9.2 Assumptions

- The owner explicitly requested Hero choreography; therefore the Hero is the single approved
  mount-time entrance exception, and all protection rules apply to every other section and to hash,
  refresh, and history destination states.
- The values in §Clarifications are approved defaults for this specification. Any change to them is a
  token change requiring documentation and owner approval before implementation.
- Hover lift is decorative and pointer-only; touch devices never depend on it.
- The eligible product section list in §6.2 is the approved section-level scope. Product Hero and
  Gallery remain with spec 016.
- Product section-level reveal uses a single section entrance and no item stagger.
- The 014 duration, offset, threshold, and easing remain appropriate; only the initial scale, stagger,
  and hover-lift values are new.
- The existing 20% threshold remains sufficient for all eligible sections and viewports.
- No numeric gzip budget is approved in advance; measurement precedes the owner decision.
- Crossfade is not used in this feature because it would require new state; it remains in the allowed
  vocabulary for a future approved use.
- Existing content, section order, routes, metadata, and page architecture are fixed and are not
  changed by this feature.
