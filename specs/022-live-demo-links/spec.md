# Feature Specification: Public Live Demo Links and Availability Status

**Feature Branch**: `feat/022-live-demo-links`

**Created**: 2026-12-15

**Status**: Draft

**Input**: User description: "Publish the public live demo links for Walday and Walplay and update both products' availability status to Available. Walplay: https://walplay.waldir04.workers.dev/ ; Walday: https://walday.waldir04.workers.dev/ . These URLs are the owner-approved definitive live demo destinations until further notice and were verified as publicly accessible and functional on 2026-12-15. Both applications support English and Spanish through a single URL per product; the language is selected inside the application configuration. Walfolio must use the exact same URL in both locales, must not append locale parameters or localized paths, and must not claim to control the external application's language. The owner explicitly approves changing both products from 'Functional prototype' / 'Prototipo funcional' to 'Available' / 'Disponible'. D-012 defines Available as having a publicly accessible version; this does not claim feature completeness, production readiness, or that planned capabilities are implemented."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - See accurate availability status for both products (Priority: P1)

A visitor browsing the Home page or either product detail page, in English or Spanish, sees the same accurate availability status for Walplay and Walday: **Available** in English and **Disponible** in Spanish. No surface still describes either product as a functional prototype.

**Why this priority**: Availability status is the primary trust signal and is already part of the approved three-state vocabulary. It must be accurate and consistent everywhere it appears before the new demo destination is promoted.

**Independent Test**: Visit the Home page and each product detail page in both locales and confirm the status label reads Available / Disponible for both products, with no Functional prototype / Prototipo funcional wording for either product.

**Acceptance Scenarios**:

1. **Given** the Home page in English, **When** the visitor views the Walplay and Walday ecosystem cards, **Then** both cards show the status **Available**.
2. **Given** the Home page in Spanish, **When** the visitor views the Walplay and Walday ecosystem cards, **Then** both cards show the status **Disponible**.
3. **Given** either product detail page in English or Spanish, **When** the visitor views the product status, **Then** the same status shown on the Home card for that product and locale appears, and sibling product navigation uses the same status wording.
4. **Given** all product-status surfaces in both locales, **When** the product content is inspected, **Then** no status presentation for Walday or Walplay reads Functional prototype or Prototipo funcional.

---

### User Story 2 - Open the live demo of each product from its detail page (Priority: P2)

A visitor on the Walplay or Walday detail page, in English or Spanish, sees a Live Demo project link card alongside the existing GitHub source card. Activating the Live Demo card opens the owner-approved public deployment in a new browser context using the exact approved destination for that product in both languages.

**Why this priority**: The live demos are the primary proof of each product's availability, but they must appear only where the product is presented in detail and must not replace or disturb the existing source link.

**Independent Test**: On each product detail page in both locales, confirm exactly two project link cards appear in the order GitHub then Live Demo, each with the correct localized label, description, accessible name, external destination, and new-context behavior.

**Acceptance Scenarios**:

1. **Given** the Walplay detail page in English, **When** the project links section is viewed, **Then** it shows the GitHub card followed by a **Live Demo** card labeled "Explore the deployed application." whose destination is exactly `https://walplay.waldir04.workers.dev/`.
2. **Given** the Walplay detail page in Spanish, **When** the project links section is viewed, **Then** the Live Demo card is labeled **Demo en vivo** with the description "Explora la aplicación desplegada." and uses the exact same destination `https://walplay.waldir04.workers.dev/`.
3. **Given** the Walday detail page in English or Spanish, **When** the project links section is viewed, **Then** the Live Demo card uses the localized label and description above and the exact destination `https://walday.waldir04.workers.dev/` in both languages.
4. **Given** a Live Demo card on any product detail page, **When** the visitor activates it by keyboard or pointer, **Then** the link has an accessible name that includes the card label, the product name, and the localized opens-in-a-new-tab announcement, its visible description is programmatically associated with the link, and it opens externally in a new browser context with safe opener isolation.
5. **Given** either product detail page, **When** the project links are inspected, **Then** exactly two approved project link cards are present, the existing GitHub card and its verification details are unchanged, and no placeholder, disabled, coming-soon, fabricated, or dead demo link is shown.
6. **Given** the Home cards, footer, and all other pages, **When** their content is inspected, **Then** no Live Demo project link card is rendered outside the product detail pages.

---

### User Story 3 - Find accurate governance and content records for the approval (Priority: P3)

A maintainer or reviewer can confirm that the owner approved the definitive demo URLs, the shared URL for both languages, and the move to Available status, and can read the updated product content documents without finding stale statements that the demos are pending or that the products must be presented as unpublished functional prototypes.

**Why this priority**: Durable approval records and approved content documents keep future changes honest and prevent the status, links, and narrative from drifting. They follow the public-facing change.

**Independent Test**: Read the new decision record and the three product content documents and verify the URLs, verification date, language behavior, status change, and removal of pending-demo and functional-prototype presentation guidance, while planned capabilities remain clearly distinguished from implemented ones.

**Acceptance Scenarios**:

1. **Given** the decision records, **When** the new availability and live demo decision is read, **Then** it records the owner approval for both products, both definitive URLs, the 2026-12-15 verification date, the same-URL-for-both-languages rule, and the move of both products to Available, and it supersedes the relevant clauses of D-018 while preserving D-012 as the governing three-state vocabulary.
2. **Given** the Walday and Walplay content documents, **When** their live demo, project link, approval status, and guidance sections are read, **Then** they state the approved live demo destinations and verification date, no longer describe the demo as pending deployment, and no longer require presenting the products as unpublished functional prototypes.
3. **Given** the updated product content, **When** the narrative and capability sections are reviewed, **Then** the existing evolving-product narrative and the distinction between implemented and planned capabilities remain, with no claim of feature completeness or production launch readiness.

---

### Edge Cases

- The same product URL is opened from the English and Spanish detail pages; the destination must remain byte-identical with no locale parameter or localized path appended.
- Walday and Walplay use different destinations; neither product may show the other product's URL.
- Status wording must not drift between the Home card, the product detail page, and sibling navigation in either locale.
- Existing GitHub link labels, destinations, approval references, and verification dates must remain unaffected by adding the Live Demo link.
- If the new decision's supersession of D-018 clauses is ambiguous, the three-state vocabulary from D-012 remains authoritative and no new availability state may be introduced.
- The external applications select their own language internally; Walfolio must not promise or imply control of the external application's language.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The shared product record MUST be the single source of truth for each product's availability status, so the Home ecosystem cards, product detail pages, and sibling navigation render identical status wording for the same product and locale.
- **FR-002**: Walplay MUST display the status **Available** in English and **Disponible** in Spanish on every surface where its status appears.
- **FR-003**: Walday MUST display the status **Available** in English and **Disponible** in Spanish on every surface where its status appears.
- **FR-004**: No surface in any locale MUST still present Walplay or Walday with the **Functional prototype** / **Prototipo funcional** status.
- **FR-005**: The existing three-state availability vocabulary MUST be preserved; no new availability state may be introduced.
- **FR-006**: The visible product narrative copy MUST remain unchanged apart from the status label; the existing evolving-product/project descriptions MUST be preserved and no claim of feature completeness, production launch readiness, or implemented planned capabilities may be added.
- **FR-007**: Each product detail page MUST render exactly two approved project link cards in both locales, ordered GitHub followed by Live Demo.
- **FR-008**: The Walplay Live Demo card MUST target exactly `https://walplay.waldir04.workers.dev/` in both English and Spanish.
- **FR-009**: The Walday Live Demo card MUST target exactly `https://walday.waldir04.workers.dev/` in both English and Spanish.
- **FR-010**: The Live Demo card MUST use the approved labels and descriptions: English **Live Demo** / "Explore the deployed application."; Spanish **Demo en vivo** / "Explora la aplicación desplegada.".
- **FR-011**: The Live Demo card MUST reuse the existing Project Link Card pattern, layout, and styling; no new card pattern or visual redesign may be introduced.
- **FR-012**: The Live Demo card MUST preserve the existing external-link behavior: external destination, new browser context, safe opener isolation, accessible name including the card label, product name, and localized opens-in-a-new-tab announcement, and a visible description programmatically associated with the link.
- **FR-013**: The existing GitHub link card MUST remain unchanged, including its destination, label, approval reference, and verification date.
- **FR-014**: Both Live Demo link records MUST be recorded as approved with a non-empty destination, a last-verified date of 2026-12-15, and a consistent approval reference to the new decision or feature approval.
- **FR-015**: No placeholder, disabled, coming-soon, fabricated, or dead demo link may be rendered in any locale.
- **FR-016**: The Live Demo card MUST NOT appear on Home cards, in the footer, or anywhere outside the product detail pages.
- **FR-017**: A new architectural decision record MUST record the owner decision: the definitive live demo URLs, the 2026-12-15 verification, the same-URL-for-both-languages decision, and the move of both products to Available; it MUST supersede the relevant clauses of D-018 while keeping D-012's three-state vocabulary intact.
- **FR-018**: The approved content documents `docs/content/walday-content-v1.md`, `docs/content/walplay-content-es-v1.md`, and `docs/content/walplay-content-en-v1.md` MUST be updated so their live demo statements, project link status, publication/approval status tables, and guidance reflect the approved destinations, verification, and Available status, and no longer state that the demo is pending deployment or that the product must be presented as an unpublished functional prototype.
- **FR-019**: `docs/product-overview.md`, `docs/design/*`, and the constitution MUST NOT be modified by this feature.
- **FR-020**: Automated contract coverage MUST verify status consistency for both products in both locales, the two-card GitHub-then-Live-Demo structure, exact approved destinations, localized labels/descriptions/accessible names, keyboard/focus behavior, external new-context attributes, and absence of the Live Demo card on Home and footer.
- **FR-021**: All existing routing, prerender, metadata, SEO, accessibility, responsive, motion, gallery, and publication contracts MUST continue to pass; no SEO metadata, canonical URL, hreflang, sitemap, route, base URL, or prerender target changes are required.

### Key Entities

- **Product record**: Shared authoritative product information containing identity, display name, detail route, availability status for both locales, publication flag, and approval metadata.
- **Project link record**: An approved external project destination associated with a product, containing link type, destination, localized label and description, approval status and reference, and last-verified date.
- **Availability status**: One of the three owner-approved states (In development, Functional prototype, Available) with established English and Spanish labels.
- **Content approval record**: Durable documentation of an owner decision, including approved destinations, verification date, language-URL rule, status change, and supersession scope.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: On all product-status surfaces in both locales (Home ecosystem cards, both product detail pages, and sibling navigation), 100% of Walplay and Walday status labels read Available in English and Disponible in Spanish.
- **SC-002**: Zero status presentations of Functional prototype or Prototipo funcional remain for either product in any locale.
- **SC-003**: Each of the four product detail page/locale combinations displays exactly two project link cards, in the order GitHub then Live Demo, with zero placeholder or dead demo destinations.
- **SC-004**: The Live Demo destination is byte-identical to the approved product URL in both locales (the same exact URL for English and Spanish), and no locale parameter or localized path is added.
- **SC-005**: The Live Demo card is absent from the Home cards, footer, and every page other than the product detail pages in both locales.
- **SC-006**: All updated and existing automated contracts pass, including status consistency, link order and destinations, localized copy, accessible naming/description, keyboard/focus behavior, new-context attributes, routing, prerender, metadata, SEO, accessibility, responsive, motion, gallery, and publication checks.
- **SC-007**: The new decision record and the three updated content documents accurately state the approved URLs, the 2026-12-15 verification, the shared URL for both languages, and the Available status, with zero statements describing the demos as pending deployment or requiring unpublished functional-prototype presentation.
- **SC-008**: No visual or layout regressions occur at the supported widths, and no new design tokens, component patterns, or visual redesign are introduced.

## Assumptions

- The owner-provided URLs `https://walplay.waldir04.workers.dev/` and `https://walday.waldir04.workers.dev/` are the definitive live demo destinations until further notice and were verified publicly accessible and functional on 2026-12-15.
- Both external applications support English and Spanish internally through their own configuration, so the same URL is intentionally used for both Walfolio locales.
- The existing three-state availability vocabulary and Project Link Card component, labels, descriptions, layout, and styling are already approved and reusable.
- "Available" under D-012 means the product has a publicly accessible version and does not claim feature completeness, production readiness, or implementation of planned capabilities.
- The existing product narrative copy already frames both products as evolving products/projects and needs no rewriting beyond the status label.
- The shared product catalog is already the single source of truth for status and product links across surfaces.
- Minor naming inconsistencies in the request ("Walway" and "Walpay") refer to Walday and Walplay.
- No deployment, hosting, analytics, backend, CMS, dependency, production-launch, or SEO metadata changes are part of this feature; `docs/product-overview.md`, `docs/design/*`, and the constitution remain unmodified.
