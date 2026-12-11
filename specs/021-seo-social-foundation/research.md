# Research: SEO and Social-Sharing Foundation

**Feature**: `021-seo-social-foundation` | **Date**: 2026-12-11

All Technical Context unknowns are resolved by the constitution, the accepted decisions, and the
current repository implementation. No `NEEDS CLARIFICATION` remains.

## R1. Record topology and single source of truth

**Decision**: Keep `src/shared/config/site.ts` as the authoritative record and URL-pair module, and
add a `src/shared/seo` slice for derivation and emission. A page/locale record carries `pairId`,
`path`, approved `titleKey`/`descriptionKey`, an approved share record, and approval references.
Indexability is derived, not stored in the record.

**Rationale**: The existing `PageMetadata` union already models `pending` versus `approved` and is
consumed by page content, entries and the locale provider. Extending it preserves one source instead
of creating a parallel SEO registry that could drift. Separating pure resolvers keeps SEO rules out
of pages and components (Principles I and IV). Removing the hand-written `robots` field enforces
FR-029: the directive cannot diverge from the same approval/publication records used by the head,
the sitemap and robots.txt.

**Alternatives considered**:

- A second `seoRecords` registry keyed by path: rejected because it duplicates page identity and
  indexability and invites drift (FR-061).
- A JSON or front-matter content source: rejected; the MVP authors content in TypeScript
  catalogues, and adding a content pipeline is out of scope.
- Storing `robots` per record: rejected; it permits a manual decision to disagree with publication
  and sitemap state.

## R2. Pair-level indexability derivation

**Decision**: One function derives `index`/`noindex` for a page/locale from:
`pair.preview === false`, `pair.id !== 'notFound'`; for products, `publication === 'published'`;
an explicit `SEO-OD-03` indexability approval for the pair; and both the English and Spanish
records being approved with non-empty titles and descriptions. Any false condition makes both
locales `noindex`.

**Rationale**: FR-025 and FR-027 make indexability pair-level and approval-driven. Deriving in one
place prevents a one-sided indexable pair and keeps robots, canonical, sitemap and page metadata
consistent. The existing product publication aggregate already models product publication; the
feature adds only the SEO approval input.

**Alternatives considered**:

- Per-locale indexability: rejected; it can create broken `hreflang` reciprocity and violates
  FR-027.
- Indexing whenever a record is `approved`: rejected; a product can be unpublished or expressly
  withheld while its copy record exists.
- Treating `pending` metadata as indexable with missing tags: rejected; FR-026 and SC-005 prohibit
  it.

## R3. Copy derivation and approval references

**Decision**: Add six title keys and six description keys (three pages × two locales) to the i18n
catalogues. Titles combine the approved brand or product name with an approved role/summary phrase;
descriptions condense the first approved sentence of the hero body or product summary/introduction.
Every record cites `SEO-OD-01`. Spanish copy is authored from the existing approved Spanish
catalogue, never machine-translated.

**Rationale**: The 2026-12-11 owner decision (SEO-OD-01) explicitly permits condensing or adapting
approved visible copy for SEO without adding claims. Keeping copy in the catalogues preserves
Principle VII and the existing locale resolution. Referencing existing keys where possible
(such as `hero.headline`, `ecosystem.products.walday.summary`) reduces duplicated prose.

**Alternatives considered**:

- New standalone SEO prose: rejected; it would be unapproved copy and could invent claims.
- Runtime translation: rejected; machine translation and invented Spanish are prohibited.
- Reusing only `meta.title` for all pages: rejected by FR-002 and FR-004 (uniqueness).

## R4. Head emission and prerender/client parity

**Decision**: A single resolver returns the complete head payload. `scripts/prerender.ts` injects
it into built HTML after removing all managed tags; `shared/seo/ui/documentHead.ts` applies the same
payload on hydration with the same removal-then-insert behavior. A test renders the resolved DOM and
the injected shell from the same inputs and compares their managed metadata.

**Rationale**: FR-038, FR-039 and AC-043 require crawler-visible and hydration-identical metadata.
Two independent emitters would drift. Removal-then-insert makes both paths idempotent, including
Strict Mode's double effect in development and repeated locale changes. Server rendering already
uses the same view models as the client, so extending the existing injection point is the smallest
change.

**Alternatives considered**:

- Client-only metadata: rejected; crawlers that do not execute JavaScript would see nothing
  (D-017, Principle X).
- A head-management library (for example React Helmet or `react-helmet-async`): rejected; it is a
  new dependency, and the required tags are a small fixed set.
- Duplicating the tag list in the prerender script and the client: rejected; FR-061 prohibits
  duplicated hand-maintained metadata logic.

## R5. Robots directive representation

**Decision**: Indexable documents emit `<meta name="robots" content="index, follow">`; non-indexable
documents emit `<meta name="robots" content="noindex">`. The resolver never emits both and never
emits a canonical with `noindex`.

**Rationale**: SC-005 says every published indexable page "reports `index`", so an explicit
directive is clearer than relying on the default. `follow` is a standard, non-claiming crawl
directive. `noindex` without `nofollow` lets crawlers follow links out of the not-found page.

**Alternatives considered**:

- Omitting `robots` for indexable pages: valid by default but does not literally report `index`.
- `noindex, nofollow` for the not-found page: rejected; it would block link discovery from the
  not-found page without a requirement to do so.
- X-Robots-Tag headers: rejected; hosting configuration is out of scope and static files are
  sufficient.

## R6. Open Graph composition and locale mapping

**Decision**: Every released page emits `og:title`, `og:description`, `og:type` (`website`),
`og:url`, `og:image`, `og:image:width` (`1200`), `og:image:height` (`630`), `og:image:alt`,
`og:locale`, and `og:locale:alternate`. Locale values are `en_US` and `es_ES`; the alternate is the
other locale. OG copy reuses the approved page title/description record so visible and share copy
cannot diverge. No Twitter card tags are added.

**Rationale**: FR-009 through FR-016 require an atomic, absolute, approved record. Reusing the
approved title/description satisfies FR-011 without a second approval set. The locale mapping is
the spec assumption (§7) and is conventional. Dimensions remove preview ambiguity and are verified
against the actual files. The spec does not require Twitter cards, so adding them would be scope
creep.

**Alternatives considered**:

- Separate share title/description strings: allowed by the spec but rejected as unnecessary
  duplication and an extra approval surface.
- `og:type=article` or `profile`: rejected; `website` is the spec default and makes no unsupported
  claim.
- Locale values `en`/`es` only: rejected; Open Graph expects `language_TERRITORY`, and the spec
  records `en_US`/`es_ES` as the approved assumption.

## R7. Share image derivation, rights, and alt approval

**Decision**: Commit five static 1200×630 derivatives under `public/og/`: `home.jpg` (locale-neutral
hero portrait crop), `walday-en.jpg`, `walday-es.jpg`, `walplay-en.jpg`, `walplay-es.jpg` (from the
approved localised captures). The share record stores source, dimensions, rights derived from
SEO-OD-04, image approval reference, alt key and alt approval reference. Per-page/locale alt
approval was subsequently recorded as SEO-OD-05; without it the record cannot emit Open Graph.

**Rationale**: The spec permits existing approved assets through 1200×630 crops with rights
recorded from the existing approval (SEO-OD-04). Committing the crops avoids a new image-processing
dependency and keeps the build deterministic. Localised product crops avoid showing English UI on
the Spanish share card. The spec explicitly states that alt text must still be approved per page and
locale, so the plan must not self-approve invented alt copy. A missing alt approval suppresses the
whole OG record (FR-016) and fails the release check (SC-012), which is the honest outcome.

**Alternatives considered**:

- Build-time cropping with `sharp` or ImageMagick: rejected; new dependency or external tool and
  non-reproducible output.
- Reference the raw captures directly: rejected; they are not 1200×630 and may be unsuitable for
  previews (FR-013).
- Generate placeholder or programmatic share images: rejected; fabricated imagery is prohibited.
- Treat existing visible image alt text as SEO alt approval: rejected; SEO-OD-05 records a separate
  owner approval of the final per-page/locale alt text.

## R8. JSON-LD subset

**Decision**: Home emits one `WebSite` node and one `Person` node; each published product page emits
one `SoftwareApplication` node. Allowed properties are limited to approved facts:
`WebSite` — `@context`, `@type`, `name`, `url`, `inLanguage`;
`Person` — `@context`, `@type`, `name`, `jobTitle`, `url`, `sameAs` (approved LinkedIn and GitHub);
`SoftwareApplication` — `@context`, `@type`, `name`, `description`, `url`, `inLanguage`.
No category, operating system, offers, price, availability, rating, review, aggregate rating, email
or telephone is emitted.

**Rationale**: FR-049 fixes the type-to-page mapping; FR-050 and FR-051 require verified facts and
prohibit availability or rating claims. The approved catalogue supplies the name, role, summary and
profile URLs. Omitting category/OS avoids inferring facts the owner has not approved. Email is
visible on the page, but FR-053 treats contact details as a separate publication decision, so it is
omitted from structured data.

**Alternatives considered**:

- A single `@graph` script: valid, but multiple standalone scripts are simpler to validate and edit.
- Including `applicationCategory` or `operatingSystem` from product copy: rejected; not explicitly
  approved as structured facts.
- Including `offers`/`availability`: explicitly prohibited for these prototypes.
- Home `ProfilePage` or `Person` only: rejected; the spec fixes `WebSite` + `Person`.

## R9. `robots.txt` and `sitemap.xml` generation

**Decision**: Build both inside `scripts/prerender.ts` after HTML injection, from
`shared/seo/model/siteFiles.ts` and the resolved records. `robots.txt` allows public crawling,
disallows `/preview` and `/es/preview`, and includes `Sitemap: <origin>/sitemap.xml` only with an
approved origin. `sitemap.xml` lists the six indexable absolute URLs in deterministic pair order,
with reciprocal `xhtml:link` alternates matching the page `hreflang`, and no `lastmod`,
`changefreq` or `priority`.

**Rationale**: Generating from the same resolver satisfies FR-029, FR-041 and FR-048 without a
second publication list. Disallowing preview paths prevents staging content from being crawled even
if a preview build is accidentally deployed. Omitting unverified metadata satisfies FR-047. Sitemap
alternates are optional but permitted by FR-046 and are emitted from the same values as the page, so
they add no new source of truth.

**Alternatives considered**:

- A third-party sitemap plugin: rejected; new dependency and another configuration surface.
- Hand-maintained public files: rejected by FR-061.
- `Disallow: /404.html`: rejected; a crawler must be able to fetch a noindex page to see its
  directive, and the page is not linked as public content.
- Emitting `lastmod` from build time: rejected; build time is not a verified content modification
  date.

## R10. Build-time verification

**Decision**: Add `scripts/verify-seo.ts`, run after prerender and before the existing
`check-dist.mjs`. It loads the record and resolver modules through Vite SSR, parses built HTML with
jsdom, and compares the actual head, sitemap, robots file and share assets against the resolved
records. It fails with an aggregated list, including a withdrawn share-alt approval if applicable.
`check-dist.mjs` gains only structural presence checks for the two site files.

**Rationale**: Unit tests prove the pure logic; the release gate must prove the shipped artifacts.
Using the same modules avoids a second expected-value list. jsdom is already a development
dependency, so no dependency is added. Keeping `check-dist.mjs` structural avoids importing
TypeScript or duplicating alias resolution in plain Node.

**Alternatives considered**:

- Only unit tests: rejected; they do not prove the built files were generated or agree.
- Regex-only verification: viable but brittle for JSON-LD and attribute ordering; jsdom is already
  available.
- Hardcoded expected URLs in the check: rejected; duplicated records would drift (FR-061).

## R11. Semantic audit scope

**Decision**: Add a contract test that renders every published page/locale through
`renderPageForPath` and asserts one visible `h1`, no skipped heading levels, one `main`, labelled
navigation and footer landmarks, descriptive link names, and `lang` matching the locale. Fix only
defects the audit finds; no visual change.

**Rationale**: FR-033 through FR-037 and FR-065 require automated semantic checks. Rendering the
actual page component tree exercises conditional sections, including Video Introductions and Life
Outside Code, which can change the heading outline. Existing components already use `h1`, `main`,
`nav` and `footer` landmarks, so the expected outcome is validation rather than redesign.

**Alternatives considered**:

- Manual-only review: rejected by FR-065.
- A new DOM-audit dependency: rejected; native `querySelectorAll` and jsdom cover the checks.
- Auditing only static source: rejected; conditional sections and runtime assembly determine the
  real outline.

## R12. Documentation record

**Decision**: Add `docs/decisions/D-024-seo-metadata-implementation.md` as an implementation record
for the record topology, pair-level indexability, head emission, site files and validation. It does
not create or alter an owner decision.

**Rationale**: Principle XV requires durable architectural decisions to be recorded. The feature
changes the metadata architecture and build output, so a future maintainer needs the rationale. The
record explicitly references D-017, D-010, SEO-OD-01 through SEO-OD-04 and this specification so
authority remains clear.

**Alternatives considered**:

- Updating the product overview or design documents: rejected; those are owner-governed and this
  feature changes neither product scope nor visual design.
- Leaving the rationale only in the specification: rejected; the specification directory is
  temporary under the project's Definition of Done, while the architecture is durable.
