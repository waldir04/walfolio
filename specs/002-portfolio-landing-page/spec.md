# Feature Specification: Main Portfolio Landing Page

**Feature Branch**: `feat/002-portfolio-landing-page`

**Created**: 2026-11-28

**Status**: Draft — content-dependent; OD-01 resolved to full bilingual parity (D-010); owner content and assets remain open

**Input**: User description: "Create a specification for the complete main Walfolio landing page: header, hero, skills and capabilities, about me, professional experience, Wal ecosystem, contact, and footer, faithfully adapting the Airfolio reference for Waldir's personal developer portfolio, responsive and accessible, with English/Spanish readiness."

## 1. Purpose and Scope

This specification defines Walfolio's complete main landing page as a visitor experience. It
covers the page's sections, their order, the content each must present, navigation and
interaction behavior, visual fidelity to the Airfolio reference, responsive behavior,
accessibility, bilingual readiness, metadata, and the acceptance evidence required before the
page can be released.

The page is the primary surface of the product: a personal developer portfolio that presents
Waldir's professional identity, capabilities, experience, and the Wal ecosystem. It is not a
commercial site for the Wal products.

### 1.1 What this page delivers

- One complete landing page containing the eight approved sections in a documented order.
- Personal brand, in-page navigation, and a clear path to contact.
- Content structured so English and Spanish are served from one shared implementation across `/`
  and `/es/`, with equivalent, owner-approved content (D-010).
- Desktop visual fidelity to the verified Airfolio exports, with documented responsive
  adaptations for tablet and mobile.
- Accessible, keyboard-operable behavior for every interactive element on the page.
- Semantic structure, page metadata, and automated coverage of the page's critical behavior.

### 1.2 What this page does not deliver

- Walday and Walplay detail pages. This specification only defines how the landing page presents
  and links to them.
- Video introductions, Life Outside Code / Zelda content, blog, newsletter, shop, cart,
  testimonials, client logos, or FAQs.
- Backend, database, CMS, authentication, analytics, tracking, or a contact form.
- A selected router, rendering strategy, i18n library, or hosting model.
- Any invented copy, statistics, achievements, product availability, or assets.

### 1.3 Relationship to Spec 001

Spec 001 (Portfolio Foundation) is implemented and merged into `develop`. It provides the
application, governed design tokens, quality scripts, and an empty shell. This specification
replaces that shell's single-headline content with the real page and consumes the foundation's
tokens, primitives, and quality gates. It does not renegotiate the foundation's architecture,
tooling, or deferred decisions.

## Clarifications

### Session 2026-11-28

- Q: When hosting and the production domain are not yet decided, how should the page handle the canonical URL and language-alternate (`hreflang`) links? → A: Emit neither until an owner-approved absolute base URL exists; derive both from that single approved value later; never emit a placeholder domain; release stays blocked until the value is supplied.
- Q: While the primary teal button contrast decision (OQ-07) is unresolved, how should the quality gates and accessibility assertions behave for that button? → A: Keep the verified reference teal `#088D84`; add a separate provisional darker teal token for white-text primary buttons, contrast-verified at ≥4.5:1 and recorded in `design-system.md`; keep every gate and automated assertion enabled with no suppression or downgrade; OQ-07 stays open and no WCAG conformance is claimed.
- Q: Does the 44 × 44 px minimum target area apply to every link, including inline paragraph links, or only to controls and standalone links? → A: Apply 44 × 44 CSS px to the effective area of controls and standalone links (header/nav, buttons, cards, footer link lists, contact actions); explicitly exempt links inside running text; measure activated area including padding; never waive a standalone-gate failure.
- Q: Which sections must the page's primary navigation reach? → A: Only the five content sections (About Me, Skills & Capabilities, Professional Experience, Wal Ecosystem, Contact); the brand link returns to the top/Hero; the Footer is reached by scrolling and may carry its own Explore group; no further navigation entry without owner approval.
- Q: How many capability cards and experience role cards must each section support without a layout redesign? → A: Counts follow approved content: 3–6 capability groups and every approved role (1–6 expected), with the reference counts as visual baselines only; no empty, duplicated, or invented cards; above those ranges requires an approved layout adaptation.
- Q: Should the language switcher ship on this page? → A: Yes. It ships in the header at every supported width, labeled and keyboard operable, indicates the active language, and (per D-017) links to the paired English or `/es/` URL. Spanish depth is resolved to full parity by D-010, so approved copy in both languages gates release. Missing keys fall back to English only as a runtime defect safeguard; canonical and `hreflang` are emitted only once an approved base URL exists (OQ-24).
- Q: With the switcher shipping, how should document metadata follow the active locale? → A: Each URL carries its own locale: `/` is English and `/es/` is Spanish. Use the URL locale's approved metadata for `lang`, title, description, share tags, self-canonical, and reciprocal `hreflang`; no canonical or `hreflang` appears without an approved base URL. Release requires approved Spanish metadata for the `/es/` page.

### Session 2026-12-01

- Q: What depth of Spanish experience is required? → A: Full bilingual parity from the initial public release across every section, navigation and language switcher, metadata/SEO/social sharing, and footer/contact content (OD-01 resolved by D-010). Translations must read naturally rather than literally; product names, technologies, and proper nouns remain unchanged. Both language versions must be owner-approved; per-key English fallback is a defect safeguard only, not an approval or release path. No router or i18n library is selected; D-017 later approves distinct `/es/` URLs, required `hreflang`, and build-time prerendering.

## 2. Evidence, Authority, and Section-Order Validation

### 2.1 Status vocabulary

This specification preserves the project's status vocabulary:

- **Confirmed** — required by the Product Overview, the constitution, or an explicit owner
  instruction.
- **Verified** — directly observed or measured in the Airfolio exports.
- **Proposed** — a Walfolio adaptation that is provisional until approved or validated.
- **Approx.** — visually estimated, not an exact reference measurement.
- **Open** — undecided; requires an owner decision or missing content.

No `Proposed`, `Approx.`, or `Open` item may be presented as verified.

### 2.2 Authoritative sources

| Source | Governs | What this specification takes from it |
| --- | --- | --- |
| `.specify/memory/constitution.md` | Engineering standards, decision discipline | Principles I–XV, quality gates, i18n, accessibility, SEO, honesty, static boundary |
| `docs/product-overview.md` | Product scope and business rules | Audience, MVP scope, section subjects, Wal maturity rules, open decisions OD-01…OD-10 |
| `docs/design/design-reference.md` | Verified reference structure | Desktop section sequence, band rhythm, diagonal transitions, layout patterns |
| `docs/design/design-system.md` | Design tokens | Token names and statuses; no values are redefined here |
| `docs/design/component-inventory.md` | Reusable components and interactions | Header, hero, headers, cards, contact band, footer, tag, decorations |
| `docs/design/implementation-decisions.md` | Walfolio adaptation | Owner decisions D1–D10, section mapping, responsive proposals, Open Items OI-01…OI-19 |
| `docs/design/references/airfolio/` | Visual evidence | `01.jpg`–`06.jpg`, `style_guide.jpg`; desktop-only exports |
| `specs/001-portfolio-foundation/` | Implemented foundation | Tokens, shell, quality scripts, baseline accessibility behavior |

### 2.3 Section-order validation

The owner **confirmed the order on 2026-11-28** (D-002) and resolved OD-05 on **2026-12-02**
(D-013). The fixed order is Header → Hero → Skills & Capabilities → About Me → Professional
Experience → Wal Ecosystem → Video Introductions → Life Outside Code → Contact → Footer. Video
Introductions and Life Outside Code are approved extensions at their D-004 and D-008 positions,
not unauthorized additions. Skills, About Me, and Professional Experience are independent sections
and must not be merged or consolidated.

The governing documents are synchronized: `docs/product-overview.md` §7 records the fixed order,
`docs/design/implementation-decisions.md` §3 records the resolved order and mapping, and OI-02 is
narrowed to content validation only.

**Validation result**: the fixed order matches the adopted design-adaptation order and is
internally consistent with the Airfolio exports. The order itself is **owner-confirmed and fixed**;
the per-section compositions in the table below remain Proposed pending visual validation and are
not Verified. No section may be added, removed, reordered, merged, or consolidated without a new
explicit owner decision.

The **Status** column below describes each section's reference pattern/composition; the section
order itself is resolved above.

| # | Section | Reference pattern | Status | Notes |
| --- | --- | --- | --- | --- |
| 1 | Header | Airfolio header | Proposed | Anchor navigation replaces commercial items |
| 2 | Hero | Airfolio hero | Proposed | Same composition; new copy and portrait |
| 3 | Skills & Capabilities | Airfolio Services | Proposed | Capabilities, not commercial services |
| 4 | About Me | Airfolio About | Proposed | Stat cards removed unless verified facts exist |
| 5 | Professional Experience | Airfolio Experience | Proposed | Real roles replace placeholders |
| 6 | Wal Ecosystem | Airfolio Projects | Proposed | Two products, honest status, scalable grid |
| 7 | Video Introductions | Proposed extension (D-004, D-005) | Proposed | Conditional on approved videos; not Airfolio-verified |
| 8 | Life Outside Code | Proposed extension (D-007, D-008, D-009) | Proposed | Included; not Airfolio-verified |
| 9 | Contact | Airfolio pre-footer CTA | Proposed | Direct contact links, no form (D-011) |
| 10 | Footer | Airfolio footer | Proposed | Personal navigation and contact only |

Sections present in the reference but omitted here, by owner decision D2, D4, D5, D7: trust
strip, testimonials, FAQs, blog/inspiration, newsletter, Shop, Cart, Utility Pages. Omitting them
is not permission to invent replacements.

### 2.4 Verified versus proposed visual facts

**Verified (desktop only)**: the Airfolio homepage alternates light, white, and navy bands;
diagonal transitions are a signature composition device; the header sits on its own white band;
Hero, About, and Experience use two-column splits; Skills uses a four-card row; Projects uses a
two-column card grid; the Contact band is full-bleed navy with inverted buttons; the footer is
navy with a straight top edge.

**Proposed**: tablet and mobile layouts, all responsive type and spacing adjustments, the
mobile navigation pattern, and the language switcher (an owner-approved Proposed addition absent
from the reference). No tablet or mobile reference exists.

**Open**: exact spacing, radii, shadows, font weights, gradients, and interaction states are not
extractable from flattened JPGs (OI-01). Assets, logo, favicon, and photography are unavailable
(OI-13).

## 3. User Scenarios & Testing *(mandatory)*

### User Story 1 - Understand who Waldir is and reach him (Priority: P1)

A technical recruiter or hiring manager opens the site and, without reading the whole page,
understands who Waldir is, what he does, and how to contact him, then uses a visible action to
make contact or jump to the relevant section.

**Why this priority**: The Product Overview requires identity and a contact path from the opening
section onward. A portfolio that buries either fails its primary purpose.

**Independent Test**: Load the page at the desktop reference width. Within the header, hero, and
the contact path, confirm the professional identity, a working contact action, and navigation to
every main section. No other section needs to exist for this to be demonstrable.

**Acceptance Scenarios**:

1. **Given** the page loads, **When** the visitor reads the header and hero, **Then** Waldir's
   role and focus are stated in approved copy, without invented metrics or client claims.
2. **Given** the page loads, **When** the visitor activates the primary contact action, **Then**
   they reach an owner-approved contact destination.
3. **Given** a keyboard-only visitor, **When** they tab from the start of the page, **Then** a
   skip mechanism is offered first, followed by every header control in a logical order.
4. **Given** the visitor is anywhere on the page, **When** they use the header navigation,
   **Then** the browser moves to the chosen section and keyboard focus follows to that section.

---

### User Story 2 - Evaluate professional capabilities and experience (Priority: P2)

An engineering lead or hiring manager reviews the skills, background, and roles to judge seniority,
ownership, and fit, without having to guess which claims are real.

**Why this priority**: Professional evidence is the core content of the portfolio and the reason
the page exists beyond a contact card.

**Independent Test**: With approved content supplied, read the Skills, About, and Experience
sections. Every capability, role, organization, date range, and description is approved content;
no placeholder or invented item remains, and each statement is legible in its layout.

**Acceptance Scenarios**:

1. **Given** approved capability content, **When** the Skills section renders, **Then** it shows
   the approved capability groups with titles and descriptions that describe capabilities, not
   sales services, and no proficiency percentages or ratings.
2. **Given** approved biography content, **When** the About section renders, **Then** it is
   first-person, free of invented personal details, and contains no decorative statistics.
3. **Given** approved role content, **When** the Experience section renders, **Then** every card
   shows a real organization, role title, date range, and approved description, with no invented
   responsibilities, metrics, or team sizes.
4. **Given** the visitor's viewport is narrow, **When** these sections render, **Then** their
   content remains in a readable single-column flow with no clipping or horizontal overflow.

---

### User Story 3 - Explore the Wal ecosystem honestly (Priority: P3)

A peer developer or interested visitor learns which products Waldir is building, what each is, and
its real maturity, and can reach the corresponding product detail page when it exists.

**Why this priority**: The ecosystem is a required product subject, but it must not imply
availability that does not exist. Honest status presentation is a non-negotiable.

**Independent Test**: With approved product content, view the Wal Ecosystem section and confirm
both products appear with honest status wording, descriptions, and links only to destinations
that exist. Hover and keyboard states are observable without implying a live product.

**Acceptance Scenarios**:

1. **Given** approved product entries, **When** the section renders, **Then** Walday and Walplay
   each appear with a name, one-sentence description, and visible textual status.
2. **Given** a product detail page does not yet exist, **When** its card renders, **Then** no
   broken or speculative link is presented, and the card still conveys its status honestly.
3. **Given** product detail pages exist later, **When** the card link is activated, **Then** the
   visitor reaches that product's page, and adding a third product requires content work rather
   than a new layout.
4. **Given** the section renders, **When** its visuals are inspected, **Then** no screenshot,
   testimonial, user count, or metric implies finished functionality.

---

### User Story 4 - Use the page on any device and with assistive technology (Priority: P4)

A visitor using a phone, tablet, keyboard, screen reader, or reduced-motion preference can read
the whole page, navigate it, and reach contact without obstruction.

**Why this priority**: Accessibility and responsive usability are confirmed product principles,
not enhancements, and the page introduces repeated navigation and multiple interactive controls
for the first time.

**Independent Test**: Traverse the page at 375 px, 768 px, 1024 px, 1280 px, and 1440 px using a
keyboard, a screen reader, and an OS reduced-motion setting. Verify section order, no horizontal
overflow, focus visibility, menu operation, and meaningful image alternatives.

**Acceptance Scenarios**:

1. **Given** a 375 px viewport, **When** the page renders and is scrolled, **Then** no horizontal
   scrolling occurs and no content is clipped.
2. **Given** the mobile navigation is collapsed, **When** the trigger is activated by keyboard,
   **Then** the menu opens, exposes its expanded state, moves focus logically, closes with
   Escape, and returns focus to the trigger.
3. **Given** any focusable element, **When** it receives keyboard focus, **Then** a visible focus
   indicator is shown and is not obscured by overflow clipping or decorative shapes.
4. **Given** a screen reader, **When** the page is traversed by landmarks and headings, **Then**
   there is one H1, sections use a logical heading order, and decorative imagery is ignored.
5. **Given** the OS reduced-motion preference, **When** the page renders and navigation is used,
   **Then** no non-essential motion plays.

---

### User Story 5 - Read the page in the intended language and find it via search or sharing (Priority: P5)

A visitor can read the page in English or Spanish with equivalent content and without a duplicated
page implementation. A visitor who shares or searches for the page sees accurate, non-invented
titles and descriptions in the active locale.

**Why this priority**: Full bilingual parity and basic SEO are confirmed MVP scope (D-010); the
rendering strategy remains an open decision. Both locales must be complete without pre-empting that
decision.

**Independent Test**: Load the page in English and Spanish, confirm every visible string resolves
from translation resources, confirm the same sections and claims are present in both locales, and
confirm document language and metadata switch without a second page implementation.

**Acceptance Scenarios**:

1. **Given** the page loads, **When** its user-facing text is inspected, **Then** no component
   contains hardcoded copy and all strings resolve from structured translation resources.
2. **Given** the owner-approved English and Spanish resources exist, **When** the visitor uses the
   header language switcher, **Then** the paired `/es/` or English URL opens and presents the
   complete approved content in that URL's language. A missing key is a defect, not an approved
   partial-Spanish state.
3. **Given** the page is shared or indexed, **When** its metadata is inspected, **Then** there is
   one accurate title, one accurate description, and share metadata for each URL's locale, plus
   self-canonical and reciprocal `hreflang` (`en`, `es`, `x-default`) only when a base URL exists.
4. **Given** the approved rendering approach, **When** the page is fetched without client
   enhancement, **Then** it remains indexable and its primary content is present.

---

### Edge Cases

- **Missing approved content**: A section cannot be populated with approved content. The page must
  not ship invented or placeholder copy to fill it; the gap is recorded and release is blocked.
- **Conflicting or missing experience dates**: If dates are absent, incomplete, or contradictory,
  the section must not guess. The conflict is reported to the owner.
- **More roles or capabilities than the expected range**: If approved roles exceed six, or capability
  groups exceed six, the layout must not silently truncate, drop, duplicate, or invent entries; an
  owner-approved adaptation is required.
- **Missing contact destinations**: If no contact link is approved, the contact section must not
  fabricate an address or profile; release is blocked until a route is approved.
- **Product pages not yet built**: The ecosystem section must not emit links that lead nowhere.
- **Missing translation**: A key has no value in the active locale. The prescribed English fallback
  is shown as a runtime defect safeguard; a raw key or blank space must never render, and the defect
  blocks release rather than establishing an approved partial experience.
- **Switcher with pending Spanish**: Selecting Spanish while any required translation is unapproved
  is a release blocker. The runtime may show available approved Spanish plus the English fallback
  without inventing Spanish, but that state is a defect, not a publication state (D-010).
- **Long Spanish or long organization names**: Text expansion must wrap without clipping, overlap,
  or horizontal overflow, and cards must not use fixed heights.
- **Assets unavailable or failing to load**: Content, headings, and navigation must remain intact
  and readable; no layout collapse and no broken-image icon in place of meaningful content.
- **Reduced motion**: Scroll or menu animation must not play; navigation must still work.
- **Enlarged text**: Increasing browser text size must not clip section content or hide controls.
- **New-tab external link**: If an external destination opens a new browsing context, its
  accessible name must warn the visitor.
- **Very long page at mobile width**: Sticky header behavior, if introduced, must not cover anchors
  or focused content.
- **Status presented by color only**: A status tag must always carry text; color may not be the
  only signal.
- **One H1 violation**: Adding a section or card heading must not introduce a second H1.

## 4. Requirements *(mandatory)*

### 4.1 Page Composition and Section Order

- **FR-001**: The page MUST contain exactly these sections, once each, in this order: Header, Hero,
  Skills & Capabilities, About Me, Professional Experience, Wal Ecosystem, Contact, Footer.
- **FR-002**: No section may be omitted, merged, reordered, or duplicated to improve layout fit.
  A later order change MUST update this specification and the governing design documents first.
- **FR-003**: The page MUST NOT introduce additional content sections beyond the eight listed,
  including any invented section used to fill space.
- **FR-004**: The page MUST retain the reference's alternating light, white, and navy band rhythm
  and the diagonal section transitions at retained boundaries.
- **FR-005**: Every content section MUST expose a stable, unique in-page destination ID that also
  works as a direct URL fragment. The header navigation MUST reach the five content sections named
  in FR-008; the brand link MUST return to the top of the page (Hero), and the Footer MUST remain
  reachable through normal page scrolling. Hero and Footer do not receive separate header
  navigation entries, and no additional navigation destination may be introduced without owner
  approval.
- **FR-006**: The page MUST render exactly one H1, which is the hero headline; each section MUST
  use the next appropriate heading level for its title.

### 4.2 Header and Navigation

- **FR-007**: The header MUST present the personal brand (Waldir/Walfolio identity) as a link to
  the top of the page, plus primary navigation and a contact call to action.
- **FR-008**: Primary navigation MUST contain only About Me, Skills & Capabilities, Professional
  Experience, Wal Ecosystem, and Contact, in that order, using owner-approved labels. It MUST NOT
  add a Hero entry, a Footer entry, or any other destination without owner approval.
- **FR-009**: The header MUST NOT contain a cart, Shop, commerce, pricing, or unrelated
  navigation.
- **FR-010**: Header controls MUST be keyboard operable in a logical order, with meaningful
  accessible names and a visible focus indicator.
- **FR-011**: Activating an in-page navigation link MUST move the visitor to the linked section and
  MUST move keyboard focus to that section's heading or an equivalent focusable section start, so
  focus order is not lost.
- **FR-012**: Any animated scrolling MUST respect the reduced-motion preference; the destination
  MUST be reached either way.
- **FR-013**: At tablet and mobile widths, navigation MUST adapt into an accessible disclosure
  pattern; it MUST NOT rely on hover, and it MUST NOT hide destinations from keyboard users.
- **FR-014**: The collapsed navigation trigger MUST expose its expanded/collapsed state, close with
  Escape, close after a destination is chosen, and return focus to the trigger when closed without
  navigation.
- **FR-015**: The header call to action MUST lead to the approved contact destination or the
  Contact section, and MUST not be a dead link.
- **FR-016**: The header MUST include a language switcher for English and Spanish, visible at every
  supported width and not hidden inside the collapsed mobile menu. It MUST be labeled, keyboard
  operable, indicate the active language programmatically and visually, and link to the paired
  English or `/es/` URL (D-017). It is a Proposed addition, absent from the reference. Full bilingual parity
  (OD-01 / D-010) and approved copy in both languages still gate release (see FR-108, FR-110).
  While content is pending, the switcher MUST NOT present invented Spanish; an English fallback is
  a defect safeguard only and does not satisfy release (FR-109).
- **FR-017**: A bypass mechanism (skip link) MUST be the first focusable element and MUST target
  the main content.
- **FR-018**: The header MUST NOT overlap or obscure the top of the hero or the destination of any
  in-page link.

### 4.3 Hero

- **FR-019**: The hero MUST introduce Waldir as a software developer using the approved eyebrow,
  headline, and supporting paragraph, in the first-person voice where the copy allows.
- **FR-020**: Hero copy MUST describe professional focus and experience honestly, with no invented
  years of experience, availability, client names, logos, testimonials, or metrics.
- **FR-021**: The hero MUST present the approved primary action (contact path) and one secondary
  action leading to relevant portfolio content (for example the Wal Ecosystem or Professional
  Experience section).
- **FR-022**: Both hero actions MUST resolve to approved destinations and MUST be distinguishable
  as primary and secondary actions.
- **FR-023**: The hero MUST reproduce the reference's two-column composition: text on one side, and
  the approved portrait layered with the brush/geometric decorations on the other.
- **FR-024**: The portrait and brush asset MUST be owner-approved and real; until supplied, no
  fabricated or stock portrait may be substituted in a release build.
- **FR-025**: Decorative hero shapes MUST be hidden from assistive technology, and a meaningful
  portrait MUST have appropriate alternative text; if the portrait is purely decorative, it MUST
  be ignored by assistive technology.
- **FR-026**: The hero H1 MUST be the page's only H1 and MUST remain legible without clipping at
  all supported widths, including long Spanish headlines.

### 4.4 Skills & Capabilities

- **FR-027**: The section MUST render exactly the approved number of capability groups using the
  reference's card language (title, short description, icon) and MUST support 3–6 groups. Four is
  the reference visual baseline, not a required count: the grid MUST adapt its column count to the
  approved number and the viewport, and MUST NOT render empty, duplicated, or invented cards to
  reach four. Above six groups requires an owner-approved layout adaptation.
- **FR-028**: Capability content MUST describe actual professional capabilities, not commercial
  service offerings, and MUST NOT be a generic list of every technology the owner has touched.
- **FR-029**: The section MUST NOT present proficiency percentages, star ratings, skill bars, or
  any invented measure of expertise.
- **FR-030**: Technologies the owner is only learning MUST NOT be presented as established
  expertise; if such content is included, its wording MUST reflect the owner's approved framing.
- **FR-031**: Capability icons MUST be approved or recreated assets; each icon is decorative unless
  it carries meaning, in which case it needs an accessible name. No icon may be the only carrier of
  a capability label.
- **FR-032**: The section MUST use the reference's split section header (eyebrow, section heading,
  supporting text) and MUST NOT add a sales call to action from the template.

### 4.5 About Me

- **FR-033**: The About section MUST present approved first-person professional background and
  approach, in a natural tone, without generic marketing language.
- **FR-034**: The section MUST NOT invent personal details, biography, location, family, hobbies,
  or credentials.
- **FR-035**: The section MUST NOT display statistic cards, decorative metrics, or quantitative
  claims unless the owner supplies verified facts and explicitly approves their presentation
  (owner decision D3, OI-05).
- **FR-036**: The section MUST reproduce the reference's split composition (approved photograph and
  decorative circles beside the content), with the photograph owner-approved.
- **FR-037**: The section MUST NOT include a profile or résumé call to action unless an approved
  destination exists; no dead or placeholder link is permitted.
- **FR-038**: The section's heading and body MUST remain a single readable measure on small
  screens, and the photograph MUST not push the section heading below unrelated content.

### 4.6 Professional Experience

- **FR-039**: The section MUST present approved professional roles using the reference's role-card
  composition: organization identity, role title, date range, and a short approved description.
- **FR-040**: Every organization, role, date range, and description MUST come from owner-approved
  career content; none may be inferred, rounded up, or invented.
- **FR-041**: The section MUST NOT invent responsibilities, achievements, metrics, team sizes,
  reporting lines, or technologies.
- **FR-042**: Technologies MUST be shown only where the owner's approved role record includes them
  and MUST be accurate; no capability is implied beyond the approved record.
- **FR-043**: Organization marks or logos MUST appear only for real organizations with the
  owner's approval; otherwise the card MUST omit the mark rather than use a substitute.
- **FR-044**: Date ranges MUST be presented from approved date data in a locale-appropriate form;
  an unknown or partial date MUST be presented as approved, not guessed.
- **FR-045**: The section MUST render every approved role (expected range 1–6) and grow vertically
  as needed. If approved roles exceed six, the section MUST use an owner-approved adaptation (for
  example a longer list consistent with the same card language) rather than silently dropping roles
  or splitting one role into several cards.
- **FR-046**: The section MUST reproduce the reference's split composition (role cards beside the
  approved supporting photograph and decorations).
- **FR-047**: Descriptions MUST be concise enough to fit the card composition at supported widths
  without truncating meaning; content MUST NOT be clipped with hidden overflow to force fit.
- **FR-048**: The section MUST NOT present a downloadable CV, portfolio, or external profile link
  unless an approved destination exists.

### 4.7 Wal Ecosystem

- **FR-049**: The section MUST present the Wal ecosystem introduction and one card for Walday and
  one for Walplay, using the reference's project-card pattern (visual, name, description, status,
  detail link).
- **FR-050**: Each product card MUST state its maturity explicitly in text using one of the three
  owner-approved availability states — In development, Functional prototype, Available — and the
  owner-approved state for that product (D-012; OD-04). It MUST NOT imply that an unfinished product
  is released, publicly available, or production-ready.
- **FR-051**: The section MUST NOT publish availability dates, committed roadmaps, user counts,
  traction claims, testimonials, pricing, or purchase actions.
- **FR-052**: Product visuals MUST be approved assets that do not imply finished functionality; if
  no approved visual exists, the card MUST use an approved non-deceptive presentation rather than a
  fabricated screenshot.
- **FR-053**: A detail link MUST be present only when the destination exists and is approved
  (DEF-12); otherwise the card MUST convey status without a broken or speculative link.
- **FR-054**: The card grid MUST accept additional Wal products as content additions without a
  layout redesign, keeping the two-column desktop pattern and the documented reflow.
- **FR-055**: The section MUST remain a portfolio presentation, not a product marketing or sales
  surface; it MUST NOT add commercial calls to action from the template.
- **FR-056**: Any non-Wal selected project shown MUST use the same card language and the same
  honesty rules; adding one is not required by this specification.

### 4.8 Contact

- **FR-057**: The contact section MUST present an approved personal invitation and direct
  contact links, using the reference's navy band with inverted filled and outlined actions.
- **FR-058**: The section MUST NOT contain a contact form, form fields, any submission mechanism,
  backend message handling, an external form service, or message storage, and MUST NOT depend on a
  backend or third-party form (OD-02 resolved by D-011).
- **FR-059**: The section MUST NOT invent an email address, social profile, phone number, or
  response-time promise.
- **FR-060**: Each contact action MUST lead to an owner-approved destination and MUST be clearly
  identifiable, with a meaningful accessible name that does not rely on "click here".
- **FR-061**: External destinations MUST be identifiable as external, and if a destination opens a
  new browsing context, that behavior MUST be announced to assistive technology.
- **FR-062**: Contact links MUST be keyboard operable with visible focus, and MUST remain legible
  on the dark navy surface at every supported width.
- **FR-063**: The section MUST NOT claim availability for hire, response times, or service terms
  unless the owner explicitly approves that wording.

### 4.9 Footer

- **FR-064**: The footer MUST reinforce the Waldir/Walfolio identity with the approved wordmark and
  a short approved line.
- **FR-065**: The footer MUST include an Explore group linking to existing page sections and a
  Connect group linking to approved contact/social destinations. Every footer link MUST resolve to
  a real section or approved destination; duplicate or meaningless links are prohibited.
- **FR-066**: The footer MUST NOT include a newsletter, email capture, Shop, Cart, Utility Pages,
  blog, or unrelated commercial content.
- **FR-067**: Social icons MUST have accessible labels and MUST correspond to real, owner-approved
  profiles; icon-only links without accessible names are prohibited.
- **FR-068**: Footer navigation and contact links MUST share the same approved destinations as the
  header and contact section; the page MUST NOT present conflicting destinations for the same
  action.
- **FR-069**: The footer MUST include a copyright/legal line only if the owner approves its wording;
  no invented legal entity or registration is permitted.
- **FR-070**: The footer MUST preserve the reference's navy surface and straight top edge, and its
  content MUST reflow without horizontal overflow on small screens.

### 4.10 Content Integrity and Honesty

- **FR-071**: All page content MUST originate from owner-approved content records in the
  repository; no section may ship with placeholder, lorem ipsum, or invented final copy.
- **FR-072**: No metric, statistic, testimonial, client logo, award, certification, or achievement
  may appear unless the owner has supplied it as verified.
- **FR-073**: Wal product maturity wording MUST be consistent between the ecosystem section and
  any approved product content, and MUST NOT be softened into an availability claim.
- **FR-074**: Content that is missing at implementation time MUST be recorded as an open item, not
  filled with a reasonable-sounding invention.
- **FR-075**: Content claims MUST NOT exceed what the owner's approved record supports, including
  technologies, seniority, and scope.
- **FR-076**: Any temporary development placeholder MUST be clearly marked as such and MUST be
  removed before release; a release candidate MUST contain zero placeholders.

### 4.11 Visual Fidelity and Token Governance

- **FR-077**: Every visual value MUST come from the governed design tokens; arbitrary colors,
  spacing, radii, shadows, or font sizes that bypass the token system are prohibited.
- **FR-078**: The page MUST reproduce the verified reference proportions, spacing rhythm,
  typography hierarchy, alignment, backgrounds, card composition, and diagonal transitions at the
  1440 px desktop reference, subject to available source precision.
- **FR-079**: The page MUST preserve the reference's distinctive identity elements: the hero
  brush/portrait composition, geometric decorations, capability and project card language, the
  navy contact band, and the alternating band rhythm.
- **FR-080**: The page MUST NOT substitute Walday or Walplay branding, colors, or visual identity
  for the Airfolio visual language.
- **FR-081**: The page MUST NOT add new visual sections, filler panels, or decorative content to
  occupy space left by omitted template sections.
- **FR-082**: Any unavoidable deviation (missing assets, text expansion, accessibility correction)
  MUST be documented with its cause and reviewed, never hidden.
- **FR-083**: Provisional token values (Approx./Proposed) MUST NOT be described as verified, and
  token changes MUST update `design-system.md` first.
- **FR-084**: The primary teal button contrast gap (approximately 4.1:1 with white text,
  OI-15 / DEF-06) MUST be handled with a separate provisional token for text-bearing primary
  buttons, recorded in `design-system.md` as Proposed/Provisional with a calculated white-text
  contrast of at least 4.5:1. The verified reference teal `color.teal-primary` MUST remain
  documented and unchanged, the provisional token MUST NOT be applied to other teal elements
  without design validation, and the final visual treatment MUST remain OQ-07 / OI-15 open. The
  provisional token MUST NOT be presented as a WCAG conformance claim for the page.

### 4.12 Responsive Behavior

- **FR-085**: The page MUST be usable at mobile, tablet, and desktop widths using the approved
  breakpoints, and MUST be validated at 375, 768, 1024, 1280, and 1440 px.
- **FR-086**: No horizontal overflow, clipped content, or hidden section may occur at any supported
  width; overflow must be corrected at the source, never masked globally.
- **FR-087**: Card grids MUST reflow by available width and approved count: the capability grid
  shows 3–4 groups in one desktop row (equal columns matched to the count), 5–6 groups across no
  more than three columns without a lone orphaned card, two columns at tablet width, and one column
  on mobile. Experience role cards form a single vertical list that stacks beside or below the
  supporting photograph as width decreases. Split layouts MUST stack when the text measure can no
  longer be supported.
- **FR-088**: All content sections MUST remain present and in order at every width; none may be
  hidden or collapsed to simplify the small-screen layout.
- **FR-089**: Cards and content blocks MUST NOT use fixed heights; layouts MUST tolerate long
  Spanish strings, long organization names, and enlarged text.
- **FR-090**: The effective interactive target area of every control and standalone link MUST be at
  least 44 × 44 CSS px at every supported width. The effective area includes padding and spacing,
  not only the visible icon or text bounds. This applies to header and navigation links, buttons and
  controls, standalone card links and actions, footer link lists, and contact links and actions.
  Links embedded in running paragraphs or continuous prose are explicitly exempt because a 44 px
  area would disrupt text flow. 44 × 44 is Walfolio's design standard; the WCAG 2.2 minimum of
  24 × 24 CSS px and its inline-link exception are a floor, not the target. A standalone control or
  link below 44 × 44 MUST NOT be silently accepted.
- **FR-091**: Decorations and diagonal dividers MUST be reduced or repositioned on small screens as
  needed and MUST NOT cause overflow or cover content, focus indicators, or controls.
- **FR-092**: Tablet and mobile behavior MUST be documented as Proposed adaptations and MUST NOT be
  described or accepted as verified reference design.

### 4.13 Accessibility

- **FR-093**: The page MUST use semantic HTML with a logical landmark structure, one `main`
  landmark, one H1, and a heading hierarchy that reflects section nesting.
- **FR-094**: The skip mechanism MUST be the first focusable element and MUST be visible when
  focused.
- **FR-095**: Every interactive element MUST be keyboard operable, have a meaningful accessible
  name, follow a logical focus order, and have a visible focus indicator that is not clipped.
- **FR-096**: Navigation state (expanded/collapsed) MUST be conveyed programmatically and visually,
  and MUST NOT rely on color alone.
- **FR-097**: Meaningful images MUST have appropriate alternative text; decorative images and
  shapes MUST be ignored by assistive technology.
- **FR-098**: Status information, including Wal product maturity, MUST be presented as text using
  the approved availability vocabulary (D-012); color may reinforce but not replace it.
- **FR-099**: All text and meaningful UI MUST use token pairs whose contrast has been assessed;
  unresolved contrast MUST block the affected element's release rather than ship unassessed.
- **FR-100**: Motion MUST respect the reduced-motion preference, and no essential information or
  navigation may depend on motion.
- **FR-101**: The page MUST NOT autoplay media, carousels, or decorative animation.
- **FR-102**: Automated accessibility assertions MUST cover the complete page, and manual keyboard
  and focus verification MUST be performed and recorded; automated checks alone are not proof.
- **FR-103**: The page MUST NOT claim any formal accessibility conformance level. It MUST apply
  WCAG 2.2 AA as the internal target (D-014); accessibility acceptance describes the implemented
  baseline only.
- **FR-104**: Content MUST remain readable and operable when text is enlarged; controls MUST not
  become unreachable or overlap.

### 4.14 Internationalization

Full bilingual parity is required by D-010. The fallback rules below remain as runtime defect
handling and do not permit a partial Spanish release.

- **FR-105**: English MUST be the default language, and the document language MUST reflect the
  active locale.
- **FR-106**: All user-facing page text MUST be externalized into structured translation resources
  organized by section/interface area; hardcoded component copy is prohibited.
- **FR-107**: The page MUST use one content structure for both languages; duplicating the page
  implementation per language is prohibited.
- **FR-108**: English and Spanish MUST provide equivalent experiences. Every required section,
  navigation label, status, action, metadata value, and social sharing value MUST have owner-approved
  copy in both languages (OD-01 / D-010). Translations MUST read naturally rather than literally;
  product names, technologies, and proper nouns remain unchanged. Machine translation and invented
  Spanish are prohibited.
- **FR-109**: When a translation is missing at runtime, the page MUST fall back to English
  predictably and MUST NOT render a raw key, an empty element, or a mixed-language fragment. A
  mixed-language fragment is a single string or label that mixes languages or is half-translated;
  falling back a whole key to its complete English string is the required behavior and is not such
  a fragment. This fallback is a defect safeguard only and never satisfies FR-108 or release.
- **FR-110**: The language switcher MUST link to the paired English or `/es/` URL and preserve the
  in-page fragment. Each URL MUST render its own document language, title, description, share
  metadata, and locale signals. A stored preference MUST NOT override the requested URL, and no
  automatic redirect occurs. Any redirect or fallback preserves the requested language: a Spanish
  URL redirects only to `/es/`, never to English, and vice versa. Canonical/`hreflang` are emitted
  only when an approved base URL exists.
- **FR-111**: Locale-sensitive values, including experience date ranges, MUST be presented from
  approved data in a locale-appropriate form rather than duplicated as language-specific strings.
- **FR-112**: Metadata MUST match the URL's locale. Once an approved absolute base URL exists, each
  English and Spanish URL MUST emit one self-canonical and reciprocal `hreflang` links for `en`,
  `es`, and `x-default` (English). While no approved base URL exists, no canonical or `hreflang` MAY
  be emitted.
- **FR-113**: No i18n library or router may be selected by this specification; D-017 approves the
  static `/es/` URL pairs and build-time prerendering with the existing React/Vite stack.
- **FR-114**: Navigation labels, headings, and button labels MUST tolerate Spanish text expansion
  without clipping or truncation.

### 4.15 SEO and Metadata

- **FR-115**: The page MUST have one accurate, page-specific title and one accurate description
  per active locale, describing Waldir's professional portfolio without keyword stuffing or
  invented claims. Approved English and Spanish metadata records are required for release (D-010);
  the approved English record may be used at runtime only as a defect fallback. Machine translation
  is prohibited.
- **FR-116**: The page MUST expose share metadata (including a share title, description, and image
  where an approved asset exists) for each locale, consistent with the visible content; both locale
  records are required for release (D-010).
- **FR-117**: Each English and Spanish URL MUST emit at most one self-referencing canonical
  destination derived from a single owner-approved absolute base URL, and MUST NOT emit conflicting
  canonical or duplicate-content signals. While no approved base URL exists, no canonical link MAY
  be emitted and release remains blocked; a placeholder, relative, or guessed domain MUST NOT be
  emitted.
- **FR-118**: The page MUST use semantic document structure so its main content, sections, and
  links are understandable without styling.
- **FR-119**: The page MUST be indexable and its primary content must be available under the
  approved rendering approach; this specification MUST NOT select or assume a rendering strategy
  (DEF-01).
- **FR-120**: Metadata MUST NOT promise features, products, or availability that the page does not
  present.

### 4.16 Testing and Quality Gates

- **FR-121**: Automated tests MUST verify the presence, uniqueness, and order of the eight
  sections and the single H1.
- **FR-122**: Automated tests MUST verify every navigation, contact, profile, and detail link
  resolves to an approved destination and that no dead or placeholder link is rendered.
- **FR-123**: Automated tests MUST verify the mobile navigation's keyboard behavior, expanded
  state, Escape handling, and focus return.
- **FR-124**: Automated tests MUST verify external-link identification, accessible names, and
  new-context announcements.
- **FR-125**: Automated tests MUST verify that user-facing copy resolves from translation
  resources, that English fallback works, and that no raw keys render.
- **FR-126**: Automated tests MUST verify the page metadata: title, description, canonical, share
  metadata, and language signals.
- **FR-127**: Automated accessibility assertions MUST run over the complete page, and the test
  suite MUST fail on unexpected console warnings, console errors, or unhandled rejections.
- **FR-128**: Visual validation MUST compare the rendered desktop page with the verified reference
  exports and record each documented deviation; tablet and mobile MUST be validated against the
  proposed adaptations only.
- **FR-129**: The canonical quality gates (`lint`, `format:check`, `typecheck`, `test`, `build`)
  MUST pass with zero warnings before the page is considered complete.
- **FR-130**: No test may depend on real network access, and no test may lower coverage thresholds
  to pass.
- **FR-131**: Automated and manual target-size validation MUST apply the element-category rule from
  FR-090: controls and standalone links are checked against a 44 × 44 CSS px effective area
  including padding, while links inside running text are exempt. Target-size findings on controls
  or standalone links MUST fail the check rather than be suppressed.

## 5. Key Entities *(content model, documentation level)*

These entities describe what the page consumes. They are authored in the repository and
version-controlled; no CMS or database is introduced.

- **Page Section**: An ordered region of the landing page. Key attributes: stable identifier,
  heading, navigation label, band/surface status, position, content requirements.
- **Approved Content Record**: The owner-approved source for a piece of page copy or data. Key
  attributes: section, field, approved text/value, language availability, approval reference.
- **Role Entry**: One professional experience item. Key attributes: organization, role title, start
  and end date (or approved present form), approved description, technologies (optional), asset
  (optional). Constraint: every field is owner-approved; no inferred values.
- **Capability Entry**: One capability card. Key attributes: title, description, icon asset,
  approval status. Constraint: describes capability, not a commercial service; no proficiency
  measure.
- **Product Entry**: One Wal product. Key attributes: name, approved honest description, an approved
  availability state drawn from the D-012 vocabulary, detail destination (optional), approved visual
  (optional).
- **Contact Destination**: An approved way to reach the owner. Key attributes: type (email or
  profile), label, destination, external flag, new-context behavior. Constraint: approved only.
- **Navigation Target**: An in-page destination or approved external destination used by the
  header or footer. Key attributes: label, target, location. Constraint: unique and resolvable.
- **Translation Resource**: Structured user-facing strings for a locale. Key attributes: locale,
  section-scoped keys, English fallback. Constraint: one key set per page structure.
- **Asset**: A page visual. Key attributes: role (meaningful or decorative), alternative text (if
  meaningful), approved source and rights, aspect/dimension behavior.
- **Metadata Record**: Page-level discovery data. Key attributes: title, description, canonical,
  share image, language alternates.

## 6. Success Criteria *(mandatory)*

### 6.1 Measurable Outcomes

- **SC-001**: 8 of 8 approved sections render exactly once, in the approved order, with no
  additional content section.
- **SC-002**: 100% of rendered user-facing strings resolve from translation resources; 0 hardcoded
  component copy and 0 raw translation keys appear.
- **SC-003**: 0 content claims on the page lack an owner-approved content record; 0 placeholders,
  invented metrics, logos, testimonials, or availability claims remain in a release candidate.
- **SC-004**: 100% of rendered links resolve to an approved destination; 0 broken, dead, or
  speculative links.
- **SC-005**: 0 horizontal overflow and 0 clipped content at 375, 768, 1024, 1280, and 1440 px.
- **SC-006**: Keyboard traversal reaches every interactive element in logical order with 0 traps,
  and every focus stop shows a visible focus indicator.
- **SC-007**: Automated accessibility assertions report 0 violations on the complete page at
  release; any contrast finding is corrected at the token level or covered by an explicitly
  approved exception, never suppressed.
- **SC-008**: 5 of 5 canonical quality gates pass with 0 warnings and 0 unexpected console output.
- **SC-009**: The desktop page matches the verified reference's band order, split/grid composition,
  and diagonal transitions, with 0 undocumented deviations.
- **SC-010**: A visitor can identify Waldir's role and reach a contact action from the opening
  screen without scrolling beyond the hero, confirmed in review.
- **SC-011**: With the header language switcher used to move from `/` to `/es/`, 100% of available
  keys render Spanish, missing keys fall back to English, the shared page structure is unchanged,
  and the URL is the Spanish counterpart.
- **SC-012**: At release, each English and Spanish URL exposes exactly one accurate title, exactly
  one approved description, and the required share metadata for its locale (approved localized copy,
  or the approved English fallback, never machine translation). Each URL emits at most one
  self-referencing canonical derived from the approved absolute base URL, plus reciprocal
  `hreflang` for `en`, `es`, and `x-default` when Spanish is approved for release and that base URL
  exists. While the base URL or metadata copy is unapproved, no canonical, `hreflang`, or invented
  description is emitted and release stays blocked.
- **SC-013**: The release candidate contains 0 unapproved assets and 0 placeholder images.

## 7. Acceptance Criteria *(mandatory)*

Each criterion is conditional only where it depends on owner-supplied content or an unresolved
decision; the dependency is named.

### 7.1 Composition and Navigation

- **AC-001**: The page renders Header, Hero, Skills & Capabilities, About Me, Professional
  Experience, Wal Ecosystem, Contact, and Footer once each, in that order.
- **AC-002**: No trust strip, testimonials, FAQs, blog, newsletter, Shop, Cart, or Utility Pages
  content appears.
- **AC-003**: The header presents exactly the five primary destinations from FR-008, in order; each
  moves to its section, works as a direct URL fragment, and transfers keyboard focus to the
  destination heading or focusable section start. The brand link returns to the top of the page.
- **AC-004**: The header contains no commerce navigation and no dead link.
- **AC-005**: The skip link is the first focusable element, becomes visible on focus, and targets
  the main content.
- **AC-006**: At tablet and mobile widths, the navigation collapses into an accessible disclosure
  that opens, closes, reports state, supports Escape, and returns focus correctly.
- **AC-007**: The page has exactly one H1 and a logical heading order across all sections.

### 7.2 Hero

- **AC-008**: With approved hero content, the hero presents the eyebrow, H1, supporting paragraph,
  primary contact action, and secondary work/ecosystem action, all resolving to approved targets.
- **AC-009**: The hero composition reproduces the reference split, portrait, brush, and decorations,
  with the approved portrait; no fabricated portrait appears in a release build.
- **AC-010**: Hero copy contains no invented experience claims, client names, logos, metrics, or
  availability statements.
- **AC-011**: Decorative hero assets are ignored by assistive technology; a meaningful portrait has
  appropriate alternative text.

### 7.3 Skills

- **AC-012**: With approved capability content, the section renders exactly the approved number of
  capability cards (3–6) with approved titles and descriptions; no empty, duplicated, or fabricated
  card fills the grid; the layout reflows without clipping as specified in FR-087.
- **AC-013**: The section contains no service-sales framing, proficiency percentages, ratings, or
  invented expertise measures.
- **AC-014**: Capability meaning is never carried by an icon alone.

### 7.4 About

- **AC-015**: With approved biography content, the About section renders first-person approved copy
  and the approved photograph in the reference split composition.
- **AC-016**: The section contains no statistic cards, decorative metrics, or invented personal
  details.
- **AC-017**: No profile/résumé action appears unless an approved destination exists.

### 7.5 Experience

- **AC-018**: With approved role content, every role card shows a real organization, role title,
  date range, and approved description with no invented detail.
- **AC-019**: Date ranges render from approved data in a locale-appropriate form; no date is
  guessed when incomplete.
- **AC-020**: Organization marks appear only for approved real organizations; otherwise the card
  omits the mark.
- **AC-021**: Every approved role renders without truncation, omission, or splitting; the section
  grows vertically instead of preserving a fixed height; no invented role fills the list; more than
  six roles uses an owner-approved adaptation.
- **AC-022**: The section reproduces the reference split with the approved supporting photograph
  and decorations.

### 7.6 Wal Ecosystem

- **AC-023**: With approved product content, Walday and Walplay each render with name, approved
  description, and visible textual maturity status.
- **AC-024**: No availability, release, pricing, roadmap-date, metric, testimonial, or user-count
  claim appears.
- **AC-025**: Cards expose a detail link only for destinations that exist; otherwise no broken or
  speculative link is rendered.
- **AC-026**: Product visuals, when present, are approved and do not imply finished functionality.
- **AC-027**: The grid remains two columns on desktop and accepts an additional product entry
  without a layout change.

### 7.7 Contact and Footer

- **AC-028**: With approved contact destinations, the contact band renders the approved invitation
  and working direct contact actions with inverted reference styling.
- **AC-029**: The page contains no contact form, input field, or submission mechanism.
- **AC-030**: No email address, profile, phone number, availability, or response-time claim is
  invented.
- **AC-031**: External destinations are identifiable, and new-context behavior is announced;
  every action has a meaningful accessible name.
- **AC-032**: The footer presents the approved identity and short line, Explore and Connect groups,
  and no newsletter, commerce, or blog content.
- **AC-033**: Footer destinations match the header and contact destinations; social links have
  accessible labels and correspond to approved profiles.

### 7.8 Visual Fidelity

- **AC-034**: At 1440 px, the rendered page preserves the reference band order, split and grid
  compositions, diagonal transitions, card language, and typography hierarchy.
- **AC-035**: No visual value bypasses the design tokens; no Wal product branding replaces the
  Airfolio identity.
- **AC-036**: Every deviation from the reference is documented with its cause and does not
  contradict a Verified token or composition.
- **AC-037**: No invented section, filler panel, or decorative content occupies space left by
  omitted template sections.
- **AC-060**: Text-bearing primary buttons use the provisional `color.teal-primary-accessible`
  token whose white-text contrast is verified at ≥4.5:1 in `design-system.md`; `color.teal-primary`
  remains documented unchanged; the token is not applied to other teal elements; OQ-07 / OI-15
  remains open; and no WCAG conformance level is claimed.

### 7.9 Responsive and Accessibility

- **AC-038**: The page has no horizontal overflow and no clipped content at 375, 768, 1024, 1280,
  and 1440 px.
- **AC-039**: All eight sections remain present, ordered, and readable at every validated width.
- **AC-040**: Every control and standalone link — header and navigation, buttons, standalone card
  actions, footer link lists, and contact actions — has an effective target area of at least
  44 × 44 CSS px at every validated width, measured including padding and spacing rather than the
  visible glyph alone. Inline links inside running text are exempt. No standalone-link or control
  failure is waived.
- **AC-041**: All interactive elements are keyboard operable in a logical order with visible focus;
  no trap exists and no focus ring is clipped by overflow or decoration.
- **AC-042**: Automated accessibility assertions pass over the complete page, and manual keyboard
  and focus verification is recorded.
- **AC-043**: Reduced-motion mode suppresses non-essential motion; navigation and content remain
  fully usable.
- **AC-044**: Status and navigation state are conveyed by text/programmatic state, not color alone.
- **AC-045**: Content remains readable and operable with enlarged text, with no hidden or
  overlapping controls.
- **AC-046**: No formal accessibility conformance level is claimed in page copy or documentation;
  WCAG 2.2 AA is the internal target (D-014).

### 7.10 Language and Metadata

- **AC-047**: The document language matches the active locale, and English is the default.
- **AC-048**: All user-facing text is externalized; eligible English and Spanish text is complete,
  and a missing translation falls back to English only as a defect safeguard, never rendering a key,
  blank, or mixed-language fragment.
- **AC-049**: One shared page structure serves both languages with equivalent content; no duplicated
  page implementation exists, but each language has its own prerendered document and URL.
- **AC-050**: The header language switcher is labeled, keyboard operable, indicates the active
  language programmatically and visually, and links to the paired English or `/es/` URL while
  preserving the fragment. Document `lang`, title, description, share metadata, and locale signals
  match the URL; no canonical or `hreflang` appears while the base URL is unapproved.
- **AC-051**: Each English and Spanish URL exposes one accurate title, description, and share
  metadata for its locale, and at most one self-canonical derived from the approved absolute base
  URL. Release requires approved English and Spanish metadata records (D-010); English fallback is
  defect handling only, never machine translation. No canonical or `hreflang` appears while that
  base URL is unapproved, and no placeholder domain is used.
- **AC-052**: With full Spanish parity approved for release and an approved absolute base URL,
  each URL emits reciprocal `hreflang` links for `en`, `es`, and `x-default` (English); all emitted
  metadata reflects the URL's locale.
- **AC-053**: The page is indexable under the D-017 rendering approach (build-time prerender with
  the existing React/Vite stack); DEF-01 measurement evidence remains open.
- **AC-054**: Metadata contains no invented feature, product, or availability claim.

### 7.11 Quality Gates

- **AC-055**: `lint`, `format:check`, `typecheck`, `test`, and `build` pass with zero warnings.
- **AC-056**: The test suite fails on unexpected console warnings, console errors, or unhandled
  rejections and performs no real network calls.
- **AC-057**: Automated tests cover section presence and order, navigation and link resolution,
  mobile menu keyboard behavior, external link handling, translation resolution and fallback, and
  metadata.
- **AC-058**: Visual validation evidence is captured from the running implementation at the
  reference width and the proposed responsive widths; no mockup or design reference is presented
  as implemented evidence.
- **AC-059**: The release candidate contains no placeholder copy, image, or link.

## 8. Assumptions

- **A-001**: Spec 001 is present in `develop` and its tokens, shell, and quality scripts are the
  starting point for this page.
- **A-002**: The owner supplies all final copy, professional records, each product's availability
  state (the vocabulary is approved by D-012), contact destinations, imagery, wordmark, favicon, and
  icon assets. They are content dependencies, not deliverables of this specification.
- **A-003**: The section order in §2.3 is owner-confirmed (2026-11-28, ADR D-002); per-section
  visual compositions remain Proposed, and design-document status updates are a separate docs task.
- **A-004**: The reference is desktop-only; tablet and mobile behavior is a documented proposal
  that cannot be validated against Figma.
- **A-005**: Contact uses direct contact links only — email (`mailto:`), LinkedIn, GitHub, or another
  owner-approved channel. No contact form, backend message handling, external form service, or
  message storage is part of this page. OD-02 is resolved by D-011; the destination URLs remain
  OQ-06 content, and the invitation and link labels remain OQ-13 content.
- **A-006**: Walday and Walplay detail pages are internal Walfolio pages that may be delivered
  after this specification; the landing page must not link to them before they exist.
- **A-007**: English is the default language; the header language switcher ships on this page by
  owner decision. Full bilingual parity is required by D-010 and gates release. Per-key English
  fallback is a defect safeguard, not an approved partial-Spanish state.
- **A-008**: No analytics, tracking, backend, CMS, or third-party marketing service is introduced.
- **A-009**: The canonical quality gates and the existing CI/hook configuration remain in force
  and are not redefined by this specification.
- **A-010**: A reasonable default exists for section headings and navigation labels that mirror the
  approved section subjects, but final labels remain owner-approved copy.
- **A-011**: The primary action is implemented with the provisional `color.teal-primary-accessible`
  token in `design-system.md` (white text at ≈4.62:1); implementation approved 2026-11-28. OQ-07 /
  OI-15 remains open for final visual sign-off. The site's WCAG 2.2 AA target is internal (D-014), so
  neither the button treatment nor the page may be described as WCAG-conformant.
- **A-012**: Capability and role counts are content-driven; the reference counts (four capability
  cards, the reference's role cards) are visual baselines, not fixed layout constraints.
- **A-013**: Every approved role (1–6) renders as a detailed card list; no summary-only substitute
  replaces the role list (OQ-02 resolved 2026-11-28).
- **A-014**: While OQ-09 is pending, the hero H1 uses a provisional structural identity label
  permitted by A-010 and is replaced by approved copy before release; no headline claim is invented.
- **A-015**: No lorem ipsum or invented filler enters the content catalogue or components; pending
  content renders through `PendingContent`/`AssetSlot` markers, stays clearly marked, and must be
  removed before release (FR-071, FR-076).

## 9. Open Questions and Owner Decisions

Everything below blocks at least one acceptance criterion except rows explicitly marked resolved.
Resolved rows are retained for traceability and no longer block their original criterion: OQ-01,
OQ-02, OQ-04, and OQ-08 are resolved; OQ-07 is approved for implementation with final visual
sign-off still open; OD-01 is resolved to full parity (D-010), but the approved English and Spanish
content needed to satisfy it still blocks release. Nothing here may be resolved by implementation
convenience.

### 9.1 Owner decisions

| ID | Decision needed | Related | Blocks |
| --- | --- | --- | --- |
| OQ-01 | **Resolved 2026-11-28** — order confirmed as Header → Hero → Skills & Capabilities → About Me → Professional Experience → Wal Ecosystem → Video Introductions → Life Outside Code → Contact → Footer (fixed by D-013, 2026-12-02). Skills, About, and Experience may not be merged. Per-section compositions remain Proposed | OD-05 / D-013, OI-02 | Nothing for order; per-section visual validation remains |
| OQ-02 | **Resolved 2026-11-28** — every approved role (1–6) renders as a detailed card list; no summary-only substitute | OD-08, OI-06 | AC-018, AC-021 (approved content still required) |
| OQ-03 | Confirm the approved capability groups (3–6) and their wording | OI-04 | AC-012 |
| OQ-04 | **Resolved 2026-11-28** — the header language switcher ships on this page. OD-01 is resolved to full parity by D-010; approved copy in both languages gates release | OD-01, OI-10, D-010 | release (full parity content) |
| OQ-05 | Approve each product's availability state and whether any public destination exists to link to. The three-state vocabulary is approved (D-012); no state is assigned yet | OD-04, D-012, DEF-10, DEF-12 | AC-023–AC-025 |
| OQ-06 | Approve the contact destination URLs and the footer Connect destinations (email address, LinkedIn, GitHub, or another owner-approved channel). The mechanism is resolved to direct links only (D-011); the invitation and link labels remain OQ-13 | OD-02, D-011, OI-09, DEF-07 | AC-028, AC-030, AC-033 |
| OQ-07 | **Implementation approved 2026-11-28** — use the provisional darker teal token. The final visual treatment remains open and independent of the site-wide accessibility target (D-014): approve the provisional token, a large-text label with the reference teal, or a documented exception | OI-15, DEF-06 | AC-060, final visual sign-off |
| OQ-08 | **Resolved 2026-11-28** — the header is non-sticky for this release; no sticky behavior or scroll-margin work is required | OI-01 | none (AC-003/AC-038 satisfied by non-sticky) |
| OQ-24 | Approve the absolute production base URL used to derive self-canonical and reciprocal `hreflang` links for the English and `/es/` URLs. **No URL supplied as of 2026-11-28**; emit no canonical or `hreflang` until approved | DEF-03, D-017 | AC-051, AC-052, release |

### 9.2 Missing content

| ID | Missing content | Section | Blocks |
| --- | --- | --- | --- |
| OQ-09 | Hero eyebrow, H1, supporting paragraph, and CTA labels | Hero | AC-008, AC-010 |
| OQ-10 | Approved biography and About section wording | About Me | AC-015, AC-016 |
| OQ-11 | Approved professional roles: organizations, titles, dates, descriptions, technologies | Professional Experience | AC-018–AC-022 |
| OQ-12 | Approved Walday and Walplay one-sentence descriptions | Wal Ecosystem | AC-023 |
| OQ-13 | Approved contact invitation and Contact/Footer link labels | Contact, Footer | AC-028, AC-031 |
| OQ-14 | Approved footer short line and legal/copyright wording, if any | Footer | AC-032, AC-033 |
| OQ-15 | Page title, meta description, and share copy in English and Spanish (both required before release by D-010) | Metadata | AC-051, AC-054 |
| OQ-16 | Navigation, language-switcher, and section labels in both languages (full parity required by D-010) | Header, all sections | AC-003, AC-050 |

### 9.3 Missing assets and rights

| ID | Missing asset | Needed for | Blocks |
| --- | --- | --- | --- |
| OQ-17 | Walfolio/Waldir wordmark and favicon | Header, Footer, browser identity | AC-032, AC-059 |
| OQ-18 | Hero portrait cutout and brush stroke | Hero | AC-009 |
| OQ-19 | About photograph | About Me | AC-015 |
| OQ-20 | Professional Experience supporting photograph and real organization marks | Professional Experience | AC-020, AC-022 |
| OQ-21 | Walday and Walplay approved visuals | Wal Ecosystem | AC-026 |
| OQ-22 | Capability icons, social icons, and decorative shapes/line art | Skills, Contact, Footer, Hero | AC-014, AC-033 |
| OQ-23 | Share image | Metadata | AC-051 |

### 9.4 Items that remain open by governance

- Rendering strategy (DEF-01) and indexability evidence (AC-053) remain open; this specification
  requires indexability without selecting the approach.
- Router (DEF-14), i18n library (DEF-15), SSG tool (DEF-16), and hosting (DEF-03) remain open.
- The WCAG 2.2 AA internal target is resolved (OD-06 / D-014); OI-15 remains open, and no public
  conformance claim is made.
- Additional CI gates (DEF-19) remain unapproved.

## 10. Out of Scope

- Walday and Walplay detail pages and their content.
- Video introductions, Life Outside Code / Zelda, blog, newsletter, shop, cart, testimonials,
  client logos, and FAQs.
- Backend, database, CMS, authentication, analytics, tracking, and contact forms.
- Interactive features unrelated to presentation, including carousels and accordions from omitted
  template sections.
- Invented content, placeholder statistics, fictional achievements, and fabricated assets.
- Visual redesign of the Airfolio template, new visual identities, or Wal product colors replacing
  the Airfolio palette.
- Changes to the constitution, Product Overview, design documents, or existing quality gates as a
  side effect of implementing this page.

## 11. Dependencies

- Approved content records for every section (OQ-09–OQ-16), including language-switcher labels.
- Approved assets and rights (OQ-17–OQ-23).
- Remaining owner decisions: OQ-03, OQ-05, OQ-06, OQ-07 final visual sign-off, and OQ-24. OQ-01,
  OQ-02, OQ-04, and OQ-08 are resolved; OD-01 is resolved to full parity (D-010), and approved
  English and Spanish content remains required for release.
- Foundation tokens and primitives from Spec 001, including the shared focus and reduced-motion
  behavior.
- Product detail destination approval before any product card link is activated.
- An approved absolute production base URL before canonical or `hreflang` links can be emitted
  (OQ-24).
- The D-017 prerendering implementation before indexability can be demonstrated.

## 12. Release Readiness

The page is release-ready only when every acceptance criterion in Section 7 is satisfied, every
blocking open question in Section 9 is resolved with owner approval, the owner-approved English and
Spanish content and localized metadata required by D-010 are delivered, zero placeholders remain, the
desktop page has been visually validated against the reference, and all canonical quality gates
pass. Sections with unresolved content must hold release rather than ship with invented content.
