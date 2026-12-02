# Phase 1 Data Model: Main Portfolio Landing Page

**Feature**: `002-portfolio-landing-page` | **Date**: 2026-11-28 | **Spec**:
[spec.md](./spec.md) | **Plan**: [plan.md](./plan.md)

This is a **content and contract model**, not a persistence model. Every record is authored in the
repository and typed in application code. There is no database, API, CMS, or runtime mutation. The
model exists to make page structure, honesty, link resolution, and release gating verifiable.

## 1. PageSection

One ordered region of the landing page.

| Field | Type | Rules |
| --- | --- | --- |
| `id` | `'top' \| 'skills' \| 'about' \| 'experience' \| 'ecosystem' \| 'contact' \| 'header' \| 'footer'` | Unique; `top`, `skills`, `about`, `experience`, `ecosystem`, `contact` are fragment targets; `header`/`footer` are landmarks, not fragment destinations |
| `order` | `1…8` | Exactly the sequence Header, Hero, Skills & Capabilities, About Me, Professional Experience, Wal Ecosystem, Contact, Footer (FR-001, AC-001) |
| `headingLevel` | `1 \| 2 \| null` | Hero is `1`; content sections are `2`; card titles are `3`; Header/Footer are `null` (their headings, if any, are group headings inside the landmark) (FR-006, FR-093) |
| `headingKey` | `TranslationKey` | Resolves from the active locale with English fallback |
| `navLabelKey` | `TranslationKey \| null` | Non-null only for the five header destinations (`about`, `skills`, `experience`, `ecosystem`, `contact`) in FR-008 order |
| `surface` | `'white' \| 'light' \| 'navy'` | Matches the approved band map |
| `topBoundary` | `'straight' \| 'diagonal'` | Diagonal only where the reference has a retained diagonal (About, Ecosystem, Contact) |
| `releaseBlockedBy` | `string[]` | Open item ids (e.g. `OQ-11`) that prevent release of this section's content |

**Validation**

- Exactly eight sections, each once, in order; no additional content section (FR-001–FR-003,
  AC-001, AC-002).
- Fragment ids are unique and resolve to exactly one element; `top` belongs to the Hero.
- Header navigation is exactly the five entries in FR-008 order, including the mandated divergence
  from visual section order (About before Skills). No Hero, Footer, or extra entry.
- No section may be hidden or removed at any width (FR-088, AC-039).

## 2. ApprovedContentRecord

The approval unit for any page copy, label, destination, or data value.

| Field | Type | Rules |
| --- | --- | --- |
| `id` | stable string | Unique; grouped by section/interface area |
| `sectionId` | `PageSection['id'] \| 'meta'` | Owning area |
| `field` | string | Named field (`hero.eyebrow`, `role.acme.title`, `footer.line`, …) |
| `status` | `'pending' \| 'approved'` | Only `approved` is release-eligible |
| `approvalReference` | string \| null | Required when `approved`; an owner decision/OQ id or dated approval record |
| `notes` | string \| null | Why pending, or the approved wording constraint |

**Lifecycle**

```text
pending ──(owner approves)──▶ approved ──(content changes)──▶ pending
```

- `pending` records MUST NOT render invented final copy; they render a clearly marked
  `PendingContent` development marker or nothing when the field is optional (FR-071–FR-076).
- `approved` requires a non-empty `approvalReference`.
- A release candidate MUST contain zero `pending` records (FR-076, AC-059, SC-003).

## 3. RoleEntry

One professional experience item.

| Field | Type | Rules |
| --- | --- | --- |
| `id` | stable string | Unique |
| `organization` | approved string or key | Real, owner-approved organization (FR-040) |
| `organizationMark` | `AssetRef \| null` | Only a real approved mark; otherwise `null` (FR-043) |
| `titleKey` | `TranslationKey` | Approved role title |
| `startDate` | `{ year: number; month?: 1…12 }` | Structured data; no display strings (FR-044) |
| `endDate` | `{ year; month? } \| { kind: 'present' }` | `present` uses a localized label |
| `descriptionKey` | `TranslationKey` | Concise approved description; no invented responsibilities (FR-041) |
| `technologies` | `string[]` | Only technologies in the approved record (FR-042) |
| `approval` | approval status/reference | Must be `approved` for release |

**Validation**

- 1–6 roles expected; every approved role renders; more than six requires an owner-approved
  adaptation, never truncation/splitting (FR-045, AC-021).
- End must not precede start; incomplete dates are represented as approved precision, never
  guessed (FR-044, AC-019).
- If an approved role lacks a representable complete or approved-precision date, its approval is
  blocked until the owner supplies an approved representation; the model never synthesizes,
  rounds, or guesses a missing date (FR-044, AC-019, Edge Cases).
- No fabricated achievements, metrics, team sizes, reporting lines (FR-041, FR-072).
- Descriptions must fit without clipped overflow; no fixed heights (FR-047, FR-089).

## 4. CapabilityEntry

One capability card.

| Field | Type | Rules |
| --- | --- | --- |
| `id` | stable string | Unique |
| `titleKey` | `TranslationKey` | Describes a capability, not a commercial service (FR-028) |
| `descriptionKey` | `TranslationKey` | Short, approved |
| `icon` | `AssetRef \| null` | Decorative by default; approved/recreated asset; never the only carrier of meaning (FR-031, AC-014) |
| `approval` | approval status/reference | Must be approved for release |

**Validation**

- Count is 3–6 and equals the approved content count; no empty/duplicated/invented card fills a
  reference count (FR-027, AC-012).
- No percentage, rating, skill bar, or proficiency measure (FR-029, AC-013).
- Grid adapts columns to count and viewport; 3–4 in one desktop row, 5–6 in ≤3 columns without an
  orphan, 2 tablet, 1 mobile (FR-087).

## 5. ProductEntry

One Wal product card.

| Field | Type | Rules |
| --- | --- | --- |
| `id` | `string` (unique) | Initial approved set is exactly `walday` and `walplay` (FR-049); the model accepts additional Wal products as content additions without a type or layout change (FR-054) |
| `nameKey` | `TranslationKey` | Approved product name |
| `descriptionKey` | `TranslationKey \| null` | One-sentence owner-approved description; `null` while pending (OQ-12) |
| `statusKey` | `TranslationKey \| null` | One of the three approved availability states (D-012); `null` while the per-product state is pending (OD-04; FR-050, FR-098) |
| `detailHref` | approved internal path \| null | Only when the destination exists (DEF-12; FR-053) |
| `visual` | `AssetRef \| null` | Approved visual that does not imply finished functionality (FR-052) |
| `approval` | approval status/reference | Must be approved for release |

**Validation**

- Status is always text, never color-only; the value is one of the three approved availability
  states and is consistent with approved product content (D-012; FR-073, FR-098).
- While `statusKey` or `descriptionKey` is `null`, no final status or description renders and the
  record cannot be published; no placeholder state is treated as an approved state.
- No availability date, roadmap commitment, user count, traction, testimonial, price, or purchase
  action (FR-051, AC-024).
- `detailHref` must be `null` while no product page exists; a rendered link must resolve to a real
  page (FR-053, AC-025).
- Two-column desktop grid accepts an additional product entry as content only (FR-054, AC-027);
  adding a third product must not change the type or the grid contract.

## 6. ContactDestination

An approved way to reach the owner. No form.

| Field | Type | Rules |
| --- | --- | --- |
| `id` | stable string | Unique |
| `kind` | `'email' \| 'profile'` | Contact is link-based using direct links only (OD-02 resolved by D-011; LinkedIn and GitHub are profiles) |
| `labelKey` | `TranslationKey` | Meaningful accessible name; never "click here" (FR-060) |
| `href` | `mailto:` \| approved absolute `https:` URL | Approved destination only (FR-059); no invented address/profile |
| `external` | boolean | External destinations identifiable (FR-061) |
| `newContext` | boolean | If true, behavior is announced to assistive technology (FR-061, AC-031) |
| `approval` | approval status/reference | Must be approved for release |

**Validation**

- No form field, submission mechanism, backend, or third-party form (FR-058, AC-029).
- No availability-for-hire, response-time, or service-terms claim unless approved (FR-063,
  AC-030).
- Keyboard operable, visible focus, legible on navy (FR-062).

## 7. NavigationTarget

A resolvable destination used anywhere on the page.

| Field | Type | Rules |
| --- | --- | --- |
| `id` | stable string | Unique |
| `labelKey` | `TranslationKey` | Localized label |
| `href` | `#fragment` \| approved internal path \| approved external URL | Must resolve; no placeholder |
| `location` | `'header' \| 'brand' \| 'hero-primary' \| 'hero-secondary' \| 'contact-primary' \| 'footer-explore' \| 'footer-connect'` | Determines placement; header is restricted to the five FR-008 entries |
| `external` / `newContext` | boolean | Same rules as contact destinations |
| `approval` | approval status/reference | External destinations require approval; internal fragments are structurally approved |

**Invariant**: every rendered `href` comes from this registry (or a product detail approved path),
and every `#fragment` matches a `PageSection.id`. Components do not contain literal destinations.
A test enumerates rendered anchors and asserts registry membership and target existence (FR-122,
SC-004).

**Fixed internal destinations**

| Location | Target |
| --- | --- |
| Brand | `#top` (Hero) |
| Header | `#about`, `#skills`, `#experience`, `#ecosystem`, `#contact` in that order |
| Hero primary | `#contact` (FR-015/FR-021 allow the Contact section) |
| Hero secondary | `#ecosystem` |
| Footer Explore | `#top`, `#about`, `#skills`, `#experience`, `#ecosystem` (Contact is reached through Connect or the header CTA) |

## 8. TranslationResource

| Field | Type | Rules |
| --- | --- | --- |
| `locale` | `'en' \| 'es'` | English default; Spanish prepared |
| `messages` | nested section-scoped catalogue | Keys grouped by section/interface area; Spanish is a deep partial of English |
| `fallbackLocale` | `'en'` | Per-key fallback; missing English key is a programming error |

**Validation**

- All rendered strings resolve from the catalogue; no hardcoded component copy (FR-106, SC-002).
- Missing Spanish key returns English; a raw key or blank never renders (FR-109, AC-048).
- One page structure serves both locales; no duplicated page implementation (FR-107, AC-049).
- Navigation labels, headings, and button labels tolerate Spanish expansion (FR-114).
- Dates use `Intl` from structured data, not per-language duplicate strings (FR-111, AC-019).
- The active locale is in-memory UI state (default `'en'`). The header switcher changes it without
  a reload, updates `documentLanguage`, title/description/share, and locale signals from the
  approved localized record or approved English fallback, and never changes the URL or emits
  canonical/`hreflang` while the base URL is `null` (FR-016, FR-110, FR-112; AC-050).
- Full English/Spanish parity is required content (D-010) and gates release; the switcher itself is
  confirmed, but per-key fallback must not be used to present unapproved Spanish or to accept a
  partial locale (SC-003, SC-011).

## 9. Asset

| Field | Type | Rules |
| --- | --- | --- |
| `id` | stable string | Unique |
| `role` | `'meaningful' \| 'decorative'` | Meaningful requires alt text; decorative is ignored by AT (FR-097) |
| `altKey` | `TranslationKey \| null` | Required for meaningful; `null` for decorative |
| `source` | `'approved' \| 'pending'` | Pending renders a marked slot, never a fabricated image |
| `rights` / `approvalReference` | string \| null | Required when approved (OQ-17…OQ-23) |
| `aspectRatio` | string | Declared to prevent layout shift; images also declare dimensions |
| `context` | `'wordmark' \| 'hero-portrait' \| 'hero-brush' \| 'about-photo' \| 'experience-photo' \| 'organization-mark' \| 'capability-icon' \| 'product-visual' \| 'social-icon' \| 'share-image' \| 'decoration'` | Determines placement and status behavior |

**Validation**

- A release build contains zero `pending` assets and zero fabricated/stock substitutes (FR-024,
  FR-052, SC-013).
- Organization marks appear only for approved real organizations (FR-043, AC-020).
- Decorative shapes are `aria-hidden`; meaningful images have approved alt text (FR-025, AC-011).
- Below-the-fold media is lazy-loaded; hero media declares dimensions (Principle IX).

## 10. MetadataRecord

The page head block, authored once in `index.html` for the default locale; the active locale's
approved record is applied from the same source at runtime and validated against configuration.

| Field | Type | Rules |
| --- | --- | --- |
| `title` | `LocalizedString` | Exactly one rendered; provisional `Walfolio` fallback while `pending`, otherwise the active locale's approved title (approved localized copy or approved English fallback, never machine translation) (FR-115, AC-051) |
| `description` | `LocalizedString \| null` | Exactly one approved description per active locale at release; `null` while pending, never invented (FR-115) |
| `share` | `{ title: LocalizedString; description: LocalizedString; image? } \| null` | Present when approved; resolved per active locale with approved English fallback; image only from an approved asset (FR-116) |
| `canonicalBaseUrl` | `string \| null` | `null` until OQ-24; canonical is derived only from a single approved absolute URL (FR-117) |
| `canonicalLink` | `string \| null` | At most one; MUST be `null` while `canonicalBaseUrl` is `null` |
| `languageAlternates` | array | Empty until Spanish is implemented and approved for release **and** a base URL exists (FR-112, AC-052) |
| `documentLanguage` | `'en' \| 'es'` | Reflects the active locale; defaults to `'en'` (FR-105, AC-047) |

`LocalizedString` is a `meta` catalogue key resolved per active locale. Approved Spanish values are
used when present; otherwise the approved English record is used. There is no machine translation,
no per-locale markup duplication, and no second metadata source.

**Validation**

- Title, description, and share metadata resolve per active locale: approved localized copy first,
  then the approved English record; never machine-translated or invented (FR-110, FR-115, AC-051).
- No canonical, `hreflang`, or placeholder domain while `baseUrl` is `null` (clarification; FR-117,
  AC-051).
- Metadata does not promise features, products, or availability that the page does not present
  (FR-120, AC-054).
- Rendering strategy is not selected and indexability is not claimed (FR-119, AC-053; DEF-01).
- `index.html` remains the single metadata source; tests read it with `?raw` for the default record
  and exercise the locale-aware update with fixtures.

## 11. ReleaseReadiness (derived aggregate)

Not stored; computed by the release checklist/tests from the records above.

| Check | Release condition |
| --- | --- |
| Sections | 8 present/unique/ordered; all fragment targets resolve |
| Content | 0 pending content records; every approved record has a reference |
| Assets | 0 pending assets; 0 placeholders; share image approved if advertised |
| Links | 100% registry-resolved; no dead/speculative links; product links only for real pages |
| i18n | English and Spanish complete with full parity; fallback is defect-only; no raw keys |
| Locale switcher | Header switcher toggles without reload; `lang`, title/description/share, and locale signals update per active locale; no URL/`hreflang` change; complete English and Spanish content (D-010) delivered |
| Metadata | One title and one approved description per active locale (description absent only while no approved description exists; approved English fallback allowed; no machine translation); canonical/alternates only per base-URL rule |
| Owner decisions | Remaining open owner decisions (OQ-03, OQ-05, OQ-06, OQ-07 final sign-off, OQ-24) closed as applicable |
| Rendering | DEF-01 resolved and indexability demonstrated, or release explicitly remains blocked |
| Quality gates | `lint`, `format:check`, `typecheck`, `test`, `build` pass with zero warnings |
| Validation | Manual keyboard/focus/contrast/target-size results recorded; visual evidence captured at 1440, 1280, 1024, 768, 375 px |

If any row fails, the page is not release-ready, regardless of a green test suite.
