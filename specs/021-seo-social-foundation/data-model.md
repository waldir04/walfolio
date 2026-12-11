# Data Model: SEO and Social-Sharing Foundation

**Feature**: `021-seo-social-foundation` | **Date**: 2026-12-11

This model describes the authoritative records and their resolved outputs. It defines shapes,
relationships and validation rules; it does not approve copy. All copy values live in the i18n
catalogues and all approval references are recorded with the value.

## 1. Entities

### 1.1 Site origin (`SiteOrigin`)

The only source of absolute URLs.

| Field | Type | Rule |
| --- | --- | --- |
| `baseUrl` | `string \| null` | Approved value `https://walfolio.waldir04.workers.dev`, stored without a trailing slash. `null` means no absolute URL may be emitted. |
| `approvalReference` | `string \| null` | `SEO-OD-02` when approved; `null` otherwise. |

Invariants:

- Absolute URLs are built only by joining `baseUrl` with a D-017 path.
- No placeholder, inferred, relative or environment-derived origin may substitute for `null`.
- Changing the origin invalidates every canonical, alternate, OG URL, sitemap location and
  URL-bearing JSON-LD value (FR-024).

### 1.2 Page metadata record (`PageMetadata`)

One record per page and locale, keyed by `PageKey`:

`home`, `homeEs`, `walday`, `waldayEs`, `walplay`, `walplayEs`, `notFound`, `notFoundEs`.

| Field | Type | Rule |
| --- | --- | --- |
| `pairId` | `UrlPairId` | Links the record to its English/Spanish URL pair. |
| `path` | `string` | Must equal the pair path for the record's locale. |
| `status` | `'pending' \| 'approved'` | Discriminant. |
| `titleKey` | `TranslationKey` | Approved records must resolve to non-empty text; pending records use the fallback key only. |
| `descriptionKey` | `TranslationKey \| null` | Non-null only for approved records. |
| `share` | `PageMetadataShare \| null` | Non-null only for approved records with a complete share input. |
| `approvalReference` | `string \| null` | Non-empty only for approved records; `SEO-OD-01` for published pages. |

There is no stored `robots` field. Robots is derived (§2).

### 1.3 Share record (`PageMetadataShare`)

| Field | Type | Rule |
| --- | --- | --- |
| `titleKey` | `TranslationKey` | Must resolve; normally the same key as the page title. |
| `descriptionKey` | `TranslationKey` | Must resolve; normally the same key as the page description. |
| `image` | `ShareImageRecord` | See §1.4. |

The share record is emitted only when the image record is fully approved, including alt approval.

### 1.4 Share image record (`ShareImageRecord`)

| Field | Type | Rule |
| --- | --- | --- |
| `src` | `string` | Repository path under `/og/`, for example `/og/home.jpg`. |
| `width` | `number` | Exactly `1200`. |
| `height` | `number` | Exactly `630`. |
| `source` | `string` | Approved source asset path. |
| `rights` | `string` | Non-empty rights statement derived from SEO-OD-04. |
| `imageApprovalReference` | `string` | `SEO-OD-04`. |
| `altKey` | `TranslationKey \| null` | Proposed/approved alt copy key in the catalogue. A non-null key alone does not permit emission. |
| `altApprovalReference` | `string \| null` | Non-empty only when the owner has approved this page/locale alt text; emission requires both a key and this reference. |

**State machine**:

```text
missing -> proposed -> approved
```

- `proposed`: source, rights and dimensions exist, and a proposed alt key may exist, but
  `altApprovalReference` is null. The image may not be emitted.
- `approved`: dimensions verified, rights recorded, alt key and alt approval present. The image may
  be emitted.
- Withdrawal of rights or alt approval returns the record to `proposed` and suppresses the entire
  Open Graph record.

### 1.5 Indexability approval (`IndexabilityApproval`)

| Field | Type | Rule |
| --- | --- | --- |
| `pairId` | `'home' \| 'walday' \| 'walplay'` | Published, non-preview pairs only. |
| `approved` | `boolean` | True only with an owner reference. |
| `approvalReference` | `string \| null` | `SEO-OD-03` when approved. |

Not-found and preview pairs have no approval record and are always `noindex`.

### 1.6 URL pair (`UrlPair`)

Existing model, unchanged shape:

| Pair | English | Spanish | Preview |
| --- | --- | --- | --- |
| `home` | `/` | `/es/` | No |
| `walday` | `/products/walday` | `/es/products/walday` | No |
| `walplay` | `/products/walplay` | `/es/products/walplay` | No |
| `notFound` | `/404.html` | `/es/404.html` | No |
| `previewHome` | `/preview.html` | `/es/preview.html` | Yes |
| `previewWalday` | `/preview/products/walday/` | `/es/preview/products/walday/` | Yes |
| `previewWalplay` | `/preview/products/walplay/` | `/es/preview/products/walplay/` | Yes |

### 1.7 Resolved page SEO (`ResolvedPageSeo`)

The immutable payload consumed by the prerender injector and the client head applier.

| Field | Type | Emission rule |
| --- | --- | --- |
| `lang` | `'en' \| 'es'` | Always matches the record locale. |
| `title` | `string` | Always present; approved copy or the explicit pending fallback. |
| `description` | `string \| null` | Approved records only. |
| `robots` | `'index' \| 'noindex'` | Derived (§2). |
| `canonical` | `string \| null` | Only when `robots === 'index'` and the origin is approved. |
| `alternates` | `readonly AlternateLink[]` | Empty unless both locales are indexable and the origin is approved; otherwise exactly `en`, `es`, `x-default` with `x-default` = English. |
| `openGraph` | `OpenGraphRecord \| null` | Only when the page is indexable, the record is approved, the share image is approved (including alt), and the origin is approved. |
| `structuredData` | `readonly JsonLdRecord[]` | Only for Home (`WebSite`, `Person`) and published product pages (`SoftwareApplication`) when indexable and all required facts are approved. |

### 1.8 Open Graph record (`OpenGraphRecord`)

| Field | Rule |
| --- | --- |
| `title` | Approved page title. |
| `description` | Approved page description. |
| `type` | `website`. |
| `url` | Absolute; must equal `canonical`. |
| `image` | Absolute URL of an approved share image. |
| `imageWidth` / `imageHeight` | `1200` / `630`; must match the file. |
| `imageAlt` | Approved locale alt text. |
| `locale` | `en_US` or `es_ES`. |
| `localeAlternate` | The other locale. |

### 1.9 JSON-LD record (`JsonLdRecord`)

Discriminated union of `WebSite`, `Person`, `SoftwareApplication`. See
`contracts/structured-data.md` for the exact allowed properties.

### 1.10 Sitemap entry (`SitemapEntry`)

| Field | Rule |
| --- | --- |
| `loc` | Absolute URL from the approved origin and exact D-017 path. |
| `alternates` | Reciprocal `en`, `es`, `x-default` entries identical to the page `hreflang`. |
| `lastmod` / `changefreq` / `priority` | Never present. |

### 1.11 Robots policy (`RobotsPolicy`)

| Field | Rule |
| --- | --- |
| `userAgent` | `*`. |
| `allow` | `/`. |
| `disallow` | `/preview`, `/es/preview`. |
| `sitemap` | `<origin>/sitemap.xml` only when the origin is approved. |

## 2. Indexability derivation

```text
resolveRobots(pairId, recordEn, recordEs, approvals, catalog):
  if pair.preview -> noindex
  if pairId == notFound -> noindex
  if product pair and product.publication != published -> noindex
  if approvals[pairId].approved != true -> noindex
  if recordEn.status != approved or recordEs.status != approved -> noindex
  if recordEn.descriptionKey == null or recordEs.descriptionKey == null -> noindex
  if either record has an empty title/description after resolution -> noindex
  otherwise -> index
```

Both locales receive the same result. A one-sided approved pair cannot occur.

## 3. Page/locale record set

| Key | Pair | Locale | Title source | Description source | Share image | Intended robots |
| --- | --- | --- | --- | --- | --- | --- |
| `home` | `home` | en | approved role + brand | approved hero body, first sentence | `/og/home.jpg` | `index` |
| `homeEs` | `home` | es | approved role + brand | approved Spanish hero body, first sentence | `/og/home.jpg` | `index` |
| `walday` | `walday` | en | product name + approved summary phrase | approved Walday summary/introduction | `/og/walday-en.jpg` | `index` |
| `waldayEs` | `walday` | es | product name + approved Spanish summary phrase | approved Spanish Walday summary | `/og/walday-es.jpg` | `index` |
| `walplay` | `walplay` | en | product name + approved summary phrase | approved Walplay summary/introduction | `/og/walplay-en.jpg` | `index` |
| `walplayEs` | `walplay` | es | product name + approved Spanish summary phrase | approved Spanish Walplay summary | `/og/walplay-es.jpg` | `index` |
| `notFound` | `notFound` | en | approved fallback title | none | none | `noindex` |
| `notFoundEs` | `notFound` | es | approved fallback title | none | none | `noindex` |

Preview documents are not part of this record set and are never prerendered.

## 4. Validation rules

| Rule | Requirement |
| --- | --- |
| Every published record is `approved` with a non-empty `approvalReference`. | FR-001, AC-001 |
| All six titles and six descriptions are non-empty after locale resolution. | FR-001, FR-002, FR-003 |
| Titles and descriptions are unique across the six pairs; near-duplicates fail. | FR-004, AC-002 |
| English and Spanish records are independently complete; the fallback does not satisfy Spanish. | FR-005, FR-006, AC-004 |
| A pending or stale record cannot be indexable. | FR-007, FR-008 |
| Open Graph exists only when every input and the alt approval exists. | FR-009, FR-014–FR-017 |
| The image is absolute, under `/og/`, exists, and is 1200×630. | FR-012–FR-014 |
| Canonical exists only for indexable pages with an approved origin. | FR-018–FR-024, AC-020–AC-024 |
| Exactly one `en`, one `es` and one `x-default` alternate for each indexable pair; `x-default` is English. | FR-019, AC-021 |
| Robots is pair-level and derived; preview, not-found, unpublished and pending are `noindex`. | FR-025–FR-032 |
| The document `lang` matches the record locale. | FR-037, AC-042 |
| Sitemap contains exactly the indexable absolute URLs, once each, with matching alternates. | FR-043–FR-046 |
| `robots.txt` is consistent with the sitemap and exposes no preview path. | FR-041, FR-042 |
| JSON-LD is limited to the allowed types/properties and contains no rating, review, price, offer or availability. | FR-049–FR-055 |
| No preview document, tag or route enters the production output. | FR-040, AC-051 |

## 5. State transitions

### Page metadata record

```text
pending -> approved
approved -> stale (copy or approval changes) -> approved (new reference)
approved -> pending/withheld (approval withdrawn) -> noindex + blocked release
```

- `pending` never emits a description, OG record, canonical or URL-bearing structured data.
- `stale` is represented by a changed copy key with an unchanged approval reference; validation
  rejects it until the reference is renewed.
- Withholding a pair makes both locales `noindex` and removes it from the sitemap.

### Share image

```text
proposed -> approved (rights + alt approval) -> withdrawn (rights/alt revoked)
```

### Site origin

```text
approved -> changed (new value) -> regenerate every absolute URL
approved -> null (withdrawn) -> zero absolute URLs, release blocked
```

## 6. Relationships

```text
SiteOrigin 1 ── * absolute URLs
UrlPair    1 ── 2 PageMetadata (en, es)
PageMetadata 1 ── 0..1 PageMetadataShare
PageMetadataShare 1 ── 1 ShareImageRecord
IndexabilityApproval 1 ── 1 UrlPair (published pairs only)
UrlPair 1 ── 0..1 SitemapEntry (only when indexable)
ResolvedPageSeo 1 ── 0..1 OpenGraphRecord
ResolvedPageSeo 1 ── 0..* JsonLdRecord
```

No entity stores a second copy of another entity's decision. In particular, robots, canonical,
sitemap presence and OG presence are computed, not authored.
