# Feature Specification: SEO and Social-Sharing Foundation

**Feature Branch**: `feat/021-seo-social-foundation`

**Created**: 2026-12-11

**Status**: Implemented (2026-12-11)

**Input**: User description: "Create a feature specification for an SEO and social-sharing foundation across all published Walfolio pages and both locales. Metadata infrastructure exists in `src/shared/config/site.ts` and is injected at prerender time by `scripts/prerender.ts`; descriptions and share metadata are pending owner-approved copy; `siteConfig.baseUrl` is null; product pages are currently `noindex`; MVP scope includes E5 Basic SEO, D-017 defines English root + Spanish `/es/` URLs with prerendering, and D-010 requires full bilingual parity."

## 1. Purpose and Scope

### 1.1 What this feature delivers

A complete, honest, and testable SEO and social-sharing layer over every Walfolio page that is public and published, in English and Spanish:

- One approved, page-specific title and description per published page and locale, with no placeholders and no invented claims.
- A complete Open Graph record per published page and locale, backed by an approved share image asset.
- Self-canonical and reciprocal `hreflang` (`en`, `es`, `x-default`) output only when an approved absolute base URL exists.
- Explicit, rule-based robots/indexability decisions for every route, including preview pages, the not-found page, and each Wal product page.
- A semantic document-structure audit covering heading hierarchy, landmarks, link text, and the document language.
- Metadata that is present in the prerendered HTML so crawlers see it without executing JavaScript.
- `robots.txt` and `sitemap.xml` generated from the same authoritative publication and metadata records as the pages themselves.
- JSON-LD limited to verified, approved facts, with no rating, review, or availability claims.
- Identical English/Spanish parity and the URL rules fixed by D-017.
- Automated checks for metadata completeness, approval status, uniqueness, parity, robots rules, prerendered head content, and robots/sitemap consistency.

### 1.2 What this feature does not deliver

- It does not invent, translate, or approve any new claim, image, or product fact. SEO titles, descriptions, and share copy are condensed or adapted only from owner-approved visible copy (owner decision 2026-12-11); share images, asset rights, the base URL, and per-page/locale alt text are separate owner preconditions, recorded as SEO-OD-02, SEO-OD-04, and SEO-OD-05.
- It does not approve any product availability claim. The owner separately approved the base URL, share-image reuse, and product indexability on 2026-12-11; those approvals are recorded in the Clarifications section and §8.
- It does not add analytics, tracking, a CMS, a backend, link building, paid SEO, a third language, new routes, or unrelated performance work.
- It does not add a dependency, SSG framework, or router without a separate approved decision.
- It does not change the approved visual design, tokens, page composition, or product-detail content.
- It does not publish, deploy, or claim search-engine acceptance or ranking.

### 1.3 Relationship to existing specifications and decisions

- **D-010** requires full English/Spanish parity, including metadata, SEO, and social-sharing content.
- **D-017** fixes the English root and Spanish `/es/` URL pairs, prerendering, self-canonical, reciprocal `hreflang`, and `x-default` pointing to English.
- **D-012** approves the three-state product vocabulary; **D-018** approves Walday and Walplay as published functional prototypes while leaving SEO metadata pending.
- **Constitution Principle X** requires every published page to be indexable and meaningfully described, with semantic structure and language alternates under the approved URL strategy.
- **Constitution Principle VII** requires metadata and language alternates to reflect the active locale with full approved parity.
- **Constitution Principle XI** prohibits invented claims, placeholder copy presented as final, and unapproved product-status implications.
- Existing specifications **002** (landing page), **003** (product detail pages), and **012** (home updates) define the current metadata records, pending copy, and `noindex` product state that this feature completes.

This specification refines those requirements for SEO and sharing; it does not silently contradict them. Where an approved value is missing, this specification records a precondition and emits nothing rather than fabricating a value.

## Clarifications

### Session 2026-12-11

- Q: Can the already-approved visible copy serve as the source and approval for SEO titles and meta descriptions per page and locale, or do those need separate approval? → A: Option A — yes. The approved visible English/Spanish copy is the source; SEO titles, descriptions, and share copy may be condensed or adapted from it for SEO without inventing claims, and this owner decision is recorded as the SEO-OD-01 approval reference.
- Q: Can existing approved assets serve as share images with derived 1200×630 crops, or are dedicated share images required? → A: Option A — existing approved assets (hero portrait and per-product captures) may serve as `og:image` through 1200×630 crops derived from them, with rights recorded from the existing approval.
- Q: What is the approved absolute base URL used for canonical, `hreflang`, `og:url`, and sitemap? → A: `https://walfolio.waldir04.workers.dev/` (owner decision 2026-12-11), normalized without the trailing slash for storage and combined with the D-017 paths for output.
- Q: Which pages must be indexable in both locales now that base URL and copy are approved: Home, Walday, and Walplay, or only some? → A: Option A — Home, Walday, and Walplay are indexable in both locales, each with approved metadata, canonical, `hreflang`, and sitemap entries.
- Q: Which JSON-LD types must be emitted and on which pages? → A: Option A — Home emits `WebSite` and `Person`; each published product page emits `SoftwareApplication`; no other page emits JSON-LD.

## 2. Evidence, Authority, and Current State

### 2.1 Authoritative sources

| Area | Authority |
| --- | --- |
| Engineering rules | `.specify/memory/constitution.md`, especially Principles VII, X, XI, XII, and XIV |
| Product scope and E5 | `docs/product-overview.md` §10 E5, E8 |
| Design and SEO adaptation | `docs/design/implementation-decisions.md` §9.5–§9.6 |
| URL, language, and prerendering | `docs/decisions/D-017-bilingual-urls-and-prerendering.md` |
| Bilingual parity | `docs/decisions/D-010-full-bilingual-parity.md` |
| Product status and publication | `docs/decisions/D-012-product-availability-statuses.md`, `docs/decisions/D-018-home-product-status-and-publication.md` |
| Page and metadata contracts | `specs/002-portfolio-landing-page/`, `specs/003-product-detail-pages/`, `specs/012-walfolio-home-updates/` |

### 2.2 Status vocabulary

- **Verified** — Observed in the current implementation or fixed by an accepted owner decision.
- **Approved** — Explicitly approved by the owner in a recorded decision or approval reference. Only approved copy, assets, URLs, and facts may be presented as final.
- **Pending** — Known to be required but not yet approved or supplied. Pending values must not be emitted as final metadata, must not be indexed, and must not be replaced by placeholders.
- **Open decision** — A product, content, or governance choice reserved to the owner; see §9.

### 2.3 Current-state facts and gaps

| Item | Current state | Gap to close |
| --- | --- | --- |
| Metadata model | Typed page records with title keys, robots, canonical/hreflang guards | Records are pending; product records are `noindex` |
| Base URL | `siteConfig.baseUrl` is `null` (OQ-24) | **Approved 2026-12-11**: `https://walfolio.waldir04.workers.dev/` is the production origin; it must be set in `siteConfig` and used for every absolute URL |
| Copy | Approved English/Spanish visible copy exists; SEO titles, descriptions, and share copy may be adapted from it (owner decision 2026-12-11) | Page-specific SEO records must be derived, recorded with their approval reference, and validated for uniqueness |
| Share image | Existing approved assets (hero portrait, product captures) may be cropped to 1200×630 (owner decision 2026-12-11) | The derived share assets, rights and alt text are recorded (SEO-OD-04, SEO-OD-05) and validated |
| Product indexability | Walday and Walplay are `noindex`; D-018 publishes them | **Approved 2026-12-11**: Home, Walday, and Walplay are indexable in both locales once their metadata records are complete |
| robots.txt / sitemap.xml | Not present | Neither is generated or validated |
| Prerendered metadata | Title, `lang`, description (when present), and robots are injected | Canonical, `hreflang`, Open Graph, and JSON-LD are not emitted |
| Structured data | Not present | Must be limited to approved facts |

At specification time the homepage was marked `index` while its SEO record and share image were still pending. That was a transitional state, not a release state. The record, share image and alt text are now approved; the release gate still prevents any pending record from shipping as an indexable page.

## 3. User Scenarios and Testing *(mandatory)*

### User Story 1 - Find the right page in search results (Priority: P1)

A person searching for Waldir or a Wal product sees a meaningful, accurate, and distinct title and description for the exact page and language they need, instead of a generic brand title or a duplicated snippet.

**Why this priority**: Search discovery is the core purpose of E5 Basic SEO. Without approved, unique, page-specific metadata, the feature has no user value.

**Independent Test**: For each published page and locale, inspect the rendered and prerendered document title and description and confirm they are approved, unique, accurate, and match the visible page.

**Acceptance Scenarios**:

1. **Given** a published English or Spanish page with an approved record, **When** its document head is inspected, **Then** it contains exactly one page-specific title and one description that are approved and describe that page.
2. **Given** two published pages or locales, **When** their metadata is compared, **Then** their titles and descriptions differ and neither uses a placeholder or generic fallback as final copy.
3. **Given** a page whose copy is still pending, **When** it is evaluated for release, **Then** it is not indexable and the release gate reports the missing approval.

---

### User Story 2 - Share a link that represents the page honestly (Priority: P1)

A person sharing a Walfolio link in a social platform, messaging app, or professional network sees an approved title, description, and image for the correct page and language, and no fabricated or misleading preview.

**Why this priority**: Share metadata is part of E5 and directly affects how the portfolio is perceived by recruiters and collaborators.

**Independent Test**: Request a published page URL with JavaScript disabled and confirm every required Open Graph field is present, locale-correct, absolute where required, and backed by an approved asset.

**Acceptance Scenarios**:

1. **Given** approved copy, an approved share image, and an approved base URL, **When** a published page is shared, **Then** the preview uses the approved title, description, image, and page URL for that locale.
2. **Given** a missing approval for copy, image, or base URL, **When** the page is rendered, **Then** no partial or fabricated Open Graph record is emitted.
3. **Given** the English page, **When** its Open Graph locale and alternate are inspected, **Then** they identify English and the Spanish counterpart; the Spanish page does the reciprocal.

---

### User Story 3 - Crawl the site without running scripts (Priority: P1)

A search crawler that does not execute JavaScript still receives the complete document language, title, description, robots directive, canonical, `hreflang`, Open Graph, and structured data for each published URL.

**Why this priority**: D-017 and Principle X require indexability under the approved rendering approach; client-only metadata would not satisfy the crawler outcome.

**Independent Test**: Load each built HTML document with JavaScript disabled and verify the head and language metadata are complete and correct before hydration.

**Acceptance Scenarios**:

1. **Given** a built published page, **When** it is fetched without executing scripts, **Then** its initial HTML contains the metadata required by its approved state.
2. **Given** a page with an approved base URL, **When** its initial HTML is inspected, **Then** exactly one self-canonical and the reciprocal `hreflang` links are present.
3. **Given** a page with no approved base URL, **When** its initial HTML is inspected, **Then** no canonical or `hreflang` link appears.

---

### User Story 4 - Discover only public pages (Priority: P2)

A crawler discovers every published, indexable English and Spanish page through the sitemap, never discovers preview, not-found, noindex, or non-public URLs, and sees a robots policy consistent with the page metadata.

**Why this priority**: Correct discovery prevents duplicate or premature indexing and makes the publication decision enforceable.

**Independent Test**: Compare the sitemap and robots policy against the authoritative page/publication records and confirm an exact match with no preview or noindex route.

**Acceptance Scenarios**:

1. **Given** a published, indexable page and locale, **When** the sitemap is inspected, **Then** exactly one absolute entry for it exists.
2. **Given** a preview, not-found, noindex, or non-public route, **When** the sitemap and robots output are inspected, **Then** none is presented as an indexable public URL.
3. **Given** the base URL is unapproved, **When** sitemap generation is attempted, **Then** no absolute location is fabricated and the release is blocked.

---

### User Story 5 - Understand the page structure with assistive technology (Priority: P2)

A screen-reader user or a crawler encounters one clear page heading, ordered section headings, labelled landmarks, descriptive links, and a language value that matches the URL.

**Why this priority**: Semantic structure supports both accessibility and SEO, and is part of E5 and the WCAG 2.2 AA internal target.

**Independent Test**: Run the semantic audit on each published page and confirm one `h1`, ordered headings, one main landmark, labelled navigation and footer, descriptive links, and a URL-matching `lang`.

**Acceptance Scenarios**:

1. **Given** any published page, **When** its heading outline is inspected, **Then** it has exactly one visible `h1` and no skipped heading levels.
2. **Given** any published page, **When** its landmarks and links are inspected, **Then** the main content is in a single main landmark, navigation is labelled, and link text describes its destination.
3. **Given** the Spanish URL, **When** the document is inspected, **Then** `lang="es"` is set and the locale-sensitive metadata is Spanish.

---

### Edge Cases

- **Base URL approved after copy** — Canonical, `hreflang`, Open Graph URL/image, sitemap, and URL-bearing JSON-LD become emittable only then; activation must not emit partial records before approval.
- **Base URL changed later** — Every canonical, `hreflang`, Open Graph URL, and sitemap entry must be regenerated; no stale origin may remain.
- **Only one locale approved** — The page/locale pair remains `noindex` until both locales are approved, so a one-sided indexable pair cannot create broken reciprocity.
- **Product published but indexability unconfirmed** — The product remains `noindex` and absent from the sitemap despite its catalog publication state.
- **Product unpublished or non-public** — Both locales are `noindex`, excluded from the sitemap, and must not be advertised through `hreflang` or links.
- **Preview route reachable** — It remains `noindex`, is excluded from the sitemap, and must not emit production canonical, `hreflang`, Open Graph, or JSON-LD.
- **Not-found page** — It is `noindex` and excluded from the sitemap in both languages.
- **Share image missing or rights unapproved** — No image, placeholder, generated image, or partial Open Graph record is emitted.
- **Duplicate or near-duplicate copy** — The candidate is rejected; a duplicate title or description does not satisfy approval.
- **Copy contains an unsupported claim or keyword stuffing** — The candidate is rejected; approval cannot override accuracy.
- **Trailing-slash or path mismatch** — Canonical, Open Graph URL, `hreflang`, sitemap, and language-switcher target must agree with the D-017 path exactly.
- **Counterpart URL missing or not indexable** — No `hreflang` may point to it until it is a reciprocal, indexable published page.
- **Structured-data property unverified** — The property is omitted; a missing fact is never filled by assumption.

## 4. Requirements *(mandatory)*

### 4.1 Approved metadata copy

- **FR-001**: Every published page and locale MUST have exactly one owner-approved title and one owner-approved description, recorded with an approval reference. Copy condensed or adapted from approved visible copy under the 2026-12-11 owner decision MUST cite that decision as its approval reference. A pending record MUST NOT be presented as approved.
- **FR-002**: Each title MUST be meaningful, page-specific, locale-specific, and accurate about that page. A generic brand-only title MUST NOT serve as the final title for a distinct page.
- **FR-003**: Each description MUST accurately summarize the page's actual purpose and content. It MUST NOT invent experience, clients, metrics, availability, dates, capabilities, testimonials, or ranking claims.
- **FR-004**: Titles and descriptions MUST be unique across all published page/locale records. Near-duplicates and keyword-stuffed variants MUST be rejected.
- **FR-005**: English and Spanish records MUST be natural, idiomatic counterparts approved by the owner. Machine translation, literal translation that damages meaning, and invented Spanish MUST NOT be treated as approved.
- **FR-006**: The English record MAY be used only as a runtime defect fallback. It MUST NOT be treated as approval, release parity, or a substitute for the Spanish record.
- **FR-007**: Any change to an approved title or description MUST require a new approval record and must re-run metadata validation. Stale approval MUST NOT survive a copy change.
- **FR-008**: A page whose approved copy is missing or stale MUST NOT be indexable and MUST block release.

### 4.2 Open Graph and social-sharing metadata

- **FR-009**: Every published page and locale that is released MUST emit one complete Open Graph record containing `og:title`, `og:description`, `og:type`, `og:url`, `og:image`, `og:image:alt`, `og:locale`, and `og:locale:alternate`.
- **FR-010**: `og:type` MUST use a type that makes no unsupported claim about the page. `website` is the default for all published pages unless the owner approves a different type.
- **FR-011**: Open Graph copy MUST match the approved locale record and the visible page. It MUST NOT introduce claims that the page does not support.
- **FR-012**: `og:image` MUST reference an owner-approved asset with recorded rights, including 1200×630 crops derived from existing approved assets. Fabricated, generated, placeholder, or unapproved imagery MUST NOT be used.
- **FR-013**: `og:image` MUST include descriptive alternative text and dimensions. The asset MUST be suitable for social preview use.
- **FR-014**: `og:url` MUST be absolute and identical to the page's self-canonical URL. `og:image` MUST be an absolute URL. A relative or guessed URL MUST NOT be emitted.
- **FR-015**: `og:locale` MUST identify the page locale, and `og:locale:alternate` MUST identify the other locale. The English and Spanish records MUST be reciprocal.
- **FR-016**: The Open Graph record MUST be emitted atomically. A partial record, placeholder value, or record with missing approved inputs MUST NOT be emitted.
- **FR-017**: While any required input is unapproved — copy, share image/rights, or base URL — no Open Graph record MAY be emitted for that page and locale, and any previously rendered non-approved record MUST be removed.

### 4.3 Canonical and `hreflang`

- **FR-018**: When an approved absolute base URL exists, every published, indexable page and locale MUST emit exactly one self-referencing canonical URL.
- **FR-019**: Every published page/locale pair MUST emit reciprocal `hreflang` links for `en`, `es`, and `x-default` when the base URL is approved. `x-default` MUST point to the English URL.
- **FR-020**: A `hreflang` link MUST point only to a published, indexable, reciprocal counterpart. It MUST NOT point to a preview, not-found, noindex, non-public, or missing URL.
- **FR-021**: Canonical and `hreflang` URLs MUST use the exact D-017 paths, including the English root and Spanish `/es/` prefix, and MUST resolve to the same origin as the approved base URL.
- **FR-022**: While no approved absolute base URL exists, exactly zero canonical and `hreflang` links MUST be emitted. A placeholder, relative, inferred, or guessed domain MUST NOT be emitted.
- **FR-023**: The canonical URL MUST agree with the Open Graph URL, the sitemap entry, the language-switcher target, and the page's own published path. Conflicting canonical signals MUST NOT be emitted.
- **FR-024**: A change to the approved base URL MUST invalidate and regenerate every dependent canonical, `hreflang`, Open Graph URL, sitemap entry, and URL-bearing structured-data value.

### 4.4 Robots and indexability

- **FR-025**: A page/locale pair MUST be indexable only when all of the following are true: it is published and public; both English and Spanish records are approved; its approved title and description exist; and its SEO indexability is explicitly approved.
- **FR-026**: Every page/locale pair that does not satisfy FR-025 MUST be `noindex`, including pending-copy pages, unpublished or non-public products, preview routes, and the not-found page.
- **FR-027**: Indexability MUST be pair-level. If either locale lacks approval or is withheld, both locales MUST remain `noindex` so that a one-sided indexable pair cannot exist.
- **FR-028**: Exactly one indexable page per published product per language MUST exist. No alternative, preview, or duplicate product route may be indexable in place of the approved detail URL.
- **FR-029**: The robots directive for each page MUST be derived from the same authoritative publication, approval, and indexability records used by the sitemap and page metadata. A manually divergent copy of the decision is prohibited.
- **FR-030**: A page MUST NOT emit conflicting robots signals, such as simultaneous `index` and `noindex`, or a canonical that contradicts a `noindex` state.
- **FR-031**: Withholding indexability for Walday or Walplay MUST NOT index any preview or alternate product route as a substitute.
- **FR-032**: The not-found pages MUST remain `noindex` in both locales and MUST NOT appear in the sitemap.

### 4.5 Semantic structure and prerendered metadata

- **FR-033**: Every published page MUST contain exactly one visible `h1` that identifies the page.
- **FR-034**: Heading levels MUST be ordered without skipped levels, and section headings MUST not be chosen for visual size alone.
- **FR-035**: Every published page MUST provide a single main-content landmark, labelled navigation, and a footer landmark.
- **FR-036**: Link text and accessible names MUST describe their destination or action. "Click here", "read more", and context-free labels MUST NOT be used.
- **FR-037**: The document `lang` attribute MUST match the URL locale: English for root paths, Spanish for `/es/` paths.
- **FR-038**: Title, description, robots, canonical and `hreflang` (when approved), Open Graph (when approved), and JSON-LD (when approved) MUST be present in the initial prerendered HTML. They MUST NOT depend on client JavaScript to appear.
- **FR-039**: The prerendered metadata and the hydrated client metadata MUST not diverge for the same page and locale.
- **FR-040**: Preview pages MUST NOT receive production metadata injection and MUST remain excluded from production output.

### 4.6 `robots.txt` and `sitemap.xml`

- **FR-041**: `robots.txt` MUST be generated from the same authoritative records as the page metadata, publish only the intended crawl policy, and reference the sitemap at its approved absolute location only when the base URL is approved.
- **FR-042**: `robots.txt` MUST NOT expose or present as indexable any preview, development, not-found, noindex, or non-public URL.
- **FR-043**: `sitemap.xml` MUST contain exactly one entry for every published, indexable page and locale, and no other entry.
- **FR-044**: Every sitemap location MUST be an absolute URL derived from the approved base URL and the D-017 path. A relative, placeholder, or guessed location MUST NOT be emitted.
- **FR-045**: `sitemap.xml` MUST exclude every preview page, not-found page, `noindex` page, unpublished product, non-public route, and duplicate URL.
- **FR-046**: `sitemap.xml` URLs MUST agree with their page canonical and Open Graph URL. `hreflang` alternates in the sitemap MAY be emitted only when the base URL is approved and the page's reciprocal alternates are emitted; they MUST match the page's `hreflang` values.
- **FR-047**: `lastmod`, `changefreq`, and `priority` MUST NOT be fabricated. They may appear only when derived from verified data approved for that purpose.
- **FR-048**: The sitemap and robots output MUST be validated for consistency against page metadata at build and release time; any mismatch MUST fail the check.

### 4.7 Structured data (JSON-LD)

- **FR-049**: JSON-LD MUST be limited to the types `Person`, `WebSite`, and `SoftwareApplication`, used only for verified, approved facts. The mapping is fixed: Home emits `WebSite` and `Person`; each published product page emits `SoftwareApplication`; no other page emits JSON-LD.
- **FR-050**: Every structured-data property MUST be supported by approved visible content or an approved identity record. Missing facts MUST be omitted, not inferred.
- **FR-051**: JSON-LD MUST NOT include `aggregateRating`, `review`, `rating`, `offers`, `price`, `availability`, or any equivalent claim that is not explicitly approved. Product availability MUST NOT be encoded as structured data.
- **FR-052**: `SoftwareApplication` data MAY appear only for a published product with an approved name and description. It MUST NOT imply a release, installation, download, price, or availability status.
- **FR-053**: `Person` data MAY include only approved identity facts such as name, role, and approved profile links. Contact details MUST NOT appear unless separately approved for publication.
- **FR-054**: `WebSite` data MAY be emitted only when its required values, including the site URL, are approved. URL-bearing structured data MUST be withheld while the base URL is unapproved.
- **FR-055**: JSON-LD MUST match the visible page and locale, MUST be valid JSON, and MUST be present in the prerendered HTML when emitted.

### 4.8 Bilingual parity and URL rules

- **FR-056**: Every published English page MUST have its Spanish counterpart under the D-017 `/es/` path, and every Spanish page MUST have its English counterpart.
- **FR-057**: Each published pair MUST carry equivalent approved metadata, equivalent indexability, and equivalent Open Graph and structured-data facts. Neither locale may be a reduced experience.
- **FR-058**: The URL MUST determine the locale. No redirect, stored preference, browser language, or client state may cause an English URL to serve or index Spanish metadata, or the reverse.
- **FR-059**: The language switcher MUST point to the equivalent URL in the other language and agree with the reciprocal `hreflang` target.
- **FR-060**: No duplicate indexable URL may exist for the same page and locale. Home must use `/` and `/es/`; product paths must follow D-017 without a trailing slash; preview paths must never enter the production output.

### 4.9 Single source of truth and automated checks

- **FR-061**: Page metadata, publication state, indexability approval, base URL, share assets, robots rules, and sitemap entries MUST derive from one authoritative set of records. Duplicated hand-maintained lists are prohibited.
- **FR-062**: Automated checks MUST cover metadata presence and approval status, uniqueness, locale parity, robots rules, prerendered head content, Open Graph completeness, JSON-LD allowed facts, and robots/sitemap consistency.
- **FR-063**: Automated checks MUST fail on any missing, pending, duplicate, contradictory, preview-leaking, or fabricated value. They MUST NOT substitute fixture values for missing owner approvals.
- **FR-064**: The canonical quality gates defined by the constitution MUST pass with zero warnings before the feature is considered complete.
- **FR-065**: Automated checks MUST verify the semantic audit outcomes in FR-033 through FR-037 on every published page and locale.

### 4.10 Governance boundaries

- **FR-066**: This feature MUST NOT add analytics or tracking, a CMS, a backend, authentication, link building, paid SEO, a third language, or new routes.
- **FR-067**: This feature MUST NOT add a dependency, SSG framework, router, or i18n library without a separate approved decision.
- **FR-068**: This feature MUST NOT change approved design tokens, page composition, product content, or the D-017 URL strategy as a side effect.
- **FR-069**: This feature MUST NOT claim search-engine acceptance, ranking, or WCAG 2.2 AA conformance publicly.
- **FR-070**: Any unresolved approval MUST be recorded as an open decision and surfaced to the owner rather than resolved by implementation convenience.

### Key Entities

- **Page metadata record** — One record per page and locale, containing the page identity, URL path, approved title key/value, approved description, robots directive, status (`pending` or `approved`), and approval reference.
- **Share record** — The approved Open Graph title, description, image reference, image alternative text, type, and locale mapping for a page and locale.
- **Share image asset record** — The asset path or identifier, dimensions, rights statement, and approval reference. No asset exists in an approved state without recorded rights.
- **Site origin record** — The single approved absolute base URL and its approval reference, or an explicit unapproved state. It is the only source for absolute URLs.
- **Publication and indexability record** — The product publication state, the owner's SEO indexability approval, and the resulting indexable/noindex decision for both locales.
- **URL pair** — The English root path and Spanish `/es/` path for a page, plus its preview status under D-017.
- **Sitemap entry** — A published, indexable absolute URL with optional matched language alternates. Preview, not-found, and noindex routes are never entries.
- **Structured-data record** — The allowed type and the approved subset of facts used for JSON-LD, with all unverified properties omitted.

## 5. Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of published page/locale pairs have an approved, unique title and description; zero published records rely on a placeholder, brand-only fallback, or pending copy.
- **SC-002**: Zero duplicate titles or descriptions across the published page and locale set; every title and description identifies its specific page and language.
- **SC-003**: Before a base URL is approved, 100% of published pages emit zero canonical and zero `hreflang` links; after approval, 100% emit exactly one self-canonical and the three reciprocal links (`en`, `es`, `x-default`).
- **SC-004**: 100% of released published pages emit a complete, valid Open Graph record backed by an approved image; zero fabricated, relative, placeholder, or partial records.
- **SC-005**: 100% robots correctness: every published indexable page reports `index`; every pending, unpublished, non-public, preview, and not-found page reports `noindex`; exactly one indexable page exists per published product per language.
- **SC-006**: Crawlers receive the complete approved metadata for 100% of published pages without executing JavaScript, including the document language and all emitted canonical, sharing, and structured-data values.
- **SC-007**: 100% of published pages pass the semantic audit: one `h1`, ordered headings, one main landmark, labelled navigation and footer, descriptive links, and a URL-matching `lang`.
- **SC-008**: `sitemap.xml` contains exactly the published, indexable URL set and zero preview, not-found, noindex, non-public, or duplicate entries; `robots.txt` is consistent with that policy and references the sitemap only at its approved absolute location.
- **SC-009**: 100% of emitted JSON-LD is valid, limited to approved facts, and contains zero rating, review, price, or availability claims; every emitted fact matches visible approved content.
- **SC-010**: 100% of published English pages have an equivalent approved Spanish page with equivalent metadata, sharing, structured data, and indexability; zero one-sided indexable pairs.
- **SC-011**: Automated checks detect and fail on missing or pending approvals, duplicate or non-parity metadata, robots violations, missing initial-HTML metadata, Open Graph incompleteness, sitemap/robots inconsistency, and unapproved structured data, using real approval and publication records rather than fabricated values.
- **SC-012**: Release validation reports zero unresolved SEO blockers; any unmet owner decision from §8 keeps the release blocked.

## 6. Acceptance Criteria

### Approved copy

- **AC-001**: For every published page/locale, both a title and a description resolve to an approved record with an approval reference; a pending record fails the check.
- **AC-002**: Titles and descriptions are unique across the published set, and the check rejects duplicates and near-duplicates.
- **AC-003**: A description containing an invented claim, availability statement, metric, or keyword-stuffed phrase fails review.
- **AC-004**: The English and Spanish records are each complete; the English fallback cannot satisfy the Spanish release check.

### Social sharing

- **AC-010**: With all approvals present, each released page emits the complete Open Graph field set with an approved absolute image.
- **AC-011**: `og:url` equals the self-canonical, `og:image` is absolute, `og:image:alt` is present, and the locale/alternate fields are reciprocal.
- **AC-012**: With any required approval missing, no Open Graph record is emitted for that page/locale.
- **AC-013**: An unapproved, missing-rights, generated, or placeholder image fails the check.

### Canonical and `hreflang`

- **AC-020**: With the base URL approved, each indexable published page emits one self-canonical using its exact D-017 path.
- **AC-021**: With the base URL approved, each published pair emits reciprocal `en`, `es`, and `x-default` links, with `x-default` pointing to English.
- **AC-022**: With the base URL unapproved, zero canonical and zero `hreflang` links are emitted.
- **AC-023**: `hreflang` never references a preview, not-found, noindex, non-public, or missing URL.
- **AC-024**: Canonical, Open Graph URL, sitemap entry, and language-switcher target agree.

### Robots

- **AC-030**: A published page with both approved locale records and approved indexability emits `index`; any missing condition emits `noindex`.
- **AC-031**: Preview, not-found, unpublished, and non-public pages emit `noindex` in both locales.
- **AC-032**: Exactly one product detail URL per product per language is indexable; no alternative or preview route is indexable.
- **AC-033**: No page emits conflicting robots or canonical signals.

### Semantic structure and prerendering

- **AC-040**: Every published page has exactly one visible `h1` and no skipped heading levels.
- **AC-041**: Every published page has one main landmark, labelled navigation, a footer landmark, and descriptive link text.
- **AC-042**: English root pages emit `lang="en"` and Spanish `/es/` pages emit `lang="es"`.
- **AC-043**: Fetching any released page without JavaScript yields its approved title, description, robots, and any approved canonical, `hreflang`, Open Graph, and JSON-LD values.
- **AC-044**: The hydrated metadata matches the prerendered metadata for the same page and locale.

### Robots and sitemap

- **AC-050**: The sitemap contains every published indexable URL exactly once and no other URL.
- **AC-051**: The sitemap contains no preview, not-found, noindex, non-public, unpublished, or duplicate URL.
- **AC-052**: Every sitemap location is absolute and derived from the approved base URL; generation fails when the base URL is unapproved.
- **AC-053**: `robots.txt` references the approved sitemap location and does not present any non-public or preview route as indexable.
- **AC-054**: A metadata or publication change that is not reflected in the sitemap or robots policy fails the consistency check.

### Structured data

- **AC-060**: Only the mapped JSON-LD records are emitted: Home emits `WebSite` and `Person`; each published product page emits `SoftwareApplication`; no other page emits JSON-LD; every property is verified and approved.
- **AC-061**: No rating, review, price, offer, or availability claim appears in JSON-LD.
- **AC-062**: URL-bearing structured data is absent while the base URL is unapproved.
- **AC-063**: JSON-LD is valid, matches the visible locale content, and appears in the prerendered HTML when emitted.

### Parity and automation

- **AC-070**: Every published English URL has an equivalent Spanish URL under `/es/`, and every published Spanish URL has an English counterpart.
- **AC-071**: Both locales of a pair have equivalent approved metadata and indexability; a one-sided pair is `noindex`.
- **AC-072**: Automated checks fail on missing, pending, duplicate, contradictory, preview-leaking, or fabricated metadata, and pass only with real approval records.
- **AC-073**: The canonical quality gates pass with zero warnings.

## 7. Assumptions

- The existing metadata infrastructure and prerender step are reused and completed; this feature does not choose a new rendering strategy, router, or i18n library.
- The indexable published set is Home, Walday, and Walplay in both locales (SEO-OD-03 approved 2026-12-11). Preview pages and the not-found pages are never published indexable pages.
- D-018 establishes Walday and Walplay as published functional prototypes, and SEO-OD-03 confirms their indexability. No product status is changed by this specification.
- The approved base URL is `https://walfolio.waldir04.workers.dev/` (owner decision 2026-12-11), a single absolute origin applied to both locales. It is stored without a trailing slash and combined with the D-017 paths for output.
- `og:type` is `website` for all published pages unless the owner approves a different type.
- `og:locale` uses the conventional `en_US` and `es_ES` mapping with the other locale as the alternate, unless the owner approves a different mapping.
- Copy and share images are owner-approved. SEO titles, descriptions, and share copy may be condensed from the approved visible copy; share images may be 1200×630 crops derived from existing approved assets, with rights recorded from that approval. Engineering does not invent copy or imagery, choose new assets, or infer rights.
- A pending or unapproved value is represented explicitly as pending and is never rendered as final text, image, domain, or structured-data fact.
- The existing design tokens, page composition, and approved content are unchanged. No token change is required for this feature.
- The owner approved the copy source, base URL, product indexability, share-image reuse and final alt text on 2026-12-11 (§8). The corresponding per-page records and derived share assets have been implemented and validated; release readiness is recorded in §11.
- Accessibility validation remains required under D-014; this feature must not regress keyboard, focus, contrast, or semantics. No public conformance claim is made.

## 8. Owner Decisions (Approval Records)

These decisions are reserved to the owner and MUST NOT be resolved by implementation convenience. SEO-OD-01 through SEO-OD-05 were approved on 2026-12-11; the recorded values are authoritative and are prerequisites for the related requirements and for release.

| ID | Decision needed | Current state | Blocks |
| --- | --- | --- | --- |
| **SEO-OD-01** (OQ-15) | Approve the English and Spanish titles, descriptions, and share copy for every published page and locale, with approval references | **Approved 2026-12-11**: the owner approved deriving SEO copy from existing approved visible copy, condensed or adapted for SEO without inventing claims. Per-page records must still cite this approval reference. | FR-001–FR-008, FR-009–FR-011, FR-017, SC-001–SC-002, indexability and release |
| **SEO-OD-02** (OQ-24) | Approve the single absolute production base URL used for canonical, `hreflang`, Open Graph URLs, sitemap locations, and URL-bearing structured data | **Approved 2026-12-11**: `https://walfolio.waldir04.workers.dev/`, normalized without a trailing slash in configuration and combined with the D-017 paths for output | FR-014, FR-018–FR-024, FR-041, FR-044, FR-046, FR-054, SC-003, SC-008, SC-009, release |
| **SEO-OD-03** (D-012/D-018) | Confirm SEO indexability for Home, Walday, and Walplay in both locales | **Approved 2026-12-11**: Home, Walday, and Walplay are indexable in English and Spanish, each qualifying under FR-025 once its per-page metadata record is complete | FR-025–FR-031, SC-005, SC-008, SC-010, release |
| **SEO-OD-04** (OQ-23) | Approve the share image asset or assets and their rights, dimensions, and alternative text for each published page and locale | **Approved 2026-12-11**: existing approved assets (hero portrait, product captures) may be used through 1200×630 crops derived from them, with rights recorded from the existing approval. Alternative text is approved separately under SEO-OD-05. | FR-012–FR-017, SC-004, release |
| **SEO-OD-05** (alt approval) | Approve the per-page/locale `og:image:alt` text for Home, Walday and Walplay | **Approved 2026-12-11**: the owner approved the final alt text in both catalogues; share records cite this reference and Open Graph is emitted. | FR-009–FR-017, SC-004, release |

Because these decisions are recorded, canonical, `hreflang`, Open Graph records, sitemap locations, and URL-bearing structured data may be emitted once the corresponding per-page metadata records are complete. If an approval is later withdrawn or changed, the affected output MUST be withheld or regenerated, and the site MUST NOT be presented as release-ready until the replacement approval is recorded.

## 9. Out of Scope

- Analytics, tracking, measurement, or third-party tags (OI-18 / OD-09).
- CMS, backend, authentication, APIs, form services, or message storage.
- Link building, backlink outreach, paid search, paid social, or advertising.
- Performance work unrelated to SEO. Performance improvements require a separate measured justification.
- Creating copy, translations, images, logos, or any fabricated metadata value.
- A third language, additional product pages beyond the published set, or new routes.
- Design-token, visual-composition, or product-content changes.
- Search Console submission, domain verification, hosting configuration, or deployment changes beyond the approved release pipeline.
- Public claims of search ranking, indexing acceptance, or WCAG conformance.
- Automatic commits, tags, releases, or deployments.

## 10. Dependencies

- The approved metadata, publication, and asset records referenced in §8.
- The existing route pairs and publication rules in D-017 and D-018.
- The existing prerender and metadata infrastructure, extended without a new dependency or rendering strategy.
- The approved design, content, and product records that supply verified facts for JSON-LD.
- The standard quality gates and accessibility validation defined by the constitution.

## 11. Release Readiness

This feature is release-ready only when:

1. SEO-OD-01 through SEO-OD-05 are approved and recorded (2026-12-11).
2. Every published page and locale has an approved title, description, and complete share record.
3. The approved base URL is present and every canonical, `hreflang`, Open Graph URL, sitemap entry, and URL-bearing structured-data value agrees with it.
4. Robots rules match publication and indexability exactly; every pending or non-public route is `noindex`.
5. The prerendered HTML contains the complete metadata without JavaScript.
6. The semantic audit passes on every published page and locale.
7. `robots.txt` and `sitemap.xml` contain exactly the intended public URL set and no preview, not-found, noindex, non-public, unpublished, or duplicate routes.
8. JSON-LD contains only approved, verified facts and no rating, review, price, or availability claims.
9. English and Spanish parity is complete, with no one-sided indexable pair.
10. All automated checks and quality gates pass with zero warnings and no fabricated values.

Failure of any condition keeps the release blocked; selected pages may remain `noindex` while the rest of the site is validated, but no page may be presented as having complete SEO metadata until its approvals exist.
