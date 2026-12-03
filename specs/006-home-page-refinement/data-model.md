# Phase 1 Data Model: Home Page Refinement

**Feature**: `specs/006-home-page-refinement/spec.md`
**Date**: 2026-12-03

This model extends the existing approval-gated home-page records. It does not create a backend,
database, CMS, or runtime API. Every record is authored in the repository. `null` means “not yet
supplied by the owner”, never “empty value that may be guessed”.

## 1. Common Value Types

### Approval

```ts
type Approval =
  | { status: 'pending'; approvalReference: null; notes: string }
  | { status: 'approved'; approvalReference: string; notes: string | null };
```

**Validation**

- `approved` requires a non-empty, trimmed `approvalReference`.
- A record with `pending` status is never treated as approved, even when its fields are non-null.
- Approval of content does not imply approval of an asset, and vice versa.

### Environment Mode

```ts
type ContentMode = 'production' | 'review';
```

**Rules**

- `production` omits pending content, assets, states, and destinations. It never renders review
  markers as final content.
- `review` may render clearly marked placeholders and pending markers, and is isolated in the
  development preview entry. Review output is never the production entry.

### Link View

```ts
type LinkView = {
  id: string;
  label: string;
  href: string;
  external: boolean;
  newContext: boolean;
};
```

**Validation**

- Internal section links use a real, unique fragment destination.
- External links declare `external` and announce new-context behavior when applicable.
- A destination that is not owner-approved is not rendered in production.

### Asset Record / Asset View

```ts
type AssetRecord = {
  id: string;
  role: 'meaningful' | 'decorative';
  source: 'approved' | 'pending';
  altKey: TranslationKey | null;
  rights: string | null;
  approvalReference: string | null;
  aspectRatio: string;
  context: AssetContext;
};
```

**Validation**

- A production image renders only when `source === 'approved'`, a real `src` exists, and the record
  is approved.
- Meaningful assets require resolvable alt text; decorative assets are hidden from assistive
  technology.
- Pending assets render a marked slot only in review mode.

## 2. Home Section

Existing `PageSection` remains the ordered-region contract.

```ts
type PageSection = {
  id: SectionId;
  order: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;
  headingLevel: 1 | 2 | null;
  headingKey: TranslationKey | null;
  navLabelKey: TranslationKey | null;
  surface: 'white' | 'light' | 'navy';
  topBoundary: 'straight' | 'diagonal';
  releaseBlockedBy: readonly string[];
};
```

**Validation**

- Exactly ten regions: Header, Hero, Skills, About, Experience, Ecosystem, Video, Life, Contact,
  Footer (D-013).
- Hero is the only level-1 heading.
- Video is conditional; when omitted, Life follows Ecosystem and precedes Contact.
- Skills, About, and Experience remain independent.
- Only approved navigation destinations are rendered; no duplicate Contact entry.

## 3. Capability

```ts
type CapabilityEntry = {
  id: string;
  titleKey: TranslationKey | null;
  descriptionKey: TranslationKey | null;
  icon: AssetRef | null;
  technologies: readonly string[];
  approval: Approval;
};
```

**Validation**

- The approved production count is five or six cards. No empty, duplicated, or invented card is
  rendered.
- Each card represents a professional capability, not a single technology.
- Percentages, levels, ratings, and skill bars are prohibited.
- Technologies, when present, are secondary information only.
- Pending entries are omitted in production; review mode may show clearly marked placeholders.

## 4. Employer, Project, Achievement

### Employer

```ts
type EmployerEntry = {
  id: string;
  organization: string | null;
  organizationMark: AssetRef | null;
  titleKey: TranslationKey | null;
  startDate: DatePoint | null;
  endDate: DateRangeEnd | null;
  descriptionKey: TranslationKey | null;
  technologies: readonly string[];
  projects: readonly ProjectEntry[];
  approval: Approval;
};
```

### Project / Client Engagement

```ts
type ProjectEntry = {
  id: string;
  client: string | null;
  contextKey: TranslationKey | null;
  startDate: DatePoint | null;
  endDate: DateRangeEnd | null;
  technologies: readonly string[];
  responsibilitiesKey: TranslationKey | null;
  achievements: readonly AchievementEntry[];
  approval: Approval;
};
```

### Achievement

```ts
type AchievementEntry = {
  id: string;
  titleKey: TranslationKey | null;
  descriptionKey: TranslationKey | null;
  approval: Approval;
};
```

**Validation**

- Approved employers are exactly Globant, Scotiabank Colpatria, Domicilios.com, and Joonik.
- Globant is the only employer with project/client sub-levels.
- Globant’s approved clients are Aeroméxico, Pluto TV, Disney Parks, Royal Caribbean, and Sportian.
  They are not presented as separate employers or as direct employment relationships.
- Each employer, project, and achievement expands independently; no exclusive group and no
  cross-project reordering or merging.
- Employer cards keep organization, role title, and employment dates visible while collapsed in
  production once those fields are approved.
- Achievements belong to exactly one project and remain structurally associated with it.
- Dates use the existing validated range helper; overlapping or invalid ranges are defects.
- Pending role/date/achievement facts are never invented. Production omits an employer card whose
  minimum approved facts are incomplete; review mode shows placeholders.
- Transitions respect reduced motion and do not delay content access.

**State (UI only)**

Each employer, project, and achievement owns an independent `expanded: boolean` state. There is no
shared exclusive state. State is in memory for the current page view and is not persisted.

## 5. Product Card and Availability

```ts
type ApprovedAvailabilityState =
  | { id: 'in-development'; labelKey: TranslationKey }
  | { id: 'functional-prototype'; labelKey: TranslationKey }
  | { id: 'available'; labelKey: TranslationKey };

/** Review-only display marker; never one of the three approved states and never rendered in production. */
type ReviewAvailabilityMarker = { status: 'pending'; labelKey: TranslationKey };

type ProductDetailAction =
  | { status: 'published'; href: ProductPath; label: string }
  | { status: 'pending'; label: string; comingSoonLabel: string };

type ProductView = {
  id: 'walday' | 'walplay';
  name: string;
  description: string | null;
  availability: ApprovedAvailabilityState | null;
  reviewAvailabilityMarker: ReviewAvailabilityMarker | null;
  detailAction: ProductDetailAction;
  visual: AssetView | null;
};
```

**Validation**

- Exactly two product cards: Walday and Walplay.
- `availability` is exactly one of In development / Functional prototype / Available, with the
  matching Spanish label, or `null` in production when unassigned. These three approved labels MUST
  be externalized in both catalogues.
- `reviewAvailabilityMarker` is populated only by Development Review Mode; production always sets it
  to `null` and never renders it. A review marker is not a fourth availability state (OQ-06).
- The detail action always targets an internal Walfolio detail page when published; it never points
  to the product application.
- When the detail page is unpublished, the action is visible, non-link, `aria-disabled="true"`, has
  no `href`, and shows the localized “Coming soon” / “Próximamente” label.
- No third card, future product, external application link, price, roadmap, or tracking claim.

## 6. Video Configuration and Availability

```ts
type LanguageVideoState = {
  enabled: boolean;
  asset: IntroVideoAsset | null;
};

type VideoConfiguration = {
  enabled: boolean;
  languages: {
    en: LanguageVideoState;
    es: LanguageVideoState;
  };
  approval: Approval;
};

type VideoViability =
  | { status: 'viable'; language: Locale; version: VideoVersionView }
  | { status: 'omitted'; language: Locale; reason: OmissionReason };
```

**Validation**

- General `enabled` must be true for any video section.
- Per-language flags are independent.
- Production publishes a language only when the flag is true, the asset/copy are approved, and the
  copy resolves in that language.
- Production omits an enabled language whose assets are unapproved or unavailable. If no enabled
  language remains viable, the whole section is omitted.
- Review mode may show a provisional placeholder for an enabled language without approved assets.
- Video availability is independent of the active site locale.
- The selector appears only when both languages are viable; a single-language section has no
  selector.
- The resolved section view MUST represent zero, one, or two viable languages without requiring the
  omitted language. Do not model the resolved `versions` as a complete `Record<Locale, ...>` that
  forces both languages to exist; an explicit list plus a selector flag is preferred.
- Captions and transcripts remain out of scope (D-003).

**State (UI only)**

The selected video language is captured once from the site locale, is in memory, and is not
persisted. A later site-locale change does not override a manual video-language choice. Media
errors are tracked per language and expose a retry action.

## 7. Contact Destination

```ts
type ContactDestination = {
  id: string;
  kind: 'email' | 'profile';
  labelKey: TranslationKey;
  href: string;
  external: boolean;
  newContext: boolean;
  approval: Approval;
};
```

**Validation**

- Only approved destinations render.
- Direct links only: `mailto:`, LinkedIn, GitHub, or another owner-approved channel.
- No form, backend handling, external form service, or message storage.
- When no destination is approved, production keeps the Contact heading and approved invitation (if
  any) and renders no contact action.
- Contact and Footer use the same approved destination records.
- External destinations are identifiable and new-context behavior is announced.

## 8. Navigation Target

Existing `NavigationTarget` remains the registry shape:

```ts
type NavigationTarget = {
  id: string;
  labelKey: TranslationKey;
  href: string;
  location: LinkLocation;
  external: boolean;
  newContext: boolean;
  approval: 'pending' | 'approved';
};
```

**Validation**

- Header navigation contains the section destinations only; Contact is removed from the list and
  appears once as the desktop CTA.
- Every header/footer fragment resolves to a real section id.
- The mobile overlay uses the same section destinations, the single Contact CTA, and one language
  selector; Contact is never duplicated between the header bar and the overlay.
- No dead or duplicated destination.

## 9. Translation Catalogue

**Validation**

- All new labels, controls, accessible names, notices, status labels, and coming-soon text are
  externalized.
- English is complete. Spanish structural labels are added for the new controls. Body copy remains
  pending owner approval and is omitted in production rather than machine-translated.
- Missing translations are a defect or pending-content signal, never approved parity.
- Proper nouns and technologies remain unchanged across locales.

## 10. Derived Release Readiness

The existing `computeReleaseReady` aggregate remains the release gate. For this feature it must also
account for:

- five or six approved capabilities;
- four approved employers and their approved nested facts;
- two approved product descriptions, availability states, and detail-page publication;
- a viable video configuration or an explicitly disabled section;
- approved contact destinations with matching Footer links;
- approved assets for Hero, About, Experience (none), Life, and products;
- no review marker or provisional asset in the production graph.

A green test suite is not release approval. Release remains blocked by the specification’s §7
pending content and the deferred rendering/hosting decisions.
