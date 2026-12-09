# Phase 0 Research: Walfolio Home Page Updates

**Feature**: `specs/012-walfolio-home-updates`  
**Date**: 2026-12-09  
**Inputs**: [spec.md](./spec.md), `.specify/memory/constitution.md`, `AGENTS.md`,
`docs/content/home-content-v1.md`, the Walday/Walplay content documents, `docs/design/*`, the
decision records, and the current implementation under `src/`.

All technical-context unknowns are resolved below. The previously blocking owner content
clarification (CL-01, bilingual Experience prose) was resolved by the 2026-12-09 update to
`docs/content/home-content-v1.md`; see R-012 and R-012b.

## R-001 — Governance is recorded before implementation

**Decision**: Add two decision records before code: `D-018` for Walplay/Walday status and
publication activation, and `D-019` for the Life Outside Code copy/photo supersession. They formalize
the already-approved spec §8 decisions (OD-03 and OD-04) and amend the affected parts of D-007 and
D-012 without rewriting their history.

**Rationale**: Spec §8 and §11 require the approved status and Life supersession to be traceable in a
decision record before implementation. The constitution requires durable decisions to be recorded as
ADRs, and the existing D-007/D-012 records explicitly say their state/copy clauses remain open until
a new decision assigns them.

**Alternatives considered**:

- Edit D-007/D-012 in place: rejected because it rewrites the historical context and obscures what
  changed. A successor record keeps the audit trail.
- Implement first and document later: rejected because the spec makes the record a precondition and
  the constitution forbids silent deviation.

## R-002 — Extend the existing approval-gated Home content model

**Decision**: Keep the current Home records and approval shape. Fill them with approved values and
record approval references; do not add a parallel content source. The records remain the single
source consumed by presenters and sections.

**Rationale**: FR-002/FR-003 require reuse and forbid duplicate content sources. The model already
has the correct responsibility split: typed records, approval state, presenters that omit pending
data, and presentational sections. The approved content fits the existing shape with targeted
extensions (icons, location, optional dates, locale assets, contact rank).

**Content-status caveats**: the master document labels the Development Tools & Practices
descriptions as `propuesta`, while the feature spec treats them as approved. The plan uses the
documented copy and records the discrepancy so it is not silently hardened. The document also lists
the definitive Walplay/Walday captures and the personal-photograph visual validation as pending; the
implementation uses the supplied real captures/photos and records the pending validation rather than
fabricating or replacing them.

**Alternatives considered**:

- Build a new "home v1" content module: rejected as duplication and unnecessary migration risk.
- Read the Markdown document at runtime: rejected because the MVP authors content in the repository
  and the app does not parse editorial Markdown at runtime; it would add a runtime dependency and
  blur the approval model.

## R-003 — Locale-aware asset records

**Decision**: Extend the Home `Asset` record with an approved `src` and an optional per-locale source
record carrying `src` and `aspectRatio`. Resolve the active locale in `resolveAssetView`, returning
the localized `src`, the resolved localized alt text, and the exact aspect ratio. Keep pending
assets as the existing marked placeholder.

**Rationale**: FR-111 requires the product screenshot to follow the active language, and the two
locales have different Walday screenshot heights. Storing the per-locale source and aspect ratio in
one record prevents the card from cropping or distorting the UI. FR-184/FR-210 require real alt text
and an aspect ratio. Reusing `AssetSlot` preserves the existing failure behavior and avoids a new
image component.

**Alternatives considered**:

- Resolve product screenshots from the product-detail model: rejected because it is a cross-page
  slice import and would couple Home to a page-specific model.
- Use one aspect ratio for both locales: rejected because the Walday ES capture has a different
  height; a shared ratio would crop essential UI.
- Add width/height attributes only: rejected because the existing `AssetSlot` contract already
  declares the aspect ratio, which satisfies FR-210 and avoids changing every `AssetView` consumer.

## R-004 — `lucide-react` is the approved single dependency change

**Decision**: Add `lucide-react` (owner-approved by OD-05) and import only `Code2`, `Blocks`,
`Workflow`, `TestTube`, `Gauge`, and `Layers`. Render them through a small decorative
`CapabilityIcon` component using existing surface/accent tokens.

**Rationale**: The canonical content document names exactly these six Lucide icons. The owner
approved the package explicitly. Named imports let Vite tree-shake to the six glyphs, so the bundle
cost is small and bounded. The icons are conceptual, not brand or technology logos, and the category
title carries the meaning, so `aria-hidden` is correct.

**Dependency justification (Constitution XIII)**:

- **Need**: Six uniform conceptual icons required by FR-042/AC-021.
- **Alternatives**: Inline SVG copies of the Lucide paths were considered; rejected because the owner
  selected the package and hand-maintaining path data is error-prone. A different icon library was
  rejected because OD-05 approves only `lucide-react`.
- **Bundle/performance**: ESM named imports are tree-shaken by Vite; only six small SVG components
  are included. No runtime fetches, fonts, or CSS are added.
- **License**: ISC, compatible with the project.
- **Security**: Passive, locally bundled SVG components; no network, script injection, or
  third-party runtime.
- **Fit**: Works with React 19 and the existing Vite/Tailwind stack; no build-tool change.

**Alternatives considered**:

- Inline the six SVG paths in `shared/ui/icons.tsx` with no dependency: technically viable, but it
  contradicts the explicit OD-05 decision and creates a maintenance burden.
- Use a full icon library or font: rejected because of unnecessary payload and because the owner
  limited the dependency to the six named icons.

## R-005 — Reuse the tested paragraph splitter through `shared/lib`

**Decision**: Move the existing `splitParagraphs` pure function from
`src/pages/product/model/paragraphs.ts` to `src/shared/lib/paragraphs.ts`, update its two
product-detail imports and its test, and reuse it for Hero, About, Experience, and Life copy.

**Rationale**: The approved copy is multi-paragraph. The existing single `<p>` rendering would
collapse paragraphs. The function is already tested and behaviorally identical. Moving it to
`shared/lib` respects FSD direction (Home and product pages may both import shared) and avoids
duplicating logic or creating a page-to-page import.

**Alternatives considered**:

- Import the product model from Home: rejected as a sibling-slice import, which FSD prohibits.
- Duplicate the splitter in the Home model: rejected as avoidable duplication.
- Store paragraph arrays in content records: rejected because it changes the approved copy storage
  shape and the i18n contract for no benefit.

## R-006 — Experience data model must not invent missing dates

**Decision**: Make employer and project dates optional in the Home records; render a date range only
when both ends are documented. Add an optional employer location. Remove the date requirement from
the employer/project approval guards. Reproduce the documented descriptions as paragraph blocks.
Keep the documented employer/project order.

**Rationale**: The canonical document gives the Globant overall range but no per-project ranges, no
dates for Domicilios.com, and no location for Domicilios.com/Joonik. The current model requires
dates to approve and render, which would either drop documented employers/projects or force invented
ranges. FR-080/FR-009 forbid invented dates. Optional dates are the honest representation. The
structure validator still enforces the four employers, five nested Globant clients, and the
employer/project boundary.

**Alternatives considered**:

- Copy the Globant range onto every project: rejected because it invents project dates.
- Omit undocumented employers/projects: rejected because SC-004 requires all four employers and five
  projects.
- Keep dates required and mark those records pending: rejected because the approved content would
  never render and the release gate would be falsely blocked.

## R-007 — Product publication uses the catalog as the single source

**Decision**: Change the product catalog order to Walplay then Walday; set both statuses to the
existing `functionalPrototype` key, both summaries to new approved Home summaries, both approvals to
approved under D-018, and both `publication` values to `published`. Resolve the Home detail href per
active locale from the existing URL-pair config. Leave product metadata, canonical, `hreflang`, and
`noindex` unchanged.

**Rationale**: D-012 defines the status vocabulary and leaves the assignment open; OD-04 now assigns
both products. The catalog is already the single source for card status, detail-page status, path,
and sibling navigation. Using it prevents Home/detail drift (FR-106). The approved screenshots and
product-detail content already exist. The derived publication aggregate also includes deferred
metadata and hosting/base-URL gates, so it is not the link switch; D-018 must state that the catalog
publication flag is the owner publish action while the aggregate remains the readiness checklist for
the deferred SEO/hosting work.

**Alternatives considered**:

- Leave both unpublished and render "Coming soon": rejected by FR-107/AC-053.
- Add a Home-only link override while keeping the catalog unpublished: rejected because the detail
  page status/sibling navigation would drift and the catalog would lie about publication.
- Fabricate a base URL to satisfy the aggregate: rejected as a governance and SEO violation.

## R-008 — Contact and Footer share one destination source and an explicit hierarchy

**Decision**: Add a small `shared/config/contact.ts` with the three approved destinations, labels,
external/new-context flags, and primary/complementary rank. Map it into the chrome registry for the
Footer and into the Home contact records for the Contact section. Render Email and LinkedIn as
primary actions and GitHub as a complementary link.

**Rationale**: FR-156/AC-083 require identical Contact and Footer destinations. One static config
prevents drift. The rank models the approved hierarchy (FR-142). The chrome registry remains the
navigation source for the Footer; the Contact section keeps its existing `ButtonLink` primitive.

**Alternatives considered**:

- Duplicate destinations in Contact and Footer: rejected because drift is likely and the contract
  explicitly checks equality.
- Put the destination config in the Home model and import it from the chrome widget: rejected
  because it creates an upward widget → page dependency.
- Add a fourth Contact action: rejected by FR-146.

## R-009 — Reuse the existing inline GitHub icon for social links

**Decision**: Reuse the existing `GitHubIcon` from `shared/ui/icons.tsx` for the Hero and Contact
GitHub links. Do not add a second icon dependency or a LinkedIn brand icon; the Email/LinkedIn
primary actions use their approved text labels.

**Rationale**: The existing icon is a recognizable monochrome GitHub mark with 24×24 Lucide-style
geometry, already used on product pages. FR-024 requires a recognizable icon and an accessible name,
not a new package. The Contact destinations require clear labels, not brand artwork.

**Alternatives considered**:

- Add LinkedIn/GitHub brand icons from another package: rejected because OD-05 limits the dependency
  to the six capability icons and the site already has a safe inline GitHub mark.
- Make the GitHub links primary buttons: rejected by FR-025/FR-142.

## R-010 — Life Outside Code receives only the approved image/copy correction

**Decision**: Replace the absent Life image record with an approved record at
`/images/home/life-outside-code.jpeg` (2316×3088, 3/4, lazy) and its localized alt text. Replace the
Life body with the approved three-paragraph v1 copy and update the recorded facts. Update the Spanish
heading to the updated document's approved `Mi vida fuera del código`. Render the body as paragraph
blocks inside the existing component. Keep the section composition, interaction, and lack of
caption/CTA.

**Rationale**: FR-131/FR-132/OD-03 require the canonical image and copy while FR-130/FR-134 preserve
the implementation. The only changes are the data values and the paragraph rendering needed to show
the approved copy honestly. The canonical document's text-left/photo-right description conflicts with
the preserved composition; the spec's explicit preservation rule wins, and the deviation is recorded
for owner review rather than silently re-laying out the section.

**Alternatives considered**:

- Rebuild the Life layout to match the document's text-left/photo-right description: rejected by
  FR-130/FR-134.
- Keep the old one-paragraph copy and absent image: rejected by OD-03/FR-131/FR-132.
- Use the double-dot filename directly: rejected because FR-131 requires the canonical path; the file
  is renamed instead of substituting another image.

## R-011 — Copyright year is computed, not hardcoded

**Decision**: Store a localized template with a `{year}` placeholder and compute the current year at
render time through a small pure helper. Test the helper with a fixed date and assert the rendered
year.

**Rationale**: FR-154/SC-007 require the year to update automatically and forbid a hardcoded value.
A pure helper keeps the behavior deterministic and testable while the component supplies the real
clock.

**Alternatives considered**:

- Hardcode the current year: rejected by FR-154.
- Use `Intl.DateTimeFormat` for the whole line: unnecessary; the line is copy plus a year, not a
  locale-formatted date.

## R-012 — CL-01: the bilingual Experience gap was resolved by the canonical-document update

**Decision**: Implement the Experience records from the 2026-12-09 update to
`docs/content/home-content-v1.md`, which now supplies English and Spanish descriptions for the
Globant employer, the five Globant projects, Scotiabank Colpatria, Domicilios.com, and Joonik. Use
the approved strings verbatim. Do not translate, paraphrase, or infer any record.

**Resolution evidence**:

- §6 now provides parallel `**English**` and `**Español**` blocks for every Experience record.
- The Globant Spanish description is present.
- The Scotiabank Colpatria title is `Frontend Developer`.
- The document now defines the Experience narrative voice: English implicit first person, Spanish
  explicit first person, and no third-person description of Waldir. The approved copy already
  follows this rule.
- The document still omits per-project dates, Domicilios.com dates, and Domicilios.com/Joonik
  locations, so those fields remain optional and are omitted rather than invented.

**Rationale**: FR-005, FR-080, and FR-170 require owner-approved bilingual parity, and FR-009 forbids
invented content. The updated document closes the parity gap, so the Experience section is no longer
blocked. Using the approved strings verbatim keeps the content audit traceable.

**Alternatives considered**:

- Keep the blocking posture after the update: rejected because the source now contains both
  languages.
- Translate or edit the approved wording for consistency: rejected; the canonical document defines
  the copy, and engineering must not rewrite it.
- Fill the undocumented dates/locations from the employer range or another record: rejected; the
  data model keeps them optional and omitted.

## R-012b — Localized section headings and navigation labels follow the master document

**Decision**: Use the updated master document's approved bilingual labels for both the visible
section headings and the navigation:

| English | Español |
| --- | --- |
| Home | Inicio |
| About Me | Sobre mí |
| Skills & Capabilities | Habilidades y capacidades |
| Professional Experience | Experiencia profesional |
| Wal Ecosystem | Ecosistema Wal |
| Life Outside Code | Mi vida fuera del código |
| Contact | Contacto |

The header navigation and Footer section links use the full names above (instead of the previous
short labels), while preserving the existing order, anchors, behavior, mobile dialog, and skip link.
The Footer top item uses `Home` / `Inicio`; the header brand remains `Walfolio`. Video Introductions
(`Video Introductions` / `Presentaciones en video`) is recorded for the future approved video-copy
record; it is not rendered while the section is omitted for lack of approved video copy/assets.

**Rationale**: The master document now has explicit navigation-localization tables in §5.3 and
§15.1, not only section headings. The document's §5.1 requires navigation labels to be localized.
Using the approved full names satisfies that requirement without changing navigation destinations
or behavior. The longer labels require responsive validation in the header and mobile dialog. The
document includes Video/Life in the label table because they are visible section names; neither
section has a navigation entry while Video is absent and Life is intentionally non-navigable (§7).

**Alternatives considered**:

- Change only the section headings and Footer top label, leaving the short header labels: rejected
  because the master document now defines the navigation labels explicitly.
- Apply the full names only to the Footer, leaving the header short: rejected because §5.3 is a
  navigation table, not a Footer-only list.
- Add Video/Life navigation entries: rejected because the spec preserves the existing navigation
  model and neither conditional section has a navigation entry.
- Leave any Spanish heading on English fallback: rejected because the master document supplies the
  approved names and parity is required.

## R-013 — Preserved behavior is verified, not rebuilt

**Decision**: Keep the Video conditional gate, the Life composition/component/interaction, the
navigation registry and mobile dialog, the skip link, the language switcher, the disclosure behavior,
the section order/landmarks, and the product detail composition. Add only the data/behavior required
by the approved deltas.

**Rationale**: FR-003/FR-006/§7 make preservation a hard requirement. The current implementation
already satisfies these behaviors; rebuilding them would add risk and violate the spec. The
publication activation is the one approved cross-surface side effect (detail sibling navigation).
The master document `prefers` a flag icon for the language selector (§5.2); that is a non-binding
preference, and changing the selector's visual form would exceed this content update, so the existing
accessible selector is preserved. Flag-icon adoption would need a separate approved change.

**Alternatives considered**:

- Rewrite the Home composition around the new copy: rejected by §7 and FR-001/FR-002.
- Rebuild the Life section to match the content document's visual sentence: rejected by FR-130.

## R-014 — Test updates are intentional and traceable

**Decision**: Update only the contracts that assert intentionally changed behavior, and add new
behavior tests. Record each intentional change in the implementation notes. Do not delete, skip, or
weaken a guard to make the feature pass.

**Rationale**: FR-222/FR-224 require preserved behavior to stay verified. The following current
assertions change because the approved behavior changes: unpublished catalog/publication, two
"Coming soon" Home actions, absent Life image, the Life Spanish heading string (`La vida fuera del
código` becomes `Mi vida fuera del código`), copy-only product sibling navigation, empty
Contact/Footer registries, the provisional Hero label, the English fallback for the Spanish section
headings, the previous short navigation labels, and the Spanish fallback snapshot. Each is a
deliberate reflection of an approved decision or the updated canonical document, not a lowered bar.

**Alternatives considered**:

- Add `skip`/`only` to failing tests: rejected; prohibited by the constitution.
- Keep the old assertions and render both old and new states: rejected as dead or contradictory UI.

## R-015 — Evidence and validation

**Decision**: Validate against the running implementation at 375, 768, 1024, 1280, 1440 px and the
desktop reference width, with manual keyboard, focus-visible, 200% zoom, contrast, reduced-motion,
and screen-reader spot checks. Capture real screenshots of the implemented Home in both locales.
Report only checks actually executed and distinguish unavailable checks.

**Rationale**: Constitution XV and the spec validation expectations require real evidence and forbid
fabricated or design-export evidence. jsdom cannot measure overflow or clipping, so structural
contracts cannot replace browser validation.

**Alternatives considered**:

- Use the Airfolio reference exports as implementation proof: rejected; they are design references,
  not the running site.
- Report axe as conformance proof: rejected; automated checks are necessary but not sufficient.
