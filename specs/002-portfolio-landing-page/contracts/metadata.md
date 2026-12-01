# Contract: Metadata

**Feature**: `002-portfolio-landing-page` | **Type**: Document head contract

Metadata is authored once in `index.html` for the default locale and validated against
`src/shared/config/site.ts` and the approval manifest; the active locale's approved record is
applied from the same source at runtime, with no second metadata source. It must never promise
more than the page shows. Full bilingual parity (D-010) requires approved English and Spanish
records for every metadata and sharing field before release; fallback is defect handling only.

## Required head

| Element | Rule |
| --- | --- |
| `<html lang>` | Reflects the active locale: `en` by default, `es` after switching (FR-105, AC-047) |
| `<title>` | Exactly one rendered; provisional `Walfolio` fallback while metadata is `pending`, otherwise the active locale's approved title (approved localized copy or approved English fallback, never machine translation); no keyword stuffing or invented claims (FR-115, AC-051) |
| Meta description | Exactly one rendered per active locale from an approved description (approved localized copy or approved English fallback; OQ-15; FR-115); omitted only while no approved description exists, and release stays blocked until the English and Spanish records needed by the switcher are approved |
| Viewport | Present; no zoom prevention |
| Share metadata | Share title/description and image **only when approved** (OQ-15, OQ-23), resolved for the active locale with the approved English share record as fallback; share image only from an approved asset (FR-116) |
| Canonical | At most one; only while an approved absolute base URL exists (OQ-24; FR-117) |
| Language alternates | Only when full Spanish parity is approved for release **and** an approved absolute base URL exists (FR-112, AC-052; D-010) |
| Language switcher | Updates `lang` and the active locale's approved title/description/share (English fallback, never machine translation); adds no canonical or `hreflang` while `baseUrl` is `null` (FR-016, FR-110; AC-050) |
| Structured data | Not required; if ever added, must be accurate and approved |

## Base-URL guard

The page must behave as follows:

| `site.baseUrl` | Canonical | `hreflang` | Release |
| --- | --- | --- | --- |
| `null` (current) | **MUST NOT be emitted** | **MUST NOT be emitted** | Blocked until OQ-24 is approved |
| Approved absolute URL | Exactly one, derived from that value | Present only if Spanish is implemented and approved for release, same base value | Allowed subject to other gates |

- Never emit `window.location` as a canonical, a relative canonical, a placeholder domain, or a
  guessed production URL (FR-117).
- Do not emit conflicting canonical or duplicate-content signals.
- When the base URL is approved, all metadata-derived URLs use that single value; language
  alternates use the same base.

**Test guard**: `document.test.ts` parses `index.html?raw` and fails if any canonical or alternate
link appears while `baseUrl` is `null`, if more than one title/description exists for the rendered
locale, or if the title does not match the active locale's approved record or approved English
fallback once that record is approved.

## Content and honesty

**MUST**

- Describe Waldir's professional portfolio accurately; no invented feature, product, availability,
  client, metric, or roadmap claim (FR-115, FR-120, AC-054).
- Keep share text consistent with the visible page content.
- Keep the document language aligned with the rendered locale.

**MUST NOT**

- Claim a formal accessibility conformance level (FR-103, AC-046).
- Claim indexability or a rendering strategy while DEF-01 is open (FR-119, AC-053).
- Advertise a share image that no approved asset backs.
- Include analytics, tracking, or third-party measurement tags (OD-09, policy XII).

## Rendering and indexability boundary

- This feature does not select or change the rendering strategy. The static head is the document
  metadata source, not evidence that a client-only approach is approved.
- Indexability evidence (primary content available without client enhancement) remains blocked by
  DEF-01; it must be demonstrated under the approved approach before release.
- No sitemap, robots directive, structured data, or alternate output is introduced by this feature.

## Verification obligations

Automated:

- Exactly one `<title>`; exactly one description rendered per active locale from an approved record
  (approved localized copy or approved English fallback, never machine translation). Description is
  absent only while no approved description exists; title is non-empty.
- Zero canonical and zero `hreflang` while `baseUrl` is `null`.
- Fixture branch with an approved base URL emits exactly one canonical and, with Spanish enabled,
  matching alternates (validated in a test-only fixture; no production placeholder is shipped).
- Share tags are absent unless approved content/assets exist.
- Document `lang` matches the active locale; switching to Spanish updates `lang` and metadata
  language signals and adds no canonical or `hreflang` while `baseUrl` is `null`.

Manual:

- Inspect the built page head and a sharing preview once approved assets/copy exist.
- Switch to Spanish in the header and confirm `lang`, title, description, share metadata, and
  locale signals update from the approved Spanish record or the approved English fallback, with no
  URL change, no machine translation, and no `hreflang`.
- Confirm no placeholder domain, no analytics tag, and no conformance claim.
- Record the DEF-01 indexability decision and its evidence before release.
