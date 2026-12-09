# Feature Specification: Home Section Reveal Animations

**Feature Branch**: `feat/014-home-section-reveal-animations`

**Created**: 2026-12-09

**Status**: Draft — awaiting owner review

**Input**: User description: "Add subtle, accessible, one-time scroll-triggered entrance animations to
the Home page sections so transitions feel more fluid and polished, while preserving the approved
layout, content, conditional sections, language behavior, and anchor navigation. The Scroll to Top
button is a separate feature and is not part of this work."

## Clarifications

### Session 2026-12-09

- Q: Approve adding Motion for React (`motion`) as a new runtime dependency for the Home reveal
  animations? → A: Approved. Motion for React is the selected runtime dependency, gated by a
  measured Home gzip acceptance measurement; the native fallback stays documented.
- Q: Confirm the default visual values (500 ms duration, 24 px offset, 20% visibility threshold,
  existing standard easing) as approved values for the design system? → A: Approved as final values
  (2026-12-09): 500 ms, 24 px, 20%, and the existing standard easing, to be documented in
  `design-system.md`.

## 1. Purpose and Scope

### 1.1 What this feature is

A **presentation-only enhancement** for the Home page. When a content section enters the visitor's
viewport for the first time, the section content gently fades in while moving a small distance
upward into its normal layout position.

The effect is deliberately restrained. It must read as polish, not as a demonstration of animation.
The page must remain fully usable when the effect is absent, unsupported, skipped, or disabled.

### 1.2 What this feature delivers

1. One consistent entrance animation language for the Home content sections below the Hero.
2. A one-time reveal per section during the current page visit.
3. No replay when the visitor scrolls away and returns.
4. Immediate visibility for the Hero and for any section reached through an anchor or direct URL.
5. Full reduced-motion support: content appears immediately and without translation.
6. No dependency on animation completion to read, navigate, focus, or scroll the page.
7. No change to section order, content, layout, design tokens in production, conditional sections,
   routing, or localization.
8. A justified animation dependency decision and a measured bundle-impact report.

### 1.3 What this feature does not deliver

- The Scroll to Top button, which belongs to specification `013-scroll-to-top-button`.
- A page-load animation, a Hero entrance animation, or a full-page transition.
- Parallax, scroll-linked animation, continuous motion, looping effects, or auto-playing sequences.
- Redesign, recolor, re-spacing, content edits, section reordering, or new Home sections.
- Changes to product detail pages, the not-found page, the header, the mobile menu, the language
  selector, galleries, lightboxes, or the footer's information architecture.
- A router, a new navigation model, or a change to how anchors, hashes, history, or locale URLs work.
- GSAP, an additional animation library, or a general-purpose motion system for other pages.
- Analytics, tracking, or third-party measurement of animation behavior.

## 2. Repository Analysis and Baseline

This chapter records the repository evidence inspected before writing the requirements. It is
context and planning evidence; the enforceable requirements are in §5.

### 2.1 Authoritative sources reviewed

1. `.specify/memory/constitution.md` — accessibility, performance, dependency governance,
   internationalization, testing, architecture, design fidelity, and documentation rules.
2. `docs/product-overview.md` — Home scope, approved sections, and out-of-scope behavior.
3. `docs/design/design-system.md` — motion tokens and the rule that token changes are documented
   before implementation and remain provisional until approved.
4. `docs/design/implementation-decisions.md` — responsive proposals and open design items.
5. `specs/013-scroll-to-top-button/` — the separate and explicitly excluded Scroll to Top feature.
6. The existing Home, shared section, navigation, locale, prerender, and test implementations.

### 2.2 Observed current state (inspected 2026-12-09)

- **Stack**: React 19, TypeScript 5.x, Vite 8, Tailwind CSS v4, Node.js 26 LTS. There is no client
  router and no single-page application fallback; the site is a static multi-page build.
- **Home composition**: `src/pages/home/ui/HomePageLayout.tsx` owns the approved Home order and
  composes `HeroSection`, `SkillsSection`, `AboutSection`, `ExperienceSection`, `EcosystemSection`,
  the conditional `VideoIntroductionsSection`, the conditional `LifeOutsideCodeSection`,
  `ContactSection`, and the shared `SiteFooter`.
- **Shared section boundary**: every Home content section uses `src/shared/ui/SectionShell.tsx`,
  which owns the stable fragment `id`, the `aria-labelledby` association, the section surface, the
  optional diagonal top boundary, the shared vertical padding, and the inner `Container`. The
  Hero uses the same shell with `id="top"`. The footer is a separate `<footer id="footer">`
  landmark rendered by `SiteFooter` and does not use `SectionShell`.
- **Section IDs and order**: `top`, `skills`, `about`, `experience`, `ecosystem`, conditional
  `video`, conditional `life`, `contact`, `footer`. Header and footer are landmarks, not fragment
  destinations. `video` and `life` have no navigation entry or fragment target.
- **Anchor navigation**: `src/features/site-navigation/model/useAnchorFocus.ts` keeps `href="#…"`
  and `/#…` links as real links, scrolls a fresh document to the incoming hash before paint, and
  moves focus to the destination heading on click or `hashchange`. The same mechanism is used on
  Home and when arriving from a product detail page. No timeout-based scroll correction exists and
  none may be added.
- **Language behavior**: `LocaleProvider` and the shared catalogues update text in place. English
  and Spanish use the same components, section order, IDs, and navigation targets. The language
  switcher preserves the current page, hash, and active section. There is no language-dependent
  layout branch in the Home sections.
- **Conditional sections**: `VideoIntroductionsSection` renders only when the resolved video section
  is published; `LifeOutsideCodeSection` renders only when the life section is published. Both are
  omitted without placeholders when unavailable. The animation must not change that behavior.
- **Prerendering**: published Home documents are server-rendered into static HTML at build time and
  hydrated by the client entry. The initial HTML already contains the Home content. Any mechanism
  that writes a hidden initial style into the server output would make the page unreadable before
  hydration, with JavaScript disabled, or if hydration fails.
- **Existing motion**: `src/app/styles/tokens.css` defines the Proposed `--motion-duration-fast`
  (160 ms) and `--motion-easing-standard` (`cubic-bezier(0.2, 0, 0, 1)`). `src/app/styles/global.css`
  already suppresses animation and transition duration under `prefers-reduced-motion: reduce`.
  No reveal-duration token exists yet.
- **Dependency baseline**: runtime dependencies are `react`, `react-dom`, and `lucide-react` only.
  No animation library, no Motion/Framer Motion, no GSAP, and no scroll-reveal helper is installed.
  The current build produces a shared `global` chunk of approximately 356 KB uncompressed and
  small per-page entry chunks.
- **Testing baseline**: Vitest, React Testing Library, jsdom, `axe-core`, an 80% global coverage
  threshold, a zero-warning console guard, and a controllable `IntersectionObserver` test double in
  `src/test/intersectionObserver.ts`. There is no browser-level end-to-end framework in the
  repository. Tests already cover prerendering, routing, anchors, bilingual routing, accessibility,
  conditional content, and production gating.
- **No visual animation system exists**: no reveal wrapper, no section-level motion state, no
  animation context, and no reveal tokens.

### 2.3 Reuse decisions

1. Use the existing shared `SectionShell` boundary as the animation unit instead of adding a
   separate wrapper around each section. This keeps one visual boundary, one observer per section,
   and no duplicate layout containers.
2. Do not animate the `<section>` element itself in a way that could move, resize, or hide the
   fragment target. The stable landmark and its normal document geometry remain intact; the reveal
   affects only the content presentation inside it.
3. Do not add animation state to `HomePage` data resolution or to the content model. Animation is a
   presentation concern and must not change content approval, conditional rendering, or locale
   resolution.
4. Keep `useAnchorFocus` as the single owner of hash, focus, and cross-page destination behavior.
   The reveal system must cooperate with it, not replace it.
5. Keep Motion out of product, not-found, header, footer, gallery, lightbox, and navigation
   modules. The dependency impact must be measurable on the Home page rather than imposed globally.

### 2.4 Animation solution evaluation

| Candidate | Result | Assessment |
| --- | --- | --- |
| Motion for React (`motion`, formerly Framer Motion) | **Selected, owner-approved** | Official React animation package; `peerDependencies` accept React `^18` and `^19`; current official documentation confirms `import { motion } from "motion/react"`, `initial`/`whileInView`, `viewport`, `MotionConfig`, and `useInView`; viewport detection is built in, so no custom scroll listener is needed; MIT licensed; widely used and production-oriented. |
| Native CSS transitions plus a hand-written `IntersectionObserver` | Viable fallback, not selected | Zero runtime dependency and the repository already has an observer test double, but it requires custom visibility, once-only, hash-target, StrictMode, and observer-cleanup logic that Motion already provides. It would be a second in-house motion mechanism alongside the existing token-based CSS motion. |
| GSAP or a second animation library | Rejected | Explicitly prohibited by the feature request and would duplicate capabilities. |

**Compatibility evidence**: the current `motion` package is `15.0.2`; its declared React peer range
includes the project's React 19 line, and its documented React entry point is `motion/react`. Vite 8
and TypeScript require no special adapter. Exact version and lockfile resolution belong to the
implementation plan.

**Bundle-impact evidence**: Bundlephobia reports the full `motion` package at approximately
202.5 KB minified and **70.5 KB gzipped**, including its `framer-motion`, `motion-dom`, and
`motion-utils` dependency graph; the package declares itself tree-shakable. This is an upper bound,
not the final Home chunk cost. The implementation must measure the actual built gzip delta for the
Home entry and record it before acceptance. If tree-shaking does not bring the cost into an
acceptable range, the fallback in the table above is the smallest reliable alternative.

**Why Motion is preferred**: the request explicitly asks for Motion's viewport detection instead of
manual scroll listeners, and Motion provides a declarative, testable path for the required
once-only, reduced-motion, and one-section-one-observer behavior. The dependency is not justified
for generic page animation; it is justified only for this Home reveal system.

## 3. User Scenarios & Testing *(mandatory)*

### User Story 1 — See sections arrive gently while scrolling (Priority: P1)

A visitor scrolling down the Home page sees each content section below the Hero transition into
place with a subtle fade and a small upward movement. The movement is short enough that the content
feels immediately available rather than delayed.

**Why this priority**: This is the core value of the feature. If the reveal is not subtle, smooth,
and content-first, the feature has failed regardless of implementation quality.

**Independent Test**: Load Home at the top, scroll to each eligible section, and confirm the section
content starts below its final position with reduced opacity, reaches full opacity and its normal
position within the specified duration, and does not move surrounding content.

**Acceptance Scenarios**:

1. **Given** a Home section below the Hero is outside the viewport, **When** it enters at the defined
   visibility threshold, **Then** its content reveals with opacity moving from 0 to 1 and a small
   upward translation ending at the normal position.
2. **Given** the reveal has completed, **When** the visitor inspects the layout, **Then** the section
   occupies exactly the same dimensions and position as it would without the animation.
3. **Given** the visitor scrolls slowly or quickly, **When** a section reaches the threshold,
   **Then** the reveal starts from viewport visibility, not from a timer or a full-section scroll.

---

### User Story 2 — Never lose content or see a replay (Priority: P1)

A visitor who scrolls past a section, returns to it, changes language, or uses browser navigation
never sees the content disappear, never waits for an animation to finish, and never sees the same
section animate twice during the visit.

**Why this priority**: Repeated or missing content is a correctness and trust failure, not a visual
preference.

**Independent Test**: Reveal every section, scroll away and back, change the locale in place, use
back/forward, and assert that no section is hidden, re-hidden, or replayed.

**Acceptance Scenarios**:

1. **Given** a section has revealed, **When** the visitor scrolls away and returns, **Then** the
   section stays visible and does not animate again.
2. **Given** a section has revealed, **When** the visitor changes between English and Spanish,
   **Then** the section remains visible, keeps its position, and does not replay.
3. **Given** the reveal is interrupted by a quick scroll, a viewport change, or a locale change,
   **When** the page settles, **Then** the section is visible at its final state.
4. **Given** the visitor uses browser back or forward, **When** the restored page appears, **Then**
   previously revealed content is not hidden again.

---

### User Story 3 — Use the page with reduced motion or assistive technology (Priority: P1)

A motion-sensitive, keyboard, screen-reader, or low-powered-device visitor can read and operate the
Home page without entrance motion, without hidden content, and without focus changes caused by the
animation.

**Why this priority**: Accessibility is mandatory. Reduced motion must remove the effect, not merely
shorten it, and disabling animation must never hide content.

**Independent Test**: Render Home with reduced motion enabled, with JavaScript unavailable, and with
assistive-technology semantics inspected; confirm all sections are immediately visible, in reading
order, focusable, and free of new accessibility violations.

**Acceptance Scenarios**:

1. **Given** the visitor prefers reduced motion, **When** any Home section loads or enters the
   viewport, **Then** its content is immediately visible with no vertical movement and no entrance
   transition.
2. **Given** reduced motion is enabled after the page has loaded, **When** the preference changes,
   **Then** any pending reveal completes immediately and no content remains hidden.
3. **Given** JavaScript is disabled, blocked, or fails during hydration, **When** the published Home
   page is viewed, **Then** all server-rendered section content remains visible and readable.
4. **Given** a keyboard or screen-reader visitor navigates the page, **When** sections reveal,
   **Then** reading order, focus order, focus visibility, headings, landmarks, and link behavior are
   unchanged.
5. **Given** the page is scanned with the existing automated accessibility checks, **When** the
   reveal system is present, **Then** no new critical or serious violation is introduced.

---

### User Story 4 — Navigate directly to a Home section and land on visible content (Priority: P1)

A visitor clicking a Home navigation link, arriving from a product detail page, loading a URL with a
section hash, refreshing at a section, or switching language always reaches a visible and usable
destination immediately. The animation never makes the destination wait for an intersection event.

**Why this priority**: The site's main navigation depends on fragment links across pages. A
navigation destination that is visually hidden is a functional regression.

**Independent Test**: Navigate to `#skills`, `#about`, `#experience`, `#ecosystem`, and `#contact`
from Home and from a product detail page; load and refresh each hash URL; switch language after
arrival; assert immediate visibility and focus behavior.

**Acceptance Scenarios**:

1. **Given** the visitor activates a Home section link, **When** the browser scrolls to the target,
   **Then** the destination content is visible and usable immediately, not after an animation.
2. **Given** the visitor is on a product detail page and follows a `/#section` link, **When** the
   Home document loads with the hash, **Then** the destination section is revealed immediately.
3. **Given** the visitor loads or refreshes a Home URL containing a section hash, **When** the page
   paints, **Then** the destination and its focus target are available without waiting for a scroll
   event.
4. **Given** the visitor uses back or forward to a hash destination, **When** the browser restores
   the document, **Then** the destination is visible and browser history behavior is unchanged.
5. **Given** the visitor changes language while positioned at a section, **When** the localized
   content replaces the previous text, **Then** the section stays visible, the hash is preserved,
   and no reveal is replayed.
6. **Given** any anchor destination, **When** the destination is reached, **Then** native scrolling
   is not delayed and focus transfer follows the existing anchor behavior.

---

### User Story 5 — Experience consistent behavior across languages and conditional sections (Priority: P2)

A visitor sees the same reveal behavior in English and Spanish, and the presence, absence, or
ordering of conditional sections does not introduce extra wrappers, placeholders, or timing
differences.

**Why this priority**: Bilingual parity and conditional rendering are existing product contracts.
The animation must fit them without language-specific or content-specific branches.

**Independent Test**: Render Home in both locales with and without Video Introductions and Life
Outside Code, reveal every rendered section, and compare behavior, order, and final layout.

**Acceptance Scenarios**:

1. **Given** the English Home page, **When** sections reveal, **Then** the behavior and timing match
   the Spanish page exactly.
2. **Given** the Spanish Home page, **When** sections reveal, **Then** no language-specific
   animation logic is observable.
3. **Given** Video Introductions is published, **When** the section enters the viewport, **Then** it
   reveals once like any other content section without changing its conditional behavior.
4. **Given** Video Introductions is not published, **When** the page renders, **Then** no empty
   animation wrapper, placeholder, or reserved space is introduced.
5. **Given** Life Outside Code is present or absent, **When** the page renders, **Then** adjacent
   sections keep their approved order and reveal behavior.

---

### User Story 6 — Keep the page fast and visually calm (Priority: P2)

A visitor on mobile or a lower-powered device sees a smooth, short reveal that does not cost layout
stability, does not create excessive observers, and does not make the page feel busy.

**Why this priority**: The site is content-focused, and the request explicitly requires performance
discipline and a subtle result.

**Independent Test**: Measure runtime behavior and bundle impact, verify observer count and cleanup,
and perform a visual review at desktop and mobile widths.

**Acceptance Scenarios**:

1. **Given** a supported viewport, **When** sections reveal, **Then** only opacity and transform
   change and no layout shift is attributable to the animation.
2. **Given** the full Home page, **When** all sections have revealed, **Then** no observer remains
   attached to a revealed section and no scroll listener was added by this feature.
3. **Given** the Home page bundle, **When** the production build is measured, **Then** the additional
   dependency weight is reported and accepted before release.
4. **Given** the approved desktop and responsive widths, **When** the reveal is reviewed, **Then**
   the effect is subtle, consistent, and free of clutter.

## 4. Edge Cases

- **Direct hash load**: Home is requested with `#experience`. The target must be visible on the first
  usable paint and must not wait for an observer callback.
- **Refresh at a section**: The browser reloads while the viewport is at a section. The target and
  the surrounding content must not be hidden by a fresh animation cycle.
- **Cross-page link**: A product detail page links to `/#contact`. The Home document loads, the
  target is scrolled into view, focus moves to the heading, and the section is visible immediately.
- **Back/forward cache restore**: The browser restores Home from cache. Previously revealed sections
  stay visible; no stale hidden state is reintroduced.
- **In-page hash change**: A visitor clicks a nav link while the destination has not yet been
  revealed. The hash destination bypasses the hidden state and becomes visible immediately.
- **Locale change**: Switching EN/ES re-renders text but must not reset reveal state, hide a section,
  or replay an animation.
- **Reduced motion becomes active after load**: Any pending reveal must finish immediately and
  content must never remain transparent or offset.
- **JavaScript unavailable or hydration failure**: The prerendered content is visible without the
  animation.
- **Section already in the initial viewport**: It must not be hidden at load. It may remain visible
  or reveal without a hidden first frame; it must never be briefly missing.
- **Threshold boundary**: A section that is exactly at the trigger threshold must not flicker or
  toggle between hidden and visible.
- **Very short or very tall viewport**: The threshold remains reliable; a section shorter than the
  viewport can still reveal once.
- **Conditional Video Introductions**: Present or absent, no extra wrapper or placeholder appears.
- **Conditional Life Outside Code**: Present or absent, adjacent section order is unchanged.
- **StrictMode / development double effects**: The reveal must not create duplicate observers,
  duplicate animations, or replay in development.
- **Rapid scroll**: Entering and leaving before the animation completes must still end in the final
  visible state; the section must not remain partially transparent.
- **Print styles**: All content is visible in print; no reveal state hides content.
- **Footer**: The footer is a terminal landmark, not an additional reveal target; no wrapper is
  added to it.
- **Observer leak**: After reveal, a section must not keep observing or re-trigger on later
  intersections.
- **Multiple tabs/windows**: Each page visit has independent one-time state; no cross-tab storage or
  synchronization is introduced.

## 5. Requirements *(mandatory)*

### 5.1 Scope and animated targets

- **FR-001**: The reveal system MUST apply only to the published Home page.
- **FR-002**: The eligible sections MUST be Skills & Capabilities, About Me, Professional
  Experience, Wal Ecosystem, Video Introductions when published, Life Outside Code when published,
  and Contact.
- **FR-003**: The Hero MUST NOT use a scroll-reveal entrance. It must be presented immediately as it
  is today.
- **FR-004**: The Footer MUST NOT receive a reveal wrapper. Its structure as a terminal contentinfo
  landmark does not justify an additional animation boundary.
- **FR-005**: The feature MUST NOT change the approved Home section order, section content, section
  IDs, headings, surfaces, boundaries, spacing, or responsive layout.
- **FR-006**: Conditional sections MUST keep their current rendering rules. No placeholder, empty
  wrapper, reserved space, or fallback section may be introduced to support the animation.
- **FR-007**: The Scroll to Top button MUST NOT be implemented, moved, or changed by this feature.

### 5.2 Initial and final states

- **FR-008**: An eligible section's reveal MUST begin at opacity 0 and a vertical offset of
  approximately 20–24 px below its final position. The default offset is 24 px.
- **FR-009**: An eligible section's reveal MUST end at opacity 1 and a vertical offset of 0 px.
- **FR-010**: The final rendered position MUST exactly match the normal layout position. The reveal
  MUST NOT change document dimensions, section height, flow, or reserved space.
- **FR-011**: The reveal MUST NOT animate background color, color, borders, shadows, dimensions,
  spacing, or any property that triggers layout or expensive paint.
- **FR-012**: The reveal MUST use opacity and transform only.
- **FR-013**: The reveal MUST NOT include scaling, rotation, bouncing, elastic easing, large
  translations, blur, or any effect that competes with the content.

### 5.3 Duration, easing, and consistency

- **FR-014**: The reveal duration MUST be between 400 ms and 600 ms. The default is 500 ms.
- **FR-015**: The same duration and the same easing MUST be used for every eligible section.
- **FR-016**: The easing MUST be smooth and decelerating, without abrupt or elastic movement. The
  default is the existing design-system standard easing.
- **FR-017**: Section-specific durations, easings, directions, or visual variants MUST NOT be
  introduced.
- **FR-018**: The reveal MUST NOT delay the visibility of the whole page or block initial content.
  Only the below-fold sections that are eligible for a later reveal may begin in a hidden state,
  and only after the client has safely determined that state.

### 5.4 Animation unit and card groups

- **FR-019**: The primary animation unit MUST be the section or its main content container, not every
  heading, paragraph, image, button, badge, or card independently.
- **FR-020**: A single cohesive entrance MUST be the default for each section.
- **FR-021**: Staggered item animation MUST NOT be enabled by default. If later approved after visual
  review for Skills & Capabilities or Professional Experience, delays MUST be short, consistent, and
  bounded so all items are visible quickly. No complex per-item variants may be introduced without a
  clear visual benefit.
- **FR-022**: The reveal MUST NOT alter the DOM reading order, landmark structure, heading order, or
  the existing wrapper semantics of `SectionShell`.

### 5.5 Trigger and one-time behavior

- **FR-023**: The animation MUST trigger when the section enters the viewport at a visibility
  threshold of approximately 15–20%. The default is 20%.
- **FR-024**: The trigger MUST be based on actual viewport intersection, not on a timeout, fixed
  delay, scroll percentage, or completion of a full-section scroll.
- **FR-025**: Each eligible section MUST reveal at most once during the current page visit.
- **FR-026**: Scrolling away from a section and returning MUST NOT replay the animation.
- **FR-027**: The feature MUST use one viewport observer per eligible section at most and MUST
  release each observer after its first reveal. It MUST NOT add manual scroll, resize, or
  orientation listeners for reveal detection.
- **FR-028**: Entering and leaving before the animation completes MUST still end in the final visible
  state, with no partially transparent or offset content.
- **FR-029**: A section that is already visible in the initial viewport MUST NOT be hidden at load.
  It may remain visible or reveal without a hidden first frame, but it must never be briefly missing.
- **FR-030**: Development StrictMode, re-renders, locale updates, and conditional section changes
  MUST NOT create duplicate observers, duplicate animations, or replays.

### 5.6 Navigation, anchors, and history

- **FR-031**: The feature MUST NOT prevent navigation to a Home section through an anchor or URL
  hash.
- **FR-032**: The feature MUST NOT delay scrolling until an animation finishes.
- **FR-033**: A hash destination MUST be visible and usable immediately when reached, including on
  direct load, refresh, cross-page arrival, back/forward restoration, and in-page hash change.
- **FR-034**: The feature MUST NOT leave a destination section invisible while waiting for an
  intersection event.
- **FR-035**: The feature MUST NOT interfere with browser history, the URL hash, or direct URLs
  containing a section hash.
- **FR-036**: The feature MUST NOT break navigation between English and Spanish versions.
- **FR-037**: The feature MUST NOT use arbitrary timeouts to compensate for routing, rendering, or
  hydration timing.
- **FR-038**: Existing focus transfer, keyboard activation, and anchor click behavior MUST remain
  unchanged.
- **FR-039**: The existing anchor-navigation owner (`useAnchorFocus`) MUST remain the single source
  of hash and focus behavior; the reveal system must cooperate with it rather than replace it.
- **FR-040**: A hash destination MUST bypass any not-yet-revealed hidden state and be marked
  immediately visible before or at the moment the destination is reached.

### 5.7 Accessibility and reduced motion

- **FR-041**: The system MUST respect the visitor's `prefers-reduced-motion` preference.
- **FR-042**: When reduced motion is enabled, content MUST appear immediately, with no vertical
  movement and no entrance transition.
- **FR-043**: A global reduced-motion configuration MUST be used for the Home animation system where
  appropriate, so individual sections do not reimplement preference checks.
- **FR-044**: Disabling or failing to run animations MUST NEVER hide content. The server-rendered
  and no-JavaScript document MUST remain fully readable.
- **FR-045**: Reduced motion MUST also be honored if the preference changes after load; pending
  reveals must complete immediately.
- **FR-046**: The animation MUST NOT interfere with keyboard navigation, focus visibility, focus
  order, screen-reader reading order, landmarks, headings, or accessible names.
- **FR-047**: The animation MUST NOT move focus, remove focusable elements, or make focus invisible.
- **FR-048**: The animation MUST preserve normal contrast and reading behavior; it must not fade
  content so far that it is unreadable for longer than the intended transition.
- **FR-049**: Content MUST remain accessible to assistive technologies before, during, and after the
  reveal. Visual hiding via opacity alone MUST NOT remove content from the accessibility tree.
- **FR-050**: The page MUST remain fully usable when animations are disabled.
- **FR-051**: Automated accessibility checks MUST show no new critical or serious violations.

### 5.8 Performance and dependency governance

- **FR-052**: The implementation MUST prefer animating `opacity` and `transform`.
- **FR-053**: The implementation MUST avoid unnecessary React re-renders and unnecessary observers.
- **FR-054**: The animation dependency MUST be justified in writing with its need, alternatives,
  bundle and performance impact, license, and fit with the current stack. The evaluation in §2.4 is
  the baseline justification and must be completed with a production measurement.
- **FR-055**: The production bundle impact MUST be measured and reported before release. The
  measurement must distinguish the Home entry cost from any shared cost and must not invent a
  budget that the repository has not approved.
- **FR-056**: The page MUST NOT depend on animation completion to display content, accept input, or
  perform navigation.
- **FR-057**: Behavior MUST be validated on mobile and, where possible, lower-powered hardware.
- **FR-058**: The feature MUST NOT introduce layout shift, scroll jank, or a visible reflow at the
  start or end of the reveal.
- **FR-059**: The animation dependency MUST NOT be imported into product detail pages, the
  not-found page, the site chrome, galleries, lightboxes, or navigation modules.

### 5.9 Internationalization

- **FR-060**: The reveal system MUST work identically in English and Spanish.
- **FR-061**: No animation behavior, duration, threshold, or eligibility may depend on the active
  language.
- **FR-062**: The existing translation, locale provider, language links, and in-place locale-switch
  behavior MUST be preserved.
- **FR-063**: A locale change MUST NOT hide, replay, or reset a section's reveal state.

### 5.10 Design documentation and tokens

- **FR-064**: Motion for React MUST be the selected animation library. The owner approved it as a
  runtime dependency on 2026-12-09 (see Clarifications). The constitutional justification in §2.4
  and §5.8 still applies, including the measured bundle acceptance note.
- **FR-065**: The implementation MUST use Motion's viewport-detection capabilities rather than
  hand-written scroll listeners or a custom visibility implementation.
- **FR-066**: Any new duration, offset, or easing token MUST be documented in
  `docs/design/design-system.md` before implementation. The values in §6.3 were approved by the
  owner on 2026-12-09 (see Clarifications); any further token change remains provisional until
  approved. No arbitrary duration or easing may bypass the token system.
- **FR-067**: The existing standard easing token SHOULD be reused if it produces the approved
  visual result; a new easing token requires the same governance as any other token change.
- **FR-068**: GSAP and any additional animation library MUST NOT be introduced.
- **FR-069**: The implementation MUST NOT make unapproved changes to `docs/product-overview.md`,
  design documents, the constitution, or the approved Home content.

### 5.11 Testing and validation

- **FR-070**: Automated tests MUST verify that eligible sections reveal when they enter the viewport.
- **FR-071**: Automated tests MUST verify the initial and final visual states and the final layout
  position.
- **FR-072**: Automated tests MUST verify that each section reveals only once.
- **FR-073**: Automated tests MUST verify that scrolling away and returning does not replay the
  animation.
- **FR-074**: Automated tests MUST verify that sections remain visible when reduced motion is
  enabled.
- **FR-075**: Automated tests MUST verify that direct navigation to a section does not leave its
  content hidden.
- **FR-076**: Automated tests MUST verify that navigation from a product detail page to a Home
  section remains functional.
- **FR-077**: Automated tests MUST verify loading and refreshing URLs containing section hashes.
- **FR-078**: Automated tests MUST verify that conditional Video Introductions rendering is
  unaffected, including when it is absent.
- **FR-079**: Automated tests MUST verify consistent behavior in English and Spanish.
- **FR-080**: Automated tests MUST verify observer cleanup and absence of manual scroll listeners.
- **FR-081**: Accessibility automation MUST cover the composed Home page and the reveal states.
- **FR-082**: The existing canonical checks (`lint`, `format:check`, `typecheck`, `test`, `build`)
  MUST pass with zero unexpected warnings and no unhandled rejections.
- **FR-083**: If browser-level end-to-end infrastructure exists or is introduced before
  implementation, scroll-reveal and anchor-navigation scenarios MUST be covered there as well.
- **FR-084**: A visual review MUST be performed on desktop and mobile to confirm the effect is
  subtle, consistent, and free of clutter or delayed content consumption.

## 6. Design Direction Required for Planning

This chapter records the design decisions the request explicitly requires. It is design context for
the plan and tasks; it does not authorize implementation.

### 6.1 Chosen library and rationale

- **Library**: Motion for React, distributed as the official `motion` package, imported from
  `motion/react`.
- **Why**: It supports the project's React 19 line, provides declarative viewport detection
  (`whileInView` / `useInView`) with a one-time `viewport.once` option, integrates reduced-motion
  handling through `MotionConfig` and preference hooks, avoids custom scroll listeners, and is
  tree-shakable. It is the request's preferred solution and is compatible with the current stack.
- **Constraint**: The dependency was approved by the owner on 2026-12-09 under the constitution's
  dependency governance (see Clarifications). The fallback, if the measured bundle cost is
  unacceptable, is a native CSS transition plus the existing controllable `IntersectionObserver`
  approach, with the same requirements.

### 6.2 Components and sections receiving animation

| Home region | Animated | Boundary |
| --- | --- | --- |
| Hero (`#top`) | No | Must be immediately visible; no scroll-reveal. |
| Skills & Capabilities (`#skills`) | Yes | Shared `SectionShell` content boundary. |
| About Me (`#about`) | Yes | Shared `SectionShell` content boundary. |
| Professional Experience (`#experience`) | Yes | Shared `SectionShell` content boundary. |
| Wal Ecosystem (`#ecosystem`) | Yes | Shared `SectionShell` content boundary. |
| Video Introductions (`#video`) | Yes, only when published | Shared `SectionShell` content boundary; conditional rendering unchanged. |
| Life Outside Code (`#life`) | Yes, only when published | Shared `SectionShell` content boundary; conditional rendering unchanged. |
| Contact (`#contact`) | Yes | Shared `SectionShell` content boundary. |
| Footer (`#footer`) | No | Terminal contentinfo landmark; no wrapper. |

The reveal boundary must not wrap the `<section>` in a way that changes its `id`, `aria-labelledby`,
surface, diagonal boundary, padding, or fragment-target geometry.

### 6.3 Initial state, final state, duration, and easing

- Initial: `opacity: 0`, `translateY(24px)` (within the requested 20–24 px range).
- Final: `opacity: 1`, `translateY(0)`.
- Duration: 500 ms (within the requested 400–600 ms range).
- Easing: the existing smooth standard easing `cubic-bezier(0.2, 0, 0, 1)`, reused unless visual
  review requires a documented alternative.
- Only `opacity` and `transform` are animated. No layout, color, dimensions, or paint-heavy
  properties are animated.
- The final transform must resolve to the normal layout position; no residual transform, margin, or
  reserved space remains.
- These values were owner-approved on 2026-12-09 as final for design-system documentation (see
  Clarifications).

### 6.4 Viewport trigger and one-time behavior

- Use Motion's viewport detection (`whileInView` or `useInView`) with a threshold equivalent to
  approximately 20% visibility.
- Set the one-time option so the reveal runs only on the first intersection.
- The state is per page visit and in memory only; no storage, cookie, or cross-tab state is used.
- One observer per eligible section at most; the observer is released after the first reveal.
- No arbitrary timeout, fixed delay, or manual scroll listener is used.
- Sections already visible at load or reached by hash skip the hidden state.

### 6.5 Reduced-motion handling

- Configure Motion's reduced-motion behavior at the Home composition root where appropriate, for
  example with `MotionConfig reducedMotion="user"`, so sections do not duplicate preference checks.
- When reduced motion is active, bypass the reveal entirely: content is immediately at opacity 1 and
  offset 0, with no entrance transition.
- A runtime preference change must complete any pending reveal immediately.
- Reduced motion must not cause a hidden state, missing content, or a focus change.

### 6.6 Direct anchor navigation compatibility

The design must preserve the existing `useAnchorFocus` lifecycle and avoid a hidden destination:

1. **Server and no-JavaScript state**: Published Home HTML must contain visible content. No hidden
   opacity or transform may be emitted into the prerendered document.
2. **Client mount**: Only after the client is running may below-fold, non-target sections be placed
   in the hidden reveal state. This must happen before paint, not after a frame of visible content.
3. **Initial hash**: If the document loads with a section hash, the destination section must be
   marked visible immediately and must not enter the hidden state.
4. **Hash change or cross-page arrival**: The destination must be revealed immediately, before or at
   the moment the browser scrolls to it, and must not wait for the intersection observer.
5. **Focus**: Existing focus transfer to the destination heading and `preventScroll` behavior must be
   preserved.
6. **No timeout compensation**: The solution must use the actual mount, hash, and intersection
   lifecycle; no `setTimeout`/fixed delay may be used to paper over routing.

### 6.7 Testing and performance considerations

- Use the existing controllable `IntersectionObserver` test double or Motion's documented test
  strategy to drive reveal states deterministically in jsdom.
- Cover initial state, final state, one-time behavior, no replay, reduced motion, direct hash,
  cross-page navigation, refresh, conditional Video Introductions, and both locales.
- Add a contract assertion for observer cleanup, absence of manual scroll listeners, single
  animation boundary per section, and no Motion import in non-Home modules.
- Run the existing `axe-core` page checks in both the default and reduced-motion states.
- Measure the production bundle delta and report the actual Home entry cost.
- Perform a visual review at the supported widths, including the verified desktop reference width
  and the Proposed responsive widths. Do not claim pixel fidelity that was not checked.

## 7. Success Criteria *(mandatory)*

### 7.1 Measurable outcomes

- **SC-001**: 100% of eligible Home sections reveal exactly once when they enter the viewport at the
  defined threshold during a page visit.
- **SC-002**: 100% of reveals reach opacity 1 and offset 0 within 600 ms of the trigger, with the
  documented duration and easing used consistently.
- **SC-003**: 0 replay events occur after scrolling away and returning, changing locale, or using
  browser history.
- **SC-004**: 0 sections are hidden in reduced-motion mode, no-JavaScript mode, direct hash load,
  refresh at a section, cross-page arrival, or after any hash navigation.
- **SC-005**: 0 layout shift is attributable to the reveal; final section geometry is identical to
  the non-animated layout.
- **SC-006**: At most one viewport observer exists per eligible section, and 0 observers remain
  attached to a revealed section; 0 manual scroll listeners are added by the feature.
- **SC-007**: English and Spanish Home pages show identical reveal behavior and timing for 100% of
  sections.
- **SC-008**: 0 new critical or serious accessibility violations are reported by the existing
  automated checks; keyboard focus, reading order, and landmark structure are unchanged.
- **SC-009**: The production bundle impact is measured and reported, and the dependency decision is
  recorded and approved before release.
- **SC-010**: The canonical `lint`, `format:check`, `typecheck`, `test`, and `build` checks pass with
  zero unexpected warnings and no unhandled rejections.
- **SC-011**: Manual visual review at 375, 768, 1024, 1280, and 1440 px confirms a subtle,
  consistent effect with no clutter, delayed content, or unintended movement.
- **SC-012**: Conditional Video Introductions and Life Outside Code render with the same presence,
  order, and content as before the feature, whether present or absent.

## 8. Assumptions

1. **Library selection**: Motion for React is compatible and owner-approved as a runtime dependency
   (2026-12-09), pending a measured bundle report. The fallback is the native CSS/IntersectionObserver
   approach described in §2.4, with no loss of requirements.
2. **Version**: The implementation resolves and pins a current compatible `motion` version in the
   lockfile; the evaluation used the current `15.0.2` release.
3. **Visual defaults**: 24 px offset, 500 ms duration, 20% visibility threshold, and the existing
   standard easing. These are owner-approved as final values (2026-12-09) within the request's
   stated ranges.
4. **Footer**: The footer is excluded because it is a terminal contentinfo landmark and a reveal
   wrapper would add motion without meaningful visual benefit.
5. **Stagger**: No stagger is planned by default. If visual review later proves a subtle stagger for
   Skills or Experience improves the result, delays must be short, consistent, and bounded, and the
   default single-section reveal must remain the baseline.
6. **Server output**: The prerendered Home document stays visible. The hidden starting state is a
   client-only, post-mount state for below-fold, non-hash-target sections.
7. **Anchor ownership**: `useAnchorFocus` continues to own hash scrolling and focus transfer; the
   reveal system only cooperates with it.
8. **Testing environment**: Vitest and the existing `IntersectionObserver` double can deterministically
   drive reveal behavior in jsdom. No browser end-to-end framework exists today; manual browser
   validation is required, and E2E coverage becomes required if such infrastructure is introduced.
9. **Design tokens**: New motion values require a `design-system.md` update first. The values in §6.3
   are owner-approved (2026-12-09) but still must be recorded in the design system before code uses
   them; any further token change remains provisional until approved.
10. **Scope**: No backend, API, CMS, authentication, analytics, tracking, router, or hosting change
    is involved.

## 9. Dependencies, Risks, and Decisions

### 9.1 Dependencies

- **Motion for React** (`motion`), MIT licensed, current compatible version, with React 19 peer
  support. Owner-approved as a runtime dependency on 2026-12-09 (see Clarifications); implementation
  includes the package/lockfile change and the measured bundle acceptance note.
- **Design-system documentation**: the owner-approved reveal duration (500 ms), offset (24 px), and
  visibility threshold (20%) must be recorded in `design-system.md` before code uses them.
- **Existing shared components**: `SectionShell`, `HomePageLayout`, `useAnchorFocus`,
  `LocaleProvider`, and the test helpers are reused, not replaced.
- **Separate feature**: `specs/013-scroll-to-top-button/` is explicitly out of scope and must not be
  modified by this work.

### 9.2 Risks and mitigations

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Prerendered HTML with hidden styles | Content invisible before hydration, with JavaScript disabled, or after hydration failure | Never emit the hidden reveal state into server output; apply only a client-side, post-mount hidden state to eligible below-fold sections. |
| Direct hash destination is hidden | Navigation lands on invisible content | Skip the hidden state for initial hash targets and reveal immediately on hash change; preserve `useAnchorFocus`. |
| Replay after scroll return or locale change | Distracting and violates one-time behavior | Use per-section in-memory revealed state and Motion's one-time viewport option; never reset on locale changes. |
| Layout shift or residual transform | Content jumps or final geometry differs | Animate only opacity and transform; clear the transform at the end; verify final geometry. |
| Observer or listener leak | Performance degradation, duplicate triggers | One observer per section, released after first reveal; no manual scroll listeners; test cleanup under StrictMode. |
| Bundle cost | Slower Home load | Tree-shake Motion, keep it out of non-Home modules, measure the actual Home entry delta, and use the fallback if unacceptable. |
| Accessibility regression | Content hidden from reduced-motion, keyboard, or screen-reader users | Immediate visible state for reduced motion and no-JS; preserve DOM semantics; run axe and manual keyboard checks. |
| Version/API drift | Incorrect imports or unsupported behavior | Verify the current official Motion documentation at implementation time and pin the version in the lockfile. |

### 9.3 Decisions and confirmations

1. **Resolved (2026-12-09)**: Motion for React approved as a runtime dependency, subject to the
   measured Home gzip acceptance measurement in §5.8; the native fallback remains documented.
2. **Resolved (2026-12-09)**: Reveal timing approved as final — 500 ms duration, 24 px offset, 20%
   visibility threshold, and the existing standard easing — for documentation in the design system.
3. **Confirmed by requirements**: The Footer is excluded (FR-004) and no stagger is enabled by
   default (FR-021); no further decision is required.
4. **Confirmed by requirements**: Sections already visible at initial load must not be hidden
   (FR-029); they remain immediately visible and never briefly missing.

## 10. Scope Boundaries

This specification covers only scroll-triggered reveal animations for the existing Home sections.

It does not authorize:

- Implementing the Scroll to Top button.
- Redesigning Home sections or changing their content.
- Changing the approved Home section order.
- Adding parallax effects.
- Adding scroll-linked animations.
- Adding continuous animations or looping effects.
- Animating the entire page on initial load.
- Large movements, scaling, bouncing, or elaborate transitions.
- Changes to project detail page animations.
- Routing changes except where strictly necessary to preserve existing anchor navigation.
- Changes to the header, mobile menu, language selector, galleries, lightboxes, or footer structure.
- Unrelated refactoring, dependency upgrades, or documentation edits outside the approved SDD flow.

Implementation must not begin until this specification is reviewed and approved.
