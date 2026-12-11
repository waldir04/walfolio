# Feature Specification: Wal Product Detail Visual Refinement

**Feature Branch**: `feat/008-wal-product-detail-visual-refinement`

**Created**: 2026-12-04

**Status**: Approved for planning (owner approval 2026-12-04). Focused delta extension of Spec 007. Implementation and publication are not authorized by this document. Specs 003 and 007 remain authoritative except for the explicit amendments in Section 3.

**Input**: User description: "Refine the visual composition, content structure, gallery experience, and presentation of the existing Walday and Walplay product detail pages, preserving the existing architecture, publication rules, bilingual parity, accessibility, and Development Review Mode isolation."

## 1. Problem Statement and Motivation

The Walday and Walplay detail pages were implemented through Spec 003 and extended by Spec 007. Both specifications are merged. The current implementation has a working shared page foundation, approval-gated content, a static preview mode, and an accessible lightbox foundation, but the visual review identified presentation gaps:

- The introduction reads as a flat sequence of paragraphs rather than a deliberate editorial composition.
- The gallery renders a primary screenshot, a secondary grid, and an additional carousel that duplicates screenshots. It is not a single unified gallery with the intended asymmetric composition.
- The lightbox uses text controls, hides the position indicator visually, and lacks Left/Right Arrow navigation.
- The Features section still uses the old label and a fixed grid that does not adapt well to a small number of capabilities.
- The Technical Implementation section has no architecture diagram and can render a "Challenge" block even though the challenge belongs in the introduction.
- The process section is a generic card list rather than an editorial sequence of development stages.
- Project links display a type label where a descriptive destination label is needed.
- Sibling navigation names the other product only; it does not present the intended "Explore Walplay"/"Explore Walday" action.
- The back link has no leading arrow icon.

The refinement is deliberately **not** a redesign. The existing page foundation, section vocabulary, tokens, content approval model, preview isolation, routes, and publication gates remain. The goal is a polished, consistent editorial experience that preserves each product's distinct content while making the two pages easier to read, scan, and explore.

The repository still has no approved production copy, real screenshots, architecture records, process evidence, external destinations, availability states, base URL, or share metadata for either product. This specification therefore defines the required presentation and content model, not the missing product facts. Production must continue to fail closed until the owner supplies and approves real content.

## 2. Goals and Non-Goals

### 2.1. Goals

- **G-01**: Give the introduction a clear editorial hierarchy with a prominent main description, "The Challenge", and an optional "Who It's For" block.
- **G-02**: Preserve the existing Overview background and composition while tightening its content role.
- **G-03**: Deliver one unified, asymmetric, four-screenshot gallery per product when four approved screenshots exist, with a single accessible lightbox for all images.
- **G-04**: Provide icon-only gallery controls with accessible names, keyboard support, visible focus, adequate targets, touch operability, and reduced-motion safety.
- **G-05**: Rename and refine Features to "Features & Capabilities" without inventing capabilities, a minimum card count, or an artificial roadmap.
- **G-06**: Present Technology and Architecture as the two principal technical blocks and add a responsive, accessible React/CSS architecture diagram without adding a diagram library.
- **G-07**: Replace the generic process cards with an ordered editorial sequence that reflects the product's real development process.
- **G-08**: Present Source Code and Live Demo as descriptive, truthful links, and preserve bidirectional sibling navigation with publication gating.
- **G-09**: Preserve English/Spanish parity, WCAG 2.2 AA as the internal target, responsive behavior, Development Review Mode isolation, and all existing publication gates.

### 2.2. Non-Goals

- **NG-01**: Rebuilding `ProductPage`, replacing the shared composition architecture, or creating product-specific layout forks.
- **NG-02**: Changing routes, URL pairs, prerendering, canonical, `hreflang`, or metadata strategy.
- **NG-03**: Changing the Home Page, the Wal Ecosystem card behavior, or the Walfolio case study.
- **NG-04**: Adding `lucide-react` or any other icon, diagram, gallery, carousel, or interaction library.
- **NG-05**: Creating, inventing, or approving product copy, screenshots, architecture facts, process stages, links, availability states, or metadata.
- **NG-06**: Changing the minimum publishable set, weakening a publication gate, or making the four-image composition a publication requirement.
- **NG-07**: Removing the generic `GallerySequence` capability or breaking existing consumers of technical challenge records.
- **NG-08**: Generating implementation tasks, code, `/speckit.plan`, or implementation changes as part of this specification.

## 3. Relationship to Specs 003 and 007

### 3.1. Authority and precedence

- **Spec 003** remains the base specification for the two product detail pages.
- **Spec 007** remains the approved extension for Development Review Mode, gallery/lightbox, conditional links, bilingual URL pairs, prerendering, and Home integration.
- **Spec 008** is a focused delta. It adds or amends only the requirements stated here.
- Where Spec 008 is silent, Specs 003 and 007 continue to govern.
- Where Spec 008 explicitly amends a requirement, the amendment applies only to the Walday and Walplay detail pages. It does not create a general Walfolio or future-product rule unless stated.
- No requirement in Spec 008 authorizes implementation, publication, content approval, or a public accessibility claim.

### 3.2. Amendment and clarification register

The identifiers below are new to Spec 008. They do not renumber or replace 007's AM-01 through AM-05.

| ID | Type | Change introduced by Spec 008 | Base requirements affected |
| --- | --- | --- | --- |
| **AM-06** | Clarifies and extends | Preserve the back link and add a leading left-arrow icon while keeping visible text. | 003 FR-057; 007 FR-009 |
| **AM-07** | Extends | Organize the introduction into a prominent main description, The Challenge, and an optional Who It's For block. | 003 FR-015–FR-020; 007 FR-013 |
| **AM-08** | Amends | On these two pages only, use one unified gallery whose default composition is one primary plus three secondary screenshots, remove the additional sequence/carousel, and add the specified lightbox controls and keyboard behavior. | 007 FR-029–FR-035, FR-041, FR-084–FR-089; AM-01; 003 FR-034 |
| **AM-09** | Amends and extends | Rename the visible section label to "Features & Capabilities" and require a distribution that adapts to the actual number of truthful capability cards. | 003 FR-029–FR-037; 007 FR-014, FR-022 |
| **AM-10** | Amends and extends | Present only Technology and Architecture as the principal technical blocks on these pages, suppress the Challenge block from Technical Implementation, and add an architecture diagram. | 003 FR-038–FR-043; 007 FR-012, FR-023 |
| **AM-11** | Clarifies | Replace the generic process card list with an ordered editorial sequence of real development stages. | 003 FR-044–FR-048 |
| **AM-12** | Extends | Separate link type from descriptive display label while preserving the existing approval, verification, and availability gates. | 003 FR-049–FR-056; 007 FR-042–FR-049 |
| **AM-13** | Extends | Use bidirectional "Explore Walplay"/"Explore Walday" labels while preserving production publication gating. | 003 FR-060; 007 FR-009, FR-053 |
| **AM-14** | Extends | Add an optional longer editorial description distinct from the existing short summary, without creating a new publication blocker. | 003 FR-018, FR-105; 007 FR-027 |
| **AM-15** | Clarifies | Confirm the preview-only exception for representative provisional gallery, capability, process, and link examples, while production remains real and approved. | 007 AM-03, FR-044, FR-058–FR-072 |
| **AM-16** | Clarifies | Present Technology and Architecture as two balanced columns on tablet/desktop, stacked with Technology first on mobile; use a restrained technology list without badge treatments and a dependency-layered diagram whose directional connectors are derived only from real edges. | 003 FR-038–FR-043; 008 FR-039–FR-045, FR-069 |
| **AM-17** | Clarifies | Bound the enlarged viewer within the dynamic viewport with a small, equal breathing room above and below; scale the active image to fit with its media radius; and overlay previous/next controls on the image area so the viewer never scrolls or exceeds the device and the image keeps its width. | 007 FR-032–FR-035, FR-084–FR-089; 008 FR-021–FR-030, FR-070–FR-071 |

### 3.3. Explicit non-amendments

- AM-04 remains unchanged: at least one real, approved screenshot is the publication minimum.
- The four-image composition is a preferred layout, not a publication minimum.
- Spec 003's audience rule remains: audience content appears only when verified and approved.
- Spec 003's sibling publication rule remains for production.
- Spec 007's preview isolation, bilingual URL pairs, prerendering, metadata, and `noindex` rules remain.
- Spec 007's generic `GallerySequence` capability remains available for future products even though it is not rendered on these two pages.

## 4. User Scenarios and Testing

### User Story 1 — Review the refined pages before final content exists (Priority: P1)

As the Walfolio owner, I can open Development Review Mode and review the complete refined composition for Walday and Walplay in English and Spanish using clearly marked provisional content and assets, so that I can approve the hierarchy, gallery, technical diagram, process presentation, and responsive behavior before supplying final product material.

**Why this priority**: The visual refinement must be reviewable without real assets, and the preview is the only complete review surface while production content remains blocked.

**Independent Test**: Enter Development Review Mode, open each product preview in both languages, inspect every refined region, exercise the gallery and lightbox with pointer and keyboard, and repeat at desktop, tablet, and mobile widths.

**Acceptance Scenarios**:

1. **Given** the Walday preview, **When** it renders, **Then** the refined introduction, Overview, gallery, Features & Capabilities, Technical Implementation, process, project links, and sibling navigation are present with provisional content clearly marked as review-only.
2. **Given** the Walplay preview, **When** it renders, **Then** it uses the same structural pattern with distinct Walplay content and a distinct architecture diagram.
3. **Given** either preview in Spanish, **When** the reviewer switches language, **Then** every visible block, label, gallery control, diagram caption, and navigation action is available in representative Spanish.
4. **Given** the preview at 375, 768, 1024, 1280, or 1440 px, **When** the reviewer inspects the page, **Then** the composition remains usable without clipped content or horizontal scrolling.

---

### User Story 2 — Understand the product through a clear editorial introduction (Priority: P1)

As a visitor, I can read a prominent product description followed by the problem the product addresses and, when approved, who it is for, so that I understand the product's purpose before reading detailed sections.

**Why this priority**: The introduction is the page's first explanatory surface and the main place where the product's purpose and challenge must be clear.

**Independent Test**: Open each product page with approved content and verify the H1, main description, The Challenge, optional Who It's For, and the transition to Overview. Repeat with audience content absent and verify no empty block or placeholder appears.

**Acceptance Scenarios**:

1. **Given** approved product introduction content, **When** the page renders, **Then** the main description is visually the most prominent prose block and The Challenge is a distinct secondary block.
2. **Given** approved and verified audience content, **When** the page renders, **Then** Who It's For appears as a distinct secondary block.
3. **Given** no approved audience content, **When** the page renders, **Then** the audience block is omitted and the page remains publishable under the existing minimum set.
4. **Given** the Technical Implementation section on the same page, **When** it renders, **Then** it does not repeat the Challenge content.

---

### User Story 3 — Explore product screenshots through one coherent gallery (Priority: P1)

As a visitor, I can view one large screenshot and up to three smaller screenshots in a single gallery, open any screenshot, move through the available screenshots with pointer, keyboard, or touch, and close the enlarged view, so that I can inspect the product experience without duplicated images or competing galleries.

**Why this priority**: Screenshots are the primary visual evidence of each product interface, and the current duplicate carousel weakens the composition and the reading experience.

**Independent Test**: Open each product page, verify the single gallery composition, open every screenshot, navigate to both boundaries, close with the close control and Escape, and verify focus returns to the triggering screenshot. Repeat with keyboard only and at mobile width.

**Acceptance Scenarios**:

1. **Given** four available screenshots, **When** the gallery renders, **Then** there is one primary screenshot and three smaller screenshots in one unified composition, with no second gallery or duplicate carousel.
2. **Given** fewer than four available screenshots, **When** the gallery renders, **Then** it adapts the composition without duplicating, fabricating, or substituting images.
3. **Given** any gallery screenshot, **When** the visitor activates it, **Then** the enlarged viewer opens at that image and the visible position indicator identifies the current image among all available screenshots.
4. **Given** the enlarged viewer is open, **When** the visitor uses previous/next controls or Left/Right Arrow, **Then** the image and visible position indicator update and the first/last controls disable at the boundaries without circular navigation.
5. **Given** the enlarged viewer is open, **When** the visitor presses Escape or activates close, **Then** the viewer closes and focus returns to the screenshot that opened it.
6. **Given** the viewer is open at mobile width or the viewport changes, **When** the visitor continues navigating, **Then** the viewer remains operable and does not require horizontal scrolling.

---

### User Story 4 — Evaluate capabilities, technology, architecture, and process honestly (Priority: P2)

As a visitor, I can distinguish implemented capabilities from genuinely in-progress or decided planned work, understand the real technology and architecture, and read the product's actual development process, so that I can judge the work without encountering invented features, layers, ceremonies, or claims.

**Why this priority**: Walfolio's credibility depends on honest presentation; the visual refinement must not encourage invented content to fill a layout.

**Independent Test**: Compare each rendered capability, technology, architecture node, process stage, and label against approved evidence. Verify that no Challenge block appears in Technical Implementation and that missing content causes the section or item to be omitted.

**Acceptance Scenarios**:

1. **Given** approved implemented capabilities, **When** Features & Capabilities renders, **Then** they appear as the default capability set with a title, short description, and discreet textual status.
2. **Given** an approved in-progress capability, **When** it renders, **Then** its status is In Progress and it is visually and textually distinct from implemented work.
3. **Given** no genuine development or decision evidence, **When** the page renders, **Then** no In Progress or Planned capability is invented to fill the layout.
4. **Given** approved technology and architecture records, **When** Technical Implementation renders, **Then** it shows Technology and Architecture blocks with only the technologies actually used and an architecture diagram based on the real architecture.
5. **Given** no approved architecture diagram data, **When** the page renders, **Then** the diagram is omitted or the section is omitted according to the existing conditional-region rules; no placeholder layers or services appear.
6. **Given** approved process evidence, **When** the process section renders, **Then** it presents real stages in a clear order rather than a generic card or an invented methodology.

---

### User Story 5 — Reach truthful project destinations and the sibling product (Priority: P2)

As a visitor, I can open the product's source code or live demo when those destinations are real and available, and I can move between Walday and Walplay, so that I can continue exploring the ecosystem without encountering fake links or unpublished pages.

**Why this priority**: Navigation and external destinations are only useful when they are real; exposing unavailable or unpublished destinations would undermine the portfolio's honesty.

**Independent Test**: Render each product with source-only, demo-only, both, and neither destination approved; verify production hides unavailable links and preview shows only clearly marked non-interactive examples. Verify sibling navigation in preview and in production with the sibling published and unpublished.

**Acceptance Scenarios**:

1. **Given** an approved, verified Source Code destination, **When** production renders, **Then** the link has a descriptive label and a safe external behavior.
2. **Given** an approved, verified Live Demo destination, **When** production renders, **Then** the link is labelled independently from Source Code.
3. **Given** a missing, unapproved, or unverified destination, **When** production renders, **Then** no link, disabled control, fake URL, or "coming soon" substitute appears.
4. **Given** Development Review Mode, **When** a provisional link row is shown, **Then** it is visibly marked as an example, is not interactive, and has no destination.
5. **Given** the Walday preview, **When** the visitor activates "Explore Walplay", **Then** the Walplay preview opens, and the reverse works from Walplay.
6. **Given** production and a published sibling, **When** the visitor uses the sibling action, **Then** the sibling page opens; when the sibling is unpublished, no sibling link is exposed.

---

### Edge Cases

- Four screenshots exist, with one portrait image and three landscape images.
- Only one, two, or three screenshots exist.
- No screenshot exists in production.
- A screenshot fails to load.
- The gallery is opened at mobile width, the viewport is resized, or the device is rotated while the lightbox is open.
- The visitor uses only a keyboard, a screen reader, reduced motion, 200% text zoom, or a narrow reflowed viewport.
- The visitor reaches the first or last screenshot.
- The introduction has no approved audience and the Technical section has no approved diagram.
- The editorial description is absent while the short summary is approved.
- The product has a source link but no live demo, or a live demo but no public repository.
- The sibling product is unpublished in production but available in preview.
- The visitor is on a Spanish URL and switches language.
- A preview placeholder looks like a real interface or a provisional link looks functional.
- Long Spanish labels expand inside the gallery controls, section headings, or process stages.
- A diagram with many nodes is viewed at mobile width.
- A production build is created while preview-only content and placeholder assets exist.
- The product has no approved capability, technology, architecture, process, link, or status.

## 5. Requirements

The effect tags below identify whether a requirement **amends**, **extends**, or **clarifies** the existing baseline. All requirements are mandatory unless marked optional or conditional.

### 5.1. Foundation, scope, and back navigation

- **FR-001** *(Clarifies 003 FR-001–FR-004; 007 FR-001–FR-004)*: The feature MUST continue to expose exactly two product detail pages, Walday and Walplay, at their existing English and Spanish URLs. No route, URL pair, prerender entry, or not-found behavior may change.
- **FR-002** *(Clarifies 003 FR-002–FR-004; 007 FR-003–FR-004)*: Both pages MUST continue to render through the existing shared page foundation and section vocabulary. The feature MUST NOT rebuild `ProductPage`, introduce a product-specific page implementation, or create a second design system.
- **FR-003** *(AM-06; clarifies 003 FR-057 and 007 FR-009)*: Each page MUST preserve the existing "Back to Wal Ecosystem" link, its destination and current-language behavior, and MUST add a leading left-arrow icon alongside the visible text. The link MUST NOT become icon-only. The English label remains "Back to Wal Ecosystem"; the approved Spanish label is "Volver al ecosistema Wal". The arrow MAY be an inline SVG and MUST NOT require an icon dependency.
- **FR-004** *(Extends 003 FR-057–FR-059)*: The arrow icon MUST be decorative to assistive technology, and the link MUST retain a meaningful accessible name, visible focus state, and the documented minimum target area.
- **FR-005** *(Clarifies 003 FR-005, FR-074–FR-086)*: Header, footer, language selector, skip link, landmark order, and navigation behavior MUST remain the shared Walfolio behavior. The refinement MUST NOT change the Home Page or the Walfolio case study.

### 5.2. Product introduction

- **FR-006** *(AM-07; extends 003 FR-015–FR-020 and 007 FR-013)*: The introduction MUST present three distinct editorial blocks: the main product description, "The Challenge", and "Who It's For". The same structural pattern MUST apply to both products with product-specific content.
- **FR-007** *(AM-07; clarifies 003 FR-018)*: The main product description MUST be visually the most prominent prose block. The Challenge and Who It's For MUST have secondary visual emphasis. The blocks MUST NOT be presented as unnecessary cards or excessive decorative containers.
- **FR-008** *(AM-14; extends 003 FR-018)*: When an approved longer editorial description exists, it MUST be used as the main description. When it does not exist, the existing approved short summary MUST remain the fallback main description. Neither fallback nor absence may invent copy.
- **FR-009** *(AM-07; clarifies 003 FR-019)*: "The Challenge" MUST use the existing approved problem statement. It MUST NOT repeat the same content in Technical Implementation.
- **FR-010** *(AM-07; clarifies 003 FR-020)*: "Who It's For" is optional. It MUST render only when audience content is verified and approved. Its absence MUST NOT block publication and MUST NOT leave an empty heading, placeholder, or gap.
- **FR-011** *(Clarifies 003 FR-006; 007 FR-006)*: The introduction section MUST preserve exactly one H1 containing the product name. Block labels and section headings MUST use a logical heading hierarchy without skipping levels.
- **FR-012** *(Extends 007 FR-073–FR-079)*: The editorial block labels and any supporting text MUST be available in English and Spanish through the existing translation resources; no visible copy may be hardcoded in a component.

### 5.3. Overview

- **FR-013** *(Clarifies 003 FR-027; 007 FR-014)*: The Overview MUST preserve the existing background treatment, section shell, heading treatment, spacing rhythm, and single-paragraph composition.
- **FR-014** *(Extends 003 FR-027–FR-028)*: The Overview copy MUST explain what the product does and how it works in a concise paragraph. It MUST NOT repeat the main description, The Challenge, or Who It's For.
- **FR-015** *(Clarifies 003 FR-004, FR-027)*: The Overview region MUST remain conditional. When no approved overview copy exists, the entire region MUST be omitted with no heading, wrapper, spacing, or placeholder.

### 5.4. Product Experience gallery and enlarged viewer

- **FR-016** *(AM-08; amends 007 FR-029–FR-031)*: Each product page MUST render at most one unified interactive screenshot gallery. All presented screenshots MUST belong to the same gallery and the same enlarged-viewer image set.
- **FR-017** *(AM-08)*: When four screenshots are available, the preferred composition is one large primary screenshot followed by three smaller screenshots beneath it, forming one asymmetric editorial composition.
- **FR-018** *(AM-08; clarifies 007 FR-030)*: When fewer than four screenshots are available, the gallery MUST adapt the composition without duplicating, fabricating, substituting, or reusing an image to fill an empty position. A single screenshot MUST render as a primary-only composition. When more than four screenshots are approved, the owner MUST select the four used in this composition or approve a future extension; additional screenshots MUST NOT create a second gallery, duplicate an image, or be fabricated.
- **FR-019** *(AM-08; preserves 007 AM-04)*: Four screenshots are a preferred composition, not a publication minimum. The existing minimum of at least one real, approved screenshot remains authoritative. No production page may be published with zero screenshots.
- **FR-020** *(AM-08; amends 007 FR-031, FR-041)*: The additional sequence/carousel that duplicates screenshots MUST NOT render on the Walday or Walplay detail pages. The generic `GallerySequence` capability and its data/contracts MUST remain available for potential future use elsewhere in Walfolio.
- **FR-021** *(AM-08; extends 007 FR-032)*: Selecting any gallery screenshot MUST open the enlarged viewer at that screenshot. The viewer MUST expose every screenshot presented in the unified gallery.
- **FR-022** *(AM-08; extends 007 FR-032–FR-033)*: The enlarged viewer MUST display a visible position indicator in the form "Screenshot n / total", localized naturally, and provide previous, next, and close controls.
- **FR-023** *(AM-08; extends 007 FR-033–FR-035)*: The previous and next controls MUST be icon-only visual presentations using `chevron-left` and `chevron-right`; the close control MUST use an `x` icon. The controls MUST have meaningful accessible labels in English and Spanish and MUST NOT display visible text.
- **FR-024** *(AM-08; clarifies 007 FR-034)*: Previous and next navigation MUST disable at the first and last screenshot respectively and MUST NOT wrap circularly. The visible position indicator MUST update on every navigation.
- **FR-025** *(AM-08; extends 007 FR-034, FR-084)*: Left Arrow MUST navigate to the previous screenshot, Right Arrow MUST navigate to the next screenshot, and Escape MUST close the viewer. These keys MUST work only while the viewer is open and MUST NOT interfere with normal page scrolling when the viewer is closed.
- **FR-026** *(AM-08; extends 007 FR-034, FR-085)*: The viewer MUST contain focus while open, return focus to the exact screenshot control that opened it on close, and provide a visible focus state on every control.
- **FR-027** *(AM-08; extends 007 FR-087, FR-097)*: The gallery and viewer MUST support touch interaction and remain operable without a hover state. Motion MUST respect `prefers-reduced-motion`; no essential content or interaction may depend on motion.
- **FR-028** *(Clarifies 007 FR-036–FR-040)*: Every meaningful screenshot MUST have accurate alternative text and, where used, a truthful caption. Production screenshots MUST be real, approved captures with personal or private information redacted or removed. Preview may use clearly identified provisional assets.
- **FR-029** *(Clarifies 007 FR-037–FR-038)*: Gallery images MUST preserve aspect ratio, declare intrinsic dimensions or an aspect ratio, remain readable at all supported widths, avoid horizontal overflow, and load below-the-fold images lazily. A failed image MUST preserve its frame without a stock, fabricated, or misleading substitute.
- **FR-030** *(Extends 007 FR-032; clarifies 007 FR-034)*: Closing the enlarged viewer through any supported method MUST return the visitor to the original page composition with the gallery in its previous state.

#### Correction clarification — 2026-12-04 (lightbox viewport fit)

These clarifications constrain FR-021–FR-030 without changing the gallery model or the native-dialog behavior:

- The enlarged viewer MUST NOT exceed the device viewport height. Size the dialog to the dynamic viewport height minus a small token-driven gap, leaving equal breathing room above and below; the dialog itself MUST NOT scroll internally.
- The active image MUST occupy a bounded, flexible image area between the header and the optional caption. It MUST scale with `object-fit: contain`, preserve its intrinsic aspect ratio, stay within the area's width and height, and retain the media radius so the full image is visible.
- The header and optional caption take their natural height and MUST NOT push the dialog beyond the viewport. The image area absorbs the remaining height and shrinks before any content is forced out.
- Previous and next controls MUST overlay the image area at the left and right sides, vertically centered, so they do not consume image width. The close control remains in the header.
- Overlay controls MUST keep their accessible names, visible focus, minimum target area, contrast, and disabled boundary behavior.
- No internal viewer scrollbar, clipped control, or horizontally overflowing image is introduced at any supported width, including short and landscape viewports with portrait screenshots.

### 5.5. Features & Capabilities

- **FR-031** *(AM-09; amends the visible 003/007 section label)*: The visible section heading MUST be "Features & Capabilities" in English and its approved natural Spanish equivalent.
- **FR-032** *(AM-09; extends 003 FR-029–FR-037)*: Genuinely implemented capabilities MUST be the default capability content. Each card MAY include a title, a short description, and a discreet textual status label. A status is optional when it does not add truthful information.
- **FR-033** *(AM-09; clarifies 003 FR-037)*: The section MUST NOT require a minimum number of cards, a fixed three-card row, or a complete-looking grid. The layout MUST adapt to the actual number of approved capabilities.
- **FR-034** *(AM-09; clarifies 003 FR-030–FR-032; 007 FR-022)*: "In Progress" MUST be used only when development has genuinely started. "Planned" MUST be used only when an actual decision to develop the capability exists. Both statuses are optional and MUST be omitted when they do not apply.
- **FR-035** *(Clarifies 003 FR-032; 007 FR-022)*: No capability may be invented, inferred from the product category, copied from the other product, or added solely to complete the layout. Planned work MUST NOT be presented as available or as a committed roadmap.
- **FR-036** *(AM-09; clarifies 007 FR-059, FR-061)*: Preview mode MAY display clearly identified provisional capability examples for layout validation. They MUST be visibly marked as review-only, MUST differ between products, and MUST NOT be presented as factual production content.
- **FR-037** *(Clarifies 003 FR-033; 007 FR-014)*: If no approved capability exists, the section MUST be omitted entirely rather than filled with a placeholder or an artificial roadmap.

### 5.6. Technical Implementation

- **FR-038** *(Clarifies 003 FR-038; 007 FR-012)*: The section title "Technical Implementation" MUST be preserved in English and its approved Spanish equivalent.
- **FR-039** *(AM-10; clarifies 003 FR-039)*: The Technology block MUST show only technologies genuinely used by the product and MUST group them by relevant categories. No technology may be inferred from the product category or from Walfolio's own stack.
- **FR-040** *(AM-10; extends 003 FR-040)*: The Architecture block MUST provide a concise explanation of the actual architecture and an architecture diagram implemented with React and CSS.
- **FR-041** *(AM-10; extends 003 FR-040)*: The architecture diagram MUST adapt to each product's actual architecture. The two products MUST share a consistent visual language without being forced into identical diagram structures.
- **FR-042** *(AM-10; clarifies 003 FR-042)*: The diagram MUST be responsive, accessible, maintainable, and free of invented layers, services, microservices, patterns, integrations, private endpoints, secrets, or internal hostnames.
- **FR-043** *(AM-10; amends the rendering of 003 FR-041)*: Technical Challenge content MUST NOT render in Technical Implementation on these product pages. The existing technical data type and contract MAY remain for compatibility, but the Challenge content belongs in the introduction's "The Challenge" block and MUST NOT be duplicated.
- **FR-044** *(AM-10; clarifies 007 FR-023)*: If approved technology or architecture evidence is absent, the affected block or the entire section MUST be omitted according to the existing conditional-region rules. No placeholder diagram, layer, or service may be shown in production.
- **FR-045** *(Extends 007 FR-122)*: The architecture diagram MUST NOT introduce a chart, diagram, graph, canvas, or visualization library. It MUST use the existing React, CSS, design tokens, and accessibility primitives.

#### Correction clarification — 2026-12-04 (owner request)

These clarifications constrain the presentation of FR-039–FR-045 without changing their content rules:

- Technical Implementation MUST render Technology and Architecture as two balanced columns from `md`/tablet upward, with Technology on the left and Architecture on the right. Below `md`, the columns MUST stack vertically with Technology first.
- When only one technical block has approved content, the section MUST render a single full-width column rather than an empty companion column.
- Both block headings MUST use the same typography and top alignment so the two blocks read as one composition.
- Technology MUST use concise category labels and a restrained text list. Individual technologies MUST NOT be rendered as badges or pills, and no decorative icon or description is added to a technology name.
- Architecture MUST pair the approved concise explanation with the diagram. The diagram MUST group nodes into dependency layers derived from its own edges, render directional connectors only for real edges, and label those connectors with the real relationship. No decorative arrows or invented layers are permitted.
- A cycle or unresolved graph MUST fall back to a readable single layer; the component MUST NOT invent a hierarchy that the data does not support.
- The diagram MUST fit within the Architecture column at every supported width, and long English or Spanish labels MUST wrap without overlap or horizontal overflow.
- **No product application source exists in this repository.** Actual Walday/Walplay modules, boundaries, data flow, persistence, integrations, and dependency relationships therefore remain owner-supplied architecture evidence under A-003, A-011, C-11, and Section 17. The preview diagrams remain clearly marked review-only examples; production MUST omit the diagram and the section as required by FR-044 until approved evidence is supplied.

### 5.7. Design and Development Process

- **FR-046** *(AM-11; extends 003 FR-044–FR-048)*: The process section MUST present the real development process as a clear, ordered editorial sequence of concise stage titles and descriptions, not as a generic card grid.
- **FR-047** *(Clarifies 003 FR-044–FR-048)*: The number, names, and order of stages MUST follow the product's actual process. The illustrative stages "Discovery & Planning", "Design & Architecture", "Development", and "Testing & Refinement" are examples only and MUST NOT be treated as a required methodology.
- **FR-048** *(Clarifies 003 FR-045–FR-048)*: The section MUST NOT invent ceremonies, metrics, productivity claims, formal methodologies, activities, or artifacts. Preview may use clearly identified provisional examples; production requires real evidence.
- **FR-049** *(Clarifies 003 FR-044; 007 FR-024)*: If no meaningful process evidence exists, the section MUST be omitted rather than filled with an invented sequence.

### 5.8. Project Links

- **FR-050** *(AM-12; clarifies 003 FR-049–FR-056)*: The section MUST remain a simple project-links area with two intended visible kinds: Source Code and Live Demo. Existing docs/other kinds remain supported by the data model for compatibility, but this refinement does not introduce them as visible links on these pages. Only real, available destinations may render in production.
- **FR-051** *(AM-12; extends 007 FR-048)*: Rendered links MUST use descriptive display labels rather than raw URLs or the bare link type. Source Code and Live Demo MUST be independently labelled and distinguishable.
- **FR-052** *(Clarifies 003 FR-053, FR-056; 007 FR-044–FR-045)*: An unavailable, unapproved, unverified, or unpublished link MUST be hidden entirely in production. No disabled control, fake destination, empty `href`, placeholder URL, or "coming soon" substitute may appear.
- **FR-053** *(AM-15; clarifies 007 FR-044, FR-059)*: Development Review Mode MAY display clearly identified, non-interactive illustrative link rows to demonstrate the intended layout. They MUST have no destination, MUST NOT appear functional, and MUST be visibly marked as review-only.
- **FR-054** *(AM-12; clarifies 007 FR-042–FR-043)*: Source Code and Live Demo availability MUST remain independently controlled by the existing per-link approval, valid destination, and verification gate. Enabling one MUST NOT enable the other.
- **FR-055** *(AM-12; extends data model)*: If the current model conflates the link type with its display label, Spec 008 MUST introduce the smallest backward-compatible separation needed for a descriptive label while preserving existing fields and consumers.

### 5.9. Explore the Wal Ecosystem

- **FR-056** *(AM-13; extends 007 FR-009, FR-053)*: On the Walday page, the sibling action MUST read "Explore Walplay"; on the Walplay page, it MUST read "Explore Walday". Natural Spanish equivalents MUST be provided.
- **FR-057** *(AM-13; clarifies 003 FR-060)*: In production, sibling navigation MUST render only when the sibling product is published. It MUST NOT expose an unpublished product or link to a `noindex` page.
- **FR-058** *(AM-13; clarifies 007 FR-053)*: In Development Review Mode, sibling navigation MUST allow bidirectional movement between the Walday and Walplay previews in the current language, regardless of publication.
- **FR-059** *(Clarifies 003 FR-061)*: The sibling action MUST remain keyboard operable, have a meaningful accessible name, and preserve the shared Walfolio button treatment.

### 5.10. Development Review Mode and production separation

- **FR-060** *(AM-15; clarifies 007 AM-03, FR-058–FR-067)*: Development Review Mode MUST continue to render every planned region for both products with representative provisional headings, descriptions, gallery assets, capability examples, technology and architecture examples, process stages, and link examples. No planned section may disappear solely because final assets are unavailable.
- **FR-061** *(Clarifies 007 FR-061, FR-063)*: Walday and Walplay previews MUST use distinct provisional content and distinct diagrams. Neither preview may read as a generic copy of the other.
- **FR-062** *(Clarifies 007 FR-065)*: Provisional content MUST be clearly identified as review-only without distorting the intended production layout or hierarchy.
- **FR-063** *(Clarifies 007 FR-068–FR-072)*: Production MUST never render preview-only text, placeholder images, provisional labels, review markers, mock diagrams, or example links. Production modules MUST NOT import preview content, preview assets, or review overrides.
- **FR-064** *(Clarifies 007 FR-070)*: A missing approved value MUST fail closed in production: the affected item or region is omitted, never replaced with a visible mock.
- **FR-065** *(Clarifies 007 FR-071, FR-105)*: Preview and production MUST use the same section order, tokens, component patterns, and interaction behavior. Preview metadata remains preview-labelled and `noindex`.

### 5.11. Accessibility and responsive behavior

- **FR-066** *(Clarifies 003 FR-077–FR-087; 007 FR-080–FR-093)*: Each page MUST preserve semantic landmarks, exactly one H1, logical H2/H3 order, keyboard operability, visible focus, and no keyboard trap.
- **FR-067** *(AM-06; 007 FR-081–FR-085)*: The back link, gallery controls, lightbox controls, sibling action, and project links MUST have meaningful accessible names, visible focus indicators, and effective targets meeting the documented minimum.
- **FR-068** *(AM-08; 007 FR-086)*: Gallery position, status, capability state, and link kind MUST NOT be conveyed by color alone.
- **FR-069** *(AM-10; 003 FR-040; 007 FR-083)*: The architecture diagram MUST expose a text alternative or accessible description of its nodes and relationships, must not rely on color alone, and must remain understandable without the visual diagram.
- **FR-070** *(Clarifies 007 FR-094–FR-098)*: Each page MUST remain usable at 375, 768, 1024, 1280, and 1440 px widths and at 200% text zoom, with no horizontal scrolling, clipped content, overlapping controls, or fixed-height truncation.
- **FR-071** *(AM-08; 007 FR-097)*: The lightbox MUST remain operable when opened at mobile width, when the viewport is resized, or when the device is rotated.
- **FR-072** *(Clarifies 007 FR-087)*: Motion MUST respect `prefers-reduced-motion`; the page and viewer must remain understandable and operable without animation.
- **FR-073** *(Clarifies 003 FR-087)*: The page MUST NOT claim WCAG conformance publicly. WCAG 2.2 AA remains the internal target, and OI-15 remains open.

### 5.12. Internationalization

- **FR-074** *(Clarifies 003 FR-097–FR-104; 007 FR-073–FR-079)*: All new visible labels, block titles, gallery control names, position text, diagram labels and descriptions, process labels, link labels, and sibling labels MUST exist in English and Spanish through the existing translation resources.
- **FR-075** *(Clarifies 003 FR-098–FR-104)*: English and Spanish MUST provide equivalent sections, claims, interactions, and controls. Product names and proper nouns remain unchanged across locales.
- **FR-076** *(Clarifies 007 FR-075)*: Released Spanish MUST read naturally rather than literally and MUST be owner-approved. Preview may use clearly marked provisional Spanish; fallback to English is a defect safeguard, not release parity, and MUST NOT render a raw key or empty string.
- **FR-077** *(Extends 007 FR-078)*: The language selector MUST continue to link to the equivalent URL pair and preserve the in-page fragment. The URL remains authoritative for the rendered locale.
- **FR-078** *(Clarifies 007 FR-079)*: Spanish text expansion MUST NOT break the introduction labels, gallery controls, position indicator, section headings, diagram labels, process stages, or sibling action at any supported width.
- **FR-079** *(Clarifies 003 FR-101)*: Technologies, product names, and proper nouns MUST remain unchanged in both locales.

### 5.13. Metadata and SEO

- **FR-080** *(Clarifies 007 FR-099–FR-105)*: The refinement MUST NOT change routes, URL pairs, canonical, `hreflang`, prerender, or metadata strategy. Published pages continue to follow Spec 007; unpublished pages remain `noindex` and unlinked from the production Home Page.
- **FR-081** *(Clarifies 007 FR-100)*: Any metadata copy must match the visible content and must not introduce claims absent from the page.
- **FR-082** *(Clarifies 007 FR-105)*: Preview metadata remains pending, preview-labelled, and `noindex`; it must not emit production canonical or `hreflang`.

### 5.14. Publication and compatibility

- **FR-083** *(Clarifies 003 FR-105; 007 FR-027)*: The feature MUST NOT change the minimum publishable set or weaken any existing gate. The four-image composition is not a new publication requirement, and the optional audience block is not a new blocker.
- **FR-084** *(Clarifies 007 AM-04)*: At least one real, approved screenshot with accurate alternative text remains required for publication. Zero-screenshot production is not publishable.
- **FR-085** *(Clarifies 003 FR-014, FR-114; 007 FR-028)*: Missing optional content MUST be omitted in production, not replaced by provisional copy or an empty container.
- **FR-086** *(Clarifies 007 FR-068–FR-072)*: Production must contain only approved, evidence-backed content and real approved assets. Preview content must never be imported by production modules or included in the production build.
- **FR-087** *(Extends compatibility)*: Existing `GallerySequence`, `TechnicalKind`, and `ProjectLink` consumers MUST continue to compile and behave predictably. Any new field or separation must be optional or have a safe fallback.
- **FR-088** *(Clarifies 003 FR-106)*: Walday and Walplay content MUST remain independently authored and approved. No feature, screenshot, technology, architecture node, process stage, link, or claim may be copied from one product to the other by assumption.

### 5.15. Testing and quality

- **FR-089** *(Extends 007 FR-111–FR-123)*: Automated tests MUST cover the refined introduction blocks, optional audience omission, Overview composition, single-gallery composition with four and fewer screenshots, absence of the duplicate carousel, lightbox navigation, visible position, icon accessible names, Left/Right Arrow, Escape, boundaries, focus containment/return, and failed-image framework.
- **FR-090** *(Extends 007 FR-114–FR-117)*: Automated tests MUST cover Features & Capabilities title and adaptive layout, Technology/Architecture blocks, Challenge suppression, architecture diagram presence and text alternative, process order, descriptive link labels, hidden unavailable links, and sibling labels.
- **FR-091** *(Extends 007 FR-118–FR-119)*: Tests MUST cover English/Spanish labels and controls, preview/production separation, preview illustrative rows, real-content gating, no horizontal overflow at supported widths, and prerender/metadata invariance.
- **FR-092** *(Clarifies 007 FR-120–FR-121)*: The canonical quality gates (`lint`, `format:check`, `typecheck`, `test`, `build`) MUST pass with zero warnings, no unexpected console output, and no unhandled rejections. Existing coverage thresholds MUST NOT be lowered.
- **FR-093** *(Clarifies 007 FR-123)*: Visual validation evidence MUST be captured from the running implementation at the supported widths. Design references, mockups, and fabricated captures MUST NOT be presented as implemented evidence.
- **FR-094** *(Extends 003 FR-113)*: The refinement MUST include manual keyboard, focus, touch, reduced-motion, 200% zoom, and responsive verification in addition to automated accessibility checks.

## 6. Key Entities

- **Product Detail Page**: One of the two Walfolio pages. Retains its route, shared foundation, ordered regions, metadata, publication state, and locale.
- **Introduction Content**: The product-specific main description, challenge, optional audience, and optional introduction media. The audience remains optional for publication.
- **Editorial Description**: An optional longer product description distinct from the existing short summary. It is approval-gated and does not become a new publication minimum.
- **Screenshot Item**: One approved or preview image with role, source, alternative text, optional caption, dimensions/aspect ratio, loading behavior, redaction confirmation, and approval state.
- **Gallery View**: The resolved collection of a primary screenshot, secondary screenshots, and optional future sequences. For the two pages in this specification, sequences are not rendered.
- **Architecture Diagram**: An optional, product-specific, approval-gated representation of actual architecture nodes and relationships, with a concise explanation and accessible text alternative.
- **Capability Claim**: A capability with a truthful implemented, in-progress, or planned state, approval, and evidence. Planned and in-progress states are optional, not required for a complete layout.
- **Technical Record**: A technology or architecture record. Stack technologies may carry an optional localized category label. Existing challenge records remain in the data model but are not rendered in Technical Implementation on these pages.
- **Process Stage**: An ordered, evidence-backed title and description representing the product's actual development process.
- **Project Link**: A source-code, live-demo, or other approved destination with a kind, descriptive display label, approval, valid destination, and verification.
- **Preview Content Record**: Clearly marked provisional content and assets used only in Development Review Mode. It carries no approval state and is never published.
- **Publication State**: Whether a page may be published, linked, and indexed under Specs 003 and 007. Spec 008 does not change this state model.

## 7. Data Model and Contract Changes

This section defines the smallest compatible model changes. It does not prescribe code structure.

### 7.1. Optional editorial description

Add an optional field to the authored product content:

| Field | Type | Rules |
| --- | --- | --- |
| `editorialDescription` | `LocalizedCopy \| null` | Optional. Render only when approved with a non-null key. When absent, use the existing approved short summary as the main description. Never a publication blocker. |

- The existing `ProductIdentity.summaryKey` remains unchanged.
- The resolved page view may expose `editorialDescription: string \| null` or reuse the existing `description` field with a documented fallback.
- Preview may supply provisional editorial copy; production may not.
- Existing consumers that do not read the field remain valid.

### 7.2. Optional architecture diagram

Add an optional, approval-gated diagram record to product content. The smallest suitable model is:

```text
ArchitectureDiagram
├── id: string
├── titleKey: TranslationKey
├── descriptionKey: TranslationKey
├── nodes: readonly ArchitectureNode[]
├── edges: readonly ArchitectureEdge[]
├── evidenceId: string | null
└── approval: Approval

ArchitectureNode
├── id: string
├── labelKey: TranslationKey
└── descriptionKey: TranslationKey | null

ArchitectureEdge
├── from: string
├── to: string
└── labelKey: TranslationKey | null
```

Rules:

- The diagram is optional. When absent, the Architecture narrative may still render if approved; otherwise the block or section is omitted.
- Every node and edge must resolve to approved content and evidence before production rendering.
- The diagram must not encode private endpoints, secrets, internal hostnames, or invented services.
- The resolved view may expose a typed diagram view with accessible labels; no diagram library is added.
- The exact node/edge vocabulary is product-specific; the two products are not required to have identical diagrams.
- Existing technical records remain valid; this is an additive model.

### 7.3. Project link display label

The current model uses `kind` for the link type and `labelKey` as the visible label. Add a backward-compatible descriptive label:

| Field | Type | Rules |
| --- | --- | --- |
| `displayLabelKey` | `TranslationKey \| null` | Optional descriptive destination label. When present, it is the visible link label. When absent, existing `labelKey` behavior is preserved. |

- `kind` continues to drive the visible kind tag and independent gating. Source Code and Live Demo are the intended visible kinds for these pages; docs/other remain backward-compatible data kinds.
- Existing content and fixtures without `displayLabelKey` remain valid.
- New Walday/Walplay content should supply a descriptive label such as "Walday source repository" or "Walday live demo" only when the owner approves the real destination.
- No URL may be displayed as the primary label.
- Preview example rows may use representative display labels but must remain non-interactive and marked.

### 7.4. Optional technology categories

The existing technical record identifies a technology with `kind: 'stack'` but does not group it. Add an optional category label:

| Field | Type | Rules |
| --- | --- | --- |
| `categoryKey` | `TranslationKey \| null` | Optional. Groups stack technologies under a visible category such as a runtime, platform, or tooling group. When absent, the existing ungrouped Technology list remains valid. |

- The field is optional and additive; existing technical records and fixtures remain valid.
- The category label is approval-gated and localized; no category may be invented to make the layout look complete.
- The resolved Technical view may expose category groups while preserving a flat fallback for content without categories.
- No new technology may be added solely to populate a category.

### 7.5. Gallery composition

- `GalleryView` retains `primary`, `secondary`, and `sequences`.
- For Walday and Walplay, the preview resolver and production content MUST supply no rendered sequence; the generic `GallerySequence` type and component remain unchanged for future use. Preview records may retain unused sequence data for compatibility, but it MUST NOT resolve into the page.
- The gallery composition is derived from the number of renderable unique screenshots:
  - `0`: region omitted in production.
  - `1`: primary-only composition.
  - `2–3`: adaptive composition without duplication.
  - `4+`: one primary plus three secondary screenshots in the preferred asymmetric composition. If more than four approved screenshots exist, the owner selects the four used in this composition or approves a future extension; additional screenshots must not create a second gallery, duplicate an image, or be fabricated.
- No new gallery type is required. The resolved view must expose the unique ordered image set needed by the lightbox.
- The existing image model already supports dimensions, aspect ratio, `srcSet`, `sizes`, loading, alt, caption, rights, redaction, and approval.

### 7.6. Technical challenge compatibility

- `TechnicalKind` retains `challenge` for backward compatibility and potential future use.
- For these two product pages, the resolved Technical view MUST exclude `challenge` groups from rendering.
- Existing challenge data remains valid. The introduction's "The Challenge" block uses the approved problem copy, not the technical challenge record, and the challenge MUST NOT be duplicated in Technical Implementation.
- No existing consumer should break; the filtering is a presentation/resolution rule.

### 7.7. Process stages

- The existing ordered `ProcessRecord[]` can represent stages without a schema change.
- The resolved process view MUST preserve source order as the stage sequence.
- A stage title and description are required for rendering; evidence and approval remain required in production.
- If an explicit stage number is later needed, it may be derived from the ordered list; no new mandatory field is required for this refinement.

### 7.8. Back link and sibling labels

- The back link remains a `LinkView`; the leading arrow is a presentational concern and does not require a new data field.
- Sibling labels require a localized template or composition that includes the sibling product name. No new route or data entity is required.
- The existing `sibling` view remains `LinkView | null`; production gating remains in the resolver.

### 7.9. Contracts affected

- `specs/007-wal-product-detail-pages/contracts/gallery-lightbox.md`: superseded for these two pages by the single-gallery and icon-control requirements; retained as the generic gallery contract for other consumers.
- `specs/007-wal-product-detail-pages/contracts/product-page-template.md`: region order and shared foundation remain; the visible Labels and section-specific composition are refined.
- `specs/007-wal-product-detail-pages/contracts/routes-and-preview.md`: unchanged.
- `specs/007-wal-product-detail-pages/contracts/preview-isolation-locale-metadata.md`: unchanged; preview isolation remains mandatory.
- Spec 003 contracts remain authoritative except where the amendment register states otherwise.

## 8. Backward Compatibility and Migration

- Additive fields are optional and default to existing behavior.
- No route, URL, prerender entry, metadata, or publication state migration is required.
- Existing approved content without `editorialDescription`, `architectureDiagram`, `displayLabelKey`, or a technology `categoryKey` remains valid.
- Existing `GallerySequence` support remains available; it is simply not supplied on these two pages.
- Existing `TechnicalKind` challenge data remains valid; it is filtered from the Technical presentation on these pages.
- Existing test fixtures and consumers should continue to compile. New tests should use the optional fields only where needed.
- No production content may be migrated from preview. Preview content remains a separate, non-approval record.
- If a future product needs a second gallery or a carousel, that decision requires its own approved requirement; it is not reintroduced by implication here.

## 9. Development Review Mode Versus Production

| Concern | Development Review Mode | Production |
| --- | --- | --- |
| Page composition | Every planned region renders, including refined introduction, gallery, technical diagram, process stages, and links. | Only approved regions render; missing regions are omitted. |
| Screenshots | May use clearly identified provisional assets and demonstrate the full four-image composition. | Only real, approved, rights-cleared, redacted screenshots; minimum one for publication. |
| Gallery count | One unified gallery; no duplicate sequence. | One unified gallery; no sequence on these pages; fewer than four adapts. |
| Lightbox controls | Same icon controls and behavior as production; preview labels may identify preview. | Icon controls with production labels; no preview markers. |
| Capabilities | May show marked provisional examples, including in-progress/planned, for layout review. | Only approved capabilities; In Progress/Planned only with genuine evidence/decision. |
| Technical | May show marked provisional technology and architecture examples plus a provisional diagram. | Only approved real technology and architecture; no Challenge block; no invented layers. |
| Process | May show marked provisional stages. | Only real, evidence-backed stages. |
| Links | Non-interactive illustrative rows, marked review-only, no destination. | Only real, approved, verified destinations; unavailable links hidden. |
| Sibling | Bidirectional between previews regardless of publication. | Only when the sibling is published. |
| Metadata | Pending, preview-labelled, `noindex`. | Spec 007 metadata rules; unpublished pages remain `noindex`. |
| Build isolation | Preview content/assets never enter production. | No preview imports, labels, assets, or mock content. |

## 10. Accessibility and Responsive Requirements

### 10.1. Accessibility outcomes

- One `main` landmark and one H1 containing the product name per page.
- Logical heading order: H1 for the product, H2 for sections, H3 for cards, stages, nodes, or repeated items as appropriate. Introduction block labels must not create skipped levels.
- The back-link arrow is decorative; the visible text supplies the accessible name.
- Gallery and lightbox controls are native interactive elements with meaningful accessible names in both locales.
- The visible position indicator is not the only position information for assistive technology; the current image and position are announced when they change.
- Focus is visibly indicated on the back link, gallery thumbnails, lightbox controls, diagram elements if interactive, project links, and sibling action.
- The lightbox contains focus, closes with Escape, returns focus to the triggering screenshot, and does not trap focus after closing.
- Left and Right Arrow operate only while the viewer is open and do not interfere with page scrolling when it is closed.
- Prev/next controls are disabled at the boundaries, not hidden; disabled controls remain understandable to assistive technology.
- The architecture diagram has a textual description or accessible equivalent that conveys its actual nodes and relationships; no meaning depends on color alone.
- Images have accurate alternative text; decorative icons are hidden from assistive technology.
- Touch interaction is supported through adequately sized controls and does not require hover.
- Reduced-motion preferences are respected; no content or navigation depends on animation.
- Automated accessibility checks cover both pages, both preview locales, the open lightbox, and the architecture diagram; manual keyboard and focus verification is recorded.
- No public WCAG conformance claim is made.

### 10.2. Responsive outcomes

- Usable at 375, 768, 1024, 1280, and 1440 px widths.
- The introduction remains readable and the main description remains prominent; supporting blocks stack without cramped cards.
- The gallery is asymmetric at desktop, adapts to a narrower composition at tablet and mobile, and preserves image aspect ratios.
- No horizontal scrolling, clipped content, overlapping controls, or unreadable cropping at any supported width.
- The lightbox remains usable when opened or resized at any supported width.
- Spanish text expansion does not break headings, controls, labels, or the position indicator.
- Content remains complete and usable at 200% text zoom.
- No fixed height truncates the introduction, gallery, diagram, process stages, or controls.

## 11. Localization Requirements

- All new visible strings MUST be externalized into the existing English and Spanish catalogs.
- Required new or changed labels include:
  - Back link: English "Back to Wal Ecosystem"; Spanish "Volver al ecosistema Wal".
  - Introduction blocks: "The Challenge" and "Who It's For", with natural Spanish equivalents.
  - Section heading: "Features & Capabilities", with a natural Spanish equivalent.
  - Gallery position: "Screenshot" + current/total, with a natural Spanish equivalent.
  - Gallery controls: previous, next, and close accessible names.
  - Technical blocks: Technology and Architecture.
  - Project link labels: Source Code and Live Demo.
  - Sibling actions: "Explore Walplay" and "Explore Walday", with natural Spanish equivalents.
  - Architecture diagram title, description, node labels, and relationship labels.
  - Process stage titles and descriptions.
- Product names, technologies, and proper nouns remain unchanged across locales.
- Spanish must read naturally rather than literally; machine translation and invented Spanish are prohibited in released content.
- Preview may use clearly marked provisional Spanish. Released Spanish requires owner approval.
- Fallback to English is a defect safeguard; it does not satisfy parity and must not render a raw key or empty string.
- English and Spanish must expose equivalent sections, claims, links, statuses, controls, and interactions.

## 12. Acceptance Criteria

### 12.1. Foundation and navigation

- **AC-001**: All four production URL pairs and all four preview URL pairs continue to render the correct page on direct visit and reload; no route behavior changes.
- **AC-002**: Both pages render through the existing shared page foundation; no second design system, product-specific page implementation, or changed section order is introduced.
- **AC-003**: Each page preserves the "Back to Wal Ecosystem" link, adds a leading left-arrow icon, keeps the text visible, and uses "Volver al ecosistema Wal" in Spanish.
- **AC-004**: The back-link arrow is hidden from assistive technology, the link has a meaningful accessible name, visible focus, and the documented minimum target.
- **AC-005**: The Home Page, Wal Ecosystem cards, Walfolio case study, routes, URL pairs, prerender entries, and metadata strategy are unchanged.

### 12.2. Introduction and Overview

- **AC-006**: The introduction renders three distinct blocks when all content is approved: main description, The Challenge, and Who It's For; the main description is visually the most prominent.
- **AC-007**: The introduction uses the same structural pattern for both products while preserving distinct product content.
- **AC-008**: Who It's For is omitted, without an empty heading or gap, when no approved audience exists; its absence does not block publication.
- **AC-009**: The Challenge content is not repeated in Technical Implementation.
- **AC-010**: The Overview preserves its existing background treatment, heading treatment, and single-paragraph composition; its copy explains what the product does and how it works without repeating the introduction.
- **AC-011**: The Overview is omitted entirely when no approved overview copy exists.

### 12.3. Gallery and lightbox

- **AC-012**: With four screenshots available, each page renders one primary screenshot and three smaller screenshots in one unified asymmetric composition; no second gallery or duplicate carousel renders.
- **AC-013**: With fewer than four screenshots, the gallery adapts without duplicating, fabricating, substituting, or reusing an image; with one screenshot it renders primary-only; with zero in production the region is omitted. With more than four approved screenshots, the owner-selected four are presented, or a future extension is required; no second gallery or duplicate image appears.
- **AC-014**: Four screenshots are not required for publication; the existing one-real-approved-screenshot minimum remains and no publication gate is weakened.
- **AC-015**: Selecting any gallery screenshot opens the lightbox at that screenshot; the viewer exposes every available screenshot in the unified gallery.
- **AC-016**: The lightbox displays a visible "Screenshot n / total" indicator, localized, and updates it on navigation.
- **AC-017**: Previous, next, and close are icon-only visual controls using chevron-left, chevron-right, and x; each has an accessible label in English and Spanish and no visible text.
- **AC-018**: Left Arrow navigates previous, Right Arrow navigates next, and Escape closes the viewer; the keys work only while open and do not hijack page scrolling when closed.
- **AC-019**: Previous disables at the first screenshot, next disables at the last, and navigation never wraps circularly.
- **AC-020**: Closing the viewer by any supported method returns focus to the exact screenshot that opened it and returns the page to the previous gallery composition.
- **AC-021**: The viewer contains focus while open, every control has a visible focus indicator, and controls meet the documented minimum target area.
- **AC-022**: The gallery and viewer support touch, reduced motion, responsive resizing, 200% zoom, accurate alt text, and redacted production screenshots; a failed image preserves its frame without a fabricated substitute. The viewer never exceeds the viewport height, keeps a small equal gap above and below, never scrolls internally, scales the active image to fit with its media radius, and overlays previous/next on the image area without reducing image width.

### 12.4. Features, Technical, and Process

- **AC-023**: The section heading is "Features & Capabilities" in English and its approved natural Spanish equivalent.
- **AC-024**: Implemented capabilities render by default with a title, short description, and optional discreet status; no minimum card count or fixed three-card layout is required; the layout adapts to the actual count.
- **AC-025**: In Progress appears only for genuinely started work, Planned only for a real decision to develop, both are optional, and no artificial roadmap or invented capability appears.
- **AC-026**: Technical Implementation preserves its title and renders Technology and Architecture as the two principal blocks.
- **AC-027**: Technology lists only genuinely used technologies, grouped by category; Architecture provides a real explanation and a React/CSS diagram that adapts per product.
- **AC-028**: No Challenge block renders in Technical Implementation; existing challenge data/contracts remain compatible and are not duplicated.
- **AC-029**: The architecture diagram is responsive, accessible, has a text equivalent, and contains no invented layers, services, microservices, integrations, secrets, or private endpoints.
- **AC-030**: The process section presents real development stages in a clear editorial order, with no invented ceremonies, metrics, methodology, or activities; it is omitted if no meaningful evidence exists.

### 12.5. Links, sibling navigation, and preview/production

- **AC-031**: Production renders only real, approved, verified Source Code or Live Demo destinations with descriptive labels; unavailable links are hidden with no disabled control, fake URL, or substitute.
- **AC-032**: Preview may show clearly identified, non-interactive illustrative link rows with no destination; they are visibly marked and never appear functional or real.
- **AC-033**: Source Code and Live Demo remain independently enableable; one does not enable the other.
- **AC-034**: Walday renders "Explore Walplay" and Walplay renders "Explore Walday" with natural Spanish equivalents, keyboard operability, and meaningful accessible names.
- **AC-035**: Production exposes sibling navigation only when the sibling is published; preview allows bidirectional navigation between previews regardless of publication.
- **AC-036**: Development Review Mode renders every planned region in both languages using clearly marked provisional content, including a complete four-image gallery and provisional diagram/process/link examples.
- **AC-037**: The Walday and Walplay previews use distinct provisional content, diagrams, and gallery images; neither is a generic copy of the other.
- **AC-038**: Production contains no preview copy, preview assets, review markers, provisional status, mock diagram, or example link; production modules do not import preview modules.
- **AC-039**: A missing approved value fails closed in production by omitting the item or region, never by rendering a visible mock.

### 12.6. Accessibility, responsive, i18n, metadata, and quality

- **AC-040**: Each page has one `main`, one H1, logical heading levels, and a document language matching the active locale.
- **AC-041**: All interactions are keyboard operable with visible focus, meaningful names, no keyboard trap, and adequate target areas.
- **AC-042**: The page is usable at 375, 768, 1024, 1280, and 1440 px and at 200% text zoom with no horizontal scrolling, clipped content, overlap, or fixed-height truncation.
- **AC-043**: Every new visible string, control label, image description, diagram label, process label, link label, and sibling label exists in English and Spanish; no raw keys or empty strings render.
- **AC-044**: Released Spanish reads naturally and is owner-approved; preview Spanish is clearly provisional; fallback to English remains only a defect safeguard.
- **AC-045**: Routes, URL pairs, prerender behavior, canonical, `hreflang`, and metadata strategy are unchanged; unpublished pages remain `noindex` and unlinked.
- **AC-046**: Preview metadata remains pending, preview-labelled, and `noindex`, with no production canonical or `hreflang`.
- **AC-047**: Automated accessibility checks cover both pages, both preview locales, the open lightbox, and the diagram with no serious or critical violations; manual keyboard, focus, touch, reduced-motion, and zoom verification is recorded.
- **AC-048**: Visual validation evidence is captured from the running implementation at all supported widths; no design reference, mockup, or fabricated capture is presented as evidence.
- **AC-049**: `lint`, `format:check`, `typecheck`, `test`, and `build` pass with zero warnings, no unexpected console output, and no unhandled rejections; coverage thresholds are unchanged.
- **AC-050**: Existing tests and consumers continue to pass; new tests cover the refined introduction, Overview, single gallery, four and fewer screenshots, lightbox controls/keyboard/focus, Features label and adaptation, Technical blocks and diagram, process stages, descriptive links, and sibling labels.

## 13. Success Criteria

### 13.1. Measurable outcomes

- **SC-001**: 100% of planned refined regions render in Development Review Mode for both products in both languages.
- **SC-002**: With four available screenshots, each preview renders exactly one gallery containing four unique screenshots and zero duplicate carousel instances.
- **SC-003**: With fewer than four screenshots, each page renders zero duplicated or fabricated images and adapts without an empty image slot.
- **SC-004**: A keyboard-only reviewer can open any screenshot, navigate to both boundaries, and close the viewer with a 100% completion rate; focus returns to the trigger every time.
- **SC-005**: 100% of gallery controls have meaningful accessible names in both locales and meet the documented target size; zero controls rely on visible text alone.
- **SC-006**: 100% of pages show zero horizontal-overflow defects at 375, 768, 1024, 1280, and 1440 px.
- **SC-007**: 100% of refined labels, controls, diagram labels, process stages, and link labels exist in English and Spanish; zero raw translation keys or empty strings appear.
- **SC-008**: 0 preview strings, preview assets, review markers, provisional statuses, mock diagrams, or example links appear in production.
- **SC-009**: 0 publication gates are weakened; the one-real-approved-screenshot minimum and all existing content/status/metadata/base-URL gates remain.
- **SC-010**: A reviewer can complete the preview journey Home or direct preview → Walday → Walplay → back in both languages with a 100% completion rate using pointer or keyboard.
- **SC-011**: 100% of published claims, technologies, architecture nodes, process stages, and links are approved and evidence-backed; 0 invented claims or roadmap items appear.
- **SC-012**: All canonical quality gates pass with zero warnings and zero unexpected runtime output.
- **SC-013**: Visual evidence exists for both products and both locales at all supported widths, including the open lightbox and architecture diagram.
- **SC-014**: The refinement introduces no new runtime dependency and no change to routes, URL pairs, prerender behavior, or metadata strategy.

## 14. Traceability to Specs 003 and 007

### 14.1. Requirement traceability

| Spec 008 requirement group | Spec 003 basis | Spec 007 basis / amendment |
| --- | --- | --- |
| FR-001–FR-005 (foundation/navigation) | FR-001–FR-010, FR-057–FR-065 | FR-001–FR-010, FR-050–FR-057; AM-05 |
| FR-006–FR-012 (introduction) | FR-015–FR-020 | FR-013; AM-02 |
| FR-013–FR-015 (Overview) | FR-027–FR-028 | FR-014 |
| FR-016–FR-030 (gallery/lightbox) | FR-034–FR-035, FR-066–FR-073 | FR-029–FR-041, FR-084–FR-089; AM-01, AM-04 |
| FR-031–FR-037 (Features & Capabilities) | FR-029–FR-037 | FR-014, FR-022; AM-02 |
| FR-038–FR-045 (Technical) | FR-038–FR-043 | FR-012, FR-023 |
| FR-046–FR-049 (process) | FR-044–FR-048 | FR-024 |
| FR-050–FR-055 (project links) | FR-049–FR-056 | FR-042–FR-049; AM-04 |
| FR-056–FR-059 (sibling) | FR-060–FR-061 | FR-009, FR-053; AM-05 |
| FR-060–FR-065 (preview/production) | FR-014, FR-114 | FR-058–FR-072; AM-03 |
| FR-066–FR-073 (accessibility/responsive) | FR-074–FR-087 | FR-080–FR-098 |
| FR-074–FR-079 (i18n) | FR-097–FR-104 | FR-073–FR-079 |
| FR-080–FR-082 (metadata/SEO) | FR-088–FR-096 | FR-099–FR-105 |
| FR-083–FR-088 (publication/compatibility) | FR-105–FR-115 | FR-027, FR-068–FR-072; AM-04 |
| FR-089–FR-094 (testing/quality) | FR-108–FR-113 | FR-111–FR-123 |

### 14.2. Audit finding resolution

| Finding | Resolution in Spec 008 | Type |
| --- | --- | --- |
| **C-01** Four screenshots versus adaptive gallery | Four defines the preferred composition only. Fewer screenshots adapt without duplication; AM-04's one-real-approved-screenshot minimum remains. | Clarification |
| **C-02** Single gallery versus optional carousel | Remove the duplicate sequence/carousel from Walday and Walplay. Preserve generic `GallerySequence` for future use. | Amendment to 007 FR-031/FR-041 for these pages |
| **C-03** Preview placeholders versus real production | Preview may use clearly marked provisional content to demonstrate every planned section; production renders only approved, real content and fails closed. | Clarification of 007 AM-03 |
| **C-04** Preview example links versus no fictitious links | Preview may show non-interactive, clearly marked illustrative rows with no destination; production hides all unavailable links. | Clarification of 007 FR-044/FR-059 |
| **C-05** Who It's For mandatory versus optional audience | Audience remains optional; render only when verified and approved; its absence is not a publication blocker. | Clarification of 003 FR-020 |
| **C-06** Bidirectional sibling navigation versus publication gating | Preview is bidirectional regardless of publication; production links only to a published sibling. | Clarification |
| **C-07** Lucide availability and dependency conflict | Use inline SVG with Lucide-style iconography. Do not add `lucide-react` or any icon dependency. | Clarification/constraint |
| **C-08** Two technical blocks versus Challenge block | Retain the challenge data type/contract for compatibility but do not render Challenge in Technical Implementation. The challenge belongs in the introduction. | Amendment to rendering rule |
| **C-09** Implemented default versus planned/in-progress states | Implemented capabilities are the default content. In Progress and Planned are optional and appear only with genuine development or decision evidence. Preview examples are marked provisional. | Clarification |
| **C-10** Longer main description and richer Overview | Add an optional editorial description with fallback to the approved short summary; keep Overview as a concise paragraph with unchanged composition. No new publication blocker. | Extension and clarification |
| **C-11** No real product documentation | The specification does not invent content. Real copy, screenshots, architecture, process, links, status, metadata, and base URL remain owner-supplied content dependencies. | Content dependency; unresolved as product input |
| **C-12** No recorded visual evidence or 007 release record | Spec 008 does not claim prior validation. It requires new visual evidence, and 007's missing evidence remains a traceability gap rather than being retroactively asserted. | Process clarification; evidence action remains pending |
| **C-13** Technical block stacking versus the approved two-block composition | Technology and Architecture render as two balanced columns on tablet/desktop and stack with Technology first on mobile. Technology uses a restrained categorized list; Architecture uses a dependency-layered flow whose connectors represent real edges only. | Presentation clarification (AM-16) |
| **C-14** Request to diagram the products' actual architecture versus missing product source | The repository contains no Walday or Walplay application source or approved architecture records. The diagram content therefore cannot be verified or finalized here; preview remains provisional and production is omitted. Owner-supplied source or approved architecture evidence is required. | Content dependency; unresolved as product input |
| **C-15** Viewer scroll and image width | Size the viewer to the dynamic viewport height minus a small equal gap above and below, never scroll it internally, scale the active image with `object-fit: contain` and the media radius, and overlay previous/next on the image area so image width is preserved. | Presentation clarification (AM-17) |

## 15. Dependencies and Implementation Constraints

- **No new runtime dependency**: inline SVG with Lucide-style geometry for the back arrow, chevrons, and close icon. The existing React, TypeScript, Vite, Tailwind, and token system are sufficient.
- **No diagram library**: the architecture diagram uses React and CSS/HTML with existing tokens and accessible text.
- **No gallery or carousel library**: the existing gallery/lightbox primitives remain the foundation.
- **No route, URL, prerender, metadata, or Home changes**: Spec 007 behavior remains.
- **No change to `ProductPage` composition architecture**: refine section components and resolved views within the existing foundation.
- **No production content invention**: real product evidence remains an owner dependency.
- **Preview isolation remains mandatory**: preview content and assets must not enter production.
- **Design authority**: `docs/design/design-system.md` remains the token source; `docs/design/implementation-decisions.md` §7 and `component-inventory.md` §11 may require owner-approved documentation updates for the refined Proposed composition. This specification does not authorize those edits.
- **Visual validation**: real captures from the running implementation at 375, 768, 1024, 1280, and 1440 px, plus lightbox and diagram states.
- **Existing quality gates**: Vitest, React Testing Library, axe-core, ESLint, Prettier, TypeScript, and the canonical build scripts remain authoritative.

## 16. Assumptions

- **A-001**: The existing product detail pages, shared chrome, tokens, i18n plumbing, preview isolation, and publication model remain the foundation.
- **A-002**: Both products remain unpublished and `noindex` until the owner approves their content, assets, status, links, metadata, base URL, and publication state.
- **A-003**: No approved real production copy, screenshots, architecture records, process evidence, or destinations exist in the repository at specification time.
- **A-004**: Preview may use representative provisional assets and copy under the existing Spec 007 authorization; these are not final translations or production claims.
- **A-005**: Four screenshots are available for each product in the intended full preview composition; production may have fewer until the owner approves more.
- **A-006**: The existing `GallerySequence` and challenge data types remain in use by consumers or fixtures even though they are not rendered on these pages.
- **A-007**: The optional audience and editorial-description content will not be treated as publication blockers; existing Spec 003/007 minimums remain.
- **A-008**: The exact production Spanish wording for new structural labels other than the back link will be owner-approved before release; preview may use provisional Spanish.
- **A-009**: The existing base URL, canonical, `hreflang`, and share metadata gates remain unchanged; no placeholder domain or metadata is introduced.
- **A-010**: The visual refinement remains a Proposed Walfolio adaptation, not a Verified reference design.
- **A-011**: No Walday or Walplay application source, module inventory, dependency manifest, or approved architecture record exists in this repository. Therefore architecture diagrams cannot be verified against implementation here; preview diagrams are review-only and production remains omitted until the owner supplies source or approved architecture evidence. This confirms Spec 003 A-002 and Section 17 item 3 for implementation work.

## 17. Unresolved Decisions

The following are not unresolved **specification** choices that block this document. They are product/content or evidence dependencies that remain open and must not be invented:

1. **Real production content**: approved main description, editorial description, challenge, audience, capabilities, technology, architecture facts, process stages, links, status, metadata, and base URL for each product.
2. **Real screenshots**: approved captures, rights, descriptions, captions, redaction confirmation, and the number available per product. The preferred four-image composition does not create a new minimum.
3. **Architecture diagram facts**: the actual nodes, relationships, labels, and approved evidence for each product. The model is defined; the content is not. No product application source exists in this repository (A-011), so the diagrams cannot be verified here and remain review-only preview examples.
4. **Production Spanish copy**: natural, owner-approved Spanish for new structural labels and all product content. The back-link Spanish label is explicitly approved in this specification; other labels remain subject to the existing approval process.
5. **Visual evidence baseline**: Spec 007 has no recorded release evidence; Spec 008 requires new captures and manual verification rather than claiming the earlier validation occurred.
6. **Status and publication**: neither product's availability state, publication status, or external destinations are assigned by this specification.

If any of these remain unavailable at implementation time, the affected production region must be omitted and the product must remain unpublished. Preview may continue to demonstrate the intended composition with clearly marked provisional material.
