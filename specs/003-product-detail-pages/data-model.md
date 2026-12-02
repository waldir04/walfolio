# Phase 1 Data Model: Wal Product Detail Pages

**Feature**: `003-product-detail-pages` | **Date**: 2026-11-30 | **Spec**:
[spec.md](./spec.md) | **Plan**: [plan.md](./plan.md)

This is a **content and contract model**, not a persistence model. Every record is authored in the
repository and typed in application code. There is no database, API, CMS, or runtime mutation. The
model exists to make region composition, honest content, link derivation, metadata, and publication
gating verifiable.

## 1. ProductIdentity (shared entity)

The single source for product identity, status, route, and publication, used by the landing card,
detail page, sibling navigation, and routing contract.

| Field | Type | Rules |
| --- | --- | --- |
| `id` | `'walday' \| 'walplay'` | Exactly the two approved products; the type accepts no others without a code change and a product-scope decision |
| `path` | `'/products/walday' \| '/products/walplay'` | Fixed by FR-001 and the 2026-11-30 clarification |
| `nameKey` | `TranslationKey` | Approved product name (`Walday`, `Walplay`) |
| `statusKey` | `TranslationKey \| null` | Shared with the landing card; drawn from the three approved availability states (D-012) and must be identical on both surfaces (FR-017, FR-025) |
| `summaryKey` | `TranslationKey \| null` | One-sentence description; may back the landing card and introduction |
| `publication` | `'unpublished' \| 'published'` | Owner-published flag; `published` requires the minimum publishable set, every Section 13 gate, and agreement with the derived aggregate in §12 |
| `approval` | `Approval` | `approved` requires a non-empty approval reference |

**Validation**

- Exactly two identities; ids and paths unique.
- Path matches `/products/{id}` exactly, with a leading slash and no trailing slash.
- A `published` identity requires approved status, summary, detail content, design, base URL,
  share metadata, and owner sign-off (Section 13). The current state is `unpublished`.
- A `published` identity whose derived aggregate is false is a contract violation. Tests must
  compare the catalog flag with the aggregate in §12; the flag is never an independent source of
  readiness.
- The landing card may render a detail link only when `publication === 'published'` (FR-062/FR-063).
- Sibling navigation includes an identity only when the sibling is `published` (FR-060).

## 2. ProductDetailContent (page-scoped)

One record per product, keyed by `ProductIdentity['id']`, holding the detail-page copy and approved
optional regions.

| Field | Type | Rules |
| --- | --- | --- |
| `id` | `ProductIdentity['id']` | Exactly one record per identity |
| `problem` | `LocalizedCopy \| null` | Required for publication (FR-019, FR-105) |
| `audience` | `LocalizedCopy \| null` | Rendered only when verified and approved (FR-020) |
| `overview` | `LocalizedCopy \| null` | Optional; omitted when absent (clarification 2026-11-30) |
| `capabilities` | `readonly CapabilityClaim[]` | Empty means the Features region is omitted (FR-033) |
| `technical` | `readonly TechnicalRecord[]` | Empty means the Technical region is omitted (FR-038) |
| `process` | `readonly ProcessRecord[]` | Empty means the Process region is omitted (FR-044) |
| `links` | `readonly ProjectLink[]` | Empty means the Links region is omitted (FR-053) |
| `media` | `MediaAsset \| null` | At most one; introduction only (FR-034) |
| `metadata` | `PageMetadataRecord` | Required for publication (FR-088/FR-089) |
| `approval` | `Approval` | Owner content sign-off (FR-115) |

**Validation**

- No field may contain invented copy; every non-null `LocalizedCopy` is approved and has an approval
  reference.
- Problem, name, status, description, path, title, and description form the minimum publishable set
  (FR-105). Overview is deliberately not part of it.
- `capabilities`, `technical`, `process`, and `links` contain only approved entries; presenters
  additionally drop any entry that is not representable.
- Media is a single approved visual with recorded rights and an accurate alternative text or a
  deliberate decorative role (FR-066/FR-067).

## 3. ProductStatusRecord

The single maturity record shared by the landing card and the detail page.

The current representation is `ProductIdentity.statusKey` plus the identity's approval and notes. The
table documents the logical shape; if a separate record is ever introduced, it must replace those
fields rather than duplicate them, so the two surfaces cannot diverge.

| Field | Type | Rules |
| --- | --- | --- |
| `productId` | `ProductIdentity['id']` | One record per product |
| `statusKey` | `TranslationKey \| null` | Exact approved state drawn from the three-state vocabulary (D-012); the per-product state remains pending (OD-04) |
| `approval` | `Approval` | Required before publication |
| `notes` | `string \| null` | Why pending or the approved state constraint |

**State transitions**

```text
pending (OD-04) ──owner approves a state from the D-012 vocabulary──▶ approved ──state changes──▶ pending
```

- The landing card and product page read the same record; they cannot diverge (FR-025).
- Status is rendered as text adjacent to the product name; color is never the only signal.

## 4. TemplateRegion

A named, ordered page region with a presence rule.

| Field | Type | Rules |
| --- | --- | --- |
| `id` | `'header' \| 'introduction' \| 'overview' \| 'features' \| 'technical' \| 'process' \| 'links' \| 'contact' \| 'sibling' \| 'footer'` | Unique |
| `order` | `1…10` | Exactly the spec §4.2 order |
| `headingLevel` | `1 \| 2 \| null` | Introduction is H1; content regions are H2; header/footer are landmarks; sibling navigation is an H2 region |
| `requirement` | `'required' \| 'conditional'` | Header, introduction, contact path (satisfied by the footer), and footer required; overview, features, technical, process, links, and sibling conditional |
| `presence` | `'present' \| 'omitted'` | Derived from approved content; not authored by hand |
| `blockedBy` | `readonly string[]` | Open item ids preventing publication of this region, if any |

**Validation**

- Regions render in order with no skipped heading levels.
- An `omitted` region renders no wrapper, heading, spacing block, empty card, or "coming soon"
  panel (FR-004/FR-114).
- The contact path is satisfied by the shared footer; a compact product CTA is not rendered while
  contact destinations are unapproved (SHR-06). Rows 8 and 10 therefore share the footer output and
  do not create a second contact region.

## 5. CapabilityClaim

| Field | Type | Rules |
| --- | --- | --- |
| `id` | stable string | Unique per product |
| `state` | `'implemented' \| 'in-progress' \| 'planned'` | Explicit textual state (FR-030) |
| `titleKey` | `TranslationKey \| null` | Approved capability name |
| `descriptionKey` | `TranslationKey \| null` | Approved short description |
| `evidenceId` | `string \| null` | Null while pending; resolves to an `EvidenceRecord` before publication (FR-032/FR-107) |
| `approval` | `Approval` | Approved entries only |

**Validation**

- Presenters drop entries that are not approved or lack a title/description key. An approved claim
  requires a non-null `evidenceId` that resolves to an `EvidenceRecord`.
- Grouping is by state; planned and in-progress entries never appear inside the implemented group
  (FR-031, AC-018).
- Order follows approved content; no fixed count and no percentage/rating (FR-037).
- A planned item is never described as available, usable, or demonstrated by a screenshot.

## 6. TechnicalRecord

| Field | Type | Rules |
| --- | --- | --- |
| `id` | stable string | Unique |
| `kind` | `'stack' \| 'architecture' \| 'challenge'` | Determines rendering group |
| `labelKey` | `TranslationKey \| null` | Stack technology name or record title |
| `bodyKey` | `TranslationKey \| null` | Approved explanation; required for architecture/challenge |
| `evidenceId` | `string \| null` | Null while pending; required for publication |
| `approval` | `Approval` | Approved entries only |

**Validation**

- Only technologies confirmed by product documentation (FR-039); never inferred from the product
  category or from Walfolio's own stack (AC-022).
- No credential, secret, private endpoint, internal hostname, private configuration, or personal
  data (FR-042, AC-024).
- Technology labels reuse the shared `StatusTag`/tag treatment (FR-043, AC-068).
- The region is omitted when no approved record exists (FR-038).

## 7. ProcessRecord

| Field | Type | Rules |
| --- | --- | --- |
| `id` | stable string | Unique |
| `titleKey` | `TranslationKey \| null` | Approved label |
| `bodyKey` | `TranslationKey \| null` | Approved description |
| `artifactLinkId` | `string \| null` | Existing `ProjectLink` that points to a real artifact |
| `evidenceId` | `string \| null` | Null while pending; required for publication |
| `approval` | `Approval` | Approved entries only |

**Validation**

- Spec-Driven Development may be described only when real product artifacts demonstrate it
  (FR-045/AC-025).
- No productivity, speed, quality, or cost-improvement claim without an approved measured result and
  its basis (FR-047/AC-026).
- No example, mockup, or invented artifact stands in for a real one (FR-046).
- The region is omitted when no approved record exists (FR-044).

## 8. ProjectLink

| Field | Type | Rules |
| --- | --- | --- |
| `id` | stable string | Unique per product |
| `kind` | `'source' \| 'demo' \| 'docs' \| 'other'` | Drives the visible kind label (FR-050) |
| `labelKey` | `TranslationKey` | Meaningful accessible name; no "click here" (FR-084) |
| `href` | approved absolute URL or `null` | Null while pending; never invented, guessed, or constructed from a name (FR-052) |
| `external` | boolean | External links use the safe-link behavior |
| `newContext` | boolean | Adds `target`/`rel` and the new-context announcement via `ButtonLink` |
| `lastVerified` | ISO date or `null` | Null while pending; required at release; broken links are defects (FR-055) |
| `approval` | `Approval` | Owner approval required (FR-049) |

**Validation**

- Source, demo, docs, and other are distinguishable by label; source is never labeled live and a
  deployment is never labeled source (FR-051).
- No demo action when no public demo exists (FR-053/FR-056).
- External links pass through `ButtonLink` so `rel="noopener noreferrer"` and the screen-reader
  suffix are applied consistently (FR-054).
- Absence of a link is rendered as absence, never as a disabled control.
- An approved link requires a non-null `href` and `lastVerified`; a pending link keeps both null and
  never renders a destination.

## 9. MediaAsset

| Field | Type | Rules |
| --- | --- | --- |
| `id` | stable string | Unique |
| `role` | `'meaningful' \| 'decorative'` | Decorative assets are hidden from assistive technology |
| `src` | approved path or `null` | `null` while pending |
| `altKey` | `TranslationKey \| null` | Required for meaningful images |
| `captionKey` | `TranslationKey \| null` | Optional; must not imply unavailable functionality |
| `rights` | string | Required for publication |
| `aspectRatio` | string | Required; prevents layout shift |
| `approval` | `Approval` | Owner approval required |

**Validation**

- At most one visual, in the introduction only (FR-034).
- Real capture of the actual product state; no stock, mockup, or generated substitute (FR-034).
- Contained in the content container, responsive, no horizontal overflow (FR-068/FR-069).

## 10. EvidenceRecord

| Field | Type | Rules |
| --- | --- | --- |
| `id` | stable string | Unique |
| `subjectId` | capability/technical/process id | The claim it supports |
| `source` | string | Approved documentation or verified implementation evidence |
| `verifiedOn` | ISO date | Required |
| `approvalReference` | string | Owner approval reference |

**Validation**

- Every published capability, technical, and process claim resolves to an evidence record
  (FR-032/FR-107, AC-019, SC-002).
- Missing evidence blocks publication of that claim; it never becomes an inferred claim.
- Evidence records are internal governance data and are not rendered.

## 11. LocalizedCopy and PageMetadataRecord

**LocalizedCopy**: an approved `TranslationKey` for copy, resolved through the active catalogue with
full English/Spanish parity required for publication (D-010); English fallback is defect handling
only. No machine translation (FR-100).

**PageMetadataRecord**

| Field | Type | Rules |
| --- | --- | --- |
| `titleKey` | `TranslationKey` | Identifies the product and Walfolio (FR-088) |
| `descriptionKey` | `TranslationKey \| null` | Unique, accurate, drawn from approved copy (FR-089) |
| `share` | `{ titleKey; descriptionKey; image } \| null` | Approved values only (FR-093) |
| `status` | `'pending' \| 'approved'` | `approved` requires the record and a non-empty approval reference |
| `approvalReference` | `string \| null` | `null` while pending; required and non-empty when approved |

**Validation**

- While pending, the static head uses the approved brand fallback title and emits no description,
  share tags, canonical, or `hreflang`.
- When approved, exactly one title and one description are emitted per page and locale; canonical is
  `${baseUrl}${path}` only when `baseUrl` is approved (FR-092). `hreflang` requires a distinct
  approved Spanish URL; never construct `/es` from the in-memory locale.
- Metadata text matches visible content and contains no invented claim (FR-096).

## 12. PublicationRecord

Derived aggregate; the catalog's `publication` flag is the owner's explicit publish action and must
agree with this aggregate.

```text
draft (records pending)
  └─ minimum publishable set approved + design approved + shared chrome final + base URL + share metadata + owner sign-off
       └─ publishable
            └─ owner publishes ─▶ published (landing link + sibling link + indexable; noindex removed)
                 └─ content changes ─▶ draft (link removed, noindex restored)
```

Publishable requires, per product:

1. name, one-sentence description, problem, owner-approved availability state (D-012), path,
   approved title and description (FR-105);
2. all rendered optional content approved with evidence;
3. shared chrome final with no pending markers and resolvable destinations (FR-005);
4. approved absolute base URL and share metadata (FR-092/FR-093);
5. design-document approval of the expanded template (SHR-01/SHR-08);
6. owner content sign-off (FR-115).

The aggregate accepts explicit gate inputs (design approval, final shared chrome, approved base URL,
approved share metadata, and owner sign-off) plus the content records; a missing input returns
`false`. It is exposed to tests and the release checklist; a green test run is not publication
approval, and the catalog `publication` flag must agree with it.

## 13. Approval

Shared shape used by all content records. Define it once in `entities/product` and import it in page
models; do not redeclare an equivalent shape in the home and product slices.

| Field | Type | Rules |
| --- | --- | --- |
| `status` | `'pending' \| 'approved'` | Only `approved` is publishable |
| `approvalReference` | `string \| null` | Required and non-empty when approved |
| `notes` | `string \| null` | Why pending or the approval constraint |

Pending content never renders as final copy. In development it may render a clearly marked
`PendingContent`/`AssetSlot` marker; in a release candidate it renders nothing (for conditional
content) and blocks publication.
