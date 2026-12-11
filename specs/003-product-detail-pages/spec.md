# Feature Specification: Wal Product Detail Pages

**Feature Branch**: `feat/003-product-detail-pages`

**Created**: 2026-11-30

**Status**: Draft — template implementation may proceed; publication is blocked until owner-supplied content and the shared gates in Section 13 are approved. OD-01 is resolved to full bilingual parity (D-010), so both product pages require equivalent, owner-approved English and Spanish content. OI-16 is resolved by owner approval of the Proposed composition on 2026-12-03, and D-017 resolves bilingual URLs: English root paths and Spanish `/es/` paths, with self-canonical, reciprocal `hreflang`, and build-time prerendering.

**Input**: User description: "Create a specification for individual product detail pages for Walday and Walplay within Walfolio, defining a reusable and consistent product-detail experience that communicates each project's purpose, functionality, design, technical decisions, and development process, while preserving Walfolio's Airfolio-derived design system and content integrity."

## 1. Purpose and Scope

This specification defines the visitor experience of two internal Walfolio pages: the **Walday**
detail page and the **Walplay** detail page. Each page presents one product from the Wal ecosystem
at its true maturity. Walfolio is the presenter; the pages are not the products themselves and do
not market or sell them.

The two pages share one reusable presentation template. Product-specific differences are content,
approved media, and approved links — never a separate layout language.

### 1.1 What this feature delivers

- One shared, reusable product-detail page template.
- Two pages: one for Walday and one for Walplay, reachable from the landing page's Wal Ecosystem
  section.
- Product-specific introductions that state what each product is, the problem it addresses, and
  its current development status.
- An honest separation between implemented, in-progress, and planned capabilities.
- Technical and process sections that appear only when real product documentation supports them.
- Approved repository, demo, or other project links, with source code and live deployments clearly
  distinguished.
- Consistent Walfolio header, footer, design system, navigation, metadata, responsiveness, and
  accessibility.
- Automated coverage of template behavior, content integrity, navigation, metadata, links, and
  accessibility.

### 1.2 What this feature does not deliver

- Product functionality implemented inside Walfolio, or any replica of Walday or Walplay.
- Backend, custom API, database, CMS, authentication, analytics, or tracking.
- E-commerce, pricing, subscription, or sales functionality.
- Automatic synchronization with product repositories.
- Invented product capabilities, users, metrics, testimonials, business impact, availability dates,
  roadmaps, or live demos.
- Redesign of the Walfolio page using Walday's or Walplay's standalone branding.
- Additional Wal product pages beyond Walday and Walplay.
- A generic content engine or editorial interface.
- Changes to Spec 002's landing-page design decisions, design tokens, or quality gates. Activating
  the product-card destinations and completing the shared header/footer content are integration
  points of this feature, not a change to those decisions.

### 1.3 Relationship to Spec 002

Spec 002 (Main Portfolio Landing Page) is implemented and merged into `develop` (merge commit
`00459a8`). It provides the shared header, footer, Wal Ecosystem section, product cards, status
tag, navigation behavior, i18n plumbing, metadata guard, and quality gates that this feature must
reuse.

Spec 002 deliberately did **not** define product detail pages. Its requirements state that product
cards must not link anywhere until real destinations exist. This specification supplies those
destinations and therefore depends on activating the landing-page product links once each page is
publishable.

Spec 002's landing page is not yet release-ready for unrelated owner-content reasons. This
specification does not resolve those gaps, but it does inherit them where the shared chrome is
involved: a product page reuses the header and footer, so it cannot release while that chrome still
contains pending content or an unresolved contact destination. Product pages therefore add their own
content gates on top of the shared-chrome readiness gate; they do not bypass it. The two features
share the product status source of truth, so status wording must remain identical between the
landing card and the detail page.

### 1.4 Verification result for product documentation

The repository was searched for Walday and Walplay documentation, specifications, assets, and
links. **None exists.** The only product facts recorded in the repository are two one-line
descriptions and a maturity column with no approved per-product state in `docs/product-overview.md`
§8:

| Product | Only documented description | Documented maturity | Other documented facts |
| --- | --- | --- | --- |
| **Walday** | "A daily planning application" | Not yet approved (OD-04) | None |
| **Walplay** | "A personal streaming-related application" | Not yet approved (OD-04) | None |

No approved features, technology stacks, architectures, screenshots, logos, repositories, demos,
design artifacts, or process artifacts exist for either product. The availability vocabulary is
approved as three states (D-012); each product's current state and whether a public destination
exists remain explicitly open (OD-04 / OI-07). Walplay's phrase
"streaming-related" is not precise enough to describe the product without owner clarification.

Consequently, this specification defines **how** the pages work and **what content integrity means**
for them. It cannot define the products' actual capabilities. Those are owner-supplied content
dependencies, enumerated separately for each product in Section 10. The missing content blocks
publication, not implementation: the shared template, conditional omission, navigation, and
accessibility behavior may be built and tested with pending records and test-only fixtures.

## Clarifications

### Session 2026-11-30

- Q: Should a product page be allowed to publish without an overview region, or must approved overview copy exist before publication? → A: The problem statement is required for publication; the overview region remains conditional and is omitted when no approved overview copy exists.
- Q: When a required element depends on an unapproved owner decision, should a product page block release until that decision is approved, or may it release with the element omitted? → A: Block release until approved. No product page releases while the shared header/footer contains pending content or an unresolved contact target, or before an absolute base URL and approved share metadata exist.
- Q: Does the spec's "content-blocked" status block engineering implementation until owner content is approved, or does it block only the publication of each product page? → A: Implementation and tests may proceed for the template and its guards; only publication is blocked. Test-only fixtures may stand in for unapproved content but must never ship.
- Q: Where may approved product screenshots or visuals appear on a detail page, and are they tied to specific capabilities? → A: Only as one optional approved visual in the introduction/hero. No per-capability or per-section media, and no additional media region.
- Q: Which URL pattern should the two product detail pages use? → A: Each logical product page has an English `/products/{product}` URL and a Spanish `/es/products/{product}` URL; D-017 (2026-12-03) supersedes the earlier English-only answer.

### Session 2026-12-01

- Q: What depth of Spanish product content is required? → A: Full bilingual parity from the initial public release (OD-01 resolved by D-010). Each product page must present an equivalent, complete experience in English and Spanish, including status wording, metadata, and sharing content. Both locales require owner-approved copy; per-key English fallback is a defect safeguard only and does not satisfy publication. Natural translations are required; product names, technologies, and proper nouns remain unchanged. No router or i18n library is selected. The owner resolved the URL strategy on 2026-12-03 (D-017): English root paths and Spanish `/es/` paths, with language links, self-canonical, reciprocal `hreflang`, and build-time prerendering.

## 2. Evidence, Authority, and Status Vocabulary

### 2.1 Authoritative sources

| Source | Governs | What this specification takes from it |
| --- | --- | --- |
| `.specify/memory/constitution.md` | Engineering standards and non-negotiables | Principles III, VI, VII, VIII, X, XI, XII, XIII, XIV, XV |
| `AGENTS.md` | Working rules | Spec-only stage, no implementation, no automatic commits, content honesty |
| `docs/product-overview.md` | Product scope and business rules | Wal ecosystem structure, product maturity, E3, content rules, assumptions A2/A5, OD-01…OD-10 |
| `docs/decisions/D-010-full-bilingual-parity.md` | Owner decision | Full English/Spanish parity for both product pages, including metadata and sharing content |
| `docs/design/implementation-decisions.md` | Walfolio adaptation | §7 product-page extension, D8/D9, OI-07, OI-10, OI-13, OI-16, OI-19 |
| `docs/design/component-inventory.md` | Reusable components | §11 proposed product hero, status badge, content section, contact CTA; project card and tag |
| `docs/design/design-system.md` | Design tokens | Container, spacing, type, surfaces, tag, focus, breakpoints; no token is redefined here |
| `docs/design/design-reference.md` | Verified reference | Desktop-only evidence; no product-page reference exists |
| `specs/002-portfolio-landing-page/spec.md` | Landing behavior and shared chrome | Ecosystem section, product cards, status consistency, metadata guard, i18n, accessibility |
| Implemented application under `src/` | Current behavior | Page shell, shared components, pending-content guards, product records |

### 2.2 Status vocabulary

This specification preserves the project vocabulary:

- **Confirmed** — required by the Product Overview, the constitution, or an explicit owner
  instruction.
- **Verified** — directly observed, measured, or documented in an approved source.
- **Proposed** — a Walfolio adaptation awaiting approval or validation.
- **Open** — undecided; requires owner input or a product decision.

Product-page layouts are **Proposed** extensions. No Airfolio reference exists for them. Desktop
and responsive behavior cannot be described as verified reference designs.

### 2.3 Content-integrity rules

1. A claim may appear only when it is supported by approved product documentation or verified
   product implementation evidence.
2. Implemented, in-progress, and planned capabilities must be distinguishable by text, not by
   color or position alone.
3. Missing content is omitted and recorded as a gap. It is never replaced by plausible copy,
   generic marketing language, or invented detail.
4. A prototype is described as a prototype. No page may imply production readiness, public
   availability, users, adoption, revenue, or business impact without approved factual evidence.
5. Credentials, secrets, private endpoints, private configuration, internal hostnames, and personal
   data never appear in page content or shipped assets.
6. The owner approves all product content. The availability vocabulary is owner-approved (D-012);
   engineering convenience cannot assign a product's state or change the vocabulary (constitution
   Principle XI; OD-04).

## 3. User Scenarios and Testing

### User Story 1 — Understand a product and its real status (Priority: P1)

A visitor opens a Wal product detail page from the landing page and, within the first screen,
understands what the product is, which problem it addresses, and how mature it currently is.

**Why this priority**: The page's primary job is an honest introduction. If the status or purpose is
unclear or overstated, the page fails the product's honesty principle regardless of how many
sections it contains.

**Independent Test**: With approved Walday content and approved Walplay content, open each page
directly and from the landing card. Verify the product name, one-sentence description, problem
statement, and status are present, accurate, and identical in status wording to the landing card.

**Acceptance Scenarios**:

1. **Given** a published Walday page, **When** a visitor opens it from the landing card, **Then**
   the page shows Walday's approved name, description, problem statement, and current status.
2. **Given** both pages are published, **When** a visitor compares each detail page with its
   landing card, **Then** the status wording matches exactly.
3. **Given** a product has no approved audience or use-case statement, **When** the introduction
   renders, **Then** no audience claim is shown and no empty placeholder appears.

---

### User Story 2 — Distinguish implemented capabilities from planned ones (Priority: P1)

A visitor reads the product overview and features and can tell what actually exists today, what is
in progress, and what is only planned, without inferring availability from screenshots or wording.

**Why this priority**: Conflating planned and available functionality is the highest-risk content
failure for unfinished products. It directly violates the Product Overview and constitution.

**Independent Test**: With approved capability records, render each page and confirm every
capability carries an explicit state, planned items are never grouped with implemented items, and
every claim resolves to an evidence record.

**Acceptance Scenarios**:

1. **Given** a product with implemented and planned capabilities, **When** the features section
   renders, **Then** each item is labeled implemented, in progress, or planned.
2. **Given** a planned capability, **When** the page renders, **Then** it is not described as
   available, usable, released, or demonstrated by a screenshot.
3. **Given** a product with no verified capabilities, **When** the page renders, **Then** the
   features section is omitted rather than filled with generic claims.
4. **Given** an approved screenshot, **When** it is displayed, **Then** its caption and
   alternative text do not imply functionality that the product does not have.

---

### User Story 3 — Evaluate technical and process substance (Priority: P2)

A technically minded visitor reads how each product is built and how it is being developed, and
can follow approved links to real artifacts where those exist.

**Why this priority**: Technical depth and process credibility distinguish the portfolio, but only
when the material is real. Unsupported stack or productivity claims would undermine trust.

**Independent Test**: With approved technical and process records for one product, render its page
and confirm the documented stack, decisions, and artifacts appear; remove the records and confirm
the sections disappear cleanly rather than showing placeholders.

**Acceptance Scenarios**:

1. **Given** an approved stack list, **When** the technical section renders, **Then** only
   documented technologies appear, with no inferred or speculative additions.
2. **Given** no approved technical documentation, **When** the page renders, **Then** the technical
   section is omitted.
3. **Given** approved Spec-Driven Development artifacts, **When** the process section renders,
   **Then** it references only those artifacts and makes no unmeasured productivity claim.
4. **Given** an internal configuration detail, **When** content is authored, **Then** it is not
   published.

---

### User Story 4 — Reach real project destinations without fake actions (Priority: P2)

A visitor who wants the source code or a live product uses links that exist, are correctly labeled,
and lead where the label says.

**Why this priority**: Fabricated or mislabeled destinations are an integrity defect. A missing
demo must be visibly absent, not simulated.

**Independent Test**: With approved links, activate each link on both pages and verify its kind
label, destination, and accessibility; then test a product with no demo and confirm no demo action
is rendered.

**Acceptance Scenarios**:

1. **Given** an approved repository link, **When** it renders, **Then** it is labeled as source
   code and opens the approved destination.
2. **Given** an approved live deployment, **When** it renders, **Then** it is labeled as a live
   product or demo, distinct from source code.
3. **Given** no public demo, **When** the links section renders, **Then** no demo button or link is
   present.
4. **Given** any external link, **When** it is activated, **Then** its destination is approved and
   it follows the project's safe external-link behavior.

---

### User Story 5 — Move between the portfolio and the products (Priority: P3)

A visitor can return to the Wal Ecosystem, move to the other product when it is published, and use
the same global navigation and footer as the rest of Walfolio.

**Why this priority**: The pages must feel like part of Walfolio, not orphaned documents. This is
lower priority than content accuracy but required for a coherent experience.

**Independent Test**: From each published page, use only the keyboard to return to the ecosystem,
reach the other product (when published), and traverse the shared header and footer.

**Acceptance Scenarios**:

1. **Given** a visitor on a product page, **When** they activate the back link, **Then** they arrive
   at the landing page's Wal Ecosystem section.
2. **Given** both product pages are published, **When** a visitor uses the product cross-navigation,
   **Then** they reach the other product page.
3. **Given** only one product page is published, **When** any page renders, **Then** no link to the
   unpublished sibling is shown.
4. **Given** a visitor uses the shared header or footer, **Then** its destinations and labels match
   the landing page.

---

### Edge Cases

- **No Walday or Walplay documentation**: pages remain unpublished and unlinked; no placeholder page
  is published.
- **Only one product is publishable**: that page publishes independently; the missing sibling remains
  unlinked and its cross-navigation entry is absent.
- **Status changes**: the landing card and detail page are updated from one shared status source so
  they cannot diverge.
- **No screenshot, logo, or visual**: the relevant media slot is absent; no stock image or mockup is
  substituted.
- **No verified features**: the features section is omitted; the page does not claim an empty feature
  set.
- **No technical documentation**: the technical and process sections are omitted.
- **No public destination**: no repository or demo action is shown; the absence is not described as
  a "coming soon" promise.
- **Broken external link after publication**: treated as a defect; the link is corrected or removed.
- **Long translated copy**: headings, status tags, and buttons reflow without clipping at every
  supported width.
- **Unknown product URL**: a not-found experience offers a route back to the portfolio rather than a
  blank page.
- **Reduced motion or 200 % text**: content remains complete and usable with motion disabled or text
  enlarged.
- **Unapproved product asset**: it is not published, even if the rest of the page is ready.

## 4. Shared Page Template Decision

### 4.1 Decision

Both products **share one reusable page template**. The template renders a shared page chrome and a
fixed set of ordered sections. Per-product differences are limited to:

- approved copy and localized copy;
- the product's status record, shared with the landing card;
- approved product media;
- the presence or absence of optional sections, based on available approved evidence;
- approved project links;
- page metadata.

No product-specific layout fork, alternate navigation, or standalone visual identity is permitted.
The template must accept future Wal products as content additions without redesign, consistent with
Product Overview §8 and Principle 9 of the product principles.

This is deliberately **not** a CMS, page builder, or generic content engine. It is a page template
over version-controlled product content records.

### 4.2 Template outline

| Order | Region | Requirement | Purpose |
| --- | --- | --- | --- |
| 1 | Global header | Required, shared | Same Walfolio navigation and brand behavior as the landing page |
| 2 | Product introduction | Required | Name as H1, status, one-sentence description, problem, optional audience, one optional approved visual |
| 3 | Overview | Required when approved overview copy exists | Plain-language purpose and current scope |
| 4 | Features | Conditional | Implemented, in-progress, and planned capabilities, prioritized by user value |
| 5 | Technical implementation | Conditional | Documented stack, architecture decisions, engineering challenges and solutions |
| 6 | Design and development process | Conditional | Documented design decisions, workflow, and SDD artifacts where they exist |
| 7 | Project links | Conditional | Approved source-code, deployment, or other destinations with kind labels |
| 8 | Contact path | Required via shared footer; optional compact CTA | A path to ask about the work, reusing approved contact destinations |
| 9 | Sibling product navigation | Conditional | Cross-link to the other Wal product only when that page is published |
| 10 | Global footer | Required, shared | Same Walfolio footer as the landing page |

The contact path (row 8) is satisfied by the shared footer at row 10; it has no separate DOM section
while contact destinations are unapproved. If a compact product CTA is later approved, it renders
between project links and sibling navigation and the numbered order is re-checked. Rows 8 and 10
therefore share the footer output rather than duplicating a contact region.

A conditional region with no approved content is **omitted entirely**. Its heading, container, and
spacing are removed; no "coming soon", empty card, or lorem ipsum remains.

### 4.3 Fixed versus configurable

| Element | Fixed by the template | Configurable per product |
| --- | --- | --- |
| Header and footer | Content, order, behavior | Nothing |
| Section order | Order 1–10 above | Presence of conditional sections only |
| Heading hierarchy | One H1, H2 for sections, logical nesting | Section heading labels (approved copy) |
| Visual system | Tokens, surfaces, typography, components | Approved product media and optional product accent usage that does not override tokens |
| Status presentation | Textual status tag near the title | Status value from the shared status source |
| Navigation | Back-to-ecosystem, brand-to-top, sibling rules | Sibling presence, derived from publication state |
| Links | Kind labels and safe-link behavior | Approved destinations, or no links section |
| Metadata | One title and description per page and locale | Approved values per product |

### 4.4 Product-specific identity boundaries

- Product logos and screenshots may appear only as the single optional introduction visual (FR-034).
  An approved product accent may appear within the token constraints below.
- They must not replace the Walfolio header, footer, navigation, typography, surfaces, buttons, or
  token values.
- A product accent must not become the page's primary action color, and must not reduce contrast
  below the documented token pairs.
- If no approved logo exists, the product name is set as text; no invented mark is created.

### 4.5 Design approval status

The product-page extension is recorded as **Proposed** in
`docs/design/implementation-decisions.md` §7 and `docs/design/component-inventory.md` §11. The owner
approved the composition and the design-document update on 2026-12-03 (OI-16 resolved), so the
features, process, and project-links regions may be composed for review and shipped. The layout
remains an approved Proposed adaptation and must not be described as a Verified reference; visual
validation against the approved proposal still applies.

## 5. Requirements

### 5.1 Shared template and structure

- **FR-001**: The system MUST provide two logical product-detail pages, one for Walday and one for
  Walplay, each served at `/products/{product}` in English and `/es/products/{product}` in Spanish.
- **FR-002**: Both pages MUST render from one shared page template; no product may fork the layout.
- **FR-003**: Product-specific variation MUST be limited to content records, approved media,
  publication state, sibling state, and approved metadata.
- **FR-004**: The template MUST render the regions in the approved order in §4.2 and omit any
  conditional region with no approved content.
- **FR-005**: Each page MUST include the shared Walfolio header and footer with the same
  destinations, labels, and behavior as the landing page. The shared chrome MUST be free of pending
  content markers and unresolved fragment targets before any product page releases.
- **FR-006**: Each page MUST expose exactly one H1 containing the product name; section regions MUST
  use H2 headings with no skipped heading levels.
- **FR-007**: The page MUST reuse the design system's container, surfaces, typography, tag, button,
  link, focus, and section patterns. No ad-hoc visual values may be introduced.
- **FR-008**: Product branding MUST remain additive content within the Walfolio visual system and
  MUST NOT replace it.
- **FR-009**: The template MUST accept an additional Wal product as a new typed content record plus
  a typed catalog entry, without a layout redesign. Adding a product requires a product-scope
  decision and a code change to the catalog type; it is not a content-only addition (A-004).
- **FR-010**: Product content MUST be authored in the repository and version-controlled; no CMS,
  editorial interface, or runtime content engine may be introduced.
- **FR-011**: A direct visit to a published product URL MUST render that product's page without
  requiring prior navigation from the landing page.
- **FR-012**: An unknown product URL in either language MUST render the language-appropriate
  not-found experience with a route back to the portfolio. An unpublished product URL MUST NOT be
  linked, published, or indexed; if a review build renders it, it MUST provide a route back and
  remain `noindex`.
- **FR-013**: The template MUST support these configurable regions: introduction, overview, features,
  technical implementation, design and development process, project links, and sibling navigation.
- **FR-014**: No region may render unapproved content or a placeholder standing in for missing
  content.

### 5.2 Product introduction and status

- **FR-015**: The H1 MUST be the product's approved name.
- **FR-016**: The introduction MUST display the product's owner-approved state as explicit text near
  the product name and description, using the approved availability vocabulary (D-012).
- **FR-017**: Status wording MUST be identical to the landing page's card for the same product at
  the same release, within the same locale.
- **FR-018**: The introduction MUST display an approved one-sentence product description.
- **FR-019**: The introduction MUST state the main problem the product addresses, using approved
  problem-statement copy. A page MUST NOT be published without it.
- **FR-020**: Intended audience or use case MUST appear only when verified by approved product
  documentation; otherwise it MUST be absent.
- **FR-021**: Status MUST represent current maturity and MUST NOT conflate completed, in-progress, and
  planned work.
- **FR-022**: No availability date, committed roadmap date, version schedule, or percentage-complete
  figure may be published unless the owner approves it as factual.
- **FR-023**: No user count, adoption, revenue, performance benchmark, testimonial, or business-impact
  claim may be published without approved factual evidence.
- **FR-024**: No page may imply that a product is released, generally available, or production-ready
  unless the owner has confirmed that status.
- **FR-025**: Product status MUST be read from one shared product-level source used by both the
  landing card and the detail page, so the two cannot diverge.
- **FR-026**: A prototype or unfinished product MUST be described in terms that do not present it as
  a finished product.

### 5.3 Overview and features

- **FR-027**: The overview region MUST explain the product's purpose in plain language using
  approved copy.
- **FR-028**: The overview MUST describe only capabilities that are actually implemented and
  verified.
- **FR-029**: The features region MUST present the most relevant capabilities, prioritized by user
  value, rather than an exhaustive technical inventory.
- **FR-030**: Every capability MUST carry an explicit textual state: implemented, in progress, or
  planned.
- **FR-031**: Planned and in-progress capabilities MUST be visually and structurally distinct from
  implemented capabilities and MUST NOT appear as available functionality.
- **FR-032**: Every capability claim MUST be traceable to an approved documentation source or
  verified implementation evidence.
- **FR-033**: If no verified capability exists for a product, the features region MUST be omitted.
- **FR-034**: Product screenshots and visuals MUST appear only as the single optional introduction
  visual; none may appear in the overview, features, technical, process, or project-links regions.
  Screenshots MUST be real captures of the actual product state, approved by the owner, and MUST NOT
  depict functionality that does not exist.
- **FR-035**: Captions and alternative text for the introduction visual MUST accurately describe what
  is shown, including its unfinished state where relevant.
- **FR-036**: The overview, features, technical, and process regions MUST NOT contradict each other
  about what exists.
- **FR-037**: Capability count and order MUST follow approved content; the template MUST NOT require
  a fixed number of cards.

### 5.4 Technical implementation

- **FR-038**: The technical implementation region MUST appear only when approved product
  documentation supplies the technology stack or architecture.
- **FR-039**: The region MUST list only technologies that the product documentation confirms in use;
  no technology may be inferred from the product type or from Walfolio's stack.
- **FR-040**: Architecture decisions and trade-offs MUST be presented only when documented for the
  product.
- **FR-041**: Engineering challenges and solutions MUST be presented only when supported by a real
  product artifact or owner-approved technical account.
- **FR-042**: The region MUST NOT expose credentials, secrets, private endpoints, private
  configuration, internal hostnames, or personal data.
- **FR-043**: Technology labels MUST use the shared tag treatment and must remain accurate if the
  product's stack changes.

### 5.5 Design and development process

- **FR-044**: The design and development process region MUST appear only when approved process
  material exists for the product.
- **FR-045**: The region MAY describe Spec-Driven Development only when real product artifacts
  demonstrate that practice.
- **FR-046**: References to artifacts, diagrams, or repositories MUST use the real approved artifact
  or link; no example, mockup, or invented artifact may stand in.
- **FR-047**: The region MUST NOT claim productivity, speed, quality, or cost improvements unless a
  measured result is approved and presented with its basis.
- **FR-048**: Unsupported process material MUST be omitted; the page must not imply a process that
  did not occur.

### 5.6 Project links

- **FR-049**: Every project link MUST be explicitly approved by the owner before publication.
- **FR-050**: Each link MUST be labeled by kind: source code, live product/demo, documentation, or
  another approved category.
- **FR-051**: Source-code links MUST NOT be labeled as live products, and deployment links MUST NOT
  be labeled as source code.
- **FR-052**: No URL may be invented, guessed, or constructed from a repository or product name.
- **FR-053**: If a product has no public demo, no demo action may be rendered.
- **FR-054**: External links MUST use the project's safe external-link behavior, an accessible name,
  and predictable opening behavior.
- **FR-055**: All published links MUST be verified reachable at release; a broken link is a defect
  and must be corrected or removed.
- **FR-056**: The absence of a link MUST be shown as absence, not as a disabled or fake control.

### 5.7 Navigation

- **FR-057**: Each page MUST provide a clear link back to the landing page's Wal Ecosystem section.
- **FR-058**: The Walfolio brand in the shared header MUST return to the landing page's top in the
  current language (`/` or `/es/`).
- **FR-059**: The shared header and footer MUST match the landing page's destination set, labels, and
  keyboard behavior. On product pages, destinations that target landing-page sections MUST resolve
  to those sections on the landing page in the current language (for example, `/#about` or
  `/es/#about`), not to nonexistent local fragments.
- **FR-060**: Sibling product navigation MUST appear only when the other product page is published,
  and MUST link to that product's page in the current language (`/products/{product}` or
  `/es/products/{product}`).
- **FR-061**: Sibling navigation MUST identify the other product by name and MUST be keyboard
  operable.
- **FR-062**: A product landing card MUST NOT link to a detail page that is not published.
- **FR-063**: Once a detail page is published, its landing card link MUST resolve to that page in
  the current language and MUST have a meaningful accessible name.
- **FR-064**: The page MUST make the current product identifiable through its heading and back
  navigation, without relying on color alone.
- **FR-065**: A not-found product URL MUST offer a route back to the portfolio.

### 5.8 Media and visual treatment

- **FR-066**: Only approved product media with recorded rights may be published, and only as the
  optional introduction visual (FR-034).
- **FR-067**: Meaningful images MUST have accurate alternative text; decorative images MUST be
  ignored by assistive technology.
- **FR-068**: Media MUST be constrained to the content container, preserve aspect ratio, and never
  cause horizontal overflow.
- **FR-069**: Media MUST be delivered at an appropriate size for the viewport; no oversized original
  may be served to small screens.
- **FR-070**: No video may autoplay with sound; any media control MUST be keyboard operable.
- **FR-071**: Any published video MUST provide captions or subtitles in the language of its audio.
  This feature publishes no video, so FR-070 and FR-071 are conditional and not applicable unless
  video is later approved; they are not silently dropped from the requirement set.
- **FR-072**: Motion MUST respect the visitor's reduced-motion preference, and no content may depend
  on motion to be understood.
- **FR-073**: Product accent usage MUST preserve the documented contrast relationships; no product
  color may silently replace a design token.

### 5.9 Responsive behavior and accessibility

- **FR-074**: Each page MUST be usable at the supported mobile, tablet, and desktop widths defined by
  the design documentation, including the 1440 px desktop reference width.
- **FR-075**: At mobile width the page MUST reflow to a single readable column without clipping,
  overlap, or horizontal scrolling.
- **FR-076**: Tablet layouts MUST preserve readable measures and must stack splits when the text
  measure can no longer be supported.
- **FR-077**: Every interactive element MUST be keyboard operable in a logical focus order, with no
  keyboard trap.
- **FR-078**: Focus MUST be visible on every interactive element using the shared focus treatment.
- **FR-079**: Status MUST NOT be conveyed by color alone.
- **FR-080**: Text and interface colors MUST meet the contrast relationships documented in the design
  system; no undocumented color pair may be introduced.
- **FR-081**: Controls and standalone links MUST provide at least the documented minimum effective
  target area; links inside running text are exempt.
- **FR-082**: The document language MUST reflect the active locale, and the heading and landmark
  order MUST be understandable to assistive technology.
- **FR-083**: Content MUST remain complete and usable at 200 % text zoom and in a narrow reflowed
  viewport.
- **FR-084**: Link text MUST describe its destination or purpose; generic labels such as "click here"
  are prohibited.
- **FR-085**: Fragment links and in-page navigation MUST resolve to existing targets.
- **FR-086**: Automated accessibility checks MUST cover each published page, and manual keyboard and
  focus verification MUST be performed before release.
- **FR-087**: No page may claim WCAG conformance. WCAG 2.2 AA is the internal target (D-014), and
  the unresolved contrast issue (OI-15) remains open.

### 5.10 Metadata and SEO

- **FR-088**: Each product page MUST have a unique, meaningful title that identifies the product and
  Walfolio.
- **FR-089**: Each product page MUST have a unique, accurate meta description drawn from approved
  copy.
- **FR-090**: Each published product MUST expose one canonical, indexable page.
- **FR-091**: The chosen rendering approach MUST demonstrate that the product pages are indexable
  before release; no client-only indexability assumption is permitted.
- **FR-092**: A canonical link MUST be emitted only when an approved absolute base URL exists; no
  placeholder domain may be emitted. A product page MUST NOT release until an approved base URL
  exists and its canonical link is emitted.
- **FR-093**: Share metadata MUST use approved values; unapproved share copy or images MUST NOT be
  replaced with the landing page's values. A product page MUST NOT release until its share metadata
  is approved and emitted.
- **FR-094**: English and Spanish product pages MUST use paired URLs: `/products/{product}` and
  `/es/products/{product}`. Once an approved absolute base URL exists, each URL MUST emit one
  self-referencing canonical and reciprocal `hreflang` links for `en`, `es`, and `x-default`
  (English). No language query parameter or hash may be used. Document `lang` and locale-sensitive
  metadata MUST match the URL's locale.
- **FR-095**: Document title, description, share metadata, and language MUST follow the active
  locale and MUST NOT remain stale after a language switch.
- **FR-096**: SEO copy MUST match visible page content and MUST NOT be keyword-stuffed or include
  claims absent from the page.

### 5.11 Internationalization

- **FR-097**: All user-facing product copy MUST be externalized into structured translation
  resources; hardcoded visible copy in components is prohibited.
- **FR-098**: English MUST be the default language. Every required English and Spanish content
  record MUST be present and owner-approved for publication (D-010); English fallback is a defect
  safeguard only.
- **FR-099**: Missing Spanish content at runtime MUST degrade predictably to approved English content
  and MUST NOT render a raw key or empty string. This behavior is a defect safeguard, not an approved
  partial-Spanish state or a publication path.
- **FR-100**: English and Spanish product copy MUST be owner-approved; machine translation is
  prohibited. Translations MUST read naturally rather than literally.
- **FR-101**: Product names, technologies, and proper nouns MUST remain unchanged across languages;
  other terminology follows the approved translation policy and remains recognizable to a
  Spanish-speaking visitor.
- **FR-102**: The language switcher MUST link to the paired English or `/es/products/{product}` URL
  and preserve the in-page fragment (D-017). The URL determines the rendered locale. Any redirect or
  fallback preserves the requested language: a Spanish URL redirects only to `/es/`, never to
  English, and vice versa.
- **FR-103**: Spanish text expansion MUST NOT break headings, status tags, links, or buttons at any
  supported width.
- **FR-104**: Spanish product content MUST provide full parity with English under OD-01 / D-010:
  equivalent sections, claims, status wording, links, metadata, and interactions in both languages.
  A reduced Spanish page, an omitted region, or a fallback-dependent release does not satisfy this
  requirement.

### 5.12 Publication, content governance, and testing

- **FR-105**: A product page MUST NOT be published, linked, or indexed until its minimum publishable
  content set is approved: name, one-sentence description, main problem, owner-approved availability
  state (D-012), approved URL, and approved title and description. Approved overview copy is not part
  of this minimum set; the overview region is omitted when it is unavailable (FR-004, FR-027).
- **FR-106**: Each product's content MUST be reviewed independently; no feature, status, technology,
  asset, or link may be copied from one product to the other by assumption.
- **FR-107**: Every published capability and technical claim MUST have an evidence record identifying
  its approved source and verification date.
- **FR-108**: Automated tests MUST cover the shared template, conditional-section omission, both
  products' content rendering, navigation, sibling rules, metadata (including the approved
  canonical/share branch and the base-URL/locale-URL guards), i18n fallback, link safety,
  content-state separation, and the single introduction visual with its alt/caption and decorative
  handling. Where approved content is unavailable, test-only fixtures MAY be used; fixtures MUST NOT
  be imported by production code, included in the build, or published.
- **FR-109**: Automated accessibility checks MUST run for each published page, with no serious or
  critical violations.
- **FR-110**: The canonical quality gates MUST pass with zero warnings.
- **FR-111**: The test suite MUST fail on unexpected console warnings, console errors, or unhandled
  rejections.
- **FR-112**: Test coverage thresholds MUST NOT be lowered to accommodate this feature.
- **FR-113**: Visual validation evidence MUST be captured from the running implementation at the
  supported widths; design references or mockups MUST NOT be presented as implemented evidence.
- **FR-114**: No placeholder copy, image, link, or "coming soon" panel may remain at release.
- **FR-115**: The owner MUST sign off on each product's content accuracy before that page is
  published.

## 6. Key Entities

- **Product Page Definition**: One record per product. Represents the approved product identity
  (name, stable URL, one-sentence description, problem statement, optional audience), its shared
  status reference, its localized copy, its optional regions, its approved media and links, and its
  publication and approval state.
- **Product Status Record**: The single maturity record shared by the landing card and the detail
  page. Holds the owner-approved availability state, drawn from the approved vocabulary (D-012), and
  its approval reference. Prevents divergence between surfaces.
- **Capability Claim**: One product capability with a state (implemented, in progress, or planned),
  a user-value statement, an evidence reference, and approval status. Planned claims never render as
  available.
- **Template Region**: A named, ordered page region with a fixed or conditional requirement, a
  heading, and a rule for omission. Regions: introduction, overview, features, technical
  implementation, design and development process, project links, sibling navigation.
- **Project Link**: An approved destination with kind (source code, live product/demo,
  documentation, or other), label, external behavior, approval reference, and last verified date.
- **Media Asset**: An approved product visual used only as the optional introduction visual, with
  role, alternative text or decorative status, source, rights, aspect ratio, and approval reference.
- **Content Evidence Record**: The source, verification date, and owner approval for a capability,
  technical, or process claim. Required before any claim is published.
- **Localized Page Content**: Approved English and, when enabled, Spanish copy and metadata for one
  product page.
- **Shared Page Chrome**: The global header, footer, navigation behavior, focus treatment, and
  design system reused from the landing page. Fixed, not product-configurable.

## 7. Acceptance Criteria

### 7.1 Template, structure, and navigation

- **AC-001**: `/products/walday` and `/es/products/walday`, and `/products/walplay` and
  `/es/products/walplay`, render the correct product page on direct visit and reload, and follow the
  approved URL pairs.
- **AC-002**: Both pages render from the same template; structural parity holds apart from approved
  content, optional regions, and media.
- **AC-003**: The landing page's Walday and Walplay cards link only to published pages, and every
  rendered link resolves.
- **AC-004**: The shared header and footer present the same destinations, labels, and behavior as the
  landing page, and contain no pending-content markers or unresolved fragment targets at release.
  Every landing-section destination resolves from a product page.
- **AC-005**: Each page has exactly one H1 containing the product name, and all section headings are
  H2 with no skipped levels.
- **AC-006**: A back link reaches the landing page's Wal Ecosystem section in the current language
  from every published product page.
- **AC-007**: The brand link returns to the landing page's top in the current language from every
  published product page.
- **AC-008**: Sibling product navigation appears only when both pages are published, links to the
  other product's page in the current language, names the other product, and is keyboard operable.
- **AC-009**: An unknown `/products/*` or `/es/products/*` URL renders the language-appropriate
  not-found experience with a route back to the portfolio. An unpublished product URL is never
  published, linked, or indexed; a review build that renders it stays `noindex` and offers a route
  back.
- **AC-010**: No editorial interface, CMS, or runtime content engine exists.

### 7.2 Introduction, status, and content accuracy

- **AC-011**: Each published page displays its approved name, one-sentence description, problem
  statement, and current status.
- **AC-012**: The status wording on each page matches its landing card exactly in the same locale.
- **AC-013**: Status is conveyed by text, not color alone.
- **AC-014**: Audience or use-case content appears only where approved and verified.
- **AC-015**: No page contains an availability date, committed roadmap, user count, revenue,
  adoption, testimonial, performance benchmark, or business-impact claim without approved evidence.
- **AC-016**: No page implies release, general availability, or production readiness without owner
  confirmation.
- **AC-017**: The overview states the product's purpose and current scope using only implemented,
  verified capabilities.
- **AC-018**: Implemented, in-progress, and planned capabilities are textually and structurally
  distinct; no planned item appears in the implemented set.
- **AC-019**: Every published capability and technical claim resolves to an approved evidence
  record.
- **AC-020**: Features omitted for lack of verified content leave no heading, gap, or placeholder.

### 7.3 Technical implementation and process

- **AC-021**: The technical section lists only technologies confirmed by product documentation.
- **AC-022**: No technology is inferred from the product category or from Walfolio's own stack.
- **AC-023**: Architecture decisions, trade-offs, challenges, and solutions appear only when
  supported by a documented product artifact.
- **AC-024**: No credential, secret, private endpoint, private configuration, internal hostname, or
  personal data appears in page content, assets, or build output.
- **AC-025**: Spec-Driven Development is described only where real product artifacts demonstrate it.
- **AC-026**: No productivity, speed, quality, or cost-improvement claim appears without an approved
  measured result and its basis.
- **AC-027**: When technical or process material is absent, the corresponding regions are omitted and
  the remaining page is intact.

### 7.4 Project links and media

- **AC-028**: Each project link is labeled by kind, and source-code links are distinguishable from
  live product/demo links.
- **AC-029**: No demo action renders for a product without a public demo.
- **AC-030**: No fabricated, guessed, or placeholder URL appears in content or metadata.
- **AC-031**: External links use the project's safe behavior and have meaningful accessible names.
- **AC-032**: All published links are reachable at release; the release check records zero broken
  links.
- **AC-033**: Every meaningful image has accurate alternative text; decorative images are hidden from
  assistive technology.
- **AC-034**: Every published screenshot is a real approved capture that appears only in the
  optional introduction visual, and its caption does not imply unavailable functionality.
- **AC-035**: Media is contained at every supported width and causes no horizontal overflow.

### 7.5 Responsive behavior and accessibility

- **AC-036**: At 375, 768, 1024, 1280, and 1440 px widths, each page has no horizontal scrolling,
  clipped content, or overlapping elements.
- **AC-037**: Mobile reflows to one column and tablet preserves readable measures, matching the
  Proposed responsive adaptations.
- **AC-038**: All navigation, links, and controls are operable by keyboard alone in a logical order,
  with no trap.
- **AC-039**: Every interactive element shows a visible focus indicator.
- **AC-040**: Controls and standalone links meet the documented minimum target area; inline text
  links are exempt.
- **AC-041**: Automated accessibility checks pass for each published page with no serious or critical
  violations.
- **AC-042**: Documented text/background token pairs meet their approved contrast; no undocumented
  pair is introduced.
- **AC-043**: Motion respects reduced-motion preferences, and no content requires motion.
- **AC-044**: At 200 % text zoom, content remains complete and usable without loss.
- **AC-045**: Each page has one H1, logical landmarks, and a document language matching the active
  locale.
- **AC-046**: No accessibility-conformance claim appears on either page; WCAG 2.2 AA is the internal
  target (D-014).

### 7.6 Metadata and SEO

- **AC-047**: Each page has a unique title that identifies the product and Walfolio.
- **AC-048**: Each page has a unique meta description drawn from approved copy.
- **AC-049**: Indexability of both published pages is demonstrated with real evidence before release.
- **AC-050**: A canonical link is present when the page is published, using an approved absolute
  base URL; no placeholder domain appears. A page without an approved base URL is not published.
- **AC-051**: Share metadata uses only approved values; a page without approved share metadata is not
  published.
- **AC-052**: English and Spanish product pages use `/products/{product}` and
  `/es/products/{product}`; with an approved base URL each emits one self-canonical and reciprocal
  `hreflang` links for `en`, `es`, and `x-default` (D-017). No language query or hash is used.
- **AC-053**: Metadata follows the active locale and does not remain stale after a language switch.
- **AC-054**: Metadata copy matches visible page content and contains no invented claim.

### 7.7 Internationalization and quality gates

- **AC-055**: No visible product copy is hardcoded in a component; all copy resolves from translation
  resources.
- **AC-056**: A missing translation falls back to approved English and never renders a raw key or
  empty string.
- **AC-057**: English and Spanish product content provide equivalent experiences under OD-01 / D-010,
  are owner-approved in both languages, and contain no machine translation.
- **AC-058**: The language switcher links to the paired English or `/es/products/{product}` URL and
  preserves the in-page fragment (D-017).
- **AC-059**: Automated tests cover the shared template, conditional omission, both products,
  navigation, sibling rules, metadata including the approved canonical/share branch and the
  base-URL/locale-URL guards, i18n fallback, link safety, content-state separation, and the single
  introduction visual with alt/caption and decorative handling; any test-only fixtures are absent
  from production code and build output.
- **AC-060**: `lint`, `format:check`, `typecheck`, `test`, and `build` pass with zero warnings.
- **AC-061**: The test suite reports no unexpected console warnings, console errors, or unhandled
  rejections.
- **AC-062**: Test coverage thresholds are unchanged and met.
- **AC-063**: Visual validation evidence is captured from the running implementation at the supported
  widths; no design reference or mockup is used as evidence.
- **AC-064**: No placeholder copy, image, link, or "coming soon" panel remains at release.
- **AC-065**: The owner has signed off on each product's content accuracy before its page is
  published.
- **AC-066**: Existing landing-page behavior and tests remain passing after product links are
  activated.
- **AC-067**: Any published video does not autoplay with sound, has keyboard-operable controls, and
  provides captions or subtitles in its audio language.
- **AC-068**: Technology labels use the shared tag treatment and are removed or updated when the
  approved stack changes.

### 7.8 Requirement traceability

| Requirement group | Acceptance criteria |
| --- | --- |
| FR-001–FR-014 (template and structure) | AC-001–AC-010 |
| FR-015–FR-026 (introduction and status) | AC-011–AC-016 |
| FR-027–FR-037 (overview and features) | AC-017–AC-020 |
| FR-038–FR-043 (technical implementation) | AC-021–AC-027, AC-068 |
| FR-044–FR-048 (design and process) | AC-023–AC-027 |
| FR-049–FR-056 (project links) | AC-028–AC-032 |
| FR-057–FR-065 (navigation) | AC-003–AC-009 |
| FR-066–FR-073 (media and visual) | AC-033–AC-035, AC-042–AC-043, AC-067 |
| FR-074–FR-087 (responsive and accessibility) | AC-036–AC-046 |
| FR-088–FR-096 (metadata and SEO) | AC-047–AC-054 |
| FR-097–FR-104 (internationalization) | AC-055–AC-058 |
| FR-105–FR-115 (publication, governance, testing) | AC-059–AC-066 |

AC-067 is conditional on a published video. This feature publishes no video, so AC-067 is recorded
as not applicable rather than as passed; adding video later requires its own implementation and
evidence tasks.

## 8. Success Criteria

### 8.1 Measurable outcomes

- **SC-001**: Each published product page is reachable from the landing page in at most two
  activations (product card, then page or link), and both pages are reachable by a direct URL.
- **SC-002**: 100 % of published capability, technical, and process claims have an approved evidence
  record.
- **SC-003**: 0 planned or in-progress capabilities appear in an implemented context on either page.
- **SC-004**: 0 broken, fabricated, or unlabeled project links remain at release.
- **SC-005**: A keyboard-only reviewer can complete the journey landing → product → back to
  ecosystem → sibling product (when published) with a 100 % completion rate and no focus trap.
- **SC-006**: Both pages show 0 horizontal-overflow defects at 375, 768, 1024, 1280, and 1440 px.
- **SC-007**: Each page has a unique title, meta description, and indexable URL, evidenced by a
  crawl or equivalent indexability check.
- **SC-008**: All canonical quality gates pass with 0 warnings and 0 unexpected runtime output.
- **SC-009**: 0 placeholder copy, media, links, or "coming soon" panels remain at release.
- **SC-010**: Owner content review reports 0 unsupported or misstated claims across both pages.
- **SC-011**: Every optional region with no approved content is absent, leaving no empty heading or
  layout gap on either page.

## 9. Assumptions

- **A-001**: Spec 002 is implemented and merged into `develop` (merge commit `00459a8`); its shared
  header, footer, product cards, status tag, i18n plumbing, and quality gates are the starting point.
- **A-002**: No Walday or Walplay documentation, feature list, stack, screenshot, logo, repository,
  or demo currently exists in the repository. The owner supplies these as content dependencies. Their
  absence blocks publication, not template implementation or test coverage.
- **A-003**: Product detail pages are internal Walfolio pages. No external product destination is
  assumed (Product Overview A2; OI-07).
- **A-004**: One shared template with content-configurable optional regions is the correct structure.
  It matches Product Overview §8, product principle 9, and the Proposed extension in
  `implementation-decisions.md` §7. Adding a future product requires a typed catalog entry and a
  product-scope decision in addition to content; it does not require a layout fork (FR-009).
- **A-005**: Each product page may publish independently of its sibling once its minimum content
  set is approved; every product page still depends on the shared-chrome, base-URL, and share-metadata
  gates in Section 13. The MVP still requires both pages to exist (Product Overview E3).
- **A-006**: Optional regions are content-driven. A missing region is omitted, never filled.
- **A-007**: The three-state availability vocabulary is approved by D-012. The current state of
  Walday and Walplay is not approved, and no maturity label is assumed. Until the owner approves each
  product's state, no product status is assigned (OD-04).
- **A-008**: English is the default language. Full bilingual parity for product pages is required by
  D-010; both locales require owner-approved content, and fallback is a defect safeguard only.
- **A-009**: Product-page design is a Proposed Walfolio adaptation with no Verified reference design.
  The owner approved the composition and the design-document update on 2026-12-03 (OI-16 resolved);
  the expanded Features/Process/Project-Links regions may be composed for review and shipped.
  Visual validation against the approved proposal still applies, and the composition remains
  Proposed rather than Verified.
- **A-010**: Contact uses direct contact links only (email `mailto:`, LinkedIn, GitHub, or another
  owner-approved channel); OD-02 is resolved by D-011 and no form is permitted. The individual contact
  destinations and labels remain open under OQ-05 / OI-09. A product page reuses the shared footer and
  does not introduce a form. A product page cannot release until those destinations are approved and
  the shared footer is final.
- **A-011**: No analytics, tracking, backend, CMS, authentication, or third-party marketing service
  is introduced.
- **A-012**: The URL pairs are fixed by FR-001 and D-017: English `/products/{product}` and Spanish
  `/es/products/{product}`. Published pages use build-time prerendering with the existing
  React/Vite stack; router, i18n library, hosting, and base URL remain deferred.
- **A-013**: Design tokens, component patterns, and quality-gate definitions are not redefined here.
- **A-014**: The features, process, and project-links regions are part of the owner-approved
  Proposed composition (OI-16 resolved 2026-12-03); the design documents are aligned and visual
  validation still applies.
- **A-015**: A product's absence of evidence is a content gap, not evidence of absence. The page must
  not claim that a feature, link, or capability does not exist unless that is itself approved.

## 10. Owner Input Required

No Walday or Walplay page can be published until the following inputs are approved. Gaps are listed
separately per product because the two products must not be assumed to share content.

### 10.1 Shared inputs

| ID | Required input | Why it blocks |
| --- | --- | --- |
| SHR-01 | Resolved 2026-12-03: owner approved the shared product-page template and its region order, including the added features, process, and project-links regions (OI-16) | Layout remains a Proposed adaptation, not a Verified reference; visual validation applies |
| SHR-02 | URL pattern: English `/products/{product}`, Spanish `/es/products/{product}` (`/products/walday` ↔ `/es/products/walday`, `/products/walplay` ↔ `/es/products/walplay`) | Resolved by D-017; landing links and metadata use the paired destinations |
| SHR-03 | Spanish depth resolved to full parity (D-010); product names, technologies, and proper nouns remain unchanged. Resolved 2026-12-03: English root paths and Spanish `/es/` paths, with reciprocal `hreflang` (D-017) | Content still requires owner approval; URL strategy resolved |
| SHR-04 | Approve the absolute production base URL (OQ-24) | Self-canonical, reciprocal `hreflang`, and release are blocked until approved |
| SHR-05 | Approve share metadata and share images; omission is not a release option | Share metadata may not be invented, and a page cannot release without it |
| SHR-06 | Approve contact destinations and labels used by the shared footer (OD-02 resolved by D-011; OQ-05) | The required contact path and shared-chrome gate block release until finalized |
| SHR-07 | Confirm whether product pages publish together or independently | Affects sibling navigation and landing-link activation; default is independent |
| SHR-08 | Resolved 2026-12-03: design documentation updated for the approved OI-16 composition | No remaining design-approval blocker; visual validation still applies |

### 10.2 Walday content gaps

| ID | Missing content or asset | Needed for |
| --- | --- | --- |
| WLD-01 | Approved one-sentence description; only "A daily planning application" is documented | Introduction (FR-018) |
| WLD-02 | Approved problem statement | Introduction (FR-019) |
| WLD-03 | Verified intended audience or use case, or confirmation that none is published | Introduction (FR-020) |
| WLD-04 | Owner-approved availability state using the approved vocabulary and consistent with the landing card (OD-04; D-012) | Introduction and status (FR-016, FR-017) |
| WLD-05 | Verified implemented capabilities with evidence | Overview and features (FR-027–FR-032) |
| WLD-06 | Approved in-progress and planned capabilities, if they are to be published | Features states (FR-030) |
| WLD-07 | Documented technology stack and architecture | Technical implementation (FR-038–FR-040) |
| WLD-08 | Documented engineering challenges and solutions | Technical implementation (FR-041) |
| WLD-09 | Real design and development process artifacts, including SDD artifacts if claimed | Process region (FR-044–FR-048) |
| WLD-10 | Approved screenshot or product visual for the introduction, with rights and alternative text | Media (FR-034, FR-066, FR-067) |
| WLD-11 | Approved public repository and/or demo URLs, or confirmation that neither exists | Project links (FR-049–FR-055) |
| WLD-12 | Approved page title and meta description | Metadata (FR-088, FR-089) |
| WLD-13 | Evidence record for each published capability and technical claim | Content governance (FR-107) |

### 10.3 Walplay content gaps

| ID | Missing content or asset | Needed for |
| --- | --- | --- |
| WLP-01 | Clarification of "personal streaming-related application" and an approved one-sentence description | Introduction (FR-018); the current phrase is too vague to present |
| WLP-02 | Approved problem statement | Introduction (FR-019) |
| WLP-03 | Verified intended audience or use case, or confirmation that none is published | Introduction (FR-020) |
| WLP-04 | Owner-approved availability state using the approved vocabulary and consistent with the landing card (OD-04; D-012) | Introduction and status (FR-016, FR-017) |
| WLP-05 | Verified implemented capabilities with evidence | Overview and features (FR-027–FR-032) |
| WLP-06 | Approved in-progress and planned capabilities, if they are to be published | Features states (FR-030) |
| WLP-07 | Documented technology stack and architecture | Technical implementation (FR-038–FR-040) |
| WLP-08 | Documented engineering challenges and solutions | Technical implementation (FR-041) |
| WLP-09 | Real design and development process artifacts, including SDD artifacts if claimed | Process region (FR-044–FR-048) |
| WLP-10 | Approved screenshot or product visual for the introduction, with rights and alternative text | Media (FR-034, FR-066, FR-067) |
| WLP-11 | Approved public repository and/or demo URLs, or confirmation that neither exists | Project links (FR-049–FR-055) |
| WLP-12 | Approved page title and meta description | Metadata (FR-088, FR-089) |
| WLP-13 | Evidence record for each published capability and technical claim | Content governance (FR-107) |

## 11. Open Decisions and Dependencies

### 11.1 Open decisions

| ID | Decision needed | Related | Blocks |
| --- | --- | --- | --- |
| OQ-01 | Approve each product's availability state and whether any public destination exists. The three-state vocabulary is approved (D-012); no state is assigned yet | OD-04, D-012, OI-07 | AC-011, AC-012, AC-028–AC-032 |
| OQ-02 | Resolved 2026-12-03: shared template and region order approved, including added regions (OI-16) | OI-16 | Nothing remains blocked for layout acceptance; visual validation applies |
| OQ-03 | Resolved 2026-12-03: Spanish depth is full parity (D-010) and English `/products/{product}` / Spanish `/es/products/{product}` pairs are used with reciprocal `hreflang` (D-017) | OD-01, OI-10, D-010, D-017 | Content approval remains a release gate |
| OQ-04 | Approve the production base URL | OQ-24, DEF-03 | AC-050, AC-052, release |
| OQ-05 | Approve contact destination URLs and labels and footer links. The mechanism is resolved to direct links only (D-011) | OD-02, D-011, OI-09 | Shared footer consistency, AC-004, release |
| OQ-06 | Confirm publication sequencing for the two products | A-005 | AC-008, AC-003 |
| OQ-07 | Resolved 2026-12-03 by D-017: build-time prerender with the existing React/Vite stack and `react-dom/server`, hydrated on the client; demonstrate indexability | DEF-01, DEF-16 | AC-049 |
| OQ-08 | Confirm not-found behavior for unknown `/products/*` and `/es/products/*` URLs; unpublished product URLs remain `noindex` and unlinked. The URL pairs are approved | Router DEF-14 | AC-009 |
| OQ-09 | Approve product asset rights | OI-13 | AC-033–AC-035 |
| OQ-10 | Approve share metadata and images; omission is not a release option | OQ-23 | AC-051, release |
| OQ-11 | **Resolved 2026-12-02 (D-014)**: WCAG 2.2 AA is the internal accessibility target; no public conformance claim is made; OI-15 remains open | OD-06, OI-14, D-014 | No longer blocks the target; OI-15 remains a separate open item and AC-046 continues to forbid a claim |

### 11.2 Dependencies

- **D-001**: Spec 002's shared header, footer, product cards, status tag, i18n resources, and
  metadata guard must remain stable and reusable.
- **D-002**: Product entries on the landing page must move from pending to approved so their cards
  can render and link.
- **D-003**: The shared product status source must be established so the card and detail page cannot
  diverge.
- **D-004**: Resolved 2026-12-03: the design documents record the approved template expansion and
  OI-16 resolution.
- **D-005**: Owner-supplied content, assets, rights, and links from Section 10 must be delivered and
  approved.
- **D-006**: The approved absolute base URL is required before self-canonical and reciprocal
  `hreflang` links can be emitted. D-017 establishes English root paths and Spanish `/es/` paths.
- **D-007**: Resolved 2026-12-03 by D-017: build-time prerendering with the existing React/Vite
  stack; demonstrate indexability before release.
- **D-008**: Contact destinations must be approved before the footer contact path can be finalized.

### 11.3 Conflict and deviation register

- The Product Overview's Section 8 says each product links to "a dedicated product page with a
  fuller description"; it does not require screenshots, features, or technical sections. This
  specification adds those as optional owner-requested regions, guarded by the requirement that
  unsupported regions are omitted. This is a refinement, not a contradiction.
- The existing design-document extension (§7) lists a shorter outline. Adding features, process, and
  project-links regions is a documented expansion requiring design approval, not a silent redesign.
- No Walday/Walplay standalone visual identity is used as the page's visual language; product assets
  remain content inside the Walfolio frame.

## 12. Out of Scope

- Backend, API, database, CMS, authentication, analytics, and tracking.
- E-commerce, pricing, subscriptions, checkout, or sales functionality.
- Product functionality implemented inside Walfolio, or any embedded replica of Walday or Walplay.
- Invented product capabilities, users, adoption, revenue, performance metrics, testimonials,
  availability dates, roadmaps, or fake live demos.
- Automatic synchronization with product repositories or external product data.
- Additional Wal product pages beyond Walday and Walplay.
- A generic content engine, page builder, or editorial interface.
- Visual redesign of the Airfolio-derived system, new global navigation, or replacement of Walfolio
  tokens with product branding.
- Changes to Spec 002's landing-page scope, tokens, architecture, or quality gates. The integration
  work required by Section 1.3 — activating published product links and completing shared chrome
  content — is in scope; redesigning the landing page is not.
- Changes to the constitution, Product Overview, or design documents as a side effect of
  implementation.
- Formal accessibility-conformance claims.

## 13. Release Readiness

A product page is release-ready only when:

1. Its minimum publishable content set is approved (FR-105).
2. All of its Section 10 product-specific gaps are closed or explicitly and honestly omitted.
3. The shared header and footer are final: no pending-content markers, every destination and
   fragment target resolves, and the contact path is approved (SHR-06).
4. An approved absolute base URL exists, the page emits its canonical link, and its share metadata
   is approved and emitted (SHR-04, SHR-05).
5. Its status wording matches the landing card and shares one source.
6. Every capability, technical, and process claim has an evidence record and owner sign-off.
7. All approved links are live and correctly labeled; no demo is simulated.
8. The shared template and design-document update are approved (OI-16 resolved 2026-12-03).
9. The page passes every acceptance criterion in Section 7, including the canonical quality gates.
10. Visual evidence has been captured from the running implementation at the supported widths.
11. No placeholder content remains.
12. English and Spanish content provide equivalent experiences under D-010; each URL's metadata and
    `lang` match its locale; English `/products/{product}` and Spanish `/es/products/{product}`
    pages emit self-canonical and reciprocal `hreflang` once the base URL exists (D-017).

The feature as a whole is release-ready only when **both** Walday and Walplay pages meet these
conditions, because Product Overview E3 requires both product detail pages. Each page may be built
and verified independently before that point, but neither may be published until the shared gates in
items 3–4 are met, and never with unsupported or invented content.
