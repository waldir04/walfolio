# Feature Specification: Walfolio Home Page Updates

**Feature Branch**: `feat/012-walfolio-home-updates`

**Created**: 2026-12-09

**Status**: Draft — awaiting owner review

**Input**: User description: "Update the existing Walfolio Home page to reflect the latest approved content, visual decisions, and behavior, without rebuilding what is already implemented."

**Canonical editorial source**: `docs/content/home-content-v1.md` (dated 2026-12-08). It is the primary
editorial and product reference for this feature. Where this specification and that document differ,
this specification defines behavior and the document defines copy.

## Clarifications

### Session 2026-12-09

- Q: Which screenshot should each Home product card show and in which language? → A: Locale-specific
  `home.png` per product (`/projects/{walplay,walday}/{en|es}/home.png`), following the active
  language.
- Q: What is the approved source of each Home product card's brief description? → A: A 1–2 sentence
  summary derived from the approved introduction ("Meet Walday" / "Meet Walplay") of the corresponding
  product content document, recorded as approved Home copy.

## 1. Purpose and Scope

### 1.1 What this feature is

This is an **incremental content and composition update** to the existing Walfolio Home page. The Home
page currently renders its full structural shell — the ten ordered regions, landmarks, header,
navigation, Life Outside Code, and the conditional Video region — while most of its editorial copy,
imagery, capabilities, professional experience, product cards, contact destinations, and footer links
still render as pending placeholders or are omitted in production.

This feature replaces that pending state with the approved content and the approved visual decisions
in `docs/content/home-content-v1.md`, and corrects the specific layout differences called out below
(Hero/About composition, full-width Professional Experience, single-screenshot product cards,
conditional Video visibility, corrected Contact and Footer destinations).

It is **not** a redesign, a rebuild, or a re-platforming. Existing sections, components, patterns,
tokens, tests, routing, and bilingual behavior are reused.

### 1.2 What this feature delivers

1. Approved English and Spanish copy in every Home region defined by the canonical document.
2. The six approved capability categories with their approved icons, descriptions, and technology
   tags, plus the complementary Development Tools & Practices area.
3. The approved Hero and About compositions and the two approved personal photographs.
4. Full-width Professional Experience with the employer → client-project hierarchy and no side
   photograph.
5. Two Wal Ecosystem cards (Walplay first, Walday second), each with one real representative
   screenshot, an approved status, and a working detail destination.
6. The approved Video Introductions visibility rule, made explicit and preserved.
7. Preservation of the existing Life Outside Code implementation, with only gap-driven corrections.
8. Approved Contact content and destinations, a Footer with brand, navigation, social links, email,
   and an automatically updated copyright year.
9. Accessibility, responsive, bilingual, performance, and regression requirements covering all of
   the above.

### 1.3 What this feature does not deliver

- A new section, page, navigation model, visual identity, or design token set.
- New product detail pages, product galleries, or changes to the Walday/Walplay detail pages.
- New video recordings, posters, captions, or transcripts.
- A contact form, backend, CMS, analytics, authentication, newsletter, or e-commerce.
- Final selection or artistic retouching of the personal photographs beyond using the supplied files.
- Public WCAG conformance claims, meta/SEO copy, or hosting/deployment work.

### 1.4 Relationship to existing specifications

- **001 Portfolio Foundation / 002 Portfolio Landing Page** defined the Home structure, approval
  model, and content-honesty rules. This feature finalizes the content those specifications left
  pending.
- **004 Bilingual Video Introductions** defined the video section. Its both-language publication gate
  was already superseded by **D-015**; this feature preserves the resulting configuration-driven rule.
- **005 Life Outside Code** defined the Life section. This feature preserves that implementation.
- **006 Home Page Refinement** recorded the content gap in its Pending Content Register (§7, PC-01 to
  PC-13) and explicitly deferred it to a future "Home Page Content Finalization" specification. This
  is that specification.
- **007–011** delivered the Walday and Walplay detail pages and their galleries. Those pages are
  inputs and dependencies, not scope of this feature.
- **D-015** remains the authoritative record for the home refinement behavior. Any behavior this
  feature changes must be recorded as a new decision or an amendment, not silently overwritten.

## 2. Evidence, Authority, and Repository Baseline

### 2.1 Status vocabulary

| Status | Meaning |
| --- | --- |
| **Approved** | Owner-approved content or behavior that must be implemented as written. |
| **Preserved** | Already implemented and approved; must not be rebuilt or unnecessarily modified. |
| **Change required** | Current implementation differs from the approved target and must be updated. |
| **Owner decision** | Requires explicit owner approval before implementation; recorded in §8. |
| **Out of scope** | Explicitly excluded from this feature. |

### 2.2 Authoritative sources

1. `docs/content/home-content-v1.md` — canonical Home content and visual direction.
2. `docs/content/walday-content-v1.md` — Walday product facts, capabilities, and status boundaries.
3. `docs/content/walplay-content-en-v1.md` and `docs/content/walplay-content-es-v1.md` — Walplay
   product facts and bilingual copy.
4. `.specify/memory/constitution.md` — engineering, accessibility, i18n, and dependency rules.
5. `docs/product-overview.md` — product scope and MVP boundaries.
6. `docs/design/design-system.md`, `design-reference.md`, `component-inventory.md`,
   `implementation-decisions.md` — tokens, reference structure, and adaptation decisions.
7. Decisions **D-002, D-007, D-010, D-011, D-012, D-013, D-014, D-015** as applicable.
8. `specs/006-home-page-refinement/spec.md` and `specs/011-product-detail-consistency/spec.md` for
   preserved behavior and conventions.

### 2.3 Current implementation baseline (inspected 2026-12-09)

These are observed repository facts, not requirements. They establish what must change and what must
be preserved.

| Area | Observed current state |
| --- | --- |
| Section order and landmarks | Ten regions render in the approved order; Video and Life are conditional; one `main`, one `H1`, one `banner`, one `contentinfo`; skip link is first focusable. **Preserved.** |
| Header and navigation | Native-dialog mobile menu, flag-based language switcher, single Contact CTA, shared chrome registry. **Preserved.** |
| Hero | H1 is the provisional name label "Waldir"; no body paragraphs; two in-page actions (Explore Wal Ecosystem, Professional Experience); portrait asset slot renders a pending placeholder; no GitHub link. |
| Skills | Five pending capability slots, no titles, descriptions, icons, or tags; a pending marker list; no Development Tools & Practices area. |
| About | Heading only; body is `null`; photo asset slot is pending; no first-person copy. |
| Professional Experience | Four employers and five Globant client names exist as structural facts, but all role titles, dates, descriptions, responsibilities, achievements, and technologies are pending and omitted; the content column occupies half the width beside an abstract decorative panel. |
| Wal Ecosystem | Two product cards render name only; descriptions and statuses are `null`; visuals are pending; detail actions render as a disabled "Coming soon" non-link because both products are unpublished; card order is Walday then Walplay. |
| Video Introductions | Configuration-driven; section is omitted in production while assets/copy are pending; no placeholders render. **Conditional behavior already satisfied.** |
| Life Outside Code | Section renders heading and a short, earlier-approved body; image record is intentionally `absent`, so the section is text-only; the supplied photo file is named `life-outside-code..jpeg` (duplicate dot). |
| Contact | Heading only; invitation `null`; no destinations; renders no actions. |
| Footer | Brand "Walfolio", Explore navigation present; Connect group empty; no email/social links; no copyright line. |
| Bilingual | English and Spanish catalogues exist with structural labels; substantive Home copy is absent in both. |
| Validation | Extensive unit, contract, a11y (axe), responsive, bilingual, and prerender tests exist for the current behavior; `lint`, `format:check`, `typecheck`, `test`, `build` are the canonical gates. |
| Repository state | `docs/content/home-content-v1.md` and the whole `public/images/` tree are **untracked** in Git. The supplied hero image is 336×336 px; the About and Life images are 3:4 portrait. |

### 2.4 Gap analysis — required changes only

| Area | Approved target (canonical doc) | Classification |
| --- | --- | --- |
| Hero | Approved bilingual title and two body paragraphs; text left, portrait right; portrait from `hero-portrait.jpeg`; discreet GitHub link, not a primary CTA | **Change required** (copy, layout content, image wiring, GitHub link) |
| Skills | Six named categories, approved descriptions and tags, six conceptual icons, Full-Stack framed as learning, complementary Development Tools area, no proficiency indicators | **Change required** (content, icon treatment, complementary area) |
| About | Four approved paragraphs in both languages; photo left, text right; `about-me.jpeg`, distinct from Hero | **Change required** |
| Experience | All approved employer/project facts and technologies; Globant nest; full width; no side photo; variable card heights; Node.js only where documented | **Change required** (content, layout, hierarchy presentation) |
| Ecosystem | Walplay first, Walday second; one real screenshot each; approved status and description; working detail link; no third card; no collage | **Change required** (content, order, asset, publication activation approved OD-04) |
| Video | Render only with ≥1 approved video; otherwise no section, no placeholder; absence must not block release | **Preserved** (verify; no rebuild) |
| Life | Preserve implementation; use `life-outside-code.jpeg`; approved body | **Preserved layout + gap-driven content/asset correction** (copy and photo supersession approved, OD-03) |
| Contact | Approved invitation; Email and LinkedIn primary; GitHub complementary; exact destinations; no form | **Change required** |
| Footer | Personal brand "Waldir"; Home section navigation; GitHub, LinkedIn, Email; automatic copyright year; simple | **Change required** |
| Global | Preservation, bilingual parity, responsive identity, a11y, no new scope | **Requirements apply to all changes** |

## 3. User Scenarios & Testing *(mandatory)*

### User Story 1 — Understand who Waldir is and what he does (Priority: P1)

A first-time visitor lands on the Home page and immediately understands Waldir's role, experience
level, and professional character from the Hero, and can read a fuller personal introduction in About
Me. Both sections feel human and specific rather than generic.

**Why this priority**: The Hero and About carry the page's primary identity and credibility. Without
them the page cannot fulfill its purpose, regardless of the other sections.

**Independent Test**: Load the Home page in English and Spanish; confirm the Hero title, both body
paragraphs, portrait, and GitHub link, and the About Me copy and photo, with the intended
text/photo composition. No placeholder or pending markers appear.

**Acceptance Scenarios**:

1. **Given** a visitor opens the Home page in English, **When** the Hero renders, **Then** it shows the
   approved English title and both approved paragraphs, with the portrait to the right on desktop.
2. **Given** a visitor opens the Home page in Spanish, **When** the Hero renders, **Then** it shows the
   approved Spanish title and both approved paragraphs with the same composition.
3. **Given** a keyboard or assistive-technology user reaches the Hero, **When** they tab through it,
   **Then** the GitHub link is reachable, has an accessible name, and is presented as a secondary
   social link rather than the primary action.
4. **Given** the About Me section renders, **When** viewed on desktop, **Then** the photograph is on
   the left and the four approved paragraphs are on the right, and the photo differs from the Hero
   photo.

---

### User Story 2 — Evaluate technical capabilities honestly (Priority: P1)

A recruiter or peer scans Skills & Capabilities and sees the six approved capability areas, their
concrete descriptions and technology tags, and a clear distinction between established expertise and
areas of ongoing learning, with no inflated proficiency claims.

**Why this priority**: The capability section is the main technical evidence on the page. Presenting
it incorrectly would undermine credibility and violate the content-honesty rules.

**Independent Test**: Render the section and verify the six categories, six icons, approved
descriptions and tags, the complementary tools area, and the absence of percentages, bars, or levels.

**Acceptance Scenarios**:

1. **Given** a visitor reads Skills & Capabilities, **When** the six cards render, **Then** they appear
   in the approved order with the approved descriptions and technology tags.
2. **Given** the Full-Stack Development card, **When** it renders, **Then** its copy communicates
   ongoing learning rather than established professional expertise.
3. **Given** the Development Tools & Practices area, **When** it renders, **Then** it is visually more
   discreet than the six main cards and contains only the approved description and tags.
4. **Given** any capability card, **When** inspected, **Then** it contains no percentage, progress bar,
   score, or other proficiency indicator.

---

### User Story 3 — Scan professional experience by employer and client project (Priority: P1)

A recruiter reviews Professional Experience and can follow a clear hierarchy from employers to the
client projects delivered at Globant, with accurate roles, dates, technologies, and responsibilities,
using the full width of the section.

**Why this priority**: This is the strongest evidence of professional experience and the section with
the most content debt.

**Independent Test**: Render the section and verify four employers, Globant's five client projects
nested beneath it, approved facts and technologies, full-width composition, no side photograph, and
equal-height freedom.

**Acceptance Scenarios**:

1. **Given** the experience section renders, **When** a visitor reads it, **Then** Globant is the main
   employer and its client projects appear nested beneath it, not as independent employers.
2. **Given** Scotiabank Colpatria, Domicilios.com, and Joonik S.A.S., **When** they render, **Then**
   each is a separate employer with its approved content.
3. **Given** any employer or client card, **When** its content is longer than a sibling's, **Then** the
   card height grows to fit its content rather than being forced to match.
4. **Given** the Globant general technologies, **When** the list renders, **Then** Node.js is absent as
   a general Globant technology.

---

### User Story 4 — Explore the Wal ecosystem honestly (Priority: P2)

A visitor reaches the Wal Ecosystem, understands what Walplay and Walday are, sees an accurate status
and one real screenshot per product, and can open each product's detail page.

**Why this priority**: The ecosystem demonstrates initiative and product-building ability, but it
depends on accurate status and real product evidence.

**Independent Test**: Render the section and verify two cards in the approved order, one real
screenshot each, approved statuses and descriptions, working detail links, and no third product card.

**Acceptance Scenarios**:

1. **Given** the ecosystem renders, **When** a visitor scans the cards, **Then** Walplay appears first
   and Walday second, and Walfolio does not appear as a card.
2. **Given** either product card, **When** it renders, **Then** it shows exactly one real screenshot of
   that product, not a collage or a generated/stock/placeholder image.
3. **Given** either product card, **When** the visitor selects its detail action, **Then** it opens
   that product's detail page in the current language.
4. **Given** a product's approved status, **When** the card renders, **Then** the same status wording is
   used here and on that product's detail page.

---

### User Story 5 — Reach Waldir through the approved channels (Priority: P2)

A visitor decides to get in touch and finds the approved invitation, with Email and LinkedIn as the
primary actions and GitHub as a complementary one, in both Contact and the Footer.

**Why this priority**: Contact is the conversion point of the page and must be accurate.

**Independent Test**: Render Contact and Footer and verify the approved invitation, the exact three
destinations, their hierarchy, and the absence of any form.

**Acceptance Scenarios**:

1. **Given** the Contact section renders, **When** the visitor reads it, **Then** it shows the approved
   bilingual invitation and Email and LinkedIn as the primary actions.
2. **Given** the Footer renders, **When** inspected, **Then** it contains the personal brand, Home
   navigation, GitHub and LinkedIn links, an email link, and a copyright year matching the current
   year.
3. **Given** either locale, **When** the visitor uses any contact destination, **Then** it resolves to
   the exact approved destination.

---

### User Story 6 — Add approved videos later without rebuilding (Priority: P3)

The owner later supplies at least one approved video. The Video Introductions section becomes visible
without structural rework; while no approved video exists, the section is entirely absent.

**Why this priority**: It protects release readiness and future extensibility without adding current
content work.

**Independent Test**: With no approved videos, verify the section and its anchor are absent and the
page builds and releases; with an approved configuration, verify the section appears using the
existing content configuration approach.

**Acceptance Scenarios**:

1. **Given** no approved video exists, **When** the Home page renders, **Then** no Video Introductions
   section, placeholder, empty card, or sample content appears.
2. **Given** no approved video exists, **When** the Home page is built and released, **Then** the
   absence of video does not block it.
3. **Given** at least one approved video exists, **When** the Home page renders, **Then** the section is
   shown using the existing configuration-driven approach and its established behavior.

---

### Edge Cases

- **Long Spanish copy**: Spanish strings are typically longer; cards, buttons, and headings must wrap
  without clipping or overflow.
- **Missing approved video**: the section is omitted with no empty landmark, heading, or navigation
  entry.
- **Unpublished product detail page**: the Home card must not imply a working destination while the
  destination is unavailable; the dependency is recorded in §8/§11.
- **Image load failure**: a meaningful image that fails to load must preserve layout and expose its
  alternative text; it must never substitute a stock or generated image.
- **Hero image resolution**: the supplied hero image is small (336×336); it must be displayed without
  artificial alteration and must not visibly degrade layout, with optimization deferred.
- **Narrow viewport with full-width experience**: full-width composition must still reflow without
  horizontal scrolling.
- **Reduced motion**: disclosure animations must become instantaneous when the user prefers reduced
  motion.
- **200% zoom**: all new and changed content must remain usable without loss of information.
- **Duplicate asset filename**: the Life photo exists under a double-dot filename; the canonical path
  must be resolvable without substituting a different image.

## 4. Requirements *(mandatory)*

### 4.1 Shared scope discipline and preservation

- **FR-001**: The feature MUST keep the existing ten ordered Home regions (Header, Hero, Skills &
  Capabilities, About Me, Professional Experience, Wal Ecosystem, Video Introductions, Life Outside
  Code, Contact, Footer) and MUST NOT add, remove, merge, split, or reorder them.
- **FR-002**: The feature MUST reuse the existing Home sections, shared components, layout primitives,
  tokens, and content patterns wherever they fit, and MUST NOT create duplicate components, duplicate
  content sources, or unnecessary abstractions for the same purpose.
- **FR-003**: The feature MUST NOT rebuild, redesign, or rewrite the sections and behaviors listed as
  **Preserved** in §7.
- **FR-004**: The feature MUST NOT perform unrelated refactoring, architecture changes, renames, or
  dependency changes. The only permitted dependency change is the owner-approved icon dependency
  recorded in §8 (OD-05).
- **FR-005**: All new and changed Home copy MUST be available in both English and Spanish, with parity
  of meaning, intent, and editorial quality and no untranslated fallback in the Spanish release.
- **FR-006**: Existing navigation behavior, anchors, skip link, language switching, mobile dialog, and
  responsive breakpoints MUST be preserved.
- **FR-007**: The feature MUST NOT introduce a backend, custom API, CMS, authentication, analytics,
  tracking, contact form, newsletter, e-commerce, or third-party service.
- **FR-008**: The feature MUST NOT modify the Walday or Walplay detail pages except for the
  publication-state activation and any concrete integration defect required to make the Home detail
  links work, as approved in §8 (OD-04). No other detail-page content, gallery, or behavior change is
  included.
- **FR-009**: Every rendered statement, status, metric, technology, date, and destination MUST be
  traceable to `docs/content/home-content-v1.md` or another owner-approved source. No achievement,
  metric, responsibility, technology, result, date, or availability may be invented.
- **FR-010**: The Home page MUST remain fully renderable and releasable when optional content (in
  particular approved videos) is absent.

### 4.2 Hero

- **FR-020**: The Hero MUST render the approved bilingual title ("Frontend Developer" / "Desarrollador
  Frontend") as the page's single level-1 heading, replacing the provisional name label.
- **FR-021**: The Hero MUST render both approved body paragraphs, in the approved order, in the active
  language.
- **FR-022**: On desktop, the Hero MUST present the text on the left and the portrait on the right,
  with the portrait as the section's only visual. On narrower widths, the composition must stack in a
  readable order.
- **FR-023**: The Hero MUST use the existing asset `public/images/home/hero-portrait.jpeg`, preserving
  its proportions and applying a crop that keeps the subject well composed without artificially
  altering the image; the image MUST have meaningful, descriptive alternative text per locale.
- **FR-024**: The Hero MUST include the GitHub link `https://github.com/waldir04` as a discreet social
  link with a recognizable icon and an accessible name, visually subordinate to the primary actions.
- **FR-025**: The Hero MUST NOT present the GitHub link as a primary call to action, and MUST NOT
  introduce any other social or contact destination into the Hero.
- **FR-026**: The Hero MUST preserve the existing in-page actions ("Explore the Wal Ecosystem" and
  "Professional Experience") and their destinations, as approved in §8 (OD-01).
- **FR-027**: The Hero MUST NOT display statistics, badges, ratings, or claims not present in the
  canonical content.

### 4.3 Skills & Capabilities

- **FR-040**: The section MUST present exactly six capability categories, in this order: Frontend
  Development; Frontend Architecture; State Management & API Integration; Testing & Code Quality;
  Performance & Optimization; Full-Stack Development.
- **FR-041**: Each category MUST use the approved bilingual title, description, and technology tags
  exactly as specified in the canonical content document.
- **FR-042**: Each category MUST display the approved conceptual icon: Frontend Development →
  `code-2`; Frontend Architecture → `blocks`; State Management & API Integration → `workflow`; Testing
  & Code Quality → `test-tube`; Performance & Optimization → `gauge`; Full-Stack Development →
  `layers`. Icons MUST be conceptual, never brand or technology logos, and MUST be uniform in size
  with the approved accent treatment and soft background container.
- **FR-043**: Icons MUST be treated as decorative when the category name conveys the meaning; if an
  icon can be the only label of a control, that control must have an accessible name.
- **FR-044**: The Full-Stack Development category MUST communicate ongoing learning and exploration,
  not established professional specialization.
- **FR-045**: The section MUST NOT contain proficiency percentages, progress bars, scores, ratings, or
  any other skill-level indicator.
- **FR-046**: The section MUST include a complementary Development Tools & Practices area, visually
  more discreet than the six main categories, with the approved description and the approved tags
  (Kiro Specs; Spec-Driven Development (SDD)), kept outside the six technical categories.
- **FR-047**: Capability cards and the complementary area MUST adapt to variable content and tag
  counts. Equal heights MUST NOT be forced.
- **FR-048**: The section heading MUST remain the approved bilingual "Skills & Capabilities" equivalent.
- **FR-049**: Pending-content markers, placeholders, and review-only text MUST NOT appear in the
  released section.

### 4.4 About Me

- **FR-060**: The section MUST render the four approved body paragraphs, in order, in the active
  language.
- **FR-061**: On desktop, the section MUST present the photograph on the left and the text on the
  right, creating an intentional alternation with the Hero. On narrower widths it MUST stack
  readably.
- **FR-062**: The section MUST use the existing asset `public/images/home/about-me.jpeg`, which MUST be
  a different image from the Hero portrait, with natural proportions and descriptive alternative text
  per locale.
- **FR-063**: The About Me heading MUST remain the approved bilingual equivalent.
- **FR-064**: The About copy MUST remain distinct from the Hero copy and MUST NOT duplicate it.
- **FR-065**: The section MUST NOT introduce claims, achievements, or technologies not present in the
  canonical content.

### 4.5 Professional Experience

- **FR-080**: The section MUST render the approved bilingual employer and client-project content,
  including roles, locations, date ranges, descriptions, technologies, responsibilities, and
  achievements, exactly as documented and without invention.
- **FR-081**: Globant MUST remain the main employer, with all five documented client engagements
  (Pluto TV; Aeroméxico; Royal Caribbean; Disney Parks; Sportian) nested beneath it.
- **FR-082**: Scotiabank Colpatria, Domicilios.com (ClickDelivery), and Joonik S.A.S. MUST remain
  separate employers.
- **FR-083**: Client engagements MUST NOT be presented as independent employers.
- **FR-084**: The experience content MUST use the full available horizontal width of the section, and
  no side photograph or half-width layout constraint may reduce it.
- **FR-085**: Employer, project, and achievement cards/blocks MUST be allowed to have different heights
  when their content differs. Equal heights MUST NOT be forced.
- **FR-086**: The hierarchy between employer and client project MUST be visually and semantically
  clear, with each description and technology list attached to the correct level.
- **FR-087**: Node.js MUST NOT be listed as a general Globant client technology. It may appear only
  where documented (Joonik, Full-Stack Development).
- **FR-088**: The >90% coverage detail MUST appear only in the Aeroméxico project context and MUST NOT
  be generalized to all projects or to the site as a whole.
- **FR-089**: Planned features, technologies, or responsibilities MUST NOT be presented as delivered.
- **FR-090**: The existing disclosure interaction, focus behavior, and reduced-motion behavior for
  employer/project details MUST be preserved.

### 4.6 Wal Ecosystem

- **FR-100**: The section MUST present exactly two product cards — Walplay first and Walday second —
  and MUST NOT add Walfolio or any other product as a card.
- **FR-101**: Each card MUST present the product name, an approved brief description, exactly one
  owner-approved status from the approved three-state vocabulary, exactly one real representative
  screenshot, and a link to that product's detail page.
- **FR-102**: Each Home card MUST display only one screenshot of its product. Collages, multiple
  screenshots, generated images, stock images, and placeholder screenshots MUST NOT be used.
- **FR-103**: The Walplay screenshot MUST convey its audiovisual media nature; the Walday screenshot
  MUST show its main dashboard and the organization of the day's activities.
- **FR-104**: A screenshot MAY be presented inside a carefully designed browser or device frame that
  is consistent with the Walfolio visual identity.
- **FR-105**: Full product galleries MUST remain on the product detail pages; the Home cards MUST NOT
  import or reproduce gallery sequences.
- **FR-106**: The status shown on a Home card MUST match the status shown for the same product on its
  detail page in the same language, using the approved bilingual labels.
- **FR-107**: Selecting a card's detail action MUST open that product's detail page in the current
  language. The existing Walday and Walplay detail pages are approved for linking and publication
  (§8, OD-04); if a destination is unavailable, the Home card MUST NOT imply an available destination.
- **FR-108**: The section MUST NOT describe planned capabilities as implemented.
- **FR-109**: Asset paths MUST reference the existing real screenshots. No asset path may be invented.
- **FR-110**: Walplay and Walday MUST both display the approved status "Functional prototype" /
  "Prototipo funcional". The "Available" / "Disponible" status MUST NOT be applied to either card until
  the owner approves a status change after the products are actually deployed and publicly accessible.
  "In development" MUST NOT be applied to either product. "Available" describes Walfolio as a published
  site, not a Wal product card.
- **FR-111**: Each card's single screenshot MUST be the product's `home.png` from the directory that
  matches the active language: `/projects/walplay/{en|es}/home.png` and
  `/projects/walday/{en|es}/home.png`. Switching language MUST swap the screenshot to the matching
  locale without changing the card structure.
- **FR-112**: Each card's brief description MUST be a 1–2 sentence summary derived from the approved
  introduction ("Meet Walday" / "Meet Walplay") of the corresponding product content document and
  recorded as approved Home copy. Descriptions MUST NOT introduce capabilities, status, or claims
  absent from that product document.

### 4.7 Video Introductions

- **FR-120**: The section MUST render only when at least one approved, available video exists for the
  active experience.
- **FR-121**: When no approved video exists, the section MUST NOT render at all — no heading, empty
  card, placeholder, poster, sample, or example content, and no empty fragment target or navigation
  entry.
- **FR-122**: The implementation MUST remain extensible through the existing content-configuration
  approach so approved videos can be added later without structural redesign.
- **FR-123**: The absence of approved videos MUST NOT block the Home page, its build, or the site
  release.
- **FR-124**: When videos are available, the section MUST keep its existing bilingual language
  selection, error/retry, and accessibility behavior, and MUST NOT claim captions that do not exist
  (D-003 limitation remains documented).

### 4.8 Life Outside Code (preservation)

- **FR-130**: The existing Life Outside Code implementation — section order, composition, component,
  interaction, and accessibility behavior — MUST be preserved. It MUST NOT be rebuilt, redesigned, or
  rewritten.
- **FR-131**: The section MUST use the existing personal photograph through the canonical path
  `public/images/home/life-outside-code.jpeg`. The currently present file is named
  `life-outside-code..jpeg` (duplicate dot) and is not wired; it MUST be made available and approved
  at the canonical path without substituting any other image.
- **FR-132**: The section MUST render the canonical v1 bilingual body copy and only the approved
  personal facts. As approved in §8 (OD-03), this copy and the personal photograph supersede the
  earlier D-007 content and its recorded facts; the section implementation itself remains preserved.
- **FR-133**: No caption, call to action, or navigation may be added to the Photograph.
- **FR-134**: Beyond FR-131 and FR-132, no change to this section is permitted unless the repository
  inspection identifies a concrete issue that prevents an approved requirement from being met.

### 4.9 Contact

- **FR-140**: The section MUST render the approved bilingual invitation ("Have a project in mind…" /
  "¿Tienes un proyecto en mente…").
- **FR-141**: The section MUST present exactly these destinations with these targets:
  - Email — `mailto:waldir04@gmail.com`
  - LinkedIn — `https://www.linkedin.com/in/waldirmartinez`
  - GitHub — `https://github.com/waldir04`
- **FR-142**: Email and LinkedIn MUST be the primary contact actions. GitHub MUST be complementary and
  visually subordinate.
- **FR-143**: Each action MUST have a clear accessible name and, where it opens a new context, an
  accessible indication consistent with the rest of the site.
- **FR-144**: The section MUST NOT contain a contact form, form fields, backend, or third-party contact
  service.
- **FR-145**: The Contact heading MUST remain the approved bilingual equivalent.
- **FR-146**: No additional destination or label may be introduced.

### 4.10 Footer

- **FR-150**: The Footer MUST display Waldir's personal brand.
- **FR-151**: The Footer MUST provide navigation to the main Home sections using the existing shared
  navigation model and valid anchors.
- **FR-152**: The Footer MUST include GitHub and LinkedIn links with the exact approved destinations.
- **FR-153**: The Footer MUST include an email contact link to `mailto:waldir04@gmail.com`.
- **FR-154**: The Footer MUST display a copyright line whose year updates automatically with the
  current year; the year MUST NOT be hardcoded.
- **FR-155**: The Footer MUST remain simple and consistent with the rest of Walfolio, functioning as
  secondary navigation and contact access without visually duplicating the Contact section.
- **FR-156**: The Footer destinations MUST be identical to the Contact destinations, and no empty or
  broken link may render.

### 4.11 Bilingual behavior

- **FR-170**: Every new or changed Home string MUST exist in both the English and Spanish resources
  with equivalent meaning and editorial quality.
- **FR-171**: Switching language MUST preserve the visitor's location intent (section anchors,
  navigation, and page) and MUST NOT expose missing keys, raw identifiers, or English fallback in the
  Spanish release.
- **FR-172**: Product names, proper nouns, technology names, and approved tags remain identical across
  languages where the canonical document keeps them identical.
- **FR-173**: Contact and social destinations MUST behave identically in both languages.
- **FR-174**: Existing translation-inventory and language-parity safeguards MUST be kept at least as
  strict as they are today.

### 4.12 Accessibility (WCAG 2.2 AA internal target)

- **FR-180**: The Home page MUST keep semantic landmarks, exactly one level-1 heading, and a
  sequential heading hierarchy with no skipped levels.
- **FR-181**: All interactive elements MUST be reachable and operable by keyboard in a logical order,
  and the existing skip link MUST remain the first focusable element.
- **FR-182**: All interactive elements MUST show a visible focus indicator.
- **FR-183**: Icon-only links and controls MUST have accessible names (for example the GitHub link, the
  LinkedIn link, and the menu trigger), and new-context links MUST be announced.
- **FR-184**: Meaningful images (portraits, the Life photograph, product screenshots that convey
  content) MUST have descriptive alternative text in both languages; purely decorative visuals MUST
  be hidden from assistive technology.
- **FR-185**: Text and interface contrast MUST meet the WCAG 2.2 AA internal target against the
  existing token palette.
- **FR-186**: Layouts MUST remain usable at 200% text zoom and reflow without loss of content or
  horizontal scrolling at supported widths.
- **FR-187**: Where animation exists (experience disclosures and any new transition), the reduced-motion
  preference MUST be respected.
- **FR-188**: Automated accessibility checks MUST report no new violations, but they MUST NOT be
  presented as proof of conformance; manual keyboard, focus, zoom, and contrast verification is
  required.
- **FR-189**: Interactive target sizes MUST meet the established minimum target size used elsewhere in
  the site.
- **FR-190**: The project MUST NOT claim public WCAG 2.2 AA conformance as a result of this feature.

### 4.13 Responsive behavior and visual identity

- **FR-200**: The existing visual identity, typography, palette, semantic tokens, diagonal composition,
  and card language MUST be preserved. No new token, color, font, or arbitrary value may be introduced
  without approval.
- **FR-201**: Desktop composition MUST follow the verified reference structure and the section-specific
  directions in the canonical content document.
- **FR-202**: Tablet and mobile behavior is a `Proposed` adaptation and MUST NOT be described or
  validated as verified reference design.
- **FR-203**: The alternating rhythm MUST be respected: Hero text-left/portrait-right, About
  photo-left/text-right, full-width Experience, and the existing compositions of the remaining
  sections.
- **FR-204**: New content MUST wrap cleanly in both languages without clipping, overlap, or overflow,
  including long Spanish strings and technology tag lists.
- **FR-205**: Photographs and screenshots MUST preserve their aspect ratio without distortion;
  intentional cropping must not remove the subject or essential UI content.
- **FR-206**: The layout MUST be verified at 375, 768, 1024, 1280, and 1440 px and at the desktop
  reference width.

### 4.14 Performance and media

- **FR-210**: Images MUST declare intrinsic dimensions or aspect ratio so rendering does not cause
  layout shift.
- **FR-211**: The Hero portrait MUST load eagerly; non-critical images MUST remain lazy.
- **FR-212**: The feature MUST NOT add heavy runtime dependencies. Icons must be lightweight and not
  bundle an entire library unnecessarily.
- **FR-213**: Screenshots and photographs MUST use the existing image handling approach; optimization
  may be deferred but must not visibly degrade quality.
- **FR-214**: The added content MUST NOT introduce measurable layout shift or block the page from
  rendering.
- **FR-215**: Any new image request count MUST be limited to the approved one-screenshot-per-product and
  three personal photographs.

### 4.15 Content integrity, gating, and regression

- **FR-220**: Released pages MUST NOT expose pending markers, provisional labels, placeholder copy,
  "coming soon" substitute text for approved content, or review-only wording.
- **FR-221**: The owner-approval records used by the existing content model MUST be updated to reflect
  the newly approved content and assets, so the release gate reflects reality rather than being
  bypassed.
- **FR-222**: Existing tests and contracts MUST be updated only where an approved change requires it;
  no guard may be weakened, deleted, or skipped to make the feature pass.
- **FR-223**: The release state MUST NOT be reported as ready while required owner approvals remain
  outstanding; simultaneously, the absence of approved videos MUST NOT block release.
- **FR-224**: Sections marked Preserved MUST be verified unchanged by their existing tests.
- **FR-225**: The canonical content document MUST remain the reference; if the implementation reveals a
  contradiction with it or with an accepted decision, the contradiction MUST be surfaced for approval
  rather than resolved silently.
- **FR-226**: No SEO/metadata copy (title, description, share image) changes are included; the existing
  pending metadata state remains until separately approved.

### Key Entities *(feature involves content records)*

- **Localized Home copy**: A content string with an English and Spanish value, an approval state, and
  a source reference. Covers Hero, About, Skills, Experience, Ecosystem, Contact, Footer, and labels.
- **Capability category**: An ordered item with a bilingual title, description, technology tags, an
  approved conceptual icon, and an approval state. Six primary categories plus one complementary area.
- **Employer**: An organization with a role title, location, date range, description, technologies,
  approval state, and nested client projects.
- **Client project**: A Globant engagement nested under Globant, with context, dates, technologies,
  responsibilities, achievements, and an approval state.
- **Product card**: Walplay or Walday, with name, an approved brief description derived from that
  product content document's introduction, one approved status, one real `home.png` screenshot resolved
  from the active locale (`/projects/{product}/{en|es}/home.png`), a detail destination, order, and an
  approval state.
- **Contact destination**: Email, LinkedIn, or GitHub, with label, target, primary/complementary rank,
  locale-neutral behavior, and an approval state.
- **Footer link group**: Brand, Home section navigation, social links, email, and copyright year.
- **Video availability configuration**: General and per-language enablement plus approved asset and
  copy records; determines whether the section is rendered.
- **Image asset record**: Personal photograph or product screenshot with path, role
  (meaningful/decorative), alternative text, dimensions, rights/consent, and approval state.

## 5. Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: On the released English and Spanish Home pages, all nine content regions render their
  approved content with **zero** pending-placeholder or review-only markers.
- **SC-002**: A content audit finds **100%** of Hero, About, Skills, Experience, Contact, and Footer
  strings matching `docs/content/home-content-v1.md`, and each Ecosystem card description traceable to
  its product content document, with **zero** invented facts.
- **SC-003**: Skills renders exactly **6** primary categories with exactly **6** distinct approved
  icons, **1** complementary tools area, and **0** proficiency indicators.
- **SC-004**: Professional Experience renders **4** employers and **5** nested Globant client projects;
  the content spans the full section width at 1440 px; **0** side photographs; **0** employer-client
  misattributions; Node.js appears **0** times as a Globant general technology.
- **SC-005**: Wal Ecosystem renders exactly **2** cards in the order Walplay, Walday; **2** "Functional
  prototype" statuses and **0** "Available" or "In development" statuses; exactly **1** screenshot per
  card; **0** collages; **0** Walfolio card; **2** working detail destinations.
- **SC-006**: With no approved video, the Video Introductions section renders **0** times and the build
  and release complete successfully.
- **SC-007**: Contact and Footer expose exactly the **3** approved destinations with identical targets;
  **0** forms or third-party services; the Footer copyright year equals the current year in **both**
  locales without manual editing.
- **SC-008**: English and Spanish parity holds for **100%** of new and changed keys, with **0** raw
  keys, empty strings, or unintended English fallbacks in the Spanish release.
- **SC-009**: Automated accessibility checks report **0** new violations on Home in both locales; manual
  keyboard, focus, 200% zoom, and contrast checks pass for every changed area.
- **SC-010**: At 375, 768, 1024, 1280, and 1440 px there is **0** horizontal overflow, clipping, or
  unreadable cropping in the changed sections, in both languages.
- **SC-011**: Existing contract, unit, a11y, responsive, bilingual, and prerender tests continue to
  pass; the global coverage target is not lowered (80% global, 90% for critical modules).
- **SC-012**: Images declare dimensions/aspect ratio and introduce **0** observed layout-shift events in
  visual validation; the Hero portrait loads eagerly and other images lazily.
- **SC-013**: Preserved sections (Video conditional behavior, Life implementation, navigation, skip
  link, language switcher, product detail pages) show **0** behavioral regressions.
- **SC-014**: No new runtime dependency is introduced except the single owner-approved icon decision
  (OD-05), and the canonical quality gates (`lint`, `format:check`, `typecheck`, `test`, `build`) pass.

## 6. Acceptance Criteria

### 6.1 Shared composition

- **AC-001**: The ten regions appear once each in the approved order; Video and Life remain conditional;
  one `main`, one H1, one banner, and one contentinfo.
- **AC-002**: No duplicate section, component, or content source is introduced for any Home region.
- **AC-003**: No backend, CMS, form, analytics, or third-party service is added.

### 6.2 Hero

- **AC-010**: English and Spanish titles and both paragraphs match the canonical text and render as the
  single H1.
- **AC-011**: Portrait is on the right on desktop, uses `hero-portrait.jpeg`, has descriptive alt text,
  and is the only Hero visual.
- **AC-012**: GitHub appears as a discreet icon link with an accessible name and is not the primary CTA.
- **AC-013**: The two existing in-page actions remain and resolve to `#ecosystem` and `#experience`.

### 6.3 Skills & Capabilities

- **AC-020**: Six named cards render in order with approved descriptions and tags.
- **AC-021**: The six approved icons render, uniform in treatment, with no brand logos.
- **AC-022**: Full-Stack copy communicates learning; no percentage, bar, score, or level exists anywhere.
- **AC-023**: Development Tools & Practices renders as a discreet complementary area with the two
  approved tags.

### 6.4 About Me

- **AC-030**: Four approved paragraphs render in order in both languages.
- **AC-031**: Photo is on the left on desktop, uses `about-me.jpeg`, differs from Hero, and has
  descriptive alt text.

### 6.5 Professional Experience

- **AC-040**: All approved employer and client content renders without invented facts.
- **AC-041**: Globant nests the five client projects; no client is an independent employer.
- **AC-042**: Content uses the full section width; no side photograph or half-width constraint remains.
- **AC-043**: Cards grow with content; no forced equal heights.
- **AC-044**: Node.js is absent from Globant general technologies and the >90% coverage detail appears
  only under Aeroméxico.

### 6.6 Wal Ecosystem

- **AC-050**: Walplay precedes Walday; no third card.
- **AC-051**: Exactly one real screenshot per card (`home.png` from the active-language directory); the
  screenshots match their products and swap to the matching locale when language changes.
- **AC-052**: Walplay and Walday both render "Functional prototype" / "Prototipo funcional"; neither
  card renders "In development" or "Available"; each status matches its detail page.
- **AC-053**: Detail actions open the current-language detail page; no path is invented.
- **AC-054**: Each product card shows a 1–2 sentence description derived only from that product's
  approved introduction, with no invented capability, status, or claim.

### 6.7 Video Introductions

- **AC-060**: With no approved video, no section, heading, placeholder, or anchor renders and the build
  succeeds.
- **AC-061**: The configuration approach remains the single source of video availability; adding an
  approved video later renders the section without structural change.

### 6.8 Life Outside Code

- **AC-070**: The existing section structure, order, and behavior are unchanged.
- **AC-071**: The approved photo is displayed from the canonical path and is not substituted.
- **AC-072**: Owner-approved bilingual body copy renders; no CTA or caption is added.

### 6.9 Contact and Footer

- **AC-080**: Approved invitation renders in both languages.
- **AC-081**: Email and LinkedIn are primary; GitHub is complementary; all three use the exact targets.
- **AC-082**: Footer renders the personal brand, Home navigation, GitHub, LinkedIn, email, and a
  current-year copyright.
- **AC-083**: Contact and Footer destinations are identical; no empty or broken link renders.

### 6.10 Bilingual, accessibility, responsive, performance

- **AC-090**: All changed copy exists in both languages; no raw keys or unintended English fallback.
- **AC-091**: Language switching preserves page and section intent.
- **AC-092**: Heading order, landmarks, skip link, keyboard order, focus visibility, and accessible names
  pass manual verification; axe reports no new violations.
- **AC-093**: No overflow or clipping at 375, 768, 1024, 1280, 1440 px; 200% zoom usable.
- **AC-094**: Reduced motion is honored for disclosures and transitions.
- **AC-095**: Images declare dimensions and do not cause layout shift; the dependency and request counts
  remain within FR-212/FR-215.

## 7. Preserved Behavior — Do Not Rebuild

The following are already implemented and approved. They MUST be verified rather than rewritten:

1. **Section order, landmarks, and anchors** (ADR D-002/D-013): Header, Hero, Skills, About, Experience,
   Ecosystem, conditional Video, conditional Life, Contact, Footer; `#top`, `#skills`, `#about`,
   `#experience`, `#ecosystem`, `#contact`.
2. **Header and navigation**: native-dialog mobile menu, skip link, Contact CTA, language switcher with
   flags and codes, shared navigation registry and fragment resolution.
3. **Video Introductions conditional behavior**: configuration-driven availability, omission with no
   viable language, existing player/selector/error/retry behavior (D-015).
4. **Life Outside Code implementation**: composition, component, and behavior (only asset/copy gaps in
   §2.4 may be corrected. The copy and photograph update is approved (OD-03).
5. **Professional Experience disclosure interaction**: chevron control, focus behavior, closure
   semantics, reduced-motion behavior (D-015).
6. **Shared UI primitives and tokens**: section shells, headers, cards, status tags, button links,
   asset slots, containers, dividers, typography, and color tokens.
7. **Walday and Walplay detail pages and galleries**: routes, content, lightbox zoom, sibling
   navigation, and publication model (007–011).
8. **Bilingual infrastructure**: locale provider, message resolution, language links, translation
   inventory, and routing.
9. **Validation infrastructure**: unit/contract/a11y/responsive/prerender tests and the canonical
   scripts — extended, not replaced.

## 8. Owner Decisions (Approved 2026-12-09)

All decisions below were reviewed and approved by the owner on 2026-12-09. They are binding inputs to
planning and implementation; they are no longer open questions.

- **OD-01 — Hero actions. Approved: keep both in-page actions.** The Hero keeps the existing
  "Explore the Wal Ecosystem" and "Professional Experience" actions alongside the new approved content.
  The GitHub link remains a discreet secondary social link.
- **OD-02 — Hero heading. Approved: role title is the single H1.** "Frontend Developer" /
  "Desarrollador Frontend" becomes the page's only level-1 heading, replacing the provisional "Waldir"
  label. The name remains in the brand and the personal narrative.
- **OD-03 — Life Outside Code content. Approved: v1 copy and photograph supersede D-007 content.** The
  canonical three-paragraph bilingual text and the personal photograph replace the earlier one-paragraph
  copy and the "September 19 (no year)" recorded fact. The section's implementation, composition, and
  behavior remain preserved. The D-007 record must be amended or superseded by a decision record before
  implementation so the approved facts are traceable.
- **OD-04 — Product states and detail links. Approved (revised 2026-12-09).** Walplay and Walday are
  **both functional prototypes** and MUST both display **"Functional prototype" / "Prototipo
  funcional"**. The owner expects to deploy both products in the coming days; until that deployment is
  real and the owner approves a status change, neither card may claim **"Available" / "Disponible"**,
  and "In development" applies to neither. "Available" describes Walfolio as a published site, not a
  Wal product card. Walplay is the first card and Walday the second. The existing Walday and Walplay
  detail pages are approved to be linked and made publishable; activating that publication state is the
  one permitted Home integration dependency. The D-012 record must be amended or superseded by a
  decision record before implementation to assign these states explicitly.
- **OD-05 — Icon source. Approved: add `lucide-react`.** The icon dependency is approved solely for the
  six named conceptual icons (`code-2`, `blocks`, `workflow`, `test-tube`, `gauge`, `layers`), imported
  individually so the bundle stays tree-shaken. No other icon library, brand logo, or decorative
  illustration is added.

## 9. Out of Scope

- New sections, pages, navigation structures, routes, or languages.
- Rebuilding or redesigning existing approved sections (see §7).
- Creating video recordings, posters, captions, or transcripts.
- New or modified Walday/Walplay detail page content, galleries, or lightbox behavior.
- Home SEO/metadata title, description, share image, `hreflang`, and `noindex`/`index` changes.
- Personal photograph retouching, replacement, or final visual validation.
- Image optimization pipelines, CDNs, or build tooling changes.
- Contact forms, backends, CMS, analytics, authentication, newsletters, e-commerce.
- Token, palette, typography, or design-system changes.
- Deployment, hosting, CI-gate expansion, commits, or pull requests.
- Constitution, product-overview, design-token, or design-document edits. The decision records required
  to formalize the approved §8 items (D-007 and D-012 amendments/successors) are part of this feature's
  governance, not a design change.

## 10. Assumptions

- **A-01**: `docs/content/home-content-v1.md` is the final editorial source for this feature; its
  "approved" content is ready to implement.
- **A-02**: The existing Hero in-page actions are retained (OD-01).
- **A-03**: The approved Hero role title becomes the H1 (OD-02).
- **A-04**: The per-product assignment is approved: Walplay and Walday are both "Functional prototype"
  (§8, OD-04). A later transition to "Available" requires the real deployment plus a new owner approval.
- **A-05**: The Walday and Walplay detail pages exist and are approved to be linked and made publishable
  (§8, OD-04).
- **A-06**: The supplied three personal photographs are the intended files; final visual validation is
  pending but not a blocker for implementation.
- **A-07**: The six named conceptual icons are supplied by the approved icon source without brand logos
  (§8, OD-05).
- **A-08**: Supported widths and target sizes are those already documented; no new breakpoint is
  introduced.
- **A-09**: The MVP remains static with no backend; all contact is via direct links.
- **A-10**: The existing approval/release-gating model is kept and updated, not bypassed.

## 11. Dependencies and Risks

### Dependencies

- **D-012 / product catalog publication**: the per-product states and detail-page publication are
  approved (OD-04) and must be recorded in a decision record; the implementation then activates the
  Home card status and detail links.
- **D-007 and the Life copy**: the v1 copy and photograph are approved to supersede the D-007 content
  (OD-03) and must be recorded in a decision record.
- **Icon source**: the approved `lucide-react` dependency (OD-05) supplies the six icons.
- **Walplay/Walday content documents**: Home card descriptions and statuses must be derived from them,
  not invented.
- **Untracked assets**: `docs/content/home-content-v1.md` and `public/images/**` are not yet committed;
  they must be tracked before implementation to keep builds reproducible.
- **Asset filename defect**: `life-outside-code..jpeg` (duplicate dot) must be corrected to the
  canonical `life-outside-code.jpeg`.
- **Hero image resolution**: 336×336 px is small for a desktop portrait; it must be used as supplied,
  with optimization deferred and no artificial alteration.

### Risks

- **Status/publication drift**: if the approved status ("Functional prototype" for both Walplay and
  Walday) and the published destinations are not kept consistent across the Home card and the detail
  page, the page becomes untruthful. The owner's upcoming deployment does not by itself authorize an
  "Available" claim; that requires a new approved status change. Record the approval in a decision
  record before implementation.
- **Scope creep into detail pages**: activating Home links may expose detail-page gaps; per FR-008
  those remain out of scope unless a concrete dependency is approved.
- **Content drift**: updating copy only in one language, or partially, would break parity and the
  existing translation-inventory guards.
- **Preservation erosion**: it is easy to "improve" the already-approved Life or navigation code; the
  Preserved list in §7 is the guardrail.
- **Release-gate mismatch**: new approved content must be recorded in the approval model (FR-221) or the
  release state will remain falsely blocked; conversely, marking everything approved would be a
  governance violation.
- **Accessibility regressions** from new visual treatments (icon containers, frames, additional links)
  if contrast, focus, and names are not verified.

## 12. Validation Expectations (later phases)

- Content audit against `docs/content/home-content-v1.md` in both languages.
- Visual comparison at 1440 px against the verified reference structure and the section-specific
  directions; responsive checks at 375, 768, 1024, 1280, 1440 px.
- Manual keyboard, focus-visible, 200% zoom, and contrast verification, plus the existing automated
  axe checks.
- Verify the Video section is absent with no approved video and that build/release still succeed.
- Verify the three contact destinations and Footer copyright in both locales.
- Run `lint`, `format:check`, `typecheck`, `test`, and `build`, reporting only executed results.
- No public WCAG 2.2 AA conformance claim is made from these checks.

---

**Note**: No plan, tasks, implementation, assets, code, configuration, or commits are created by this
specification. Implementation begins after the approved §8 decisions are recorded and the planning
phase is authorized.
