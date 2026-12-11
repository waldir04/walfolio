# Data Model: Life Outside Code

**Feature**: `specs/005-life-outside-code` | **Date**: 2026-12-01 | **Plan**: [plan.md](./plan.md)

The feature owns no database, API, or persistent state. The model below describes repository-authored
records, resolved view types, and the availability union used by the landing page.

## Entities

### LifeContentRecord

| Field | Type | Rules |
| --- | --- | --- |
| `id` | `'life-content'` | Fixed, unique |
| `status` | `'approved' \| 'pending' \| 'withdrawn'` | Production ships `approved` (D-007) |
| `approvalReference` | `string \| null` | `'D-007'` when approved; `null` otherwise |
| `headingKey` | `TranslationKey` | `'life.heading'` |
| `bodyKey` | `TranslationKey` | `'life.body'` |
| `approvedFacts` | `readonly string[]` | Only the adoption day (September 19, no year) and age at adoption (three months) |

Validation: the record publishes only when `status === 'approved'`, `approvalReference` is non-empty,
and both keys resolve to non-empty text in the active locale. The English fallback is allowed only for
a runtime defect; an unapproved Spanish copy is not a publication state.

### LifeImageRecord

| Field | Type | Rules |
| --- | --- | --- |
| `id` | `'life-zelda-photo'` | Fixed, unique |
| `status` | `'absent' \| 'approved' \| 'pending' \| 'withdrawn'` | Production ships `absent` until a file is supplied |
| `src` | `string \| null` | Required when `approved`; `null` otherwise |
| `altKey` | `TranslationKey \| null` | Required when meaningful and approved; `null` until the photograph is reviewed |
| `width` / `height` | `number \| null` | Positive integers when `approved`; used to reserve space |
| `aspectRatio` | `string` | Required when `approved`; e.g. `"4 / 3"` |
| `rights` | `string \| null` | Required when `approved` |
| `thirdPartyConsent` | `'not-applicable' \| 'recorded' \| 'missing'` | `recorded` required if an identifiable person other than the owner appears |
| `approvalReference` | `string \| null` | Required when `approved` |

Validation: an `approved` image must have a real owner-supplied file, rights, dimensions, an approved
locale-specific alt key, and any required consent. A `pending`, `absent`, or `withdrawn` image is not
rendered; the section remains text-only. At most one image is allowed; a second image is out of scope.
The single image is meaningful by definition; a decorative personal image is out of scope. Its source
must use a modern format (AVIF or WebP) sized for the rendered column, and its approval must record
that it contains no text requiring translation; otherwise the image is rejected rather than
substituted (FR-029, FR-031). No numeric file-size budget is set because performance budgets remain
deferred (Principle IX).

### LifeSectionView

| Field | Type | Rules |
| --- | --- | --- |
| `heading` | `string` | Resolved from `life.heading` |
| `body` | `string` | Resolved from `life.body`; first person; ≤70 words per locale |
| `image` | `AssetView \| null` | `null` when no approved image; otherwise mapped from the image record to `{ id, role: 'meaningful', source: 'approved', src, alt: resolved altKey, aspectRatio, context: 'life' }` |

### LifeSectionAvailability

`{ status: 'published'; view: LifeSectionView }` or
`{ status: 'omitted'; reason: 'content-pending' | 'content-withdrawn' | 'approval-reference-missing' | 'copy-key-missing' | 'copy-blank' }`.

The page renders the section only for `published`. Omission produces no placeholder, empty band,
anchor, or navigation entry. A missing or blank key is caught and mapped to its reason; the resolver
never throws or returns a raw key. An incomplete `approved` image is not an omission reason: only the
image is dropped and the section stays published.

### Recorded decisions

| Entity | Reference | Content |
| --- | --- | --- |
| PlacementDecision | D-008 | After Video Introductions, before Contact; no navigation entry; if Video is omitted, after Wal Ecosystem |
| LayoutApprovalRecord | D-009 | Compact media/content split on desktop; stacked on tablet/mobile; single column when no image; light surface; straight boundary; Proposed, not Airfolio-verified |
| ApprovalDecision | D-007 | Inclusion in MVP; approved EN/ES copy; approved facts; optional image; no CTA |

## Relationships

- One `LifeContentRecord` per section; one locale-agnostic record with two message keys.
- Zero or one `LifeImageRecord` per section.
- One `LifeSectionView` produced from the content record, the image record, and the resolved messages.
- The `PlacementDecision` and `LayoutApprovalRecord` are build-time references, not runtime data.

## State Transitions

| Subject | From | To | Trigger / effect |
| --- | --- | --- | --- |
| Content | `pending` | `approved` | Owner approval (D-007) → section may publish |
| Content | `approved` | `withdrawn` | Owner withdrawal → resolver omits the section; no stale copy |
| Image | `absent` | `approved` | Owner supplies the file, rights, dimensions, alt text, and any consent → image may render |
| Image | `approved` | `withdrawn` | Owner withdrawal → resolver drops the image; section stays text-only |
| Image | `pending` | `absent` | No file supplied at release → no pending slot in published output |
| Section | `omitted` | `published` | Approved content and resolvable keys exist |

## Invariants

- Exactly one section-level H2; no second H1.
- Zero or one image; no second media slot; no gallery.
- No CTA, no caption unless the approved layout requires one, no motion.
- No placeholder or development marker in published output.
- No navigation entry and no fragment target for `life`.
- Only the D-007 approved copy and personal facts may appear.
- The section remains visually secondary and must not merge into the navy Contact band.

## Scale and Volume

One section, two locales, zero or one image, and a note of at most 70 words per locale (the approved
copy is 38 English words and 37 Spanish words). No collection, pagination, or runtime data volume.
