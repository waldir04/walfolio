# Contract: Life Outside Code

**Feature**: `specs/005-life-outside-code` | **Date**: 2026-12-01

This is a UI and content contract for a static landing-page section. The project exposes no public
API, service, or external interface for this feature.

## 1. Content record contract

```ts
type LifeContentRecord = {
  readonly id: 'life-content';
  readonly status: 'approved' | 'pending' | 'withdrawn';
  readonly approvalReference: string | null;
  readonly headingKey: 'life.heading';
  readonly bodyKey: 'life.body';
  readonly approvedFacts: readonly string[]; // adoption day; age at adoption only
};
```

- Production ships `status: 'approved'` with `approvalReference: 'D-007'`.
- A `pending` or `withdrawn` record MUST NOT publish.
- The record owns approval state, not the copy; copy lives in the i18n catalog.

## 2. Image record contract

```ts
type LifeImageRecord = {
  readonly id: 'life-zelda-photo';
  readonly status: 'absent' | 'approved' | 'pending' | 'withdrawn';
  readonly src: string | null;
  readonly altKey: string | null;
  readonly width: number | null;
  readonly height: number | null;
  readonly aspectRatio: string;
  readonly rights: string | null;
  readonly thirdPartyConsent: 'not-applicable' | 'recorded' | 'missing';
  readonly approvalReference: string | null;
};
```

- Production ships `status: 'absent'` until a real photograph is supplied.
- An `approved` image requires `src`, positive dimensions, `aspectRatio`, `rights`, an approved alt
  key, and `recorded` consent when an identifiable third party appears.
- An `absent`, `pending`, or `withdrawn` image MUST NOT render; the section publishes text-only. An
  `approved` record that is missing any required field is treated as not approved: only the image is
  dropped, and the section stays published.
- The single image is meaningful by definition; a decorative personal image is out of scope. Its
  source MUST use a modern format (AVIF or WebP) sized for the rendered column, and approval MUST
  record that it contains no text requiring translation; an image containing translatable text is
  rejected rather than substituted.
- `altKey` stays `null` in production. `life.imageAlt` is added to the EN and ES catalogs only when a
  real photograph is approved; until then no alt key is fabricated or authored.
- At most one image; a second image violates the contract.

## 3. i18n contract

| Key | EN | ES |
| --- | --- | --- |
| `life.heading` | `Life Outside Code` | `La vida fuera del código` |
| `life.body` | D-007 approved note (38 words) | D-007 approved note (37 words) |
| `life.imageAlt` | Required only when a photograph is approved | Required only when a photograph is approved |

- Both heading and body MUST exist and be approved before publication.
- The English fallback applies only to a missing Spanish key after publication (a defect); it is not
  an approval path.
- The Spanish catalog MUST contain only owner-approved content. The current allow-list covers these
  approved `life.*` leaves until other sections' Spanish copy is approved under full parity (D-010).
  When a photograph is approved, `life.imageAlt` is added to both catalogs and the Spanish allow-list
  test is extended to that leaf; until then the allow-list stays at two keys.
- The component MUST NOT hardcode user-facing strings.
- The runtime resolver resolves the active locale only. The both-language publication requirement is
  enforced by the catalog contract test (both `life.heading` and `life.body` must be authored in
  `es.ts`), not inferred from English fallback output.

## 4. Render and DOM contract

| Requirement | Contract |
| --- | --- |
| Landmark | `<section id="life" aria-labelledby="life-heading">` |
| Heading | One `<h2 id="life-heading">`; no second H1 |
| Body | One short paragraph with the approved note |
| Image | Optional single `<img>`; approved source only; locale-specific alt; declared aspect ratio; `loading="lazy"` below the fold |
| No image | No media frame, no empty slot, no reserved second column |
| CTA | None; no primary or secondary button |
| Caption | None unless the approved layout requires one |
| Navigation | No header/footer entry; no fragment target; no anchor requirement |
| Motion | None |
| Markers | No placeholder or development marker in published output |

## 5. Availability contract

`published` requires all of the following:

1. The content record is `approved` with a non-empty approval reference.
2. `life.heading` and `life.body` resolve to non-empty text in the active locale, and both locales are
   authored and approved in the catalog contract test (item 2 is a runtime check; the dual-locale
   requirement is a release check).
3. The optional image is either `absent` or fully `approved` with rights, dimensions, alt text, and
   any required consent. An `approved` record missing any required field is dropped (text-only
   section), not an omission cause.

`omitted` otherwise, with reason `content-pending`, `content-withdrawn`,
`approval-reference-missing`, `copy-key-missing`, or `copy-blank`. A missing or blank key is caught
and mapped to its reason; the resolver never throws or returns a raw key. Omission MUST NOT produce a
placeholder, empty band, disabled panel, broken anchor, dead navigation link, or altered band rhythm.

## 6. Composition contract

- Order: after Video Introductions and before Contact. If Video Introductions is omitted, the section
  remains after Wal Ecosystem and before Contact.
- `life` is a section id, not a `ContentSectionId`; it is not in `contentSectionIds`,
  `headerNavSectionIds`, or `fragmentTargetIds`.
- The page renders the section only from a `published` resolver result.

## 7. Style contract

- Use existing semantic tokens for color, type, spacing, radius, border, and layout.
- Surface: `surface.section-light`; boundary: `straight`.
- Desktop: compact media/content split within `layout.container`.
- Tablet/mobile: stack without fixed heights; single column when no image.
- No new color, gradient, shadow, type style, decorative shape, animation, or visual identity.
- The section is visually secondary and must not merge into the navy Contact band.

## 8. Test contract

Required tests:

- Resolver: approved copy with and without an image; pending/withdrawn record; missing approval
  reference; missing/blank key; pending/incomplete image dropped while the section stays published.
- Section: heading and note render; no CTA; no media slot without an image; alt text and aspect ratio
  with an approved image; no substitute image or fabricated media after a load error.
- Composition: section order after video and before Contact; omitted state leaves no gap or anchor.
- Navigation: no header/footer reference and no fragment target.
- i18n: both language keys exist and are authored (not only fallback); Spanish catalog contains only
  the approved keys; each approved body is within the 70-word limit.
- Accessibility: page-level axe with zero violations; one H2; logical reading order.

## 9. Change control

- Content changes require a new owner approval; the approval reference is updated.
- A second image, a new layout, a navigation entry, or a different position requires a specification
  amendment and an owner decision record.
- OD-01 is resolved to full parity by D-010; OD-06 is resolved as a WCAG 2.2 AA internal target
  (D-014). This contract makes no public conformance claim and does not itself approve any other
  section's Spanish content.
