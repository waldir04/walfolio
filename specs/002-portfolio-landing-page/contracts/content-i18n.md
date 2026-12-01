# Contract: Content and Internationalization

**Feature**: `002-portfolio-landing-page` | **Type**: Content, translation, and honesty contract

Defines how page content is stored, approved, translated, and rendered. No component may invent
copy or assets.

## Content records

**MUST**

- Store page copy in `src/shared/i18n/en.ts` under section-scoped keys; store structured data
  (dates, ids, destinations) in `pages/home/model/content.ts`.
- Give every content field an entry in the approval manifest with `status: 'pending' | 'approved'`
  and, when approved, a non-empty approval reference (owner decision/OQ id or dated record).
- Render `pending` body content only through a clearly marked development marker; render nothing
  when the field is optional. Never substitute placeholder marketing copy, lorem ipsum, invented
  metrics, or a reasonable-sounding claim (FR-071–FR-076).
- Keep counts equal to approved content: capability groups 3–6, roles 1–6, and the initial product
  set exactly Walday and Walplay, with additional Wal products representable as content additions
  without a type or layout change (FR-054). No empty, duplicated, or invented entry fills a count
  (FR-027, FR-045, FR-049).
- Store role dates as structured year/month data or a `present` marker; format with `Intl` and a
  localized "Present" label. Never store a per-language date string (FR-044, FR-111).
- Mark a release candidate as non-ready while any record or asset is pending (FR-076, AC-059).

**MUST NOT**

- Inline user-facing copy in a component (FR-106, SC-002).
- Present a capability as a commercial service, a proficiency percentage, rating, or skill bar
  (FR-028–FR-029).
- Invent biography, location, family, hobbies, credentials, responsibilities, metrics, team sizes,
  technologies, availability, response times, testimonials, client logos, awards, or dates
  (FR-034–FR-035, FR-041–FR-042, FR-051, FR-059, FR-063, FR-072).
- Round up, infer, or guess an incomplete date (FR-044, AC-019).
- Show statistics or decorative metrics unless the owner supplies verified facts and approves the
  presentation (FR-035, AC-016).
- Soften product maturity into an availability claim (FR-050, FR-073).

## Section-specific content rules

| Section | Required content | Prohibited |
| --- | --- | --- |
| Hero | Eyebrow, H1, supporting paragraph, primary contact action, secondary portfolio action, approved portrait/brush (OQ-09, OQ-18) | Invented experience years, clients, logos, metrics, availability |
| Skills | 3–6 capability groups with title, short description, approved/recreated icon | Service-sales framing, percentages, ratings, generic technology dump, learning presented as expertise |
| About | First-person approved background/approach; approved photograph (OQ-10, OQ-19) | Invented personal detail, stat cards, decorative metrics, unapproved résumé CTA |
| Experience | Every approved role with organization, title, date range, description; optional approved technologies/mark/photo | Invented role detail, unapproved logos, clipped descriptions, omitted roles |
| Ecosystem | Walday and Walplay name, one-sentence description, textual status; optional approved visual; link only to existing destinations | Availability dates, roadmaps, user counts, traction, testimonials, pricing, purchase actions, fabricated screenshots |
| Contact | Approved invitation and contact links; inverted navy styling | Form, fields, invented email/profile/phone, response-time or hire-availability claims |
| Footer | Approved wordmark/text brand, short line, Explore/Connect groups, optional approved legal line | Newsletter, commerce, blog, utility pages, unlabeled icons, invented legal entity |

## Translation structure

**MUST**

- Use one nested catalogue organized by section/interface area: `header`, `hero`, `skills`,
  `about`, `experience`, `ecosystem`, `contact`, `footer`, `common`, `meta`. The `common` area
  holds the language-switcher labels and active-state text; `meta` holds the per-locale
  title/description/share copy.
- English is complete and default. Spanish is keyed identically and MUST be complete for release
  under full bilingual parity (D-010); missing Spanish keys fall back to English per key only as a
  runtime defect safeguard (FR-105, FR-108, FR-109).
- Resolve every string through the resolver; a missing English key is a programming error surfaced
  in development/tests, never a raw key or blank on screen (FR-109, AC-048).
- Render both locales from the same components and structure; no duplicated page (FR-107,
  AC-049).
- Render the header language switcher at every supported width, outside the primary `<nav>` and
  outside the collapsed mobile menu. It switches locale in memory without a full reload, indicates
  the active language programmatically and visually, and updates document `lang`, title,
  description, share metadata, and locale signals from the active locale's approved record. The
  approved English fallback is a defect safeguard only; both locale records are required for release
  (FR-016, FR-110, AC-050; D-010).
- Set the document `lang` to the active locale (`en` by default, `es` after switching) (FR-105,
  AC-047).
- Use `Intl.DateTimeFormat` for date ranges and `Intl` for any other locale-sensitive value
  (FR-111).
- Keep English and Spanish navigation labels, headings, and button labels tolerant of text
  expansion without clipping (FR-114).

**MUST NOT**

- Change the URL, select a router, or emit canonical/`hreflang` when the switcher changes locale;
  no `hreflang` may appear while the base URL is unapproved (FR-110, FR-112, OQ-24).
- Persist the active locale or invent a routing scheme without an approved decision.
- Machine-translate page copy or metadata; approved localized copy or the approved English
  fallback is the only permitted source.
- Select or add an i18n library (DEF-15 open).
- Duplicate a language-specific date string in content.
- Render a mixed-language fragment when a key is missing. Whole-key fallback to a complete English
  string is required and is not a mixed-language fragment; a half-translated single string is.

## Placeholder and asset policy

| State | Rendering | Release |
| --- | --- | --- |
| Content `pending` | Clearly marked development marker (or omitted optional field) | Blocked |
| Asset `pending` | Marked slot with declared aspect ratio; no `<img>`, stock, AI, or fabricated visual | Blocked |
| Asset `approved` | Rendered with dimensions/aspect ratio; lazy below the fold | Allowed |
| Spanish partial | Available ES keys render Spanish; missing keys fall back to English per key as a defect; no invented Spanish | Blocked until full parity and approved ES copy exist (D-010) |
| Metadata copy pending | Static fallback title retained and recorded; no invented description/share claims | Blocked |

- The text wordmark "Walfolio" is an honest fallback until OQ-17; it is not a fabricated logo.
- Capability icons may be omitted until OQ-22; they are never invented to imply a capability and
  never the only carrier of meaning (FR-031, AC-014).
- Product cards without an approved visual use the honest status presentation, not a fake
  screenshot (FR-052).
- Organization marks appear only for real approved organizations (FR-043, AC-020).

## Verification obligations

Automated:

- Every rendered string resolves from the catalogue; zero hardcoded copy; zero raw keys
  (SC-002).
- The header switcher toggles EN/ES without a reload, exposes the active language, updates `lang`
  and the active locale's approved title/description/share (English fallback, no machine
  translation), and adds no canonical/`hreflang` while the base URL is unapproved (FR-016, FR-110,
  AC-050).
- Spanish fixture resolution falls back per key and preserves structure (AC-048).
- Date ranges format correctly for `en`/`es` from structured data with fixed dates.
- Content schema/counts/uniqueness; pending inventory is complete.
- Role/date validation rejects end-before-start and unapproved precision.

Manual:

- Read every section for claims not supported by the approval manifest (FR-075).
- Confirm no placeholder remains and that all pending markers are listed in the release blocker
  table (AC-059, SC-003).
- Keyboard-test the header switcher at 375 and 1440 px: it toggles without reload, announces the
  active language, updates `lang`, title/description/share, and leaves the page structure unchanged.
- Confirm metadata uses approved Spanish copy or the approved English fallback; no machine
  translation appears.
- Confirm full English and Spanish parity is approved before release (D-010); per-key fallback must
  not be used to present unapproved Spanish or to accept a partial locale.
- Confirm Spanish expansion does not clip at the validated widths.
