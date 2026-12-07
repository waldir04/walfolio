# Feature Specification: Walplay Product Detail — Approved Content, Seven-Screenshot Gallery, and Updated Lightbox

**Feature Branch**: `feat/010-walplay-detail-content`

**Created**: 2026-12-07

**Status**: Approved — implementation complete; revised to v1.1 (see Revision History).

**Updated**: 2026-12-07 — v1.1 adds the Walplay Masonry secondary gallery and corrects the public feature-status model (no disabled-by-default public category; flag-controlled features are Implemented).

**Revision History**:

| Version | Date | Change |
| --- | --- | --- |
| 1.0 | 2026-12-07 | Initial approved specification: seven-screenshot gallery, width-fit/scroll/zoom lightbox, four visible status distinctions, five-component diagram. |
| 1.1 | 2026-12-07 | AM-25: Walplay's six secondary screenshots use a responsive Masonry composition; Walday stays on its unchanged grid. AM-26: public statuses are exactly Implemented, Planned, and Future Exploration; streaming availability, promotional trailers, and recommendations are Implemented and part of the intended release. |

**Input**: User description: "Update the existing Walplay product detail page in Walfolio using the approved Walplay English and Spanish content documents, a seven-screenshot locale-aware Product Experience gallery, an updated lightbox that supports long full-page screenshots through width-fit presentation, vertical scrolling, and zoom, accurate feature-status categories, verified technical documentation, a five-component editable architecture diagram, honest project links, and publication-readiness tracking, while reusing the existing shared product-detail architecture and preserving Walday."

## 1. Context and Scope

This is a content-and-presentation update to the existing Walplay product detail page. It is **not** a new page, a redesign of the shared product-detail experience, or a change to Walplay application functionality. The shared page foundation, section vocabulary, design tokens, routing, URL pairs, localization architecture, publication gates, responsive behavior, and shared gallery/lightbox components are already implemented and approved. They MUST be preserved except for the explicit, narrowly scoped deltas in Section 3.

The page is served from the existing paired routes `/products/walplay` and `/es/products/walplay` (with existing preview counterparts). The current implementation contains only pending Walplay records: all Walplay editorial copy, capabilities, technical records, process records, links, gallery screenshots, and the architecture diagram are unresolved, and the Spanish catalogue has no Walplay content. This feature supplies the approved editorial content, the seven captured screenshots that already exist in the repository, the required feature-status distinctions, and the required technical/architecture presentation.

The authoritative editorial sources are:

- `docs/content/walplay-content-en-v1.md` — canonical English editorial source.
- `docs/content/walplay-content-es-v1.md` — approved Spanish translation.

Both documents are read as the approved editorial baseline. The latest v1.0 revision already incorporates the seven-screenshot gallery, the seven approved filenames, the short `settings.png` page, and the updated lightbox behavior (width-fit, internal vertical scrolling, zoom, background scroll lock, and scroll restoration). The five-component diagram presentation and the revised public feature-status model (revision 1.1) are derived from and consistent with those documents. The v1.0 documents MUST NOT be modified, renamed, moved, or replaced during the Specify phase or as a side effect of this feature. Revision 1.1 was applied to this specification, plan, data model, contracts, and tasks only; the approved content documents remain unchanged (see Section 13).

**Section terminology.** “Ten content sections” refers to the ten numbered sections of the approved content documents. “Eight page regions” refers to the existing shared page composition that renders those ten content sections; The Challenge and Who It's For render inside the Product Introduction region. Both counts are canonical and MUST NOT be used interchangeably.

### 1.1 Existing repository facts that constrain this feature

- The shared product-detail page already renders, in order: introduction (H1, description, The Challenge, optional Who It's For), Overview, Product Experience gallery, Features & Capabilities, Technical Implementation (Technology and Architecture columns with an optional accessible diagram), Design and Development Process, Project Links, and a conditional sibling/ecosystem region.
- Walday's approved production content (Spec 009) is implemented and MUST remain functional and visually consistent.
- Walplay content is currently all pending: no approved copy, capabilities, technical records, process records, links, screenshots, or architecture diagram render for it.
- The production and preview catalog keeps Walplay `unpublished` and `noindex`; this feature does not change that.
- The gallery is one shared component used by both locales and both products. It uses locale-specific screenshot source maps (`srcByLocale`) with no cross-locale fallback.
- The lightbox is one shared native `<dialog>` component used by both products. It currently scales the complete image to fit the available width and height with no internal image scroll container and no zoom.
- The capability model currently supports `implemented`, `in-progress`, and `planned`, and the Features section groups by those states.
- The architecture diagram is an accessible HTML/CSS renderer driven by approved nodes and edges; it currently renders Walday's four-component diagram.
- The seven Walplay PNG files already exist under `public/projects/walplay/en/` and `public/projects/walplay/es/`.
- No Walplay application source code exists in this repository. Walplay's architecture and stack are described editorially; they cannot be verified against Walplay's codebase from this repository alone.

### 1.2 Specification strategy

**Create a new specification (Spec 010) instead of editing an approved specification.**

Justification:

- Specs 003, 007, and 008 are approved, merged specifications that govern the shared product-detail architecture. Editing them would rewrite approved history and blur traceability.
- Spec 009 is the Walday-specific production-content update. Extending it would mix Walday and Walplay scope and contradict its explicit Walday-only boundaries.
- No existing specification covers Walplay production content, Walplay's seven-screenshot set, or the updated lightbox decision.
- A new, narrowly scoped delta specification preserves all existing IDs, follows the same pattern used for Walday in Spec 009, and lets this feature state explicit amendments to the shared requirements without silently overriding them.

Spec 010 therefore **extends** Specs 003, 007, and 008 and is the Walplay counterpart to Spec 009.

## 2. Clarifications and Incorporated Decisions

The following decisions are incorporated from the approved brief. They are treated as owner decisions for this feature.

### Session 2026-12-07

- The Walplay gallery contains **seven** screenshots: `home.png` (primary) plus `browse.png`, `search.png`, `saved.png`, `settings.png`, `details.png`, and `details_trailer.png` as supporting images.
- The latest content documents classify six captures as full-page (`home.png`, `browse.png`, `search.png`, `saved.png`, `settings.png`, `details.png`) and only `details_trailer.png` as a viewport capture. `settings.png` is a short full-page capture measuring 1440 × 900 because the Settings page fits within one desktop viewport; it is not a long capture.
- The latest content documents approve the updated lightbox behavior: long full-page screenshots MUST remain legible at an initial width-based fit and MUST be vertically scrollable **inside** the lightbox; a zoom control and a return-to-fit control are required. No supersession of the content documents is needed for this decision.
- The lightbox zoom cycles through 100% (width-fit), 200%, and 300%; when the enlarged image exceeds the viewport it scrolls vertically and horizontally; zoom-in is disabled at 300%; return-to-fit restores 100%.
- Feature status uses four visible distinctions: **Implemented**, **Implemented in code but disabled by default**, **Planned**, and **Future Exploration**. *(Superseded by Revision 1.1 — three public distinctions; see below.)*
- The public architecture diagram contains exactly five components: Frontend React SPA, Local Storage, Backend Express API, TMDB, and YouTube promotional video integration.
- The public GitHub repository is `https://github.com/waldir04/walplay`. The Live Demo is pending and MUST NOT be shown as an active or placeholder link.
- The page continues to present Walplay as an evolving functional prototype, not a launched production product. Deployment, publication, and public availability claims remain pending.
- Q: Are the seven screenshot captions/alt text and the new status-group label approved sources, or may this feature author them? → A: This feature authors the localized captions, alt text, and new status-group label from the approved descriptions and decisions, subject to owner review before publication; the v1.0 content documents remain unchanged.
- Q: Should capability titles and descriptions follow the content document verbatim or FR-013's consolidated labels? → A: Use the approved content document's titles and descriptions verbatim; the three flag-disabled capabilities move out, leaving 9 implemented, 3 disabled-by-default, 2 planned, and 1 future-exploration capability. *(Superseded by Revision 1.1 — the three flag-controlled capabilities are Implemented, leaving 12 implemented, 2 planned, and 1 exploration; see below.)*
- Q: How should keyboard users scroll a long screenshot without conflicting with image navigation? → A: Left/Right Arrow navigates images; Up/Down Arrow, Page Up/Page Down, Home, and End scroll the focused image region; the scrollable region is keyboard-focusable.
- Q: When the visitor is zoomed and navigates to another image, is zoom reset or preserved? → A: Zoom is per-image; each newly displayed screenshot opens at the initial width-fit scale.
- Q: Do “ten sections” refer to ten content sections or ten visible page regions? → A: Ten content-document sections render within the existing eight page regions; The Challenge and Who It's For remain inside the Product Introduction region.

### Session 2026-12-07 — Revision 1.1

- The six Walplay secondary screenshots use a responsive Masonry composition driven by their natural aspect ratios. The primary `home.png` keeps its featured position. Walday's three supporting screenshots keep the existing grid composition and MUST NOT be converted to Masonry.
- Masonry is implemented with the existing stack and tokens, without a masonry library or new dependency. Columns adapt to the viewport (one on mobile, two on tablet, three on desktop), preserve the supporting-image DOM order and captions, reserve intrinsic dimensions, and do not crop, stretch, distort, or force uniform container heights.
- The public feature-status model has exactly three statuses: **Implemented**, **Planned**, and **Future Exploration**. The “Implemented in code but disabled by default” public category is removed.
- Streaming Availability, Promotional Trailers, and Discovery Recommendations are **Implemented** and are part of the intended product release. Their feature flags may remain disabled during development; every Implemented feature MUST be enabled and available in the production release once applicable release checks are satisfied.
- Applicable release checks include provider coverage and regional availability, third-party integration verification, terms of service, attribution requirements, legal and third-party content requirements, and any other production-readiness requirement. If an Implemented feature cannot be made available in the production release, the blocker MUST be reported explicitly rather than silently publishing it as available.
- User Accounts and Authentication and User Preferences remain **Planned**; Live TV remains **Future Exploration**. Neither is presented as currently available.
- The approved content documents are not modified by Revision 1.1. Their “Implemented” list already includes the three flag-controlled features; the only editorial inconsistency is the “Important product distinctions” statement that describes them as disabled by default. That document change is proposed separately and is not applied without owner approval.

## 3. Amendment Register to Specs 003, 007, and 008

These amendments are additive and Walplay-scoped unless stated. They do not renumber or replace Spec 007's AM-01–AM-05 or Spec 008's AM-06–AM-17.

| ID | Base requirement affected | Amendment introduced by Spec 010 | Scope |
| --- | --- | --- | --- |
| **AM-18** | 007 FR-029–FR-031, FR-041; 008 AM-08 | Walplay uses one unified gallery of seven screenshots: one primary (`home.png`) and six supporting. The existing asymmetric/adaptive composition and shared gallery component are preserved. *(Supporting-image composition amended by AM-25.)* | Walplay only |
| **AM-19** | 007 FR-025–FR-028, FR-032–FR-035, FR-084–FR-089; 008 AM-17; 009 FR-025–FR-026 | Walplay's lightbox initially fits the image to the available **width**, preserves aspect ratio, permits vertical scrolling inside the lightbox for long full-page images, displays short full-page and viewport-sized images completely when they fit, and provides zoom and return-to-fit controls. The background page remains scroll-locked and scroll position is restored on close. | Walplay only; Walday keeps its approved fit-to-viewport, no-internal-scroll behavior |
| **AM-20** | 003 FR-022; 007 FR-022; 008 AM-09 | Walplay distinguishes Implemented, Implemented in code but disabled by default, Planned, and Future Exploration. The capability model and localized labels gain the two additional distinctions additively. Walday's implemented/planned groups are unchanged. *(Superseded by AM-26.)* | Walplay only; model/label change is shared but additive |
| **AM-21** | 007 FR-012, FR-023; 008 AM-10, AM-16 | Walplay's architecture diagram uses five approved components (Frontend React SPA, Local Storage, Backend Express API, TMDB, YouTube promotional video integration) and the approved directed/reciprocal flows. The existing accessible diagram renderer is reused; Walday's four-node diagram is unchanged. | Walplay only |
| **AM-22** | 003 FR-019–FR-028; 007 FR-014; 009 FR-037 | Walplay's pending content records are replaced with the approved editorial content and the approved screenshot/link records. Catalog publication, product status assignment, metadata, and `noindex` state remain unchanged unless separately approved. | Walplay only |
| **AM-23** | 003 FR-042–FR-049; 007 FR-042–FR-049; 008 AM-12 | The Walplay Source Code link is approved at `https://github.com/waldir04/walplay`; the Live Demo record remains pending with no destination and is omitted from rendering. | Walplay only |
| **AM-24** | 007 FR-032–FR-035, FR-084–FR-089; 008 AM-17; 009 FR-025–FR-028 | The shared lightbox gains an opt-in presentation mode for width-fit scrolling and zoom. The default mode MUST preserve Walday's approved full-fit, no-internal-scroll behavior. No Walday regression is permitted. | Shared component; Walday behavior preserved |
| **AM-25** | 007 FR-029–FR-031, FR-041; 008 AM-08; 010 AM-18, FR-021–FR-031 | Walplay's six supporting screenshots use a responsive Masonry composition that preserves natural aspect ratios and the existing order/captions, while `home.png` stays the featured image. Walday's three supporting screenshots keep the existing grid composition. | Walplay only; shared gallery layout remains data-driven |
| **AM-26** | 003 FR-022; 007 FR-022; 008 AM-09; 010 AM-20, FR-012–FR-020 | The public capability model has exactly three statuses: Implemented, Planned, and Future Exploration. Streaming Availability, Promotional Trailers, and Discovery Recommendations are Implemented and part of the intended release; they are not shown in a disabled-by-default public category. Every Implemented feature is intended to be available in production once applicable release checks are satisfied. | Walplay public content; capability model simplified |

## 4. User Scenarios & Testing *(mandatory)*

### User Story 1 - Read the approved Walplay story in English (Priority: P1)

A visitor opens the Walplay detail page in English and reads the approved narrative: introduction and tagline, The Challenge, Who It's For, Overview, Product Experience, Features & Capabilities with accurate statuses, Technical Implementation, Design and Development Process, Project Links, and Explore Wal Ecosystem.

**Why this priority**: Supplying the approved English editorial content is the core outcome of this feature; the page currently renders no Walplay editorial content.

**Independent Test**: Open the English Walplay page and confirm every approved section from the English content document is present, in the established section order, with no pending/placeholder copy.

**Acceptance Scenarios**:

1. **Given** the English Walplay page, **When** it renders, **Then** all ten approved content sections are present within the eight existing page regions: Product Introduction, The Challenge, Who It's For, Overview, Product Experience, Features & Capabilities, Technical Implementation, Design and Development Process, Project Links, and Explore Wal Ecosystem.
2. **Given** the introduction, **When** it renders, **Then** it contains the approved heading, the approved subtitle (“Your personal companion for discovering what to watch.”), and the approved body copy.
3. **Given** the Features & Capabilities section, **When** it renders, **Then** the approved capabilities appear in the four required status groups and no planned or exploratory item is presented as available.
4. **Given** the Technical Implementation and process sections, **When** they render, **Then** they contain the approved architecture narrative and the four approved process stages.
5. **Given** production mode, **When** the page renders, **Then** no “content pending owner approval” placeholder appears for any Walplay section.

---

### User Story 2 - Read the same page in Spanish with full parity (Priority: P1)

A Spanish-speaking visitor views the Spanish Walplay page and reads a faithful, natural, complete translation with the same sections, scope, tone, and level of detail as English.

**Why this priority**: Walfolio requires full English/Spanish parity from the initial public release (D-010). Walplay's Spanish content is currently absent and falls back to English.

**Independent Test**: Open the Spanish Walplay page and compare it section by section against the English page; verify no section, item, claim, caption, label, or control is missing or added.

**Acceptance Scenarios**:

1. **Given** the active locale is Spanish, **When** the Walplay page renders, **Then** all visible editorial text, headings, the subtitle, feature titles/descriptions, status labels, technical copy, architecture labels/descriptions, process stages, link labels, gallery captions, alt text, and lightbox controls resolve to Spanish with no visible page string supplied by English fallback.
2. **Given** both locales, **When** their content is compared, **Then** the same ten content sections within the same eight page regions, the same capability counts per status group, the same five architecture components, the same process stages, and the same link set are present.
3. **Given** the Spanish page, **When** it renders, **Then** product names, brand names, technology names, and the repository URL remain correctly untranslated.
4. **Given** the language changes, **When** the page re-renders, **Then** the visible content and gallery switch without losing page structure.

---

### User Story 3 - Explore the seven locale-matched screenshots (Priority: P1)

A visitor browses the Product Experience gallery, sees the approved seven screenshots for the active language, opens any screenshot in the lightbox, and navigates between images.

**Why this priority**: The gallery is the primary visual evidence of the implemented product; showing the wrong-language or missing screenshots would misrepresent it.

**Independent Test**: In each locale, load the page, verify all seven images resolve from the correct locale directory in the approved order, open each in the lightbox, and navigate with pointer and keyboard.

**Acceptance Scenarios**:

1. **Given** English is active, **When** the gallery renders, **Then** all seven images resolve from `/projects/walplay/en/` with the exact filenames `home.png`, `browse.png`, `search.png`, `saved.png`, `settings.png`, `details.png`, and `details_trailer.png`.
2. **Given** Spanish is active, **When** the gallery renders, **Then** the same seven filenames resolve from `/projects/walplay/es/`.
3. **Given** the gallery, **When** it renders, **Then** `home.png` is the primary image and the other six are supporting images.
4. **Given** a screenshot control, **When** it is activated, **Then** the lightbox opens with the matching-locale source, localized alt text and caption, and an accurate position indicator.
5. **Given** a missing localized asset, **When** the gallery resolves, **Then** the missing image is omitted without cross-locale fallback or placeholder, and build/test validation fails naming the exact missing path.
6. **Given** screenshots with different heights and aspect ratios, **When** the gallery and lightbox render, **Then** no image is stretched, cropped, or distorted to force uniform dimensions.

---

### User Story 4 - Inspect long screenshots in the updated lightbox (Priority: P1)

A visitor opens a long full-page screenshot and can read it at a width-based scale, scroll vertically inside the lightbox, zoom in to inspect details, and return to the fitted view; a short full-page or viewport-sized screenshot is displayed completely when it fits.

**Why this priority**: Several Walplay screenshots are extremely tall (for example the Browse and Title Details captures). Forcing them to fit the entire viewport makes their content unreadable; the updated decision exists to preserve legibility.

**Independent Test**: Open each of the seven screenshots at 375, 768, 1024, 1280, and 1440 px widths; verify initial width-fit, internal vertical scrolling for long images, complete display for short full-page and viewport-sized images when they fit, zoom levels and return-to-fit, background scroll lock, scroll restoration, and keyboard operation.

**Acceptance Scenarios**:

1. **Given** a long full-page screenshot, **When** the lightbox opens, **Then** the image is centered, fitted to the available width, preserves its aspect ratio, and is not shrunk to the full viewport height in a way that makes it unreadable.
2. **Given** a long full-page screenshot at its initial scale, **When** the visitor scrolls vertically, **Then** the image scrolls inside the lightbox while the background page remains locked and does not scroll.
3. **Given** `details_trailer.png` or the short full-page `settings.png`, **When** the lightbox opens and the image fits the available viewport, **Then** the complete image is displayed with no unnecessary vertical scrolling.
4. **Given** the lightbox at 100% width-fit, **When** the visitor zooms in, **Then** the image enlarges to 200% and then 300% while preserving aspect ratio, scrolls vertically and horizontally when needed, remains navigable, and the zoom-in action is disabled at 300%.
5. **Given** a zoomed image, **When** the visitor activates return-to-fit, **Then** the image returns to 100% width-fit.
6. **Given** the lightbox is open, **When** it opens and closes, **Then** background scrolling is prevented while open and the previous page scroll position is restored on close.
7. **Given** a keyboard user, **When** they open the lightbox, navigate with Left/Right Arrow, read a long image with Up/Down Arrow, Page Up/Page Down, Home, and End, zoom, return to fit, and close it, **Then** every control is operable, the scrollable image region is focusable, the close action is accessible, focus returns to the trigger, and the position indicator is accurate.
8. **Given** a small viewport, **When** the lightbox renders, **Then** it remains usable and contained without exceeding the device viewport.
9. **Given** a zoomed image, **When** the visitor navigates to the previous or next image, **Then** the new image opens at the initial width-fit scale.

---

### User Story 5 - Understand feature status honestly (Priority: P2)

A visitor reads the Features & Capabilities section and can distinguish capabilities that are implemented and included in the intended product release, planned, or exploratory.

**Why this priority**: Presenting planned or exploratory capabilities as available would misrepresent the product, and exposing an internal development configuration as a public status would not describe what users receive.

**Independent Test**: Compare every capability and its group against the approved content document and this specification; verify the exact counts, that the three flag-controlled features are Implemented, and that planned/exploratory items are not presented as available.

**Acceptance Scenarios**:

1. **Given** the Features & Capabilities section, **When** it renders, **Then** the Implemented group contains exactly these twelve approved capabilities in approved order: Movie and TV Show Discovery, Category Browsing, Unified Search, Detailed Title Information, Streaming Availability, Guest Personal Collections, Promotional Trailers, Discovery Recommendations, Responsive Experience, Bilingual Experience, Accessibility Foundations, and Provider Attribution.
2. **Given** the Features & Capabilities section, **When** it renders, **Then** exactly three public status groups appear: Implemented, Planned, and Future Exploration. No public “disabled by default” group or label appears.
3. **Given** the Features & Capabilities section, **When** it renders, **Then** User Accounts/Authentication and User Preferences appear only under Planned and are not presented as available.
4. **Given** the Features & Capabilities section, **When** it renders, **Then** Live TV appears only under Future Exploration and is not presented as a committed capability.
5. **Given** the streaming availability, trailers, and recommendations items, **When** they are described, **Then** streaming availability is stated to depend on region and external provider data, trailers are stated to be promotional previews and not in-app playback, and recommendations are stated to be provider-popularity-based and not personalized while all three remain Implemented.
6. **Given** every Implemented feature, **When** the production release is prepared, **Then** it is intended to be enabled and available once applicable release checks are satisfied; any blocker preventing availability is reported explicitly.
7. **Given** the implementation, **When** this feature is delivered, **Then** no feature flag or Walplay application functionality is changed.

---

### User Story 6 - Trust the technical description and architecture (Priority: P2)

A technical reader reviews the Technical Implementation section and architecture diagram and finds the five approved components, responsibilities, and data flows, with no implied database, authentication, cloud sync, or direct frontend access to TMDB credentials.

**Why this priority**: Technical claims are only useful if they match the approved architecture; overstating it would undermine trust.

**Independent Test**: Compare the technical copy and diagram against the approved content document and the five-component requirement; verify labels, flow directions, text alternative, responsiveness, and absence of unsupported components.

**Acceptance Scenarios**:

1. **Given** the Technical Implementation section, **When** it renders, **Then** it presents the approved frontend and backend technology groups and the approved architecture narrative.
2. **Given** the architecture diagram, **When** it renders, **Then** it shows exactly five components: Frontend React SPA, Local Storage, Backend Express API, TMDB, and YouTube promotional video integration.
3. **Given** the architecture diagram, **When** it is inspected, **Then** it shows Frontend ↔ Local Storage, Frontend ↔ Backend Express API (request/response), Backend Express API ↔ TMDB, and Frontend → YouTube after explicit user activation.
4. **Given** the diagram, **When** it is inspected, **Then** it does not imply a database, authentication, account sessions, server-side personal collection persistence, cloud or cross-device synchronization, direct frontend TMDB access with provider credentials, in-app title playback, or Live TV.
5. **Given** a small viewport, **When** the diagram renders, **Then** it remains readable through an editable, responsive, non-image implementation with concise labels and an accessible text alternative.
6. **Given** the technical copy and diagram, **When** the Walplay implementation is verifiable, **Then** the content matches the actual implementation; a discrepancy is reported rather than silently rewritten.

---

### User Story 7 - Navigate project links and the ecosystem honestly (Priority: P2)

A visitor follows the approved GitHub repository and sees related-project context without dead or unavailable destinations, and without being told the product is deployed.

**Why this priority**: Presenting a nonexistent demo, an unpublished destination, or an implied deployment would be misleading.

**Independent Test**: Inspect Project Links and Explore Wal Ecosystem in both locales and verify active, omitted, and pending destinations follow existing publication and link rules.

**Acceptance Scenarios**:

1. **Given** the approved repository URL, **When** the source link renders, **Then** it displays `https://github.com/waldir04/walplay`, is labelled by kind, and opens safely in a new context.
2. **Given** no valid deployment URL, **When** Project Links renders, **Then** no Live Demo link or dead placeholder is shown.
3. **Given** Walplay is not deployed, **When** the page renders, **Then** the page does not describe Walplay as publicly deployed or launched.
4. **Given** the Explore Wal Ecosystem section, **When** it renders, **Then** it preserves the distinction between Walplay, Walday, and Walfolio and does not imply they are a single application.
5. **Given** Walday's detail page is not published in the catalog, **When** the Walplay ecosystem section renders, **Then** the approved ecosystem copy is present but no Walday detail link is presented as available.
6. **Given** Walday becomes published under the existing rules, **When** the page renders, **Then** the existing sibling navigation behavior applies without a new navigation pattern.

## 5. Edge Cases

- The content documents classify six captures as full-page, including the short `settings.png` page (1440 × 900); only `details_trailer.png` is a viewport capture (1440 × 900). The long full-page captures measure 1425 px wide. Each image MUST keep its own measured dimensions; the implementation MUST NOT force a common width, height, or aspect ratio.
- A full-page screenshot is much taller than the viewport: the lightbox MUST keep it legible at width-fit, allow internal vertical scrolling, and MUST NOT shrink it to unreadable size.
- A short full-page or viewport screenshot fits entirely: no unnecessary internal scrolling is introduced.
- Zoom reaches the image's edges: navigation remains possible, the image is not clipped in a way that makes content unreachable, and return-to-fit always restores the initial view.
- The lightbox is open at mobile width and the viewport is resized or the device is rotated: the viewer remains contained and operable.
- The visitor reaches the first or last gallery image: previous/next disable rather than wrap.
- One or more localized screenshot files are missing: the image is omitted at runtime without cross-locale fallback or placeholder; build/test validation fails naming the exact path.
- A file is present but fails to load at runtime: the existing aspect-ratio-preserving failure state is kept; no invented substitute image appears.
- The Spanish text is longer than the English text in headings, status labels, buttons, captions, or lightbox controls: layout MUST NOT break or clip.
- The visitor uses only a keyboard, a screen reader, reduced motion, 200% text zoom, or a narrow reflowed viewport.
- Reduced-motion preference: existing reduced-motion behavior MUST be preserved, including lightbox transitions.
- A capability claim cannot be grounded in approved content or verified implementation: it MUST be reported and MUST NOT be presented as fact.
- The architecture diagram's five components include an external provider and a promotional-video integration that are not part of the backend data flow: the diagram MUST keep those relationships distinct.
- Publication gates remain unsatisfied (live demo pending, provider/legal review pending, manual accessibility review pending): the page MUST render the completed content without claiming public availability or deployment.
- The approved content documents and this brief disagree: the brief's later decisions control this feature, and the discrepancy is reported for document revision rather than silently resolved.

## 6. Requirements *(mandatory)*

### 6.1 Audit and grounding

- **FR-001**: Before changing implementation, the work MUST document an audit of the existing Walplay page, the shared product-detail components, gallery and lightbox, locale resources, asset organization, architecture-diagram renderer, responsive behavior, tests, navigation, external links, and publication gates.
- **FR-002**: The audit MUST identify the current pending Walplay records, absent Spanish Walplay content, the capability-state gaps, the conditional ecosystem region, and the minimal proposed changes. The audit MUST also confirm that the latest v1.0 content documents already record the seven-screenshot gallery, the seven filenames, the short `settings.png` page, and the updated lightbox behavior.
- **FR-003**: Every claim, capability, technology, process statement, link, and asset MUST be grounded in the approved content documents or verified implementation evidence. No metric, date, user count, deployment, provider coverage, or legal clearance may be invented.

### 6.2 Approved editorial content

- **FR-004**: All visible Walplay editorial copy MUST come from `docs/content/walplay-content-en-v1.md` (canonical English) and its approved Spanish counterpart; approved copy MUST NOT be rewritten, shortened, expanded, or reinterpreted.
- **FR-005**: All ten approved content sections MUST be represented within the existing eight page regions and page order: Product Introduction (H1, subtitle, body, The Challenge, Who It's For), Overview, Product Experience, Features & Capabilities, Technical Implementation, Design and Development Process, Project Links, and Explore Wal Ecosystem. The Challenge and Who It's For MUST remain inside the Product Introduction region; no new page region may be added.
- **FR-006**: The introduction MUST include the approved “Meet Walplay” framing, the subtitle “Your personal companion for discovering what to watch.”, the challenge narrative, and the audience list, with the same meaning and detail as the approved documents.
- **FR-007**: The Overview MUST present the approved narrative, including discovery, search, title information, streaming availability where supported, guest collections stored locally, responsive English/Spanish presentation, and the evolving-prototype framing.
- **FR-008**: The Design and Development Process MUST use the approved introduction and, in order, Discovery & Planning, Design & Architecture, Development, and Testing & Refinement.
- **FR-009**: The process MUST describe Spec-Driven Development as applied where supported by evidence and MUST NOT present the iterative workflow as a rigid or formally certified methodology.
- **FR-010**: Testing, type validation, linting, build verification, and CI MAY be described only as approved editorial statements; no invented test metrics, coverage numbers, or quality claims may be added.
- **FR-011**: No provisional, pending-owner-approval, outdated, placeholder, fabricated, or unsupported visible content may remain for the Walplay sections delivered by this feature.

### 6.3 Feature status and capability model

- **FR-012**: The public Features & Capabilities section MUST present exactly these three status groups in this order: Implemented; Planned; Future Exploration. No public “Implemented in code but disabled by default” category, label, or group may appear.
- **FR-013**: The Implemented group MUST contain exactly these twelve capabilities in the approved content-document order, using its titles and descriptions verbatim: Movie and TV Show Discovery; Category Browsing; Unified Search; Detailed Title Information; Streaming Availability; Guest Personal Collections; Promotional Trailers; Discovery Recommendations; Responsive Experience; Bilingual Experience; Accessibility Foundations; and Provider Attribution.
- **FR-014**: Streaming availability, promotional trailers, and recommendations MUST be classified as Implemented and are part of the intended product release. They MUST NOT be reclassified as Planned or Future Exploration and MUST NOT be presented under a disabled-by-default public category.
- **FR-015**: The Planned group MUST contain User Accounts and Authentication, and User Preferences, and MUST state that they are not implemented and not currently available.
- **FR-016**: The Future Exploration group MUST contain Live TV and MUST state that it is exploratory, not committed, and subject to further validation.
- **FR-017**: Planned and exploratory items MUST NOT be presented as publicly available, and their visual and textual treatment MUST be distinguishable from Implemented.
- **FR-018**: The descriptions MUST state that streaming availability depends on region and external provider data, that trailers are promotional previews and not in-app playback, and that recommendations are provider-popularity-based and not personalized, without describing them as unavailable solely because their development feature flags are disabled.
- **FR-019**: This feature MUST NOT change any Walplay feature flag, application behavior, or product functionality. Feature flags MAY remain disabled during development, but every Implemented feature MUST be enabled and available in the production release once applicable release checks are satisfied.
- **FR-020**: The capability model and localized state labels MUST represent exactly the three public statuses, with localized Implemented, Planned, and Future Exploration labels. Walday's existing implemented/planned groups and rendering MUST remain unchanged.

### 6.4 Product Experience gallery and screenshots

- **FR-021**: The Product Experience section MUST use one unified gallery with seven real, approved screenshots per locale, sourced from `/projects/walplay/en/` and `/projects/walplay/es/` using exactly `home.png`, `browse.png`, `search.png`, `saved.png`, `settings.png`, `details.png`, and `details_trailer.png`.
- **FR-022**: `home.png` MUST be the primary image; the other six MUST be supporting images in a stable, approved order.
- **FR-023**: The six full-page screenshots (`home.png`, `browse.png`, `search.png`, `saved.png`, `settings.png`, `details.png`) MUST preserve their complete natural content and MUST NOT be cropped or shortened to a viewport height. `settings.png` is a short full page measuring 1440 × 900 and is not a long capture.
- **FR-024**: `details_trailer.png` MUST be treated as a viewport-sized screenshot, not a full-page capture; it MUST NOT be stretched, cropped, extended, or modified to match the full-page screenshots' dimensions.
- **FR-025**: Screenshots MUST preserve their measured original aspect ratios and dimensions; no image may be stretched, distorted, or artificially normalized to a common size.
- **FR-026**: The gallery MUST use the locale-matched screenshot set through the existing `srcByLocale` mechanism and MUST NOT hardcode one locale's images for both locales or fall back to another locale.
- **FR-027**: The active Walfolio locale MUST determine both the page content and the gallery sources, including the lightbox sources.
- **FR-028**: Missing localized screenshots MUST be omitted from runtime rendering without cross-locale fallback or placeholder; build or test validation MUST fail naming the exact missing asset path.
- **FR-029**: The gallery MUST reuse the existing shared gallery component and preserve its navigation, keyboard model, focus restoration, accessible naming, and responsive behavior; no second gallery or separate mobile gallery may be added. The supporting-image composition may change only as specified by FR-082 and FR-083.
- **FR-030**: Each screenshot MUST have a localized caption and alt text that describe its actual interface; these strings MAY be authored in this feature from the approved descriptions and MUST be owner-reviewed before publication. Captions MUST be visible in the gallery and lightbox, in both languages.
- **FR-031**: The screenshots are owner-provided captures that MUST use representative sample data and MUST NOT show personal or sensitive information; this feature MUST NOT create, regenerate, replace, or fabricate screenshots.

### 6.5 Lightbox presentation, scrolling, zoom, and accessibility

- **FR-032**: The lightbox MUST open the selected image centered and initially fit it to the available width while preserving aspect ratio, without stretching, cropping, or distortion.
- **FR-033**: The initial fit MUST account for the available viewport space and the modal controls, but MUST NOT force a long screenshot to shrink to the entire viewport height when doing so would make it unreadable.
- **FR-034**: Long full-page screenshots MUST be vertically scrollable inside the lightbox at the initial width-based scale; scrolling MUST occur within the lightbox and MUST NOT scroll the background page.
- **FR-035**: `details_trailer.png`, the short full-page `settings.png`, and any other image that fits MUST be displayed completely without unnecessary vertical scrolling.
- **FR-036**: The lightbox MUST provide a visible, accessible zoom-in/enlarge action and a visible, accessible return-to-fit action; both MUST preserve aspect ratio and remain operable at every supported width. Zoom MUST cycle through 100% (initial width-fit), 200%, and 300% of the width-fit scale. When the enlarged image exceeds the lightbox viewport in either axis, the image region MUST scroll vertically and horizontally. Zoom-in MUST be disabled at 300%, and return-to-fit MUST restore 100%. Zoom is per-image: when the visitor navigates to a different screenshot, the new image MUST open at the initial width-fit scale.
- **FR-037**: Enlarged images MUST remain navigable within the lightbox; the implementation MUST NOT allow zoomed content to become unreachable or overflow the device in a way that traps the user.
- **FR-038**: Background page scrolling MUST be prevented while the lightbox is open, and the previous page scroll position MUST be restored when it closes.
- **FR-039**: The lightbox MUST support keyboard operation: opening; previous/next navigation with Left/Right Arrow; zoom; return-to-fit; closing with Escape or an accessible close action; and vertical reading of long images with Up/Down Arrow, Page Up/Page Down, Home, and End when the image region has focus. The scrollable image region MUST be keyboard-focusable, and its scroll keys MUST NOT conflict with image navigation.
- **FR-040**: The lightbox MUST preserve focus management and accessible naming: it MUST contain focus while open, expose an accessible name, return focus to the triggering control, and announce the current position.
- **FR-041**: The lightbox MUST work at desktop and mobile viewport sizes and remain usable when the viewport is resized or the device is rotated while open.
- **FR-042**: The lightbox changes MUST be opt-in for Walplay; the default shared behavior MUST preserve Walday's approved fit-to-viewport, no-internal-scroll presentation. A Walday regression is prohibited.
- **FR-043**: Motion MUST respect `prefers-reduced-motion`; no essential interaction may depend on motion.
- **FR-044**: The implementation MUST NOT assume a specific zoom library. Any new dependency requires written justification under the constitution; native platform behavior and existing components SHOULD be preferred.

### 6.6 Technical implementation content

- **FR-045**: The Technical Implementation section MUST present the approved React frontend and Node.js/Express backend narrative, the provider integration, browser-local persistence, and bounded in-memory caching.
- **FR-046**: The approved technology stack MUST be presented as approved editorial content: frontend React 19, React DOM 19, TypeScript 5.9, Vite 7, Tailwind CSS 4, React Router 7, TanStack Query 5, Zod 4, i18next, Feature-Sliced Design, Inter; backend Node.js 22 LTS, Express 5, TypeScript 5.9, Zod 4, TMDB provider adapters, bounded in-memory TTL caching.
- **FR-047**: The stack versions MUST be verified against the actual Walplay repository before publication. Because this repository contains no Walplay application source, this feature MUST report the verification as pending rather than claim it as verified.
- **FR-048**: The technical content MUST identify versioned browser Local Storage as the persistence layer for guest watchlist, favorites, language preference, and selected region.
- **FR-049**: The technical content MUST state that there is currently no database, server-side persistence of personal collections, authentication, account session, cloud synchronization, or cross-device synchronization, and MUST NOT describe personal collections as backend-managed.
- **FR-050**: The technical content MUST describe the responsibilities of the Frontend React SPA, Local Storage, Backend Express API, TMDB, and YouTube promotional-video integration consistently with the approved content document.
- **FR-051**: The technical content MUST state that the frontend does not directly access TMDB using provider credentials, that personal collections remain browser-local, that YouTube is separate from the TMDB API data flow, and that no database or cloud persistence exists.
- **FR-052**: The technical content MUST NOT describe planned account-based functionality, Live TV, or in-app title playback as part of the current implementation.

### 6.7 Architecture diagram

- **FR-053**: The Technical Implementation section MUST include a public architecture diagram with exactly five components: Frontend React SPA, Local Storage, Backend Express API, TMDB, and YouTube promotional video integration.
- **FR-054**: The diagram MUST represent the approved flows: Frontend ↔ Local Storage (read/write); Frontend → Backend Express API (requests); Backend Express API → Frontend (responses); Backend Express API ↔ TMDB (requests/responses); and Frontend → YouTube after explicit user activation.
- **FR-055**: The diagram MUST communicate that the frontend does not hold or use TMDB provider credentials; personal collections remain browser-local; YouTube is not part of the TMDB API data flow; and there is no database or cloud persistence.
- **FR-056**: The diagram MUST be an editable SVG/CSS-based web implementation integrated into the existing Walfolio design system, responsive, with accessible labels and an equivalent text description; Mermaid MAY be used only as a technical reference and MUST NOT be the public rendering.
- **FR-057**: The existing shared accessible diagram renderer and visual language SHOULD be reused. Walday's four-component diagram, layout, and rendering MUST remain unchanged.
- **FR-058**: The diagram MUST NOT introduce unsupported components or imply database, authentication, account sessions, server-side personal persistence, cloud/cross-device synchronization, direct credentialed frontend TMDB access, in-app playback, or Live TV.
- **FR-059**: Every component, responsibility, and connection MUST be validated against the repository and the approved content; a discrepancy MUST be reported, not silently changed.

### 6.8 Project links and ecosystem

- **FR-060**: The Source Code link MUST use `https://github.com/waldir04/walplay`, be labelled by kind, and preserve the existing safe external-link behavior (new context with an accessible indication).
- **FR-061**: The Live Demo link MUST NOT appear as an active or placeholder link until a valid public deployment exists; no deployment URL may be invented.
- **FR-062**: The page MUST NOT describe Walplay as publicly deployed, launched, or generally available.
- **FR-063**: The Explore Wal Ecosystem section MUST present the approved ecosystem copy and preserve the distinction between Walplay (independent entertainment discovery project), Walday (independent daily planning project), and Walfolio (the portfolio that presents them).
- **FR-064**: The ecosystem copy MUST render even when no sibling detail link is available; the Walday detail link MUST appear only when Walday is published under the existing rules, and no dead or unavailable destination may be added.
- **FR-065**: Existing publication gating, catalog-driven availability, routing, and link-verification conventions MUST be preserved; this feature MUST NOT change a product's catalog publication state without explicit approval.

### 6.9 Localization

- **FR-066**: Every visible Walplay editorial and interface string MUST resolve in both English and Spanish through the existing localization architecture; no parallel translation mechanism may be introduced.
- **FR-067**: The Spanish version MUST be a complete, faithful, natural translation with equal scope and detail, not an independent interpretation and not a partial English fallback.
- **FR-068**: Section titles and bodies, the subtitle, feature titles/descriptions, the three public status labels, technical copy, architecture node/edge labels and descriptions, the text alternative, process stages, link labels, gallery captions, alt text, lightbox controls, position indicators, and ecosystem copy MUST all be localized.
- **FR-069**: Product names, brand names, technology names, and the repository URL MUST remain correctly untranslated.
- **FR-070**: The Spanish catalogue inventory and its approved-key contract MUST be updated deliberately so full Walplay parity is authored without weakening the existing fallback safeguards or the Walday Spanish content.
- **FR-071**: The active locale MUST determine all page content and gallery sources, and changing locale MUST update the page without breaking gallery or lightbox behavior.

### 6.10 Preservation, publication readiness, and quality

- **FR-072**: The existing shared product-detail architecture, section order, visual identity, tokens, typography, spacing, responsive behavior, routes, URL pairs, metadata conventions, preview isolation, and publication gates MUST be preserved.
- **FR-073**: Shared components MAY change only as strictly required for the approved content, the seven-screenshot gallery, the opt-in lightbox mode, or the five-component diagram. Each shared change MUST document why and MUST include regression coverage proving Walday remains functional and visually consistent.
- **FR-074**: No unrelated page, Walday content, Walplay application functionality, dependency, or localization architecture may be changed.
- **FR-075**: Existing tests MUST continue to pass and MUST NOT be removed, skipped, weakened, or bypassed. New tests MUST cover the seven-image locale-aware gallery, missing-asset behavior, the width-fit/scroll/zoom lightbox mode, return-to-fit, background scroll lock/restoration, focus return, three public feature-status groups with the twelve implemented capabilities, Masonry gallery structure, five-component architecture content/flows, localized parity, honest links, and the preserved Walday lightbox behavior.
- **FR-076**: Validation MUST cover both languages at 375, 768, 1024, 1280, and 1440 px widths, including gallery navigation, lightbox scrolling and zoom levels, keyboard interaction, position indicators, layout stability, locale switching, and architecture readability.
- **FR-077**: The canonical quality gates (`lint`, `format:check`, `typecheck`, `test`, `build`) MUST pass with zero warnings, no unexpected console output, and no unhandled rejections.
- **FR-078**: The specification MUST distinguish approved editorial requirements from implementation and publication readiness. Editorial approval MUST NOT be treated as asset integration, manual accessibility review, provider/legal clearance, deployment verification, or final bilingual implementation validation.
- **FR-079**: The page MUST continue to present Walplay honestly as an evolving functional prototype. The structured availability status label remains subject to the existing product-state decision (OD-04 / DEF-10) unless separately approved; this feature MUST NOT silently assign or publish it.
- **FR-080**: This feature MUST NOT change the approved content documents, the catalog publication state, metadata/indexability, deployment, or feature flags as a side effect.
- **FR-081**: Gallery images MUST reserve their measured intrinsic dimensions or aspect ratio so the gallery does not shift when images load, and supporting screenshots MUST NOT delay or block the initial page render. Existing owner-provided files MUST be used as-is; no new image variants or formats may be generated in this feature.
- **FR-082**: Walplay's six supporting screenshots MUST use a responsive Masonry composition that respects each image's natural aspect ratio, keeps `home.png` as the featured primary image, preserves the approved supporting order and captions, and adapts column count to the viewport. It MUST NOT crop, stretch, distort, or force images into equal-height containers, and MUST NOT introduce a masonry library or new dependency.
- **FR-083**: Walday's existing gallery composition MUST remain unchanged. Masonry MUST NOT be applied to Walday. Walday's current whitespace behavior MUST be evaluated and the result reported, without implementing a Walday redesign in this feature.
- **FR-084**: Every capability classified as Implemented MUST be part of the intended production release and MUST be enabled and available once its applicable release checks—provider coverage and regional availability, third-party integration verification, terms of service, attribution, legal and third-party content requirements, and any other production-readiness requirement—are satisfied. If an Implemented feature cannot be made available in the production release, the blocker MUST be reported explicitly; it MUST NOT be silently published as available.
- **FR-085**: The Masonry composition MUST preserve accessible reading and navigation order, keep each caption associated with its screenshot, avoid horizontal overflow and unexpected overlap, reserve image dimensions to keep the layout stable while loading, and remain usable with the existing lightbox at every supported width.

## 7. Key Entities *(include if data involved)*

- **Walplay detail content record**: The approval-gated set of visible editorial fields (subtitle, introduction, challenge, audience, overview, capabilities, technical records, architecture diagram, process records, links, gallery sequence, ecosystem copy) that resolve into the page view.
- **Localized message catalogue**: The English canonical resource and the Spanish resource supplying all localized copy and interface labels; Walplay adds a complete set of keys in both.
- **Capability status**: One of the three public statuses—Implemented, Planned, or Future Exploration—with a localized label and truthful description. Implemented includes flag-controlled features that are part of the intended release.
- **Screenshot item**: A locale-specific gallery image with explicit English/Spanish source paths (no cross-locale fallback), capture class (full-page or viewport-sized), measured dimensions and aspect ratio, alt text, caption, loading priority, rights/redaction state, and primary/supporting role.
- **Gallery view**: The ordered set of seven renderable screenshots (one primary, six supporting) shared by the gallery and lightbox for the active locale, plus the supporting-image layout (grid or Masonry).
- **Lightbox presentation mode**: The per-image or per-product presentation contract that selects either the preserved full-fit mode (Walday) or the width-fit, scrollable, zoomable mode (Walplay).
- **Architecture diagram**: The five-component editable visual asset (Frontend React SPA, Local Storage, Backend Express API, TMDB, YouTube) with responsibilities, directed/reciprocal flows, labels, and a text alternative.
- **Project link**: A typed link record (source, demo, docs, other) with destination, external/new-context behavior, verification date, and approval.
- **Product catalog entry**: Product identity, route, publication state, and status/summary. Catalog publication and status remain unchanged by this feature.
- **Publication readiness item**: A tracked editorial or production dependency (asset integration, architecture diagram, logo/wordmark, provider/legal verification, third-party rights, manual accessibility review, deployment, final bilingual validation) whose honest state MUST be reflected.

## 8. Success Criteria *(mandatory)*

### 8.1 Measurable Outcomes

- **SC-001**: 100% of the ten approved content sections are present within the eight existing page regions in both English and Spanish, with no section, item, stage, link, or caption missing from either locale.
- **SC-002**: The Features section shows exactly 12 implemented capabilities, 2 planned capabilities, and 1 future-exploration capability in both locales; exactly three public status groups appear; and no planned or exploratory item is presented as available.
- **SC-003**: All 14 Walplay screenshots (7 English, 7 Spanish) load from their approved paths; each locale displays only its own explicitly resolved set with no cross-locale fallback; any missing file fails validation naming the missing path.
- **SC-004**: `home.png` is the primary image and the other six exact filenames are present as supporting images in both locales.
- **SC-005**: Switching locale updates 100% of gallery images, alt text, captions, and lightbox sources to the matching locale.
- **SC-006**: At 375×667, 768×900, 1024×900, 1280×900, and 1440×900, every long screenshot remains legible at its initial width-fit, scrolls vertically inside the lightbox with no background scroll, and is never distorted or cropped.
- **SC-007**: `details_trailer.png` and the short full-page `settings.png` are displayed completely without unnecessary vertical scrolling when they fit, and retain their original dimensions and proportions (1440 × 900).
- **SC-008**: Zoom cycles through 100%, 200%, and 300% of the width-fit scale in both locales without distorting the image; enlarged content scrolls in both axes and remains navigable; zoom-in is disabled at 300%; return-to-fit restores 100%.
- **SC-009**: Background scroll is locked while the lightbox is open and the prior position is restored after close, verified by manual interaction in both locales.
- **SC-010**: The architecture diagram lists exactly 5 approved components, preserves the approved responsibilities and flow directions, and contains 0 implied capabilities absent from the approved architecture.
- **SC-011**: The Source Code link renders `https://github.com/waldir04/walplay` safely; 0 Live Demo or unavailable-destination links are presented as available.
- **SC-012**: 0 visible provisional, pending-approval, placeholder, fabricated, or unsupported strings appear in production mode for either locale.
- **SC-013**: The full existing test suite plus new feature tests pass; 0 previously passing tests are removed, skipped, or weakened, and Walday's lightbox and gallery behavior remain verified.
- **SC-014**: No redesign regression occurs: section order, shared components, visual tokens, responsive breakpoints, and publication gates remain unchanged except for the strictly necessary documented support changes.
- **SC-015**: The page continues to render with the existing unpublished/`noindex` posture and does not claim deployment or public availability.
- **SC-016**: Gallery images produce no measurable layout shift and do not block the initial page render; supporting screenshots load after the initial view, and no new image files are generated.
- **SC-017**: The six Walplay supporting screenshots render in a Masonry composition at 375, 768, and 1024+ px with their natural aspect ratios, approved order and captions, no horizontal overflow, no unexpected overlap, and no excessive vertical whitespace; Walday's gallery composition is unchanged.
- **SC-018**: Streaming availability, promotional trailers, and recommendations appear only under Implemented in both locales; 0 public disabled-by-default labels appear; and all 12 Implemented capabilities are recorded as part of the intended production release, subject to satisfied release checks.

## 9. Acceptance Criteria

These criteria are testable and traceable to the requirement sections noted in parentheses.

1. **AC-001** — All ten approved content sections are present within the eight existing page regions and page order. (FR-005–FR-008)
2. **AC-002** — English and Spanish have full content parity; every section, capability, stage, link, caption, and control exists in both. (FR-066–FR-071)
3. **AC-003** — English remains the canonical editorial source and the Spanish content is a faithful, natural translation. (FR-004, FR-067)
4. **AC-004** — The existing shared Walfolio detail-page architecture is reused; no second page implementation or design system is introduced. (FR-072)
5. **AC-005** — Walday remains functional and visually consistent; its gallery and lightbox behavior are unchanged. (FR-042, FR-073, FR-075)
6. **AC-006** — The gallery contains all seven exact screenshot filenames per locale. (FR-021)
7. **AC-007** — The primary gallery image is `home.png`. (FR-022)
8. **AC-008** — The supporting images are `browse.png`, `search.png`, `saved.png`, `settings.png`, `details.png`, and `details_trailer.png`. (FR-022)
9. **AC-009** — Locale selection loads the correct screenshot directory without cross-locale fallback. (FR-026, FR-027)
10. **AC-010** — The six full-page screenshots retain their complete natural content. (FR-023)
11. **AC-011** — `settings.png` is treated as a short full-page capture and `details_trailer.png` as a viewport-sized capture, not as long full-page captures. (FR-024)
12. **AC-012** — No screenshot is stretched, cropped, or distorted to force uniform dimensions. (FR-025)
13. **AC-013** — The lightbox initially fits images to the available width while preserving aspect ratio. (FR-032)
14. **AC-014** — Long screenshots can be scrolled vertically inside the lightbox. (FR-034)
15. **AC-015** — Viewport screenshots can be displayed completely when they fit. (FR-035)
16. **AC-016** — Zoom cycles through 100%, 200%, and 300%, scrolls in both axes when needed, and return-to-fit restores 100%, preserving aspect ratio. (FR-036, FR-037)
17. **AC-017** — Background scrolling is locked while the lightbox is open. (FR-038)
18. **AC-018** — Previous page scroll position is restored when the lightbox closes. (FR-038)
19. **AC-019** — Keyboard and accessible close interactions work, with focus management and accessible naming. (FR-039, FR-040)
20. **AC-020** — Feature statuses accurately distinguish exactly Implemented, Planned, and Future Exploration; the three flag-controlled features appear under Implemented. (FR-012–FR-017)
21. **AC-021** — No public disabled-by-default category or label appears, and planned/exploratory features are not represented as available. (FR-014, FR-017, FR-019)
22. **AC-022** — Technical documentation matches the approved architecture; verifiable discrepancies are reported, not silently changed. (FR-045–FR-052, FR-059)
23. **AC-023** — The architecture diagram contains exactly five approved components and accurate flows. (FR-053–FR-058)
24. **AC-024** — The public GitHub link is correct and safely presented. (FR-060)
25. **AC-025** — No active Live Demo link appears before deployment. (FR-061, FR-062)
26. **AC-026** — Pending assets and verification work are represented honestly. (FR-078, FR-079)
27. **AC-027** — Responsive and accessibility requirements are covered, including reduced motion and 200% text zoom. (FR-039–FR-043, FR-076)
28. **AC-028** — Existing automated checks and tests remain valid, and new tests cover the feature. (FR-075, FR-077)
29. **AC-029** — No unrelated functionality, redesign, feature-flag change, or Walplay application change is introduced. (FR-019, FR-072–FR-074, FR-080)
30. **AC-030** — The approved English and Spanish content documents remain unchanged. (Section 1, FR-004, FR-080)
31. **AC-031** — Gallery media reserves dimensions, avoids layout shift, loads supporting images after the initial render, and uses the existing files without generating new variants. (FR-081)
32. **AC-032** — Walplay's six supporting screenshots use the approved responsive Masonry composition with natural ratios, preserved order/captions, no horizontal overflow, and no image distortion; Walday's gallery remains on its existing grid. (FR-082, FR-083, FR-085)
33. **AC-033** — Every Implemented capability is recorded as part of the intended production release; applicable release checks and any blocker are documented, and no feature is published as available while inaccessible. (FR-014, FR-019, FR-084)

## 10. Dependencies

- **Spec 003** (product detail pages) remains the base specification.
- **Spec 007** (detail-page extension) remains authoritative for routes, URL pairs, preview isolation, gallery/lightbox, conditional links, and Home integration, except as amended in Section 3.
- **Spec 008** (visual refinement) remains authoritative for composition, gallery controls, technical layout, process presentation, and link labels, except as amended in Section 3.
- **Spec 009** establishes the accepted pattern for a production-content update and the current Walday content that MUST keep working.
- `docs/content/walplay-content-en-v1.md` and `docs/content/walplay-content-es-v1.md` are the approved editorial sources.
- The seven PNG files in `public/projects/walplay/en/` and `public/projects/walplay/es/` are owner-provided captures.
- The existing shared gallery, lightbox, capability, architecture-diagram, localization, and publication components.
- The existing routes `/products/walplay`, `/es/products/walplay`, and their preview counterparts.
- The latest v1.0 revision of the content documents already reconciles the earlier four-screenshot and no-internal-scroll statements with the approved seven-screenshot and width-fit/scroll/zoom decisions; no further document revision is required for those items.

## 11. Constraints

- Preserve the shared Walfolio detail-page architecture, section vocabulary, tokens, typography, spacing, and responsive system.
- Reuse shared components; no duplicated gallery, lightbox, localization mechanism, or design system.
- Follow TypeScript strictness, repository conventions, accessibility requirements, and existing testing patterns.
- Maintain Walplay's identity while keeping visual consistency with Walfolio and Walday.
- Do not redesign or rebuild the detail page.
- Do not modify Walday unless a shared component strictly requires it; any shared change must document why and prevent Walday regressions.
- Do not modify application code, styles, translations, screenshots, content documents, architecture-diagram assets, feature flags, or deployment during the Specify phase.

## 12. Assumptions

- The two approved content documents are the canonical editorial sources; the English document is canonical and the Spanish document is the approved translation.
- The latest v1.0 revision already records the seven screenshots, the seven filenames, the short `settings.png` full-page capture, and the width-fit/scroll/zoom lightbox. The additional feature-status distinctions and the five-component diagram presentation are derived from the documents' approved content and the repository evidence. The documents remain unchanged by this feature.
- The seven existing PNG files per locale are the owner-approved captures for this feature. Their measured dimensions are:
  - English: `home.png` 1425 × 1892; `browse.png` 1425 × 5887; `search.png` 1425 × 2357; `saved.png` 1425 × 1351; `settings.png` 1440 × 900; `details.png` 1425 × 5610; `details_trailer.png` 1440 × 900.
  - Spanish: `home.png` 1425 × 1892; `browse.png` 1425 × 5935; `search.png` 1425 × 2357; `saved.png` 1425 × 1351; `settings.png` 1440 × 900; `details.png` 1425 × 5582; `details_trailer.png` 1440 × 900.
  The content documents specify a 1440 CSS-px viewport width for full-page captures; the delivered long full-page files measure 1425 px, and the short `settings.png` and viewport `details_trailer.png` measure 1440 × 900 in both locales. These are recorded as capture/export details, not as errors to correct by resizing images.
- New visible strings required by this feature that do not exist in the v1.0 documents — the seven screenshot captions and alt texts and the three public status-group labels — may be authored in this feature following the approved descriptions and decisions and are subject to owner review before publication; the v1.0 documents remain unchanged until a separate authorized revision.
- Screenshot rights clearance, absence of personal or sensitive information, and approval are owner-provided.
- The Walplay application source is not in this repository; its architecture and stack are approved editorial content and remain subject to verification against the Walplay repository before publication.
- Catalog publication, product status/summary assignment, page metadata, and `noindex` state remain pending and unchanged; the page therefore stays unpublished and `noindex`.
- Walday remains unpublished under the existing catalog, so no Walday detail link is shown from the Walplay page until Walday is published.
- The Live Demo destination remains pending deployment; no URL is invented.
- Out of scope: page redesign, new sections, mobile screenshots, a second gallery, Walplay application changes, new dependencies, deployment/hosting setup, catalog publication changes, metadata approval, and content-document edits.

## 13. Discrepancies Found

These discrepancies MUST be reported and reviewed; none may be silently resolved by inventing content or changing architecture.

1. **Screenshot count and filenames — resolved by the latest content-document revision.** The latest v1.0 documents now specify seven screenshots (`home.png`, `browse.png`, `search.png`, `saved.png`, `settings.png`, `details.png`, `details_trailer.png`) with `home.png` as the primary image and the other six as supporting images, matching the repository assets and this specification.
2. **Lightbox scrolling — resolved by the latest content-document revision.** The latest v1.0 documents now approve width-fit presentation, internal vertical scrolling for long screenshots, zoom controls, a return-to-fit control, background scroll lock, and scroll-position restoration, matching this specification.
3. **`settings.png` classification — reconciled.** The latest v1.0 documents classify `settings.png` as a full-page capture. Its measured 1440 × 900 dimensions are consistent with a short Settings page whose full content fits within one desktop viewport. This specification therefore records `settings.png` as a short full-page capture (not a long capture), and only `details_trailer.png` as a viewport capture.
4. **Capture width.** The content documents specify a 1440 CSS-px viewport width for full-page captures. The delivered long full-page files measure 1425 px in both locales, likely because of a visible scrollbar, while `settings.png` and `details_trailer.png` measure 1440 px. This is a capture/export detail, not a reason to resize images.
5. **Technology versions.** The approved editorial content lists Vite 7, Node.js 22 LTS, and related versions. This repository contains no Walplay application source and cannot verify them. Walfolio's own `package.json` uses Vite 8 and `@types/node` 24; those are Walfolio versions and MUST NOT be substituted for Walplay's approved editorial stack. Verification against the Walplay repository remains pending.
6. **Current Walplay implementation state (resolved).** The pre-implementation state lacked Walplay content, Spanish keys, screenshots, architecture, scroll/zoom, and ecosystem rendering. This feature supplied them without altering Walday. Revision 1.1 supersedes the earlier disabled-by-default distinction with the three public statuses (Section 3, AM-25/AM-26).
7. **Architecture-diagram model.** The shared diagram renderer supports arbitrary nodes and bidirectional edges, but the approved five-component flow must be validated to ensure the Frontend ↔ API request/response and Frontend → YouTube activation flows are represented accurately rather than implied as a generic bidirectional link.
8. **Product status.** The brief says to present Walplay as an evolving functional prototype, while the structured availability status and catalog publication remain subject to OD-04 / DEF-10. Editorial framing may be applied, but the structured status label and publication state MUST NOT be silently changed.
9. **Content-document flag wording — proposed change, not applied.** Both content documents list Streaming Availability, Promotional Trailers, and Discovery Recommendations under “Implemented,” but their “Important product distinctions” paragraph describes them as controlled by feature flags disabled by default. Revision 1.1 classifies them as Implemented and part of the intended release; the editorial paragraph is now inconsistent. Proposed change: in both locales, replace the “disabled by default” phrasing with “implemented and part of the intended release; feature flags may remain disabled during development until applicable release checks are satisfied.” The documents are NOT modified without owner approval.
10. **Masonry composition — new in Revision 1.1.** The v1.0 specification preserved the existing adaptive composition for the six supporting screenshots. Revision 1.1 replaces only the Walplay supporting-image composition with responsive Masonry; the shared gallery, lightbox, order, captions, and Walday grid remain unchanged.

## 14. Owner Decisions and Resolution Status

Item 2 remains the only open owner decision before planning or publication; items 1 and 3 are resolved and retained for traceability. Recommended defaults are stated so the specification is actionable.

1. **Content-document revision — resolved.** The latest v1.0 revision of `docs/content/walplay-content-en-v1.md` and `docs/content/walplay-content-es-v1.md` already reconciles the seven-screenshot gallery and the width-fit/scroll/zoom lightbox decisions. No further document revision is required for those items; the documents remain unchanged by this feature.
2. **Structured availability status:** Confirm whether Walplay's catalog status should be set to “Functional prototype” under OD-04 / DEF-10, or remain unassigned while the page uses editorial “evolving functional prototype” framing. Default: do not change the catalog status or publication state in this feature.
3. **Zoom behavior detail — resolved.** Zoom cycles through 100% (initial width-fit), 200%, and 300%; enlarged images scroll vertically and horizontally when needed; zoom-in is disabled at 300%; and return-to-fit restores 100%. Recorded in FR-036 and SC-008.
4. **Masonry gallery — resolved (Revision 1.1).** Walplay's six supporting screenshots use responsive Masonry with natural aspect ratios and preserved order/captions; Walday keeps its existing grid. Recorded in AM-25 and FR-082–FR-083.
5. **Public feature-status correction — resolved (Revision 1.1).** The public model has exactly Implemented, Planned, and Future Exploration. Streaming availability, promotional trailers, and recommendations are Implemented and part of the intended release; feature flags remain development configuration, not public status. Recorded in AM-26 and FR-012–FR-020, FR-084.
6. **Content-document wording — open.** The “Important product distinctions” paragraph still describes the three features as disabled by default. The proposed wording change is recorded in Section 13 item 9 and remains pending owner approval; the documents are unchanged.

## 15. Explicit Exclusions

This specification MUST NOT authorize implementation of:

- Authentication or user accounts.
- User Preferences functionality.
- Live TV.
- Changes to feature flags or Walplay application behavior.
- Cloud synchronization.
- Database or server-side personal data persistence.
- In-app trailer playback.
- Production deployment or publication-state changes.
- Creation or replacement of screenshots.
- Invented logos or wordmarks.
- Unverified third-party assets.
- An unrelated redesign of the shared detail page.
- Modification of the approved content documents.

## 16. Publication Readiness

Editorial approval is tracked separately from implementation and publication readiness.

| Area | Status | Notes |
| --- | --- | --- |
| Editorial content | Approved | English and Spanish content documents approved |
| English and Spanish content | Approved editorially | Spanish integration and parity validation still required |
| Seven-screenshot gallery selection | Approved | One primary plus six supporting images |
| Screenshot assets | Captured; integration pending | Present in `public/projects/walplay/{en,es}/`; six full-page captures (including the short `settings.png`) and one viewport capture classified against the latest content documents |
| Gallery locale behavior | Approved | One gallery; active locale selects the directory |
| Gallery supporting-image composition | Approved | Walplay uses responsive Masonry for its six supporting screenshots; Walday keeps the existing grid unchanged |
| Updated lightbox behavior | Approved | Width-fit, internal vertical scroll, zoom levels (100/200/300%), two-axis navigation when zoomed, return-to-fit, scroll lock/restoration |
| Feature descriptions and status distinctions | Approved (Revision 1.1) | Three public statuses: Implemented, Planned, Future Exploration. Streaming Availability, Promotional Trailers, and Discovery Recommendations are Implemented and part of the intended release |
| Production feature flags and release checks | Pending | Implemented features remain flag-controlled during development; each must be enabled and available in production once provider coverage, integration, terms, attribution, legal, and other release checks pass. Any blocker must be reported |
| Technical documentation | Approved editorially | Subject to verification against the Walplay repository |
| Architecture diagram | Pending | Five-component editable asset not yet integrated/validated |
| Logo/wordmark | Pending | No approved asset |
| Provider coverage, terms, attribution, legal verification | Pending | Required before public activation of streaming availability, trailers, recommendations |
| Third-party visual assets and rights | Pending | Provider marks and title imagery require verification |
| Manual accessibility review | Pending | Automated checks do not replace it |
| Production deployment | Pending | No public deployment verified |
| Final English and Spanish implementation validation | Pending | Must be performed after implementation |

Walplay MUST be presented as an evolving functional prototype, not as a launched production product. Approval of editorial content does not mean the assets, diagram, accessibility review, legal review, or deployment are complete.

---

**Document status:** Approved v1.0; Revision 1.1 approved for implementation. The approved content documents remain unchanged.
