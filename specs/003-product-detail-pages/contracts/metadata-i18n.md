# Contract: Metadata and Internationalization

**Feature**: `003-product-detail-pages` | **Type**: Document head and locale contract

Each product page has one unique title, one accurate description, and share metadata drawn from
approved copy, resolved per active locale. No placeholder domain or unapproved claim is emitted.

## Metadata model

`PageMetadata` holds translation keys, not resolved strings:

| Field | Rule |
| --- | --- |
| `titleKey` | Resolves from the active catalogue; brand fallback while the product title is pending |
| `descriptionKey` | `null` until approved; never machine-translated |
| `share` | `null` until approved; otherwise title/description keys and an approved image |
| `status` | `pending` or `approved`; `approved` requires the record and a non-empty `approvalReference` |
| `approvalReference` | `null` while pending; required and non-empty when approved |

The active page passes its metadata to the locale provider. On every locale change the provider
re-applies the page metadata, so title, description, share tags, and `lang` never go stale
(FR-095/AC-053).

## Per-page head

| Element | Rule |
| --- | --- |
| `<html lang>` | `en` by default; updated to the active locale |
| Viewport | Present; no zoom prevention |
| `<title>` | Exactly one per page and locale; product pages identify the product and Walfolio when approved |
| Meta description | Exactly one per page and locale when approved; omitted while pending |
| Share metadata | Only approved `og:title`, `og:description`, and optional approved `og:image` |
| Canonical | Exactly one when an approved absolute base URL exists: `${baseUrl}${path}` |
| `hreflang` | Only when Spanish is approved for release, an approved base URL exists, and an approved distinct-Spanish-URL strategy exists; the in-memory locale toggle must not construct `/es` |
| Robots | `noindex` on an unpublished product page; absent on a published one |
| Structured data | None |
| Analytics / tracking | None |

- The canonical value is never `window.location`, a relative path, a guessed production URL, or a
  placeholder domain (FR-092).
- Share metadata never falls back to the landing page's values (FR-093).
- Metadata copy matches visible content and contains no invented claim (FR-096).
- Each product's title and description are unique and drawn from approved copy (FR-088/FR-089).

## Base-URL guard

| `siteConfig.baseUrl` | Canonical | `hreflang` | Publication |
| --- | --- | --- | --- |
| `null` (current) | Not emitted | Not emitted | Blocked |
| Approved absolute URL | One per page, page-specific path | Only with approved Spanish release and an approved distinct-Spanish-URL strategy | Allowed subject to other gates |

A page without an approved base URL is not published (AC-050). The guard is enforced by tests over
the real HTML and by a test-only approved fixture for the emitting branch; no production placeholder
is shipped.

## Static head vs runtime

- Each HTML entry is the crawlable source: exactly one title, and no pending description, share,
  canonical, or `hreflang`.
- Runtime application uses the same `PageMetadata` keys and updates the head on locale switch.
- There is no second authoring source. Updating approved product metadata means updating the
  `PageMetadata` record and the static head together, deliberately.
- The static head alone does not resolve DEF-01; indexability remains a release gate.

## Internationalization

- All user-facing copy resolves from structured translation resources; no hardcoded visible string
  in components (FR-097/AC-055).
- English is the default; full English and Spanish parity is required for publication (D-010). A
  missing Spanish key resolves to English only as a defect safeguard; a raw key or blank string is a
  programming error (FR-098, FR-099/AC-056).
- English and Spanish product copy is owner-approved; machine translation is prohibited and
  translations read naturally rather than literally (FR-100/AC-057). Structural interface labels
  follow the same owner-approval rule in both languages.
- Product names, technologies, and proper nouns remain unchanged across languages; other terminology
  follows the approved translation policy (FR-101).
- The language switcher works on product pages without a full reload and does not change the URL
  (FR-102/AC-058).
- Spanish text expansion must not break headings, status tags, links, or buttons at any supported
  width (FR-103).
- Spanish content provides full parity with English under OD-01 / D-010 (FR-104). A reduced page or
  fallback-dependent release does not satisfy publication.

New interface labels — region headings, back link, capability state labels, link-kind labels, and
not-found copy — live under a `product`/`notFound` catalogue namespace and are recorded in the
product content approval records. They are structural copy, not product claims.

## Verification obligations

Automated:

- Exactly one title per rendered page; description present only when approved; one description only.
- Zero canonical/`hreflang` while `baseUrl` is `null`; an approved fixture emits one page-specific
  canonical and approved share metadata; alternates appear only when Spanish and a distinct-Spanish-URL
  strategy are both approved, never as a constructed `/es` path.
- Locale switch updates `lang`, title, description, and share without adding canonical or
  `hreflang` (while those are blocked) and without duplicating head tags.
- Metadata resolves from keys; no raw key or empty string is rendered.
- Static product HTML matches its `PageMetadata` pending/approved state.

Manual:

- Inspect built heads for both product pages.
- Switch EN/ES on each page and confirm the head and visible text agree.
- Confirm no placeholder domain, analytics tag, or conformance claim.
- Record DEF-01 evidence before any indexability claim.
