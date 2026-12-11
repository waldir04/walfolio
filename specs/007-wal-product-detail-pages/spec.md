# Feature Specification: Wal Product Detail Pages

**Feature Branch**: `feat/007-wal-product-detail-pages`

**Created**: 2026-12-03

**Status**: Approved for implementation (owner approval 2026-12-03; bilingual URL/prerender amendment D-017)

**Input**: User description: "Define two complete Wal product detail pages for Walday and Walplay inside Walfolio, sharing a reusable foundation while reflecting each product's own content and visual composition, with full English/Spanish support, responsive and accessible presentation, screenshot gallery and lightbox, conditional GitHub/live links, Home Page integration, and complete full-fidelity Development Review Mode."

## 1. Overview and Context

Walfolio currently has a Home Page with a Wal Ecosystem section containing Walday and Walplay cards. The
next product increment is to define two detail pages that present each product honestly as work in
progress inside Walfolio. The pages are not external product websites. They must reuse Walfolio's
existing global identity, navigation, localization, and section patterns rather than introduce a
second design system.

The two pages share one page foundation and a common section vocabulary. Their final content,
section presence, and visual composition may differ where each product's verified material justifies
it. Walday and Walplay must not be generic copies of one another.

Final product copy, approved translations, real screenshots, live URLs, and deployment state are not
required to define or review this feature. Development Review Mode must make the complete intended
page reviewable before those assets exist, while production must never present provisional material
as final.

### 1.1 Current repository facts that constrain this specification

- The application is a static React/TypeScript/Vite/Tailwind build with English/Spanish in-memory
  localization and no router library. This feature adds static URL pairs and build-time prerendering
  (D-017); it does not add a router or i18n library.
- Two production detail routes already exist and are rendered from static HTML entries:
  `/products/walday` and `/products/walplay`. Both products are currently `unpublished` and
  `noindex`.
- An existing full specification, `specs/003-product-detail-pages/spec.md`, already defines and
  implements a shared product-detail template at `/products/{product}` with introduction, overview,
  features, technical, process, links, and sibling navigation. It restricts product screenshots to a
  single optional introduction visual and forbids screenshots in other sections.
- The existing Home Page ecosystem cards render a non-link, `aria-disabled` "Explore project"
  action with "Coming soon" while a product is unpublished.
- Development Review Mode already exists as a separate, clearly labelled development-only entry. It
  renders provisional Home Page content and media, is excluded from the production build, and uses
  the existing layout and localization mechanisms.
- No production base URL, share metadata, or per-product availability status is approved. Distinct
  `/es/` URLs were approved by owner decision D-017 (2026-12-03); canonical and `hreflang` remain
  blocked until a base URL is approved.

These facts create material conflicts that must be resolved rather than silently overridden. See
Sections 2, 9, and 10.

## Clarifications

### Session 2026-12-03

- Q: Should the selected language persist when a visitor moves from Home to a detail page and between Walday and Walplay? → A: The URL determines the language. English pages use root paths and Spanish pages use the `/es/` prefix; changing language navigates to the equivalent URL. **Revised 2026-12-03 by D-017**, superseding the earlier single-URL/D-016 answer. No stored preference may override the URL.
- Q: May real product screenshots show real personal data? → A: Redact or remove personal data from every published screenshot; use real interface captures without inventing data or functionality.
- Q: Should Development Review Mode show a representative provisional status label or a neutral pending marker? → A: Show a clearly marked representative provisional status label so the final hero composition can be reviewed; it is never a production claim.
- Q: Should GitHub and live application links appear on an unpublished production page? → A: Hide all external product links in production until the product is owner-published; preview may show representative link examples.
- Q: Are amendments AM-01 through AM-05 to Spec 003 approved? → A: Approve all five on 2026-12-03; the gallery, product-specific composition, full-fidelity preview, expanded minimum publishable set, and preview sibling navigation are authoritative.
- Q: May the implementation author provisional Spanish preview copy and new structural Spanish labels? → A: Yes. Spanish preview copy and new structural labels may be authored as clearly marked provisional/review-only content; they are not final translations, do not satisfy release parity, and do not approve any product claim. New structural labels may be added to `es.ts` under the same provisional rule until final copy is approved.
- Q: Is the proposed product-detail composition and gallery/lightbox pattern approved (OI-16)? → A: Yes. The owner approved the Proposed composition and gallery/lightbox pattern on 2026-12-03 as the Walfolio adaptation; it remains an approved adaptation, not a Verified reference design, and visual validation still applies.
- Q: Are preview pages included in the bilingual URL scope? → A: Yes. Preview pages have English and `/es/preview/...` counterparts for review parity, but remain development-only and `noindex`.
- Q: What rendering approach is approved for indexable bilingual pages? → A: Build-time prerendering with the existing React/Vite stack and `react-dom/server`, hydrated on the client. No SSG framework or new dependency is added (D-017).

## 2. Relationship to Existing Specification 003

**Resolved 2026-12-03**: this specification **extends** `specs/003-product-detail-pages/` and does
not replace it. Spec 003 remains the base specification for the Walday and Walplay detail pages.
This document adds the Development Review Mode detail experience, the screenshot gallery and
lightbox, conditional link refinements, and Home Page integration requirements. It also records the
explicit amendments approved on 2026-12-03 where this feature's scope differs from 003.

### 2.1 Authority and precedence

- Spec 003 governs both pages unless this document states an explicit amendment in Section 2.2.
- Requirements in this document that restate 003 are included for traceability and do not replace
  the base requirements.
- On a direct conflict, the amendment register in Section 2.2 controls, and 003 remains in force
  everywhere else.
- No requirement in this document authorizes implementation, publication, or content approval on its
  own. This specification was approved for implementation by the owner on 2026-12-03; amendments
  AM-01 through AM-05 remain approved, and content/publication gates remain in force.

### 2.2 Amendment register to Spec 003

| ID | Spec 003 requirement affected | Amendment proposed by this extension | Approval status |
| --- | --- | --- | --- |
| AM-01 | FR-034, FR-066: screenshots appear only as the single optional introduction visual; none in other regions | Product screenshots MAY appear as one prominent primary screenshot plus a flexible secondary gallery outside the hero, subject to the gallery, honesty, accessibility, and production-asset rules in this document. Preview placeholders remain review-only. | Approved 2026-12-03 |
| AM-02 | FR-002, FR-004, Section 4.2: one fixed template order; no product-specific layout fork | Both pages still share one foundation and section vocabulary, but each product MAY omit optional sections and MAY compose the shared section types to suit its verified content. No second design system, alternate global navigation, or unrelated page implementation is permitted. | Approved 2026-12-03 |
| AM-03 | FR-014, FR-033, FR-114: unapproved regions are omitted; no placeholders | In Development Review Mode only, every planned section MAY render representative provisional content and visual placeholders. Production MUST continue to omit unapproved regions and MUST NOT render provisional content. | Approved 2026-12-03 |
| AM-04 | FR-105: minimum publishable content set | The minimum publishable set for each page additionally requires at least one approved real screenshot and its accessible description. | Approved 2026-12-03 |
| AM-05 | FR-060: sibling navigation appears only when the other product page is published | In Development Review Mode only, sibling navigation MAY link to the other product's preview detail page regardless of publication. Production keeps the 003 publication rule. | Approved 2026-12-03 |

AM-01 through AM-05 are additive or narrowly scoped. They do not change 003's route pattern,
publication gates, status vocabulary, content-honesty rules, or production omission behavior.

## 3. User Scenarios & Testing *(mandatory)*

### User Story 1 - Review the complete intended pages before assets exist (Priority: P1)

As the Walfolio owner, I can open Development Review Mode and review every planned section,
interaction, and responsive composition of both product detail pages in English and Spanish, using
clearly provisional content and visuals, so that I can approve the page design before supplying final
copy, translations, screenshots, and links.

**Why this priority**: The page composition and content hierarchy must be approved before final
content and assets are produced. Without a complete review surface, design approval is blocked.

**Independent Test**: Enter Development Review Mode from a clean browser session, open the Walday
preview, then the Walplay preview, switch languages, exercise every gallery and lightbox interaction,
and verify every planned section is present at desktop, tablet, and mobile widths. Repeat by direct
entry and browser reload of each preview location.

**Acceptance Scenarios**:

1. **Given** Development Review Mode is active and no final product content or assets exist, **When**
   the reviewer opens the Walday preview, **Then** every planned Walday section renders with
   representative provisional copy and visuals, clearly marked as review-only.
2. **Given** the Walday preview is open, **When** the reviewer opens the Walplay preview, **Then**
   Walplay renders its own distinct provisional content and visual composition, not a copy of
   Walday.
3. **Given** either preview is open, **When** the reviewer switches between English and Spanish,
   **Then** the equivalent preview URL in the selected language opens and all visible content,
   labels, gallery descriptions, accessibility text, and page metadata are representative Spanish or
   English content for that URL.
4. **Given** a preview detail location, **When** the reviewer reloads the browser or enters the
   location directly, **Then** the same preview page renders without a broken page or unintended
   not-found state.
5. **Given** the preview is open at mobile, tablet, or desktop width, **When** the reviewer inspects
   the page, **Then** the complete composition remains reviewable without clipped content or
   horizontal scrolling.

---

### User Story 2 - Navigate between Home, Walday, and Walplay (Priority: P1)

As a visitor, I can move from a Wal Ecosystem card to the corresponding detail page, from one product
detail page to the other, and back to the Ecosystem section or Home, so that I can explore the Wal
products as one connected body of work.

**Why this priority**: The two pages are only useful if they are reachable and connected. Navigation
is also required to review the pages in Development Review Mode.

**Independent Test**: From Home, activate a published product card (or use Development Review Mode),
use the sibling navigation to reach Walplay when its sibling is published (always available in
preview), use the back navigation to return to the Ecosystem section, then repeat starting with
Walplay. Perform the same journey in Development Review Mode. Verify every destination resolves and
the browser Back and Forward controls behave predictably.

**Acceptance Scenarios**:

1. **Given** a published Walday product or active Development Review Mode, **When** the visitor
   activates the Walday card action on Home, **Then** the Walday detail page opens at its Walfolio
   production or preview route.
2. **Given** a published Walplay product or active Development Review Mode, **When** the visitor
   activates the Walplay card action on Home, **Then** the Walplay detail page opens at its Walfolio
   production or preview route.
3. **Given** a Walday detail page whose Walplay sibling is published, or active Development Review
   Mode, **When** the visitor uses the sibling navigation, **Then** the Walplay detail page opens,
   and the reverse works from Walplay.
4. **Given** either detail page, **When** the visitor uses the back link, **Then** the Home Page's Wal
   Ecosystem section is reached.
5. **Given** either detail route, **When** the visitor reloads or opens the route directly, **Then**
   the correct page renders.
6. **Given** Development Review Mode is active, **When** the visitor uses the Home cards, sibling
   navigation, and back navigation, **Then** the same journey works using preview detail locations.

---

### User Story 3 - Explore product screenshots accessibly (Priority: P2)

As a visitor, I can view a prominent primary screenshot and a flexible gallery of additional
screenshots, enlarge any screenshot, move between enlarged images, and close the viewer with the
keyboard, so that I can understand the product experience without the layout becoming unreadable.

**Why this priority**: The visual experience is the main evidence of each product's interface, and
the viewer must remain accessible and usable at every supported width.

**Independent Test**: Open each product page, select the primary screenshot and several secondary
screenshots, navigate forward and backward in the enlarged viewer, press Escape, and verify focus
returns to the triggering control. Repeat with keyboard only at mobile, tablet, and desktop widths.

**Acceptance Scenarios**:

1. **Given** a product page with a primary screenshot, **When** the page loads, **Then** the primary
   screenshot is visually prominent and has an accessible description.
2. **Given** a product page with several independent secondary screenshots, **When** the gallery
   renders, **Then** the screenshots appear in a readable grid or equivalent independent-screen
   presentation rather than a forced carousel.
3. **Given** a related sequence of screens, **When** a carousel is used, **Then** the sequence is
   clearly identified and its controls are keyboard operable.
4. **Given** a screenshot control, **When** the visitor activates it, **Then** an enlarged viewer
   opens with a visible accessible name, visible controls, and the selected image described.
5. **Given** the enlarged viewer is open, **When** the visitor presses Escape, **Then** the viewer
   closes and focus returns to the control that opened it.
6. **Given** the enlarged viewer is open with multiple images, **When** the visitor uses the previous
   and next controls or their keyboard equivalents, **Then** the displayed image changes and the new
   image's description is announced.
7. **Given** reduced-motion is enabled, **When** the viewer opens, closes, or changes image, **Then**
   no non-essential motion is required to understand or operate it.

---

### User Story 4 - Understand each product honestly in either language (Priority: P2)

As a visitor, I can read a product's purpose, implemented capabilities, technical highlights, and
context in natural English or Spanish, and I can see only the external links the owner has explicitly
made available, so that I can judge the work without being misled by unfinished functionality.

**Why this priority**: Walfolio's value depends on honest presentation. Invented capabilities,
metrics, deployments, or placeholder links would undermine the portfolio's credibility.

**Independent Test**: Review both pages in both languages, compare every capability and technical
claim against approved product evidence, verify status consistency with the Home cards, and verify
that disabled or unavailable GitHub/live links do not appear at all.

**Acceptance Scenarios**:

1. **Given** an approved product overview, **When** the page renders, **Then** the overview explains
   the product's purpose in plain language.
2. **Given** verified implemented capabilities, **When** the features section renders, **Then** each
   capability is presented with its state and no planned item is presented as available.
3. **Given** a capability, technology, or process claim without approved evidence, **When** production
   renders, **Then** the unsupported claim is omitted.
4. **Given** an approved availability status, **When** the page renders, **Then** the status matches
   the Home card wording for the same product and locale.
5. **Given** a GitHub or live application link that is not enabled, has no valid destination, or
   belongs to an unpublished product in production, **When** the page renders, **Then** no link,
   disabled control, or placeholder destination appears.
6. **Given** an enabled link with a valid destination, **When** the page renders, **Then** the link is
   labelled by kind and opens with the project's safe external-link behavior.
7. **Given** the visitor is on the Spanish Home Page at `/es/`, **When** the visitor opens either
   detail page or reloads the page, **Then** the Spanish detail URL (`/es/products/...`) renders in
   Spanish, and the English counterpart renders in English.

---

### User Story 5 - Discover and share each page accurately (Priority: P3)

As a visitor or search engine, I can identify each product page by a unique title, description, and
canonical strategy, so that the two products are distinguishable and only publishable pages are
indexed.

**Why this priority**: Metadata and indexability are required for a public portfolio, but they depend
on approved URLs and content that may arrive after design review.

**Independent Test**: Inspect the document title, description, robots directive, canonical, language
attributes, and share metadata for both pages in both locales, including before and after a language
switch.

**Acceptance Scenarios**:

1. **Given** a product page in a locale, **When** it renders, **Then** the document title and
   description uniquely identify that product and Walfolio in that locale.
2. **Given** an unpublished product page, **When** it renders, **Then** it remains `noindex` and is
   not linked from the production Home Page.
3. **Given** no approved base URL, **When** either page renders, **Then** no canonical or `hreflang`
   link is emitted. Once a base URL is approved, each English and Spanish URL emits a self-canonical
   and reciprocal `hreflang` links for `en`, `es`, and `x-default` (English).
4. **Given** a language switch, **When** the visitor follows the language link, **Then** the
   equivalent URL opens and the document title, description, and language attribute match that URL's
   locale.

---

### Edge Cases

- A product has one screenshot, many screenshots, or a mix of independent screens and one related
  sequence.
- A screenshot fails to load; layout must remain stable and no fabricated substitute may appear in
  production.
- The enlarged viewer is opened at mobile width, the viewport is resized, or the visitor rotates the
  device.
- The visitor reaches the last or first image in the enlarged viewer.
- A product has no approved screenshots, no approved status, no approved links, or no verified
  process records.
- A product has an approved GitHub link but no live application, or a live application but no public
  repository.
- A product has valid enabled links but is still unpublished; production must hide them while
  Development Review Mode may show representative examples.
- Spanish text expands beyond the English measure in headings, status labels, buttons, captions, and
  gallery controls.
- The visitor uses only a keyboard, a screen reader, reduced motion, 200% text zoom, or a narrow
  reflowed viewport.
- The visitor opens a preview detail location directly, reloads it, or navigates with browser
  Back/Forward while Development Review Mode is active.
- The visitor selects Spanish, navigates between Home and a detail page, reloads, or follows a
  direct link; the selected language must survive without changing the URL.
- A real screenshot contains a name, email address, account identifier, or other personal data;
  it must be redacted or removed before publication.
- The product has no approved availability state; preview must still show a representative status
  label without presenting it as an approved maturity claim.
- A production build is created while provisional preview content and placeholder images exist.
- A product route is requested with an unknown product identifier.

## 4. Requirements *(mandatory)*

### 4.1 Routes and page foundation

- **FR-001**: Walfolio MUST expose exactly two logical product detail pages, one for Walday and one
  for Walplay. Each MUST be served at an English root URL (`/products/walday`, `/products/walplay`)
  and its Spanish `/es/` counterpart (`/es/products/walday`, `/es/products/walplay`), following the
  approved `/products/{product}` pattern. The `/projects/{product}` proposal in the original request
  is not adopted.
- **FR-002**: Both pages MUST be part of Walfolio and MUST NOT present themselves as external
  product websites.
- **FR-003**: Both pages MUST render from one shared page foundation and section vocabulary. A
  product MUST NOT receive an unrelated page implementation or a second design system.
- **FR-004**: Product-specific variation MUST be limited to approved content, section presence,
  visual composition using existing patterns, approved media, approved status, and approved links.
- **FR-005**: Each page MUST render the shared Walfolio header and footer with the same destinations,
  labels, and language selector behavior as the rest of the site.
- **FR-006**: Each page MUST expose exactly one H1 containing the product name. Section headings MUST
  use H2 with no skipped heading levels; repeated items such as capabilities MUST use H3.
- **FR-007**: A direct visit to any of the four production URLs MUST render the correct page. A
  browser reload MUST NOT produce a broken page or an unintended not-found state.
- **FR-008**: An unknown product route in either language MUST render the not-found experience with a
  route back to Walfolio in the same language.
- **FR-009**: Each page MUST provide a visible link back to the Home Page's Wal Ecosystem section in
  the current language (`/#ecosystem` or `/es/#ecosystem`). It MUST also provide a navigation path to
  the other Wal product in the current language when that product is published; Development Review
  Mode MUST provide the corresponding current-language preview path regardless of publication.
- **FR-010**: The Walfolio brand in the shared header MUST return to the Home Page top in the current
  language (`/` or `/es/`).

### 4.2 Shared visual identity and composition

- **FR-011**: Both pages MUST reuse Walfolio's existing typography, color, spacing, surfaces,
  borders, buttons, cards, tags, focus treatment, and section rhythm. No new visual identity or
  unapproved token value may be introduced.
- **FR-012**: The page foundation MUST support a project hero, overview, capabilities, product
  experience/gallery, technical highlights, development process, project links, and sibling
  navigation.
- **FR-013**: The hero MUST contain the product name and a concise introduction. It MUST include a
  representative visual when approved introduction media exists; otherwise the primary gallery
  screenshot provides the page's representative visual. Production MUST display the product status
  only when that status is owner-approved. In Development Review Mode, a clearly marked
  representative provisional status label MAY be shown for layout review; it MUST use the approved
  three-state availability vocabulary, MUST be visibly marked review-only, and MUST NOT be treated
  as an approved status or a production claim.
- **FR-014**: A published page MUST include a product-experience gallery, and MUST include an
  overview when approved overview copy exists. Capabilities, technical highlights, process, and
  project links MUST appear only when approved, evidence-backed content exists. Unapproved regions
  are omitted under FR-028.
- **FR-015**: The final section set and visual composition MAY differ between Walday and Walplay when
  the products' verified material justifies the difference, but both pages MUST remain recognizable
  as Walfolio pages.
- **FR-016**: The composition MUST remain content-led and MUST NOT become a marketing landing page,
  pricing page, or sales funnel.
- **FR-017**: Product branding and product-specific imagery MUST remain content inside the Walfolio
  frame and MUST NOT replace Walfolio's header, footer, navigation, typography, or token system.
- **FR-018**: A page MUST NOT introduce a visual element that implies functionality, availability,
  adoption, or maturity that is not supported by approved evidence.

### 4.3 Project-specific content and honesty

- **FR-019**: Walday content MUST describe its actual daily-planning purpose, user experience,
  verified capabilities, and relevant engineering decisions using only repository-verifiable or
  owner-approved facts.
- **FR-020**: Walplay content MUST describe its actual streaming-related purpose, user experience,
  verified capabilities, and relevant engineering decisions using only repository-verifiable or
  owner-approved facts.
- **FR-021**: Walday and Walplay content MUST be authored and approved independently. A fact,
  capability, status, technology, screenshot, or link MUST NOT be copied from one product to the
  other by assumption.
- **FR-022**: Every capability claim MUST carry an explicit textual state: implemented, in progress,
  or planned. Planned and in-progress capabilities MUST be visually and structurally distinct from
  implemented capabilities and MUST NOT appear as available.
- **FR-023**: Every technical or process claim MUST be supported by approved product documentation or
  verified implementation evidence. A technology MUST NOT be inferred from the product category or
  from Walfolio's own stack.
- **FR-024**: The development process section MUST appear only when meaningful, real evidence exists.
  It MUST NOT imply a process that did not occur.
- **FR-025**: No page may publish invented metrics, adoption, user counts, revenue, performance
  results, testimonials, production usage, availability dates, committed roadmaps, or release claims.
- **FR-026**: Product status MUST use the approved three-state vocabulary and MUST match the Home
  card wording for the same product and locale.
- **FR-027**: A product page MUST NOT be published or indexed until its minimum publishable content
  set is approved: name, concise description, purpose, approved availability state, approved route,
  at least one approved real screenshot with accurate alternative text, and approved title and
  description in both languages.
- **FR-028**: Production MUST omit an unsupported, unapproved, or incomplete content region rather
  than fill it with provisional text, an empty container, a "coming soon" panel, or a fake claim.

### 4.4 Screenshot and visual gallery

- **FR-029**: Each product page MUST present a prominent primary screenshot that communicates the
  product experience, followed by a flexible secondary gallery.
- **FR-030**: The gallery MUST adapt to the number and type of approved screenshots. It MUST NOT
  require a fixed number of images or force every product into the same gallery shape.
- **FR-031**: Independent screens MUST use a grid or another presentation that lets visitors compare
  them without a forced sequence. A carousel MUST be used only when a related sequence makes it
  valuable.
- **FR-032**: Selecting a screenshot MUST open an enlarged image viewer or lightbox.
- **FR-033**: Where multiple images are available, the enlarged viewer MUST provide previous and next
  navigation with visible controls and keyboard equivalents.
- **FR-034**: The enlarged viewer MUST support Escape to close, contain focus while open, return focus
  to the triggering control on close, and expose the selected image's accessible description.
- **FR-035**: Every gallery control MUST have a meaningful accessible name. Decorative images or
  icons MUST be hidden from assistive technology.
- **FR-036**: Every meaningful screenshot MUST have accurate alternative text and, where used, a
  caption that describes what is shown without implying unavailable functionality.
- **FR-037**: Gallery layout MUST remain readable at mobile, tablet, and desktop widths. Images MUST
  preserve aspect ratio, declare dimensions or an aspect ratio, and MUST NOT cause horizontal
  overflow or unreadable cropping.
- **FR-038**: Below-the-fold gallery images MUST load only when needed, and no oversized original
  image may be served to a small viewport.
- **FR-039**: If an approved screenshot fails to load, production MUST preserve layout and MUST NOT
  substitute a stock image, fabricated interface, or misleading placeholder.
- **FR-040**: Production screenshots MUST be real captures of the actual product interface, approved
  by the owner. They MUST NOT depict invented features, fake user data, or functionality that does
  not exist. Any personal data shown in a real capture MUST be redacted or removed before
  publication.
- **FR-041**: The page MUST NOT require every product to have a gallery sequence, carousel, or the
  same gallery composition.

### 4.5 Conditional project links

- **FR-042**: External project links MUST be controlled by one centralized, explicit per-product
  configuration.
- **FR-043**: Each product MUST independently expose GitHub repository and live application
  availability. Enabling one MUST NOT enable the other.
- **FR-044**: In production, a link MUST render only when the product is owner-published, the link
  is approved, `href` is a valid non-placeholder destination, and verification is present; this
  per-link record is the explicit enablement. In Development Review Mode, a clearly marked
  representative link example MAY render for an unpublished product.
- **FR-045**: An unavailable link MUST be hidden entirely. In production, all external product links
  are unavailable while the product is unpublished and MUST be hidden. The page MUST NOT render a
  disabled button, fake destination, empty `href`, placeholder URL, or "coming soon" substitute.
- **FR-046**: A live application link MUST be independently enableable later through configuration
  without restructuring the page.
- **FR-047**: No repository or deployment URL may be invented, guessed, or constructed from a product
  name.
- **FR-048**: Each rendered link MUST be labelled by kind, distinguish source code from a live
  product, and use the project's safe external-link behavior with a meaningful accessible name.
- **FR-049**: The page MUST NOT assume that either product is deployed.

### 4.6 Development Review Mode navigation

- **FR-050**: Both product detail pages MUST be reachable in English and Spanish through the existing
  Development Review Mode at all times, regardless of whether the products are deployed or whether
  final content, translations, screenshots, or external links exist.
- **FR-051**: Development Review Mode MUST remain the existing isolated review entry. This feature
  MUST NOT create a second preview system or duplicate the review mechanism.
- **FR-052**: While Development Review Mode is active, the Home Page Wal Ecosystem cards MUST navigate
  to the corresponding preview detail page in the current language (`/preview/...` or
  `/es/preview/...`).
- **FR-053**: While Development Review Mode is active, each detail page MUST provide navigation back
  to the review Home Page in the current language and to the other product's preview detail page in
  the current language.
- **FR-054**: Each English and Spanish preview detail page MUST have a stable preview location that
  works on direct entry and browser reload and MUST NOT produce a broken page or unintended
  not-found state.
- **FR-055**: Preview navigation MUST NOT depend on GitHub links, live application links, deployment,
  or external availability.
- **FR-056**: The existing way of activating and exiting Development Review Mode MUST be preserved
  unless a necessary change is justified and specified.
- **FR-057**: Browser Back and Forward MUST not leave the reviewer on a broken or mismatched page
  after moving between the review Home Page, preview detail pages, and their English/Spanish
  counterparts.

### 4.7 Full-fidelity preview content and assets

- **FR-058**: Development Review Mode MUST render every planned section of both detail pages. No
  planned section may be empty or omitted because final content or assets are unavailable.
- **FR-059**: Every preview section MUST contain representative provisional headings, descriptions,
  feature explanations, technical information, captions, labels, and other content.
- **FR-060**: Preview images and visual placeholders MUST preserve the intended aspect ratio,
  dimensions, layout, and visual hierarchy of the final assets. They MUST represent the type of
  screenshot or visual that will eventually replace them.
- **FR-061**: Walday and Walplay previews MUST use different provisional content and visuals. Neither
  preview may read as a generic copy of the other.
- **FR-062**: All specified interactions MUST work in preview, including Home-to-detail navigation,
  sibling navigation, back navigation, language switching, gallery grids, carousels, and image
  lightboxes.
- **FR-063**: Both English and Spanish previews MUST contain representative content in their
  respective languages, including gallery controls, image descriptions, accessibility labels, and
  page metadata.
- **FR-064**: The complete preview MUST be reviewable at desktop, tablet, and mobile widths without
  clipped content or horizontal scrolling.
- **FR-065**: Provisional content MUST be clearly identified as preview-only where appropriate,
  without allowing labels to distort the intended production layout or hierarchy.
- **FR-066**: Reviewing the complete page MUST NOT require final images, videos, copy, translations,
  GitHub links, live applications, or deployment.
- **FR-067**: The preview MUST be sufficiently complete to approve visual composition, content
  hierarchy, spacing, responsive behavior, and interactions before content finalization begins.

### 4.8 Preview and production separation

- **FR-068**: Production builds MUST NEVER display preview-only text, placeholder images,
  provisional labels, review markers, or mock content.
- **FR-069**: Preview content, assets, overrides, review state, and both English and `/es/` preview
  documents MUST NOT be imported by production modules or included in the production build graph.
- **FR-070**: A production page MUST render only approved content and real approved assets. A
  provisional placeholder MUST fail closed in production rather than degrade into a visible mock.
- **FR-071**: The preview MUST use the same page foundation, section order, tokens, and interaction
  patterns as the intended production composition so that review is representative.
- **FR-072**: Preview-only content MUST NOT be presented as evidence of finished product
  functionality or owner approval.

### 4.9 Internationalization

- **FR-073**: All visible page content, navigation and action labels, gallery controls, image
  descriptions, accessibility labels, status labels, and metadata MUST be available in English and
  Spanish.
- **FR-074**: English and Spanish MUST provide equivalent experiences: no section, claim, capability,
  link, status, control, or interaction may exist in one locale and be missing from the other in the
  released page.
- **FR-075**: Released Spanish MUST read naturally rather than literally. Machine translation and
  invented Spanish are prohibited in released content. Clearly marked provisional preview Spanish is
  permitted under the 2026-12-03 owner authorization; it never satisfies release parity and is not
  approved final copy.
- **FR-076**: Product names, technologies, and proper nouns MUST remain unchanged across locales.
- **FR-077**: A missing translation MUST degrade predictably to English as a defect safeguard and
  MUST NOT render a raw key or empty string. Fallback DOES NOT satisfy the release parity
  requirement.
- **FR-078**: The language selector MUST navigate to the equivalent English or Spanish URL for the
  current page, preserving the in-page fragment when present. The URL MUST determine the rendered
  locale; no stored preference may override the requested URL. Each URL is a complete document with
  its own locale content and metadata. Any site or host redirect or fallback (trailing slash,
  canonicalization, legacy path, not-found) MUST preserve the requested language and MUST NOT switch
  language based on storage, a cookie, or browser language.
- **FR-079**: Spanish text expansion MUST NOT break headings, status labels, buttons, gallery
  controls, captions, or navigation at any supported width.

### 4.10 Accessibility

- **FR-080**: Each page MUST use semantic HTML, one `main` landmark, one H1, logical heading levels,
  and a logical landmark order.
- **FR-081**: Every interactive element MUST be keyboard operable in a logical focus order with no
  keyboard trap.
- **FR-082**: Every interactive element MUST show a visible focus indicator using the shared focus
  treatment.
- **FR-083**: Meaningful images MUST have accurate alternative text; decorative images MUST be
  ignored by assistive technology.
- **FR-084**: The enlarged image viewer MUST behave as an accessible modal: it MUST contain focus,
  close with Escape, return focus to its trigger, and expose an accessible name.
- **FR-085**: All gallery and lightbox controls MUST have meaningful accessible names and visible
  focus states.
- **FR-086**: Status, capability state, and link kind MUST NOT be conveyed by color alone.
- **FR-087**: Motion MUST respect `prefers-reduced-motion`. No content may depend on motion to be
  understood.
- **FR-088**: Text and interface colors MUST use documented contrast relationships. No undocumented
  color pair may be introduced.
- **FR-089**: Controls and standalone links MUST meet the documented minimum target area; links
  inside running text are exempt.
- **FR-090**: The document language MUST reflect the active locale.
- **FR-091**: Each page MUST remain complete and usable at 200% text zoom and in a narrow reflowed
  viewport.
- **FR-092**: Automated accessibility checks MUST cover both pages. Manual keyboard and focus
  verification MUST be performed before release.
- **FR-093**: Walfolio MUST NOT claim WCAG conformance. WCAG 2.2 AA remains the internal target
  (D-014), and OI-15 remains open.

### 4.11 Responsive behavior

- **FR-094**: Each page MUST be usable at 375, 768, 1024, 1280, and 1440 px widths.
- **FR-095**: At mobile width the page MUST reflow to a single readable column without clipping,
  overlap, or horizontal scrolling.
- **FR-096**: At tablet width the page MUST preserve readable measures and stack splits when the
  text measure can no longer be supported.
- **FR-097**: The gallery and enlarged viewer MUST remain readable and operable at every supported
  width, including when the viewport is resized while the viewer is open.
- **FR-098**: No fixed height may cause content or controls to be cut off when text expands or the
  viewport changes.

### 4.12 Metadata and SEO

- **FR-099**: A published page MUST have a unique, meaningful title and meta description per locale
  that identify the product and Walfolio. While metadata is pending, the page remains `noindex`,
  emits no fabricated description, and is not treated as satisfying this requirement.
- **FR-100**: Metadata copy MUST match the visible page content and MUST NOT introduce claims absent
  from the page.
- **FR-101**: An unpublished product page MUST remain `noindex` and MUST NOT be linked from the
  production Home Page.
- **FR-102**: A self-referencing canonical link MUST be emitted for each English and Spanish URL only
  when an approved absolute base URL exists. No placeholder domain may be emitted.
- **FR-103**: English pages use root paths and Spanish pages use the `/es/` prefix:
  `/` ↔ `/es/`, `/products/{product}` ↔ `/es/products/{product}`, and the preview equivalents. When
  the approved base URL exists, each published URL MUST emit reciprocal `hreflang` links for `en`,
  `es`, and `x-default`, with `x-default` pointing to the English URL. No `/es` path may be
  constructed outside the approved URL pairs, and no language query parameter may be used.
- **FR-104**: Document title, description, share metadata, and language MUST follow the URL's locale
  and MUST NOT remain stale or leak the other locale's metadata.
- **FR-105**: Preview metadata for both English and `/es/` preview URLs MUST remain preview-only,
  clearly labelled, and `noindex`, and MUST NOT emit production canonical or `hreflang` metadata or
  be treated as approved page metadata.

### 4.13 Home Page integration

- **FR-106**: When a product is owner-published, or while Development Review Mode is active, the
  existing Walday and Walplay cards in the Home Page Wal Ecosystem section MUST navigate to their
  corresponding Walfolio detail or preview detail page in the current language (`/products/...` or
  `/es/products/...`; `/preview/...` or `/es/preview/...`) through the existing project action.
- **FR-107**: The project action MUST navigate internally within Walfolio rather than directly to an
  external application.
- **FR-108**: While Development Review Mode is active, the Home cards MUST link to the current
  language's preview detail page even when the products are unpublished and external links are
  unavailable.
- **FR-109**: In the production Home Page, each card MUST remain a non-link, `aria-disabled` action
  until that product is owner-published. Production linking MUST follow the 003 publication rules
  and MUST NOT expose an unpublished, `noindex` page. Development Review Mode MUST link to the
  current language's preview detail page regardless of publication.
- **FR-110**: The current Home Page visual design, approved content, section order, and approved Home
  Page decisions MUST be preserved. This feature MUST NOT redesign the Home Page.

### 4.14 Testing and quality

- **FR-111**: Automated tests MUST cover both English and Spanish detail route pairs, direct access,
  reload behavior, Home to detail navigation, sibling navigation, and back navigation.
- **FR-112**: Automated tests MUST cover Development Review Mode navigation from Home to both preview
  details in both English and `/es/` URL pairs, between preview details, back to the review Home
  Page, direct preview entry, and preview reload.
- **FR-113**: Automated tests MUST verify that every planned preview section renders with
  representative content and visuals for both products and both locales.
- **FR-114**: Automated tests MUST verify that preview-only content, labels, assets, and overrides do
  not reach the production build or render in production.
- **FR-115**: Automated tests MUST cover conditional GitHub and live-application link rendering,
  including independent enablement, hidden unavailable links, and no placeholder destinations.
- **FR-116**: Automated tests MUST cover the gallery's primary/secondary presentation, enlarged
  viewer, previous/next navigation, Escape close, focus containment, and focus return.
- **FR-117**: Automated accessibility checks MUST run for both pages and the enlarged viewer with no
  serious or critical violations.
- **FR-118**: Automated tests MUST cover English/Spanish URL pairs, content, controls, image
  descriptions, metadata, self-canonical and reciprocal `hreflang` once the base URL exists, and
  language-link navigation.
- **FR-119**: Tests MUST cover supported responsive widths, verify no horizontal overflow, and verify
  that each prerendered published URL contains its locale content and metadata without requiring
  client JavaScript.
- **FR-120**: The canonical quality gates (`lint`, `format:check`, `typecheck`, `test`, and `build`)
  MUST pass with zero warnings, no unexpected console output, and no unhandled rejections.
- **FR-121**: Existing tests and conventions MUST continue to pass. Coverage thresholds MUST NOT be
  lowered.
- **FR-122**: The feature MUST NOT introduce unnecessary new dependencies. Existing testing,
  accessibility, and interaction patterns MUST be reused wherever possible.
- **FR-123**: Visual validation evidence MUST be captured from the running implementation at the
  supported widths. Design references, mockups, and fabricated captures MUST NOT be presented as
  evidence.

### 4.15 Scope and governance

- **FR-124**: Content and assets MUST be authored in the repository and version-controlled. No
  backend, CMS, database, external configuration service, analytics, tracking, authentication, or
  third-party measurement may be introduced.
- **FR-125**: This feature MUST NOT build or modify Walday or Walplay product functionality.
- **FR-126**: This feature MUST NOT deploy either product.
- **FR-127**: Final copy, final translations, real screenshots, and external links are content
  dependencies, not implementation deliverables of this feature.
- **FR-128**: This feature MUST NOT redesign the Home Page, change approved Home Page content, or
  reopen approved Home Page decisions.
- **FR-129**: This feature MUST NOT create the Walfolio detail page. That page requires a separate
  specification.
- **FR-130**: This feature MUST NOT modify the project constitution or governing product and design
  documents as a side effect. Necessary document updates require explicit owner approval.

## 5. Key Entities

- **Product Detail Page**: One of the two Walfolio pages. Holds the product identity, supported
  route, localized content, ordered section set, approved status, media, links, metadata, and
  publication state.
- **Page Section**: A named page region such as hero, overview, capabilities, product experience,
  technical highlights, process, project links, or sibling navigation. Holds its presence rule,
  heading, content, and evidence status.
- **Screenshot Item**: One approved product capture. Holds its image source, role (primary or
  secondary), alternative text, optional caption, dimensions/aspect ratio, loading behavior, and
  confirmation that personal data has been redacted or removed.
- **Gallery Sequence**: An optional ordered group of related screenshots presented together. Holds
  its items, sequence label, and whether a carousel is justified.
- **Project Link**: A GitHub repository or live application destination. Holds its kind, explicit
  per-link enablement (approval, destination, verification), label, external behavior, and
  publication requirement.
- **Localized Page Content**: The complete English and Spanish content, labels, descriptions,
  metadata, and accessibility text for one page.
- **Preview Content Record**: Clearly marked provisional copy and visual placeholders used only in
  Development Review Mode. Holds no approval state and is never published.
- **URL Locale**: The language represented by the page URL. English URLs use root paths; Spanish
  URLs use the `/es/` prefix. The URL is authoritative; the language selector navigates between the
  paired URLs. A stored preference is not authoritative and may not override the URL.
- **Review Route**: A stable location where a preview detail page renders on direct entry and reload.
- **Publication State**: Whether a page may be linked and indexed. Depends on approved content,
  assets, status, route, metadata, and owner sign-off.

## 6. Acceptance Criteria

### 6.1 Routes, foundation, and Home integration

- **AC-001**: All four production URLs (English/Spanish × Walday/Walplay) render the correct product
  page on direct visit and reload.
- **AC-002**: Both pages render from one shared page foundation and reveal no second design system,
  alternate global navigation, or unrelated page implementation.
- **AC-003**: Each page has exactly one H1 containing the product name and a logical H2/H3 hierarchy.
- **AC-004**: Each page includes a working back link to the Home Page Wal Ecosystem section in the
  current language and, when the sibling product is published (or in Development Review Mode), a
  working sibling navigation link in the current language.
- **AC-005**: An unknown product route in either language renders the not-found experience with a
  route back to Walfolio in the same language.
- **AC-006**: In Development Review Mode, Home cards, sibling navigation, back navigation, direct
  preview entry, and preview reload all work in both English and `/es/` preview URL pairs.
- **AC-007**: Production Home cards remain non-link, `aria-disabled` actions until each product is
  owner-published, and Development Review Mode links to the current language's preview detail pages
  without changing the Home Page's approved visual design.
- **AC-008**: The project action navigates internally to a Walfolio route, never directly to an
  external product application.

### 6.2 Development Review Mode completeness

- **AC-009**: Every planned section renders in preview for both products; no planned section is
  empty or omitted.
- **AC-010**: Every preview section contains representative provisional text, labels, and visuals.
- **AC-011**: Walday and Walplay previews use visibly different content and visual compositions.
- **AC-012**: Both English and Spanish previews contain representative content for every section,
  control, image description, and metadata field.
- **AC-013**: Preview gallery grids, carousels, lightboxes, navigation, and language switching are
  fully operable.
- **AC-014**: The complete preview is reviewable at desktop, tablet, and mobile widths without
  clipping or horizontal scrolling.
- **AC-015**: Provisional content, including any representative status label, is clearly marked as
  review-only without distorting the intended layout or implying an approved maturity claim.
- **AC-016**: The preview renders without final copy, translations, screenshots, GitHub links, live
  applications, or deployment.

### 6.3 Preview and production separation

- **AC-017**: Production builds contain no preview-only text, placeholder images, provisional labels,
  review markers, or mock content.
- **AC-018**: Production modules do not import preview content, preview assets, review overrides, or
  test fixtures.
- **AC-019**: A provisional placeholder fails closed in production and never becomes a visible mock.
- **AC-020**: Production renders only approved content and real approved assets.

### 6.4 Content honesty and conditional links

- **AC-021**: Walday and Walplay content is independent and contains no copied claim presented as
  verified for the other product.
- **AC-022**: Every published capability carries an explicit implemented, in-progress, or planned
  state; no planned item appears available.
- **AC-023**: Every published technical or process claim resolves to approved evidence.
- **AC-024**: No invented metric, adoption, user count, revenue, performance result, testimonial,
  production usage, availability date, roadmap, or release claim appears.
- **AC-025**: Approved status wording matches the Home card for the same product and locale.
- **AC-026**: An unapproved or unsupported region is omitted with no empty heading, gap, or
  placeholder.
- **AC-027**: GitHub and live application links are independently controlled by explicit per-link
  approval, valid destinations, and verification.
- **AC-028**: An unavailable link, or any external product link on an unpublished production page,
  renders no control, no disabled state, no placeholder destination, and no "coming soon"
  substitute.
- **AC-029**: Every rendered external link has a kind label, meaningful accessible name, and safe
  opening behavior.

### 6.5 Screenshot gallery and lightbox

- **AC-030**: Each published page presents a prominent primary screenshot and a gallery that adapts
  to the available approved screenshots.
- **AC-031**: Independent screens use a readable grid or equivalent; a carousel appears only for a
  related sequence.
- **AC-032**: Selecting a screenshot opens an enlarged viewer with visible controls and an accessible
  image description.
- **AC-033**: Previous and next navigation works with pointer and keyboard when multiple images
  exist.
- **AC-034**: Escape closes the viewer, focus is contained while open, and focus returns to the
  trigger on close.
- **AC-035**: Every gallery control has a meaningful accessible name and a visible focus state.
- **AC-036**: Every meaningful screenshot has accurate alternative text; decorative images are
  hidden from assistive technology.
- **AC-037**: The gallery remains readable and operable at every supported width and at 200% text
  zoom.
- **AC-038**: Screenshots declare dimensions or aspect ratio, are not oversized for small viewports,
  and below-the-fold images load only when needed.
- **AC-039**: Production screenshots are real approved captures, contain no invented feature, fake
  user data, or unavailable functionality, and show no unredacted personal data.
- **AC-040**: A failed screenshot load preserves layout without a fabricated substitute.

### 6.6 Internationalization, accessibility, responsive behavior, and SEO

- **AC-041**: Every visible string, control label, image description, accessibility label, status
  label, and metadata field exists in English and Spanish.
- **AC-042**: English and Spanish released content provide equivalent sections, claims, links,
  statuses, and interactions.
- **AC-043**: Spanish reads naturally, and product names, technologies, and proper nouns remain
  unchanged.
- **AC-044**: A missing translation falls back predictably and never renders a raw key or empty
  string; fallback is not treated as release parity.
- **AC-045**: The language selector links to the equivalent English or Spanish URL, preserving the
  in-page fragment. Each URL renders its own locale content and metadata; no stored preference
  overrides the URL. Any redirect or fallback preserves the `/es/` prefix and never switches a
  Spanish URL to English or vice versa.
- **AC-046**: Spanish text expansion causes no clipped, overlapping, or broken control at any
  supported width.
- **AC-047**: Each page has one `main`, logical landmarks, one H1, sequential headings, and a document
  language matching the active locale.
- **AC-048**: All interactions are keyboard operable in a logical order with no trap and visible
  focus.
- **AC-049**: The lightbox modal behavior meets focus containment, Escape close, focus return, and
  accessible naming.
- **AC-050**: Status, capability state, and link kind are not conveyed by color alone.
- **AC-051**: Motion respects `prefers-reduced-motion`; no content depends on motion.
- **AC-052**: Documented contrast relationships are respected and no undocumented color pair is
  introduced.
- **AC-053**: Controls and standalone links meet the documented minimum target area.
- **AC-054**: Both pages render without horizontal scrolling or overlap at 375, 768, 1024, 1280, and
  1440 px.
- **AC-055**: Each approved published page has a unique title and description per locale that match
  visible content; pending pages remain `noindex` and emit no fabricated description.
- **AC-056**: An unpublished page remains `noindex` and is not linked from the production Home Page.
  Development Review Mode may link to its preview detail page.
- **AC-057**: No canonical or `hreflang` is emitted without an approved absolute base URL. Once
  approved, each English and Spanish URL emits a self-canonical and reciprocal `hreflang` links for
  `en`, `es`, and `x-default` (English).
- **AC-058**: Metadata follows the URL's locale and does not remain stale or leak the other locale's
  tags.
- **AC-059**: Preview metadata remains preview-only and `noindex` for both English and `/es/`
  preview URLs.
- **AC-060**: No public WCAG conformance claim appears.

### 6.7 Testing and quality

- **AC-061**: Tests cover both English and Spanish production URL pairs, direct access, reload,
  Home-to-detail, sibling, back navigation, and language links.
- **AC-062**: Tests cover Development Review Mode navigation in both English and `/es/` preview URL
  pairs, direct preview entry, reload, and return to the review Home Page.
- **AC-063**: Tests verify full-fidelity preview sections, representative content, and distinct
  Walday/Walplay compositions.
- **AC-064**: Tests verify preview-only content and assets never reach production.
- **AC-065**: Tests cover conditional GitHub/live links, independent enablement, and hidden
  unavailable links.
- **AC-066**: Tests cover gallery presentation, lightbox open/close, previous/next, Escape, focus
  containment, and focus return.
- **AC-067**: Automated accessibility checks pass for both pages and the lightbox with no serious or
  critical violations; manual keyboard and focus verification is recorded.
- **AC-068**: Tests cover English/Spanish content, controls, descriptions, metadata, and language
  switching.
- **AC-069**: Tests cover supported responsive widths and horizontal-overflow prevention.
- **AC-070**: `lint`, `format:check`, `typecheck`, `test`, and `build` pass with zero warnings, no
  unexpected console output, and no unhandled rejections.
- **AC-071**: Existing tests remain passing and coverage thresholds are unchanged.
- **AC-072**: No unnecessary new dependency is introduced.
- **AC-073**: Visual evidence is captured from the running implementation at supported widths.
- **AC-074**: Each published English and Spanish URL is prerendered with its locale content and
  metadata; canonical and reciprocal `hreflang` are emitted once the base URL is approved.

### 6.8 Requirement traceability

| Requirement group | Acceptance criteria |
| --- | --- |
| FR-001–FR-010 (routes and foundation) | AC-001–AC-008 |
| FR-011–FR-018 (visual identity and composition) | AC-002, AC-009–AC-016, AC-054 |
| FR-019–FR-028 (content and honesty) | AC-021–AC-026 |
| FR-029–FR-041 (gallery and lightbox) | AC-030–AC-040, AC-066 |
| FR-042–FR-049 (conditional links) | AC-027–AC-029, AC-065 |
| FR-050–FR-057 (review navigation) | AC-006, AC-062 |
| FR-058–FR-067 (full-fidelity preview) | AC-009–AC-016, AC-063 |
| FR-068–FR-072 (preview isolation) | AC-017–AC-020, AC-064 |
| FR-073–FR-079 (internationalization) | AC-041–AC-046, AC-057, AC-068 |
| FR-080–FR-093 (accessibility) | AC-047–AC-053, AC-060, AC-067 |
| FR-094–FR-098 (responsive) | AC-014, AC-037, AC-054, AC-069 |
| FR-099–FR-105 (metadata and SEO) | AC-045, AC-055–AC-059, AC-074 |
| FR-106–FR-110 (Home integration) | AC-006–AC-008, AC-056 |
| FR-111–FR-123 (testing and quality) | AC-061–AC-074 |
| FR-124–FR-130 (scope and governance) | AC-017–AC-020, AC-071–AC-072 |

## 7. Success Criteria *(mandatory)*

### 7.1 Measurable outcomes

- **SC-001**: 100% of planned sections for both products render in Development Review Mode at
  desktop, tablet, and mobile widths.
- **SC-002**: 100% of preview sections contain representative provisional content and visuals in both
  English and Spanish; zero planned sections are empty or omitted.
- **SC-003**: A reviewer can complete the journey review Home → Walday preview → Walplay preview →
  back to review Home with a 100% completion rate, using only the pointer or only the keyboard.
- **SC-004**: All four preview detail URLs (English/Spanish × Walday/Walplay) survive direct entry and browser reload with a 100%
  success rate and zero unintended not-found states.
- **SC-005**: Production contains zero preview-only strings, placeholder images, review markers, or
  mock content.
- **SC-006**: All four production URLs (English/Spanish × Walday/Walplay) survive direct entry and browser reload with a 100% success
  rate.
- **SC-007**: A keyboard-only reviewer can open, navigate, and close the lightbox with a 100%
  completion rate, and focus returns to the triggering control every time.
- **SC-008**: Both pages show zero horizontal-overflow defects at 375, 768, 1024, 1280, and 1440 px.
- **SC-009**: 100% of published capability, technical, and process claims have approved evidence;
  zero planned items appear as implemented.
- **SC-010**: Zero unavailable GitHub or live application links render as controls, disabled
  buttons, or placeholder destinations.
- **SC-011**: Both locales present equivalent content and interactions, with zero untranslated
  user-facing strings in the released page.
- **SC-012**: Each approved published page has a unique title and description per locale;
  unpublished pages remain `noindex` with no fabricated description.
- **SC-013**: All canonical quality gates pass with zero warnings and zero unexpected runtime output.
- **SC-014**: Zero accessibility violations of serious or critical severity are reported for both
  pages and the lightbox, and manual keyboard verification is recorded.
- **SC-015**: The owner can approve visual composition, content hierarchy, spacing, responsive
  behavior, and interactions without supplying any final copy, translation, screenshot, or link.
- **SC-016**: 100% of published English and Spanish pages are served from their paired URLs with
  matching locale, and 100% emit reciprocal `hreflang` when the base URL is approved.
- **SC-017**: 100% of published screenshots have personal data redacted or removed; 0 unredacted
  personal data items are published.
- **SC-018**: Every preview status label is visibly marked as provisional, and 0 preview status
  labels appear in production.
- **SC-019**: 0 external product links render on an unpublished production page.
- **SC-020**: 100% of published English and Spanish URLs contain their locale content and metadata in
  the prerendered HTML, with canonical and reciprocal `hreflang` once the base URL is approved.

## 8. Assumptions

- **A-001**: The existing Home Page, shared header/footer, localization, design tokens, and
  Development Review Mode are the foundation. This feature extends them rather than replacing them.
- **A-002**: The existing English `/products/walday` and `/products/walplay` static pages,
  specifications, tests, and ADR 0002 are the baseline. FR-001 adds the `/es/` counterparts and
  D-017 prerendering.
- **A-003**: Both products remain unpublished and `noindex` until the owner approves their status,
  content, assets, links, metadata, and publication state.
- **A-004**: Final Walday and Walplay copy, translations, screenshots, GitHub URLs, and live
  application URLs are content dependencies supplied later by the owner. Their absence does not block
  design review in Development Review Mode.
- **A-005**: Development Review Mode is the existing isolated development preview entry, not the
  production pages. The existing activation and exit mechanism is preserved.
- **A-006**: The review experience may use clearly marked provisional copy, placeholder visuals, and
  representative provisional status labels, but production must fail closed and omit them.
- **A-007**: The owner decided on 2026-12-03 (D-017) that English uses root paths and Spanish uses
  the `/es/` prefix. The URL determines the locale; the language selector navigates to the paired
  URL. No stored preference may override the requested URL, and no automatic redirect is performed.
- **A-008**: No approved production base URL exists, so canonical and `hreflang` output remains
  suppressed. Once approved, each English and Spanish URL emits a self-canonical and reciprocal
  `hreflang` links for `en`, `es`, and `x-default` (English).
- **A-009**: No per-product availability state is approved. Production renders a status only after
  the owner approves it; preview may show a clearly marked representative provisional status label.
- **A-010**: Product-detail layouts remain an owner-approved `Proposed` Walfolio adaptation; no
  Verified reference design exists. OI-16 was resolved on 2026-12-03, and visual validation against
  the approved proposal still applies.
- **A-011**: The existing design system and tokens are authoritative. This feature introduces no new
  tokens and no new visual identity.
- **A-012**: The existing Vitest, React Testing Library, and accessibility-check conventions are
  reused. No new test framework or interaction library is required.
- **A-013**: The repository remains a static presentation surface with no backend, CMS,
  authentication, analytics, or external configuration service.
- **A-014**: A product's absence of evidence is a content gap, not evidence that a feature does not
  exist. The page must not claim that an unverified feature is absent unless that is itself approved.

## 9. Requirement Status and Content Decisions

### 9.1 Approved requirements in this specification

The following are the approved scope requirements of this extension. They build on Spec 003 and
were approved by the owner for implementation on 2026-12-03:

- Two Walfolio detail pages at `/products/walday` and `/products/walplay`, with a shared foundation
  and product-specific composition within the shared section vocabulary.
- Full-fidelity Development Review Mode with provisional content and working interactions.
- Accessible screenshot gallery, optional carousel, and lightbox.
- Conditional, independently enabled GitHub and live application links.
- English and Spanish support with equivalent experiences.
- Responsive, accessible, and metadata requirements following existing conventions.
- Home Page navigation to the detail pages without redesigning the Home Page: preview navigation
  now, and production navigation only after each product is owner-published. The bilingual Home
  (`/` ↔ `/es/`) is a cross-cutting Spec 002 requirement; this feature reuses the same URL/prerender
  infrastructure.
- The amendments recorded in Section 2.2, approved on 2026-12-03.
- The owner-approved bilingual URL strategy: English at root paths, Spanish at `/es/`, with
  reciprocal `hreflang` and build-time prerendering (D-017).
- The owner-approved Proposed product-detail composition and gallery/lightbox pattern (OI-16).
- Preview pages included in the bilingual URL scope while remaining development-only and `noindex`.

### 9.2 Pending content and asset decisions

The following are not approved by this specification and remain owner-supplied content decisions:

- Approved Walday and Walplay product descriptions, purpose statements, and problem statements.
- Approved per-product availability status.
- Final English and Spanish copy for every section.
- Real screenshots, their rights, captions, alternative text, gallery grouping, and confirmation
  that personal data has been redacted or removed.
- Verified capability lists, technical records, and process evidence.
- GitHub repository URLs and live application URLs, with independent enablement.
- Approved page titles, descriptions, share metadata, and canonical strategy inputs.
- Approved production base URL.

### 9.3 Assumptions requiring clarification or later decision

- **Resolved 2026-12-03**: the route prefix is `/products/{product}`; `/projects/{product}` is not
  adopted.
- **Resolved 2026-12-03**: this specification extends Spec 003; 003 remains the base authority.
- **Resolved 2026-12-03**: production Home cards remain gated until each product is owner-published;
  Development Review Mode links to preview detail pages now.
- **Resolved 2026-12-03 by D-017**: English uses root paths and Spanish uses `/es/`; the URL
  determines the locale and the language selector links to the paired URL. D-016 is superseded.
- A production base URL remains open; canonical and `hreflang` are blocked until it is approved.
- **Resolved 2026-12-03 by D-017**: production pages are prerendered at build time with the existing
  React/Vite stack and `react-dom/server`, hydrated on the client; no SSG framework is added.
- **Resolved 2026-12-03**: the owner approved the Proposed product-detail composition and
  gallery/lightbox pattern (OI-16). It remains an approved adaptation, not a Verified reference
  design.
- **Resolved 2026-12-03**: provisional Spanish preview copy and new structural Spanish labels are
  authorized as clearly marked review-only content; they do not approve final Spanish copy.
- **Approved 2026-12-03**: amendment AM-01 allows the primary screenshot and secondary gallery.
- **Approved 2026-12-03**: amendments AM-02, AM-03, and AM-05 allow product-specific composition,
  full-fidelity preview rendering, and preview sibling navigation.
- **Approved 2026-12-03**: amendment AM-04 adds at least one approved real screenshot and its
  accessible description to the minimum publishable set.

### 9.4 Out of scope

- Building or modifying Walday or Walplay product functionality.
- Deploying either product.
- Creating a backend, CMS, database, authentication, or analytics.
- Inventing final copy, screenshots, metrics, users, performance results, or project claims.
- Final content and asset population.
- Redesigning the Home Page.
- Building the Walfolio detail page; it requires a separate specification.
- Adding a third language, a distinct Spanish URL, a router library, an i18n library, or a new
  interaction library without a separate decision.
- Public accessibility conformance claims.

## 10. Conflicts and Deviations Register

- **Conflict C-01 — Route prefix**: **Resolved 2026-12-03.** The existing `/products/{product}`
  pattern is retained; `/projects/{product}` is not adopted. No migration is required.
- **Conflict C-02 — Duplicate specification scope**: **Resolved 2026-12-03.** This specification
  extends Spec 003; 003 remains the base authority. Section 2.1 defines precedence.
- **Conflict C-03 — Screenshot restriction**: **Resolved by amendment AM-01.** Spec 003 FR-034 is
  amended to allow a primary screenshot and secondary gallery outside the hero, under this
  document's gallery, honesty, accessibility, and production-asset rules. AM-01 is approved as of
  2026-12-03.
- **Conflict C-04 — Composition flexibility**: **Resolved by amendment AM-02.** Product-specific
  section presence and composition are allowed within the shared foundation; no second design
  system or unrelated page implementation is allowed.
- **Conflict C-05 — Home publication gating**: **Resolved 2026-12-03.** Production Home cards remain
  gated until each product is owner-published. Development Review Mode links to preview detail pages
  regardless of publication.
- **Conflict C-06 — Provisional content**: **Resolved by amendment AM-03.** Full-fidelity
  provisional rendering is confined to Development Review Mode. Production continues to omit
  unapproved regions and never renders provisional content.
- **Conflict C-07 — Spanish parity**: Spec 003 records full parity as required, but the current
  Spanish catalogue is intentionally partial and resolves many leaves to English. This feature
  requires representative Spanish preview content and released parity; actual Spanish copy remains
  an owner content dependency. This is a content gap, not a requirement conflict.
- **Conflict C-08 — Language alternates (constitution)**: **Resolved 2026-12-03 by owner decision
  D-017, superseding D-016.** English uses root paths and Spanish uses `/es/`. Each published URL
  emits a self-canonical and reciprocal `hreflang` links for `en`, `es`, and `x-default` (English)
  once the base URL is approved. Constitution Principle X was amended to require alternates for
  distinct language URLs, and DEF-01/DEF-16 record build-time prerendering with the existing stack.

## 11. Open Questions

- **OQ-001 — Resolved 2026-12-03**: `/products/walday` and `/products/walplay` are authoritative.
- **OQ-002 — Resolved 2026-12-03**: this specification extends Spec 003; 003 remains the base.
- **OQ-003 — Resolved 2026-12-03**: production Home cards remain gated until each product is
  owner-published; Development Review Mode links to preview detail pages now.
- **OQ-004 — Resolved 2026-12-03 by D-017**: English uses root paths and Spanish uses `/es/`; the
  URL determines the locale and the language selector links to the paired URL. D-016 is superseded.
- **OQ-005 (release blocker)**: What are the approved base URL, share metadata, and per-product
  availability status? The distinct Spanish URL question is resolved: `/es/` pairs with required
  `hreflang` once the base URL is approved.
- **OQ-006 — Resolved 2026-12-03**: amendments AM-01 through AM-05 are approved. The gallery,
  flexible composition, full-fidelity preview, expanded minimum publishable set, and preview sibling
  navigation are authoritative.
- **OQ-007 — Resolved 2026-12-03 by D-017**: English root paths and Spanish `/es/` paths form
  reciprocal URL pairs; canonical and `hreflang` are emitted once the base URL is approved. The
  Constitution and DEF-01/DEF-16 were updated for bilingual URLs and prerendering.

## 12. Dependencies

- **D-001**: The shared Walfolio header, footer, navigation registry, language selector, design
  tokens, and section primitives remain stable and reusable.
- **D-002**: The existing Development Review Mode entry remains available and isolated from
  production.
- **D-003**: Owner-supplied final product copy, translations, screenshots, evidence, links, metadata,
  and status records are delivered and approved before publication.
- **D-004**: The route prefix and Spec 003 relationship are resolved, amendments AM-01 through
  AM-05 are approved, and the owner approved this specification for implementation on 2026-12-03.
- **D-005**: Resolved 2026-12-03: the owner approved the proposed page composition and design
  direction (OI-16); the design-document status is updated while the composition remains an approved
  adaptation, not a Verified reference.
- **D-006**: An approved production base URL and share metadata are required before canonical or
  `hreflang` output and public release. The English/Spanish URL pairs are established by D-017.
- **D-007**: Each product's publication state is approved independently before its Home card links in
  production.
- **D-008**: Resolved 2026-12-03 by D-017 and the Principle X amendment: English root paths and
  Spanish `/es/` paths, self-canonical, and reciprocal `hreflang` (`en`, `es`, `x-default`) once the
  base URL is approved. Build-time prerendering is required for the published pages.
