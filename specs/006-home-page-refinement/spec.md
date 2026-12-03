# Feature Specification: Home Page Refinement

**Feature Branch**: `feat/006-home-page-refinement`

**Created**: 2026-12-03

**Status**: Draft — structural and functional refinements approved; final content and assets pending (see §7)

**Input**: User description: "Define visual and functional refinements for the Walfolio home page across its ten sections — Header, Hero, Skills & Capabilities, About Me, Professional Experience, Wal Ecosystem, Video Introductions, Life Outside Code, Contact, and Footer — preserving the Airfolio identity, order, responsive behavior, EN/ES parity, accessibility, and environment separation, without inventing pending content."

## 1. Purpose and Scope

This specification defines the next round of visual, structural, content-composition, interaction,
and responsive refinements for Walfolio's main home page. It refines the existing landing page
delivered under Spec 002 and the conditional extensions delivered under Specs 004 and 005. It does
not replace their engineering foundations; it updates the behavior and composition that this stage
explicitly changes.

The refinement keeps the Airfolio visual identity and the fixed section order. It separates what is
structurally approved (sections, hierarchy, interactions, navigation, responsive behavior,
environment rules) from what remains owner-pending content (final copy, professional facts,
photography, product states, video files, contact destinations).

### 1.1 What this feature delivers

- One refined home page with the ten ordered sections of D-013, subject to the conditional Video
  Introductions visibility rule.
- A header with a single Contact entry (the desktop call to action or the overlay action) and an
  accessible full-screen mobile menu.
- A refined Hero with two content actions and a portrait plus abstract visual.
- A capability-based Skills section with five to six cards.
- A two-column About Me section that complements the Hero.
- A three-level, independently expandable Professional Experience hierarchy.
- A two-card Wal Ecosystem with the approved availability vocabulary and an internal product action.
- A Video Introductions section whose visibility and language availability are explicit
  configuration decisions, independent per language.
- A two-column Life Outside Code section honoring D-007 temporal references.
- A Contact section with a professional invitation and direct contact actions, and a matching Footer.
- Consistent EN/ES parity, internal WCAG 2.2 AA target, responsive behavior, and a clear separation
  between Development Review Mode and production.

### 1.2 What this feature does not deliver

- Final Hero, Skills, About, Experience, Ecosystem, Life, Contact, or Footer copy.
- Verified professional facts, project achievements, technologies, roles, or dates not yet approved.
- Product detail pages or their content; the ecosystem only defines the action toward an internal
  detail page.
- Final photography, product screenshots, or video files.
- Product availability states assigned to Walday or Walplay.
- Contact destination URLs or labels.
- Backend, custom API, CMS, authentication, analytics, forms, or external services.
- New visual identity, new section set, reordering, or consolidation of independent sections.
- Plan, tasks, analysis, or implementation work; those are separate SDD stages.

### 1.3 Relationship to existing specifications

| Specification | Relationship |
| --- | --- |
| Spec 002 — Main Portfolio Landing Page | Baseline home-page implementation and acceptance contract. This specification refines Header, Hero, Skills, About, Experience, Ecosystem, Contact, and Footer behavior where explicitly stated. |
| Spec 003 — Product Detail Pages | Provides the internal product detail surface the ecosystem action points to. Its pages and content remain out of scope here. |
| Spec 004 — Bilingual Video Introductions | Baseline video section and publication gate. This specification changes availability to explicit configuration with independent per-language enablement. |
| Spec 005 — Life Outside Code | Baseline Life section. This specification preserves its approved content direction and layout, with pending image and copy tracked separately. |
| `docs/decisions/D-013` | Fixes the ten-section order. |
| `docs/decisions/D-014` | Sets the internal WCAG 2.2 AA target without a public conformance claim. |

## Clarifications

### Session 2026-12-03

- Q: Cuando la página de detalle de un producto todavía no está publicada, ¿cómo debe comportarse la acción "Explorar proyecto" de cada tarjeta del ecosistema? → A: Mantener la acción visible pero deshabilitada (`aria-disabled`, sin `href`), con etiqueta localizada de "Próximamente".
- Q: Para los empleadores distintos de Globant (Scotiabank Colpatria, Domicilios.com y Joonik), ¿deben sus tarjetas tener subniveles de proyecto/cliente o solo detalles de rol expandibles? → A: Solo detalles de rol expandibles para esos tres empleadores; sin subniveles de proyecto. Globant mantiene sus proyectos/clientes.
- Q: Cuando los destinos de contacto aún no estén aprobados, ¿qué debe hacer la versión de producción con la sección Contact? → A: Mantener la sección con encabezado/invitación aprobada y ocultar solo las acciones de contacto.
- Q: Si la sección de video está habilitada y un idioma está marcado como disponible pero sus archivos no están aprobados, ¿qué debe hacer producción? → A: Omitir el idioma sin archivos aprobados; si no queda ningún idioma viable, ocultar la sección completa.
- Q: Mientras el menú de pantalla completa está abierto, ¿debe permanecer visible el control de idioma del header junto al selector EN/ES del overlay, o debe ocultarse uno de ellos? → A: Ocultar el control del header mientras el overlay está abierto; el selector del overlay es el único control de idioma.

## 2. Evidence, Authority, and Decision Traceability

### 2.1 Status vocabulary

This specification preserves the project's status vocabulary:

- **Confirmed** — required by the Product Overview, the constitution, or an explicit owner
  instruction.
- **Verified** — directly observed or measured in the Airfolio exports.
- **Proposed** — a Walfolio adaptation that is provisional until approved or validated.
- **Approx.** — visually estimated, not an exact reference measurement.
- **Open** — undecided; requires an owner decision, approval, or missing content.

No `Proposed`, `Approx.`, or `Open` item may be presented as verified.

### 2.2 Authoritative sources

| Source | Governs |
| --- | --- |
| `.specify/memory/constitution.md` | Engineering standards, decision discipline, accessibility, i18n, honesty, static boundary |
| `docs/product-overview.md` | Product scope, section intents, honesty rules, open decisions |
| `docs/design/design-reference.md` | Verified desktop reference structure and section patterns |
| `docs/design/design-system.md` | Design tokens and status labels |
| `docs/design/component-inventory.md` | Reusable component and interaction guidance |
| `docs/design/implementation-decisions.md` | Adaptation decisions, responsive proposals, Open Items |
| `.specify/memory/constitution.md` and `AGENTS.md` | Environment separation, quality gates, contribution rules |
| Existing `specs/002`, `specs/003`, `specs/004`, `specs/005` | Implemented behavior and acceptance context |

### 2.3 Reused owner decisions

| Decision | Reused rule |
| --- | --- |
| D-002 | Landing-page foundation and section intent. |
| D-004 | Video Introductions sits after Wal Ecosystem and before Contact, with no navigation entry. |
| D-005 | Video Introductions retains its approved Proposed single-column layout. |
| D-007 | Life Outside Code is included, dedicated to Zelda, with approved September 19 and "just three months" references and no year. |
| D-008 | Life Outside Code sits after Video Introductions and before Contact; after Wal Ecosystem when the video section is absent. |
| D-009 | Life Outside Code retains its compact split layout as a Proposed extension. |
| D-010 | Full EN/ES parity from the initial release; natural translations; proper nouns unchanged. |
| D-011 | Contact uses direct links only; no form, backend, external form service, or storage. |
| D-012 | Exactly three availability states, with approved English and Spanish labels; no state assigned to a product without separate approval. |
| D-013 | Fixed section order and composition; Skills, About, and Experience remain independent. |
| D-014 | WCAG 2.2 AA is the internal target; no public conformance claim; D-003 caption limitation and OI-15 remain independent. |

### 2.4 Current implementation observations (baseline)

These observations describe the current repository state and are inputs to this refinement, not
requirements:

- The home page already renders the ten ordered regions, with Video and Life as conditional regions.
- The header currently renders Contact both as a navigation item and as a separate call to action.
- The current mobile navigation is an inline disclosure, not a full-screen overlay.
- The current Hero's primary action targets Contact and its secondary action targets Wal Ecosystem.
- The current Professional Experience renders a flat role list beside a supporting photograph.
- The current video resolver publishes only when both language versions are approved.
- The current ecosystem detail destinations are disabled while products remain unpublished.
- The current Contact invitation and destinations are pending placeholders.

Where this specification changes that baseline, the change is stated as a functional requirement.

## 3. User Scenarios & Testing *(mandatory)*

### User Story 1 - Navigate the home page on a phone (Priority: P1)

A mobile visitor opens the site, recognizes the Airfolio visual identity, opens the menu, sees the
section destinations, the EN/ES control, and a close button, then chooses a section. The menu covers
the viewport, behaves like a dialog, and leaves the page in a usable state after closing.

**Why this priority**: Mobile navigation is the primary access path at small widths and the current
inline disclosure does not meet the approved full-screen overlay behavior.

**Independent Test**: At a supported mobile width, open the menu, verify the overlay and its
contents, close it with the close button, with Escape, and by choosing a destination, and confirm
focus and background behavior after each close.

**Acceptance Scenarios**:

1. **Given** a mobile-width viewport with the menu closed, **When** the visitor activates the menu
   trigger, **Then** a full-screen overlay opens showing vertical navigation, the single Contact
   action, the EN/ES language control, and a close control, while the trigger exposes an expanded
   state.
2. **Given** the overlay is open, **When** the visitor presses Escape, **Then** the overlay closes and
   focus returns to the menu trigger.
3. **Given** the overlay is open, **When** the visitor selects a section destination, **Then** the
   overlay closes and the page moves to that section with focus at the section start.
4. **Given** the overlay is open, **When** the visitor navigates with only a keyboard, **Then** focus
   stays within the overlay until it closes, and no background content receives focus.
5. **Given** the overlay is open in either site language, **When** the visitor switches EN/ES,
   **Then** the overlay labels and the page update without a full reload.

---

### User Story 2 - Explore professional experience by employer, project, and achievement (Priority: P1)

A recruiter or hiring manager reads the employer cards, expands an employer, expands one of its
projects or clients independently, and expands individual achievements without losing the context of
the other expansions.

**Why this priority**: Professional Experience is the main evidence of seniority and delivery, and
the approved three-level hierarchy is the central structural change in this specification.

**Independent Test**: With approved experience data, expand Globant, expand two client projects,
expand an achievement in each, confirm that each expansion is independent and remains associated
with its project, and repeat with keyboard only at desktop and mobile widths.

**Acceptance Scenarios**:

1. **Given** the experience section at rest, **When** the visitor views an employer card, **Then** the
   organization, role title, and employment dates remain visible without expanding it.
2. **Given** an employer card is collapsed, **When** the visitor activates its control, **Then** the
   card expands and its control reports the expanded state.
3. **Given** the Globant employer card is expanded, **When** the visitor inspects its content, **Then**
   Aeroméxico, Pluto TV, Disney Parks, Royal Caribbean, and Sportian appear as projects or clients
   associated with Globant as employer, not as separate employers.
4. **Given** two Globant projects are expanded, **When** the visitor expands or collapses a third
   project, **Then** the other two projects keep their current state.
5. **Given** a project is expanded, **When** the visitor expands an individual achievement, **Then**
   only that achievement expands and it remains visually and structurally associated with its
   project.
6. **Given** achievements belong to different projects, **When** the visitor expands them, **Then**
   their content is not merged, reordered across projects, or presented as shared achievements.
7. **Given** the visitor uses only a keyboard, **When** they move through employer, project, and
   achievement controls, **Then** every control is reachable in a logical order and reports its
   expanded or collapsed state.
8. **Given** the Scotiabank Colpatria, Domicilios.com, or Joonik employer card, **When** the visitor
   expands it, **Then** it reveals role details only and presents no project or client sub-levels.

---

### User Story 3 - Understand capabilities and background without inflated claims (Priority: P2)

A visitor reads five or six capability cards and an About Me section that explain what Waldir does
and how he works, without percentages, invented seniority, or repeated Hero copy.

**Why this priority**: Skills and About are the credibility layer between the Hero and the detailed
experience evidence.

**Independent Test**: Review the Skills and About sections in both locales at desktop and mobile
widths, confirming the card count, capability framing, absence of invented measures, and that About
does not repeat the Hero.

**Acceptance Scenarios**:

1. **Given** approved capability content, **When** the visitor views the Skills section, **Then** it
   presents five or six cards, each describing a professional capability rather than a single
   technology.
2. **Given** a capability card includes technologies, **When** the visitor reads it, **Then** those
   technologies appear as secondary information and not as a proficiency score.
3. **Given** the Skills section is displayed, **When** the visitor scans it, **Then** it contains no
   percentage, star rating, level bar, or invented mastery measure.
4. **Given** approved About content, **When** the visitor reads it, **Then** the text complements the
   Hero and does not repeat the Hero paragraph.
5. **Given** either locale, **When** the visitor switches language, **Then** both sections present
   equivalent, natural-reading content.

---

### User Story 4 - Explore the Wal ecosystem honestly (Priority: P2)

A visitor sees exactly two product cards, understands each product's approved availability state,
and can follow an internal action toward the product's Walfolio detail page.

**Why this priority**: The ecosystem presents work in progress and must not overstate maturity or
send visitors to an unapproved external application.

**Independent Test**: Review the ecosystem section in both locales, confirm two cards, valid status
wording, internal-only action behavior, and the pending state when content is not approved.

**Acceptance Scenarios**:

1. **Given** the ecosystem section, **When** the visitor views it at desktop width, **Then** exactly
   two cards — Walday and Walplay — appear centered and side by side.
2. **Given** the visitor uses a mobile width, **When** the cards reflow, **Then** both remain readable
   and no third or future product card appears.
3. **Given** an approved product state, **When** the card renders, **Then** only one of In
   development, Functional prototype, or Available is shown, with the matching Spanish label.
4. **Given** a product state is not approved, **When** the page is reviewed, **Then** no state is
   presented as final and the pending condition is clearly identified in review.
5. **Given** an approved product detail page exists, **When** the visitor activates Explore project,
   **Then** they reach the internal Walfolio detail page, not the product application.
6. **Given** a product detail page is not yet published, **When** the visitor views the card,
   **Then** the Explore project action is visible but disabled, reports its disabled state, and shows a
   localized "Coming soon" / "Próximamente" label.

---

### User Story 5 - Watch an introduction in an available language (Priority: P2)

A visitor encounters the Video Introductions section only when it is enabled, sees only the
languages that are explicitly available, and can switch between them when both exist.

**Why this priority**: The section is conditional and its availability is now an explicit
configuration decision independent per language.

**Independent Test**: Exercise the four configuration combinations and confirm the resulting section
visibility, language choices, and placeholder behavior.

**Acceptance Scenarios**:

1. **Given** the section is disabled in both languages, **When** the page renders, **Then** the
   section is absent and no empty region or placeholder remains.
2. **Given** only Spanish is enabled, **When** the section renders, **Then** only the Spanish
   introduction is presented and no language selector is required.
3. **Given** only English is enabled, **When** the section renders, **Then** only the English
   introduction is presented and no language selector is required.
4. **Given** both languages are enabled, **When** the section renders, **Then** both are available and
   the language selector offers only those languages.
5. **Given** the site locale is Spanish but only English video is enabled, **When** the visitor
   reaches the section, **Then** the English video is presented without implying a Spanish video
   exists.
6. **Given** Development Review Mode, **When** the section is enabled, **Then** clearly provisional
   placeholders may be shown for layout review.
7. **Given** production, **When** no approved video exists for an enabled language, **Then** that
   language is omitted from the section and no placeholder is presented as a real introduction.
8. **Given** production, **When** no enabled language has approved assets, **Then** the section is
   hidden entirely.

---

### User Story 6 - Read a personal note and make contact (Priority: P3)

A visitor reads the Life Outside Code note about Zelda and uses a direct contact action from the
Contact section or Footer.

**Why this priority**: These sections add personality and convert interest into contact, but depend
on pending personal and destination content.

**Independent Test**: Review both sections in both locales, confirm the approved temporal references,
the absence of additional hobbies, the absence of a form, and the matching contact destinations
between Contact and Footer.

**Acceptance Scenarios**:

1. **Given** the Life Outside Code section, **When** the visitor reads it, **Then** it presents Zelda
   as the author's companion and includes September 19 and "just three months" without a year.
2. **Given** the Life section, **When** the visitor scans it, **Then** no other hobby, pet, or personal
   content is introduced.
3. **Given** the Contact section, **When** the visitor views it, **Then** it shows a heading, a short
   invitation, and direct contact actions, with no form.
4. **Given** approved contact destinations, **When** the visitor uses a contact action in Contact or
   Footer, **Then** both resolve to the same approved destination.
5. **Given** contact destinations are not approved, **When** production is reviewed, **Then** the
   section keeps its heading and invitation, no contact action is rendered, and no invented or dead
   destination is published.

---

### Edge Cases

- The mobile menu is opened while the page is scrolled; background scrolling must not continue and
  the previous scroll position must be restored on close.
- The mobile menu is open at a width that crosses into desktop; the overlay and focus containment
  must not trap the visitor or leave a hidden control in the tab order.
- The language switcher is activated from inside the mobile overlay; the overlay must remain coherent,
  the active language must be reported, and no duplicate header language control may be exposed while
  the overlay is open.
- A long Spanish capability title, employer name, project name, or contact label exceeds the usual
  line length; content must wrap without clipping or horizontal overflow.
- Only one video language is enabled; the section must not present an empty selector or the missing
  language as an option.
- The video section is enabled but a language's asset is unavailable or fails; the section must not
  present a placeholder as a real introduction in production.
- An employer has no approved projects or achievements; the employer card must still show its
  primary information and must not invent child entries.
- A product has no approved state or detail page; the card must not invent a state, and the Explore
  project action must render as a disabled, localized "Coming soon" / "Próximamente" control rather
  than a dead link.
- A visitor uses reduced motion; expand/collapse and menu transitions must become instantaneous
  without losing revealed content or focus.
- A visitor switches site language while one or more expansion states are open; the structure must
  remain usable and no untranslated fallback must be presented as approved content.
- Content is only available in one locale; the page must treat that as a defect or pending state,
  never as a release-ready parity state.

## 4. Requirements *(mandatory)*

### 4.1 Global page composition

- **FR-001**: The home page MUST present these ten regions in this order: Header, Hero, Skills &
  Capabilities, About Me, Professional Experience, Wal Ecosystem, Video Introductions, Life Outside
  Code, Contact, Footer (D-013).
- **FR-002**: Video Introductions is conditional; when it is omitted, the remaining order MUST remain
  Header → Hero → Skills → About → Experience → Wal Ecosystem → Life Outside Code → Contact → Footer.
- **FR-003**: No section may be added, removed, reordered, merged, or consolidated without a new
  owner decision; Skills, About, and Experience MUST remain independent (D-013).
- **FR-004**: The page MUST contain exactly one H1, in the Hero; each other content section MUST use
  the next appropriate heading level.
- **FR-005**: Every navigation destination MUST resolve to a stable, unique section destination; no
  dead or duplicated destination is permitted.
- **FR-006**: The page MUST preserve the Airfolio visual identity, band rhythm, diagonal transitions,
  and composition language, adapted only through documented decisions.
- **FR-007**: Both locales MUST present the same sections in the same order with equivalent content
  (D-010).
- **FR-008**: Existing functionality not explicitly changed by this specification MUST be preserved.

### 4.2 Header and navigation

- **FR-009**: The header MUST present the personal brand link, the primary navigation, one language
  control, and exactly one Contact entry. On desktop the Contact entry is the visible call to action;
  on mobile and tablet widths the same single Contact entry moves into the overlay so the header
  never contains a second Contact destination.
- **FR-010**: On desktop, Contact MUST appear once as a visually distinct call to action and MUST NOT
  also appear as a separate navigation item.
- **FR-011**: On mobile and tablet widths, the header MUST provide a menu trigger that opens a
  full-screen overlay menu, not an inline expanding list.
- **FR-012**: The overlay MUST include vertical section navigation, the single Contact call to
  action, an EN/ES language selector, and a close control, while preserving the clear Airfolio
  identity.
- **FR-013**: The overlay MUST open from the menu trigger, close from the close control, close when a
  section destination is selected, and close when Escape is pressed.
- **FR-014**: When the overlay closes without navigation, focus MUST return to the menu trigger.
- **FR-015**: While the overlay is open, focus MUST be contained within it and background content MUST
  NOT be focusable.
- **FR-016**: While the overlay is open, background page scrolling MUST be prevented and the previous
  scroll position MUST be restored after closing.
- **FR-017**: The menu trigger MUST expose its expanded or collapsed state, and the overlay MUST have a
  meaningful accessible name and dialog-like semantics.
- **FR-018**: The mobile overlay MUST be operable with a keyboard and touch, with visible focus and
  target sizes that meet the approved minimum.
- **FR-019**: The EN/ES control MUST remain available at every supported width and MUST indicate the
  active language both visually and programmatically. While the mobile overlay is open, the header
  language control MUST be hidden and the overlay's EN/ES selector is the only language control.
- **FR-020**: The header MUST retain the skip-to-content mechanism as the first focusable element.

### 4.3 Hero

- **FR-021**: The Hero MUST retain the Airfolio two-column composition: name, professional title,
  introduction, and actions in one column; visual content in the other.
- **FR-022**: The Hero's visual column MUST present two stacked images: a personal photograph above and
  a minimalist abstract resource below.
- **FR-023**: The abstract resource MUST replace the current icon placeholder as the lower visual.
- **FR-024**: The Hero MUST NOT include a Contact action.
- **FR-025**: The Hero MUST include an action toward Wal Ecosystem and a second action toward
  Professional Experience.
- **FR-026**: The two actions MUST be distinguishable and MUST resolve to their approved sections:
  the Wal Ecosystem action is primary and the Professional Experience action is secondary.
- **FR-027**: The Hero photograph MUST be owner-approved for release; pending photography MUST be
  clearly provisional and MUST NOT be presented as final in production.
- **FR-028**: The Hero MUST remain readable at every supported width, including long Spanish text, and
  decorative visuals MUST be hidden from assistive technology.

### 4.4 Skills & Capabilities

- **FR-029**: The Skills section MUST retain the existing card structure.
- **FR-030**: The section MUST present five or six capability cards and MUST NOT render empty,
  duplicated, or invented cards.
- **FR-031**: Each card MUST represent a professional capability, not an individual technology.
- **FR-032**: Card visuals MUST use minimalist icons and geometric forms from one consistent visual
  family.
- **FR-033**: Technologies MAY appear only as secondary information within a capability card.
- **FR-034**: The section MUST NOT present percentages, levels of mastery, star ratings, or skill bars.
- **FR-035**: Capability names and descriptions MUST remain pending until owner-approved; the layout
  MUST support the approved five-to-six count without redesign.

### 4.5 About Me

- **FR-036**: The About Me section MUST retain a two-column composition with the photograph on the
  left and the title and description on the right.
- **FR-037**: The About content MUST complement the Hero and MUST NOT repeat the Hero introduction.
- **FR-038**: The About photograph MUST be owner-approved for release; it MAY reuse the Hero
  photograph.
- **FR-039**: The section MUST NOT invent biography, credentials, location, metrics, or personal
  details.
- **FR-040**: The About text MUST remain pending until owner-approved and MUST NOT be replaced by
  invented copy to complete the layout.
- **FR-041**: The section MUST reflow without horizontal overflow and MUST keep the heading and body
  readable at small widths.

### 4.6 Professional Experience

- **FR-042**: The section MUST retain a two-column composition: employer and project cards in one
  column, an abstract or typographic composition in the other.
- **FR-043**: The right column MUST NOT contain another personal photograph.
- **FR-044**: The primary cards MUST represent employers, not clients.
- **FR-045**: The approved employers are Globant, Scotiabank Colpatria, Domicilios.com, and Joonik;
  no other employer may be added without owner approval.
- **FR-046**: Globant MUST be presented as the employer for Aeroméxico, Pluto TV, Disney Parks,
  Royal Caribbean, and Sportian; the presentation MUST NOT imply a direct employment relationship
  with those clients.
- **FR-047**: Each employer card MUST be independently expandable and collapsible.
- **FR-048**: Each employer card MUST keep the organization, role title, and employment dates visible
  while collapsed.
- **FR-049**: Expanding the Globant employer card MUST reveal its associated projects and clients.
- **FR-050**: Each project or client under Globant MUST be independently expandable and collapsible;
  expanding one MUST NOT automatically close another.
- **FR-051**: Each expanded project MUST be able to present the client name, project context,
  participation period, technologies used, and responsibilities or contributions.
- **FR-052**: Achievements or relevant contributions MUST be individually expandable within their
  corresponding project.
- **FR-053**: Expanding or collapsing an achievement MUST NOT automatically close other achievements.
- **FR-054**: Achievements from different projects MUST remain associated with their project and MUST
  NOT be mixed, reordered across projects, or presented as shared.
- **FR-055**: Each level MUST expose clearly identifiable expand and collapse controls, and MUST work
  with a keyboard.
- **FR-056**: Expandable controls MUST expose their expanded or collapsed state through appropriate
  accessible attributes, including `aria-expanded`, and MUST identify the content they control.
- **FR-057**: Expanding or collapsing any employer, project, or achievement MUST use a short, subtle
  transition (for example, opacity combined with height or a layout equivalent) rather than an abrupt
  jump. The transition MUST NOT clip content, block interaction, or delay access to the revealed
  content. When the reduced-motion preference is set, the transition MUST be suppressed and the change
  MUST be instantaneous. Concrete duration and easing values remain governed by the design system
  (OI-01) and MUST NOT be hardcoded beyond its guidance.
- **FR-058**: The other employers (Scotiabank Colpatria, Domicilios.com, Joonik) MUST each have their
  own cards that expand to role details only, with no project or client sub-levels, without inheriting
  Globant's projects or using invented data. Globant remains the only employer with project/client
  sub-levels.
- **FR-059**: Role titles, dates, and professional details MUST be verified against approved career
  information; no data may be invented, rounded, or assumed uniform across projects.
- **FR-060**: The hierarchy MUST adapt to mobile widths without losing clarity, association between
  levels, or keyboard usability.

### 4.7 Wal Ecosystem

- **FR-061**: The section MUST retain exactly two centered cards, side by side on desktop.
- **FR-062**: The cards MUST reflow for mobile and tablet widths without horizontal overflow.
- **FR-063**: Each card MUST present the product name, a brief description, an availability state, and
  an Explore project action.
- **FR-064**: Availability MUST use exactly one of the three approved states — In development, En
  desarrollo; Functional prototype, Prototipo funcional; Available, Disponible (D-012).
- **FR-065**: No product state may be assigned, inferred, or published without explicit owner
  approval.
- **FR-066**: Product visuals MUST use real captures when available and MUST respect each product's
  visual identity; fabricated screenshots MUST NOT be presented as real.
- **FR-067**: The Explore project action MUST target an internal Walfolio product detail page, not the
  product application directly.
- **FR-068**: The section MUST NOT add cards for future products or products without approved content.
- **FR-069**: Product detail pages and their content are outside this specification. When a detail
  page is not yet published, the Explore project action MUST remain visible but disabled, exposed with
  `aria-disabled="true"` and no `href`, and accompanied by a localized "Coming soon" / "Próximamente"
  label; it MUST NOT produce a dead link.
- **FR-070**: The section MUST remain a portfolio presentation, not a product marketing or sales
  surface.

### 4.8 Video Introductions

- **FR-071**: The section MUST remain part of the supported structure but MUST be controlled by an
  explicit general configuration that enables or disables it.
- **FR-072**: Independent configuration MUST exist for each language: English and Spanish.
- **FR-073**: With both languages disabled, the section MUST be hidden entirely.
- **FR-074**: With only Spanish enabled, only the Spanish video MUST be presented.
- **FR-075**: With only English enabled, only the English video MUST be presented.
- **FR-076**: With both enabled, both videos MUST be available for selection.
- **FR-077**: The language selector MUST present only the enabled languages.
- **FR-078**: When only one language is enabled, a language selector is not required.
- **FR-079**: Video availability MUST be independent of the global site locale.
- **FR-080**: Availability MUST be an explicit configuration decision and MUST NOT be inferred solely
  from the existence of a URL or file.
- **FR-081**: In Development Review Mode, provisional placeholders MAY remain to review layout and
  behavior and MUST be clearly identified as provisional.
- **FR-082**: In production, placeholders MUST NOT be presented as real video introductions. An
  enabled language whose assets are not approved MUST be omitted from the section; if no enabled
  language has approved assets, the section MUST be hidden entirely.
- **FR-083**: Captions and transcripts remain future enhancements and MUST NOT gate section
  availability (D-003).

### 4.9 Life Outside Code

- **FR-084**: The section MUST retain a two-column composition with the photograph on the left and the
  title and description on the right.
- **FR-085**: The initial content MUST be dedicated to Zelda and MUST present her as the author's
  companion.
- **FR-086**: The approved temporal references MUST be preserved exactly: September 19 and "just
  three months," with no year added.
- **FR-087**: The section MUST NOT add other hobbies, pets, or personal content at this stage.
- **FR-088**: The photograph MUST be owner-approved for release; pending photography MUST NOT be
  replaced by fabricated or stock imagery presented as Zelda.
- **FR-089**: The final text MUST remain pending until owner-approved; approved D-007 copy may be used
  as the current content direction.
- **FR-090**: The section MUST remain free of calls to action and MUST reflow without overflow.

### 4.10 Contact

- **FR-091**: The Contact section MUST present a heading, a brief invitation, and direct contact
  actions.
- **FR-092**: The current placeholder invitation text MUST be removed from the final content.
- **FR-093**: The invitation MUST invite conversation about professional opportunities and
  collaborations.
- **FR-094**: The section MUST NOT include a form, form fields, backend message handling, external
  form service, or message storage (D-011).
- **FR-095**: Contact destinations and final invitation copy MUST remain pending until owner-approved.
- **FR-096**: When destinations are not approved, production MUST keep the Contact section heading and
  any owner-approved invitation, hide the contact actions entirely, and MUST NOT present invented,
  dead, or placeholder destination links. If the invitation copy is also unapproved (PC-11),
  production MUST render the heading only and omit the invitation rather than invent copy.
  Development Review Mode MAY show the pending invitation and actions clearly marked as provisional.
- **FR-097**: External contact destinations MUST be identifiable, and any new-context behavior MUST
  be announced to assistive technology.

### 4.11 Footer

- **FR-098**: The Footer MUST retain its navigation and quick-access role.
- **FR-099**: The Footer MUST avoid unnecessary duplication of page content while keeping its Explore
  and Connect groups coherent.
- **FR-100**: Contact links in the Footer MUST use the same approved destinations as the Contact
  section.
- **FR-101**: The Footer MUST NOT add a newsletter, email capture, Shop, Cart, Utility Pages, blog, or
  unrelated commercial content.
- **FR-102**: A legal or copyright line MAY appear only with owner-approved wording.

### 4.12 Content integrity and environment separation

- **FR-103**: The page MUST NOT invent copy, achievements, technologies, dates, photographs, product
  states, or destination URLs.
- **FR-104**: Pending content MUST be clearly distinguishable from approved content in review.
- **FR-105**: Development Review Mode placeholders MAY be retained for visual review and MUST be
  clearly identified as provisional and owner-pending.
- **FR-106**: Placeholders, provisional content, and review-only overrides MUST NOT reach production
  as final content.
- **FR-107**: Production MUST fail closed: where approved content is missing, it MUST omit or mark the
  dependent output rather than present invented or placeholder content as final.
- **FR-108**: The refinement MUST NOT imply completed functionality, availability, or maturity that
  does not exist.

### 4.13 Internationalization

- **FR-109**: Every changed section MUST provide equivalent English and Spanish experiences in the
  initial release (D-010).
- **FR-110**: Translations MUST read naturally rather than literally, while product names, proper
  nouns, and technologies remain unchanged.
- **FR-111**: All new labels, controls, accessible names, status labels, errors, and notices MUST be
  externalized and localized.
- **FR-112**: The language control MUST switch the page without a full reload and MUST report the
  active language.
- **FR-113**: Missing translations MUST be treated as pending or defective content, not as approved
  parity; English fallback, where it exists, is a defect safeguard only.

### 4.14 Accessibility

- **FR-114**: The page MUST meet the internal WCAG 2.2 AA target across both locales, without a public
  conformance claim (D-014).
- **FR-115**: All interactive elements, including the mobile overlay, expandable experience levels,
  language controls, and product actions, MUST be keyboard operable with visible focus.
- **FR-116**: The mobile overlay MUST manage focus, background inertness, Escape behavior, and focus
  return as specified.
- **FR-117**: Expandable experience controls MUST expose their state programmatically and keep a
  logical focus order.
- **FR-118**: Decorative visuals MUST be hidden from assistive technology; meaningful imagery MUST
  have appropriate alternative text.
- **FR-119**: Motion and transition behavior MUST respect the reduced-motion preference.
- **FR-120**: The D-003 caption limitation remains the documented audiovisual exception; the rest of
  the video section remains in scope, and OI-15 remains an independent open issue.

### 4.15 Responsive behavior

- **FR-121**: The page MUST be usable at the supported desktop reference width and at tablet and
  mobile widths.
- **FR-122**: Every changed section MUST reflow without horizontal overflow, clipped meaning, or hidden
  controls.
- **FR-123**: The mobile header MUST present the full-screen overlay; the desktop header MUST present
  the inline navigation and Contact call to action.
- **FR-124**: The Professional Experience hierarchy MUST preserve level associations and readability
  when stacked on mobile.
- **FR-125**: Touch targets MUST meet the approved minimum effective area for controls and standalone
  links.

### 4.16 Dependency and architecture constraints

- **FR-126**: The refinement MUST reuse the existing application technology, components, and
  dependencies.
- **FR-127**: No additional library may be added solely to implement the mobile menu.
- **FR-128**: Any additional dependency later judged necessary MUST be documented with a concrete
  justification and approved before being proposed in planning.

### Key Entities *(include if feature involves data)*

- **Home Section**: An ordered region of the page with an identity, heading level, surface, and
  optional navigation destination. Includes the conditional Video and Life regions.
- **Employer**: An organization that directly employed the author, with organization, role title, and
  employment dates. Approved: Globant, Scotiabank Colpatria, Domicilios.com, Joonik. Only Globant
  carries project/client sub-levels; the other employers expand to role details only.
- **Project/Client Engagement**: A project or client associated with an employer, with client name,
  context, participation period, technologies, and responsibilities.
- **Achievement**: A contribution or result belonging to exactly one project engagement.
- **Capability**: A professional capability card with a title, description, visual, and optional
  secondary technologies; not a technology entry or proficiency score.
- **Product Card**: A Wal product entry with name, description, availability state, visual, and
  internal detail action.
- **Availability State**: One of the three approved states, with English and Spanish labels.
- **Video Introduction Configuration**: A general enablement flag plus independent English and
  Spanish enablement flags, separate from asset existence.
- **Contact Destination**: An approved direct contact link with a label, destination, and external
  behavior.
- **Asset Record**: An image or media item with role, approval state, and alternative-text decision.

## 5. Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of the ten approved regions appear in the D-013 order, with Video Introductions
  present only when its configuration allows it.
- **SC-002**: The mobile menu opens a full-screen overlay, closes by close control, Escape, and
  destination selection, and returns focus correctly in 100% of tested cases.
- **SC-003**: The Professional Experience hierarchy exposes four employers and five Globant client
  engagements, with each employer, project, and achievement expanding independently in 100% of tested
  combinations.
- **SC-004**: Skills presents five or six capability cards and zero percentage, rating, or level
  indicators.
- **SC-005**: Wal Ecosystem presents exactly two cards, zero unapproved states, zero external
  product-application links, and zero dead Explore project actions (unpublished detail pages render a
  disabled, labeled control).
- **SC-006**: All four video enablement combinations produce the specified visible result; production
  omits unapproved-language assets and hides the section when no enabled language is viable, with zero
  production placeholders presented as real videos.
- **SC-007**: English and Spanish present equivalent content for every changed section, with zero
  untranslated approved labels.
- **SC-008**: Production contains zero review placeholders presented as final content.
- **SC-009**: Automated accessibility checks pass with zero unexpected violations, and the documented
  manual keyboard and focus checks are completed before release.
- **SC-010**: The mobile menu is delivered without adding a new navigation library.

## 6. Acceptance Criteria *(mandatory)*

### 6.1 Composition and Environment

- [ ] The ten regions appear once each in the approved order; Video is conditional.
- [ ] No section is merged, reordered, duplicated, or invented.
- [ ] Production contains no review-only placeholder presented as final content.
- [ ] Development Review Mode remains clearly labeled and isolated from production.

### 6.2 Header

- [ ] Contact appears exactly once in the desktop header and is visually a call to action.
- [ ] Mobile widths use a full-screen overlay with navigation, the single Contact action, EN/ES
  control, and close control; the header exposes no separate mobile Contact entry.
- [ ] While the overlay is open, the header language control is hidden and the overlay's selector is
  the only language control.
- [ ] The overlay closes by close control, Escape, and destination selection.
- [ ] Focus is contained while open, returns on close, and background scroll is prevented and restored.
- [ ] Every header control is keyboard operable with visible focus.

### 6.3 Hero

- [ ] The two-column composition is preserved.
- [ ] The visual column shows a personal photograph above an abstract resource.
- [ ] The Contact action is absent.
- [ ] Wal Ecosystem and Professional Experience actions are present and distinguishable.

### 6.4 Skills and About

- [ ] Five or six capability cards render with a consistent minimalist visual family.
- [ ] No proficiency percentage, level, rating, or bar appears.
- [ ] About uses two columns with photograph left and title/description right.
- [ ] About complements rather than repeats the Hero.

### 6.5 Professional Experience

- [ ] Employer cards show organization, role, and dates while collapsed.
- [ ] Globant, Scotiabank Colpatria, Domicilios.com, and Joonik are employers, not clients.
- [ ] Globant expands to reveal the five approved client engagements.
- [ ] Each project expands independently and shows its approved details.
- [ ] Scotiabank Colpatria, Domicilios.com, and Joonik expand to role details only, with no project or
  client sub-levels.
- [ ] Achievements expand individually and remain tied to their project.
- [ ] Controls expose `aria-expanded` and are keyboard operable.
- [ ] Expand/collapse uses a short, subtle transition that does not clip content or block interaction,
  and becomes instantaneous under reduced motion.
- [ ] The right column has no personal photograph.

### 6.6 Wal Ecosystem

- [ ] Exactly two cards appear side by side on desktop and stack on mobile.
- [ ] Only approved availability states appear; otherwise the state is pending.
- [ ] Each card includes an Explore project action targeting an internal detail page.
- [ ] When the detail page is unpublished, Explore project is visible, disabled (`aria-disabled`),
  has no `href`, and shows a localized "Coming soon" / "Próximamente" label.
- [ ] No future product card or external application link appears.

### 6.7 Video Introductions

- [ ] Both disabled hides the section.
- [ ] Only Spanish enabled shows only Spanish.
- [ ] Only English enabled shows only English.
- [ ] Both enabled offers both languages and only those languages.
- [ ] Single-language availability does not require a selector.
- [ ] Availability is configuration-driven, not file-driven.
- [ ] Production omits a language whose assets are unapproved; if no enabled language is viable, the
  section is hidden.
- [ ] Production shows no placeholders as real videos.

### 6.8 Life, Contact, and Footer

- [ ] Life uses two columns with photograph left and title/description right.
- [ ] Zelda is presented as the companion; September 19 and "just three months" appear without a year.
- [ ] No other hobbies or personal content are added.
- [ ] Contact shows heading, invitation, and direct actions with no form.
- [ ] When destinations are unapproved, the section keeps its heading and invitation but renders no
  contact actions.
- [ ] Contact and Footer use the same approved destinations.
- [ ] Footer keeps its navigation and quick-access role without unnecessary duplication.

### 6.9 Internationalization, Accessibility, and Responsive

- [ ] EN/ES parity holds for every changed section.
- [ ] Both locales are keyboard operable and screen-reader coherent.
- [ ] No horizontal overflow at supported widths.
- [ ] Reduced-motion preference is respected.
- [ ] No public WCAG conformance claim is made.

## 7. Pending Content and Approval Register

The following items are explicitly not authorized by this specification. They are tracked for the
future `Home Page Content Finalization` specification.

| ID | Pending item | Blocking scope | Status |
| --- | --- | --- | --- |
| PC-01 | Final Hero text | Hero copy | Pending owner approval |
| PC-02 | Capability names and descriptions | Skills cards | Pending owner approval |
| PC-03 | Final About Me text | About body | Pending owner approval |
| PC-04 | Verified professional details, achievements, technologies, and dates | Professional Experience content | Pending owner verification |
| PC-05 | Walday and Walplay descriptions | Ecosystem cards and detail pages | Pending owner approval |
| PC-06 | Per-product availability states | Ecosystem cards and detail pages | Pending owner approval (D-012) |
| PC-07 | Real English and Spanish video files | Video section | Pending owner delivery |
| PC-08 | Hero and About photography | Hero and About visuals | Pending owner selection |
| PC-09 | Life Outside Code photography | Life visual | Pending owner selection |
| PC-10 | Final Life Outside Code text | Life body | Pending owner approval; D-007 copy is the current direction |
| PC-11 | Final Contact invitation | Contact copy | Pending owner approval |
| PC-12 | Final contact destination URLs and labels | Contact and Footer actions | Pending owner approval |
| PC-13 | Product detail page publication and content | Explore project action activation | Out of scope; pending |

## 8. Planning Questions (Resolved)

No open question blocks the structural definition of this specification. Both items below were
resolved during planning on 2026-12-03; see `research.md` and `plan.md` for the recorded decisions.

- **OQ-04 — Video configuration ownership. Resolved during planning.** The general and per-language
  flags live in a typed, version-controlled configuration module
  (`features/video-introductions/model/videoConfig.ts`) owned by the owner; production eligibility
  additionally requires approved assets and copy.
- **OQ-06 — Availability label in review. Resolved by the owner on 2026-12-03.** Development Review
  Mode shows a neutral "pending approval" marker for an unassigned product state; production omits
  the state.

## 9. Out of Scope

- Implementation of new product detail pages or their content.
- Finalization of the professional and personal content listed in §7.
- New sections, new pages, reordering, merging, or consolidating sections.
- New visual identity, token changes, or deviations from the Airfolio reference without approval.
- Backend, custom API, CMS, authentication, analytics, tracking, forms, or external services.
- Additional languages beyond English and Spanish.
- Video captions and transcripts.
- New dependencies for the mobile menu.
- Plan, tasks, analysis, implementation, commits, branches, or constitution updates in this stage.

## 10. Dependencies and Risks

### 10.1 Dependencies

- **Design authority**: `docs/design/design-reference.md`, `design-system.md`, `component-inventory.md`,
  and `implementation-decisions.md`.
- **Owner decisions**: D-002, D-004, D-005, D-007, D-008, D-009, D-010, D-011, D-012, D-013, D-014.
- **Existing implementation**: Specs 001–005, including the home page layout, navigation registry,
  locale provider, product catalog, video resolver, and review preview.
- **Pending owner inputs**: the content and assets in §7.
- **Product detail surface**: the internal product routes defined by Spec 003, whose publication state
  gates the Explore project action.

### 10.2 Detected contradictions and superseded behavior

These are findings from the repository review. They must be resolved explicitly rather than silently
implemented in contradictory ways.

1. **Contact duplication in the header.** The current navigation registry renders Contact as a
   navigation item and again as a CTA. This specification supersedes that with a single desktop
   Contact CTA.
2. **Mobile navigation pattern.** Spec 002 FR-013/FR-014 and the current inline disclosure describe
   an expanding list. This specification supersedes that with a full-screen overlay dialog.
3. **Hero actions.** Spec 002 FR-021 requires a contact primary action. This specification removes the
   Hero Contact action and requires Wal Ecosystem plus Professional Experience actions.
4. **Professional Experience composition.** Spec 002 FR-046 requires a supporting photograph beside
   the role cards. This specification replaces that right-column photograph with an abstract or
   typographic composition and introduces the three-level hierarchy.
5. **Video publication gate.** Spec 004 requires both languages, approved posters, and approved copy
   to publish, and omits the section otherwise. This specification supersedes that with explicit
   general and per-language configuration, including single-language operation.
6. **Ecosystem action.** Spec 002 FR-053 allows a detail link only when the destination is approved.
   This specification requires an Explore project action for each card while product detail pages and
   states remain pending. When the detail page is unpublished, the action renders visible but disabled
   (`aria-disabled`, no `href`, localized "Coming soon" / "Próximamente" label) per the 2026-12-03
   clarification.
7. **Contact placeholder.** The current production data renders placeholder invitation and
   destination states. This specification removes placeholder text from final content and forbids
   invented destinations, while approval is pending.
8. **Current video availability logic.** The implemented resolver treats any missing asset as an
   omission reason and does not model independent per-language enablement. The new configuration
   model supersedes it.

### 10.3 Risks

- **Content dependency risk**: most sections cannot reach release quality until §7 items are approved.
- **Spec drift risk**: Specs 002 and 004 encode behavior this specification changes; they need
  amendment or a recorded supersession before implementation. The supersession MUST be recorded in
  `D-015` (tasks.md T001a, finalized by T078) or directly in those specifications before any behavior
  edit; implementation MUST NOT proceed while the governing documents still contradict each other.
- **Accessibility risk**: the full-screen overlay and nested expandable hierarchy are the highest-risk
  interaction surfaces for focus, announcements, and mobile usability.
- **Honesty risk**: ecosystem states and Experience details are the most likely places to accidentally
  invent or overstate information.
- **Review-mode risk**: provisional content could leak into production if the environment separation
  is not enforced.
- **Contrast risk**: OI-15 remains open for the primary teal button and is not resolved here.

## 11. Assumptions

- The existing application, design tokens, components, locale provider, and quality scripts are reused
  without architectural change.
- Desktop composition continues to follow the Airfolio reference; tablet and mobile behavior remains a
  Proposed adaptation pending visual validation.
- The fixed section order and the independent-section rule remain in force.
- Structural requirements can be defined and accepted before final content exists; §7 records what
  cannot be finalized yet.
- Development Review Mode continues to be a separate, clearly labeled environment from production.
- The mobile overlay is implemented with the existing technology and without a new navigation
  dependency.
- Product detail pages remain the intended internal destination for Explore project, but their
  content and publication are out of scope here.
- Video availability is an explicit configuration decision, not a filesystem or URL check.
- No third language, backend, CMS, form service, or analytics is introduced.
- The internal WCAG 2.2 AA target applies to all changed surfaces, with no public conformance claim.
