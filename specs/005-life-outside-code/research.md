# Research: Life Outside Code

**Feature**: `specs/005-life-outside-code` | **Date**: 2026-12-01

All product inputs are resolved: OD-07 is closed by D-007, placement by D-008, and layout by D-009.
OD-01 is resolved to full parity by D-010; OD-06 is resolved site-wide as a WCAG 2.2 AA internal
target (D-014) and is treated as a constraint, not a blocker. No `NEEDS CLARIFICATION` remains.

## Decisions

### D-1. Availability is a pure resolver, not component state

**Decision**: Implement `resolveLifeSection({ content, image, messages })` as a pure function that
returns a discriminated union:

- `{ status: 'published', view }` when the content record is approved and both copy keys resolve to
  non-empty text.
- `{ status: 'omitted', reason }` when the record is `pending` or `withdrawn`, the approval reference
  is missing, a key is missing/blank, or the required copy cannot be resolved. The reasons are
  `content-pending`, `content-withdrawn`, `approval-reference-missing`, `copy-key-missing`, and
  `copy-blank`; a missing key is caught, never thrown or rendered raw.

The page composes the section only for `published`.

**Rationale**: Mirrors the existing `resolveVideoSection` precedent, keeps business rules out of the
presentational component (Principles I, IV, V), and makes omission directly testable (FR-001, FR-002,
FR-067).

**Alternatives considered**: Conditional JSX inside `HomePage` (rejected: untestable gate logic and
mixed responsibilities); a React context (rejected: unnecessary state for static content).

### D-2. Approved copy lives in the i18n catalog behind typed keys

**Decision**: Add `life.heading` and `life.body` to `src/shared/i18n/en.ts` and the approved Spanish
values to `src/shared/i18n/es.ts`. The record stores `TranslationKey` values, the approval reference
`D-007`, and the two approved personal facts; it does not duplicate the copy strings. Because the
runtime resolver sees only the active locale, the catalog contract test asserts that both Spanish
keys are authored, so English fallback can never stand in for approval.

**Rationale**: Satisfies FR-056–FR-058 and the owner instruction to keep both versions externalized.
The existing `mergeMessages` already provides per-key English fallback.

**Alternatives considered**: Store copy in the content record (rejected: violates externalized i18n);
leave Spanish empty and fall back (rejected: D-007 approves Spanish copy for this section).

### D-3. The Spanish catalog contract changes narrowly

**Decision**: `src/test/copy.contract.test.ts` currently asserts that `es.ts` is exactly `{}`. Replace
that assertion with a contract that allows only the approved `life.heading` and `life.body` leaves and
rejects any other authored Spanish.

**Rationale**: The previous contract encoded "no Spanish before approval". D-007 is an approval, but
only for this section. A narrow allow-list preserves the guardrail (Principles VII, XI) without
authoring Spanish ahead of section approval.

**Alternatives considered**: Delete the contract (rejected: loses the guardrail); place Spanish in a
test fixture (rejected: not externalized and not published).

### D-4. The image is an independent, optional record

**Decision**: Add a `LifeImageRecord` with `status: 'absent' | 'approved' | 'pending' | 'withdrawn'`.
Production ships `absent` because no file is selected. The resolver includes the image only when it is
approved with `src`, dimensions/aspect ratio, rights, and any required third-party consent. An absent,
withdrawn, pending, or incomplete `approved` image is dropped; the section still publishes text-only
and is never omitted for an image defect. Pending assets never render in the release build; the
development-only marker remains permitted by §2.4 of the spec. The single image is meaningful only;
the resolver maps it to an `AssetView` rather than exposing the raw record to the component.

**Rationale**: FR-025 allows zero or one image; FR-032 forbids unapproved assets; D-007 makes the
image optional and non-blocking for content.

**Alternatives considered**: Require the image before publishing (rejected: contradicts D-007 and the
owner instruction); reuse `resolveAssetView` (rejected: it returns null `src`/`alt` and is shared by
sections with different asset lifecycles).

### D-5. Feature slice for logic, page section for presentation

**Decision**: Put the record, resolver, and types in `src/features/life-outside-code/` and the
presentational component in `src/pages/home/ui/sections/LifeOutsideCodeSection.tsx`. The page imports
only the feature barrel.

**Rationale**: Follows the video-introductions precedent and FSD-lite boundaries (Principle IV).
Keeps the section small and reviewable (Principles I, V).

**Alternatives considered**: Put everything in the page model (rejected: mixes page composition with
feature gating); put the component in the feature (rejected: the page owns section composition).

### D-6. Section metadata: order 8, no navigation, no fragment target

**Decision**: Add `'life'` to `SectionId`; extend `PageSection.order` to `1..10`; insert
`{ id: 'life', order: 8, headingLevel: 2, headingKey: 'life.heading', navLabelKey: null,
surface: 'light', topBoundary: 'straight', releaseBlockedBy: [] }`; move Contact to order 9 and Footer
to 10. Do **not** add `life` to `ContentSectionId`, `contentSectionIds`, `headerNavSectionIds`, or
`fragmentTargetIds`.

**Rationale**: D-008 places the section after Video Introductions and before Contact; D-007 adds no
navigation entry. Keeping it out of the fragment targets preserves the no-anchor requirement and the
existing navigation contract (FR-004, FR-008, FR-048).

**Alternatives considered**: Add it as a content section with a nav entry (rejected: contradicts
D-007); renumber without a metadata entry (rejected: order tests and page semantics drift).

### D-7. Band surface: existing light surface, straight boundary

**Decision**: Use `surface="light"` (`surface.section-light`) and `topBoundary="straight"`, matching
the adjacent conditional video band and the section's secondary role. No new token, gradient, or
full-bleed treatment.

**Rationale**: The design-system maps the light surface to secondary bands; the section must remain
visually subordinate and must not merge into the navy Contact band (FR-010, FR-035, SC-004). The
straight boundary keeps the existing diagonal set unchanged (About, Ecosystem, Contact).

**Alternatives considered**: Use the white surface with a diagonal (rejected for the common
no-video sequence, where Ecosystem is already white); introduce a new surface token (rejected:
token governance).

**Validation note**: When Video Introductions is present, two light bands are adjacent (Hero/Skills
already establishes a light-light precedent). If visual validation finds them ambiguous, switch to the
existing white surface rather than inventing a value.

### D-8. Tests target observable behavior

**Decision**: Cover the resolver matrix (approved/pending/missing key/absent image/approved image),
the rendered section (heading, note, no CTA, no image slot when absent, alt text when present), the
composition order and omission, the absence of navigation references, the approved Spanish keys, and
page-level axe.

**Rationale**: Principle VIII and FR-067; the existing suite already uses Vitest/RTL, the copy
contract, and axe.

**Alternatives considered**: Snapshot tests (rejected: brittle and not behavioral).

## Performance and media

- Reuse `AssetSlot` with `loading="lazy"`, declared aspect ratio, and no eager loading (FR-028–FR-030).
- The image is below the fold; no additional request exists when the image is absent.
- No new runtime dependency, icon set, image library, or animation library (FR-061, FR-062).
- No third-party request or analytics (FR-063).

## Accessibility

- `SectionShell` renders a semantic `<section>` with `aria-labelledby`; `SectionHeader` renders one
  H2 (FR-047).
- Meaningful images use approved locale-specific alt text; decorative elements are hidden (FR-026,
  FR-051).
- No interactive controls are introduced, so no keyboard trap or target-size risk exists; the manual
  pass still verifies reading order and focus behavior (FR-049).
- No animation; `prefers-reduced-motion` is not triggered (FR-038, FR-039).
- OD-06 is resolved as a WCAG 2.2 AA internal target (D-014); no public conformance claim is made
  (FR-055, SC-014).

## Open items carried, not blocking

- OQ-04 / OI-12 / OI-13: optional photograph, rights, and alt text when a file is supplied.
- OQ-10: third-party consent applies only if the selected photograph shows an identifiable person
  other than the owner.
- OD-01: resolved to full parity by D-010; this section's Spanish copy is approved for its own content.
- OD-06: resolved as a WCAG 2.2 AA internal target (D-014); E6 baseline applies.
