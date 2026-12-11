# Contract: Content Gating and Environment Separation

**Feature**: `specs/006-home-page-refinement/spec.md`
**Applies to**: `src/pages/home/**`, `src/preview/**`, `src/shared/ui/PendingContent.tsx`,
`src/shared/i18n/**`

## Approval Units

Each of the following is approved independently:

- page copy and section body copy;
- employer, role, date, project, and achievement facts;
- capability names, descriptions, and technologies;
- product descriptions and availability states;
- contact invitation, destination URLs, and labels;
- images and their alt text;
- video assets, posters, copy, and per-language enablement;
- footer line, legal text, and Connect links.

Approval of one unit never approves another. A pending unit is never inferred from a URL, file, or
field presence. Language-selector flag glyphs, visible `EN`/`ES` codes, and menu disclosure labels are
interface elements, not approval-gated content assets. Flag SVGs still require a verified official
source and recorded provenance/license.

## Production Behavior

Production MUST:

- render only approved copy, facts, assets, states, and destinations;
- omit pending copy, facts, imagery, availability states, and actions rather than inventing them;
- keep approved section headings and navigation destinations;
- keep the Contact heading and any approved invitation, render the heading alone when the invitation
  copy is also pending, and omit all contact actions when no destination is approved;
- omit an employer card whose minimum approved facts are incomplete;
- omit a product description/state that is unapproved while keeping the product name and the
  required disabled Explore project action;
- omit video languages whose assets/copy are unapproved and hide the section when no enabled
  language is viable;
- render no review marker, provisional asset, placeholder URL, or “pending” text as final content.

## Development Review Mode

Review mode MUST:

- remain a separate entry and be clearly labeled;
- use the same layout and section order as production;
- supply representative placeholders for layout and interaction review;
- show the neutral pending marker for an unassigned product state (OQ-06);
- show provisional video placeholders only when the section is enabled;
- never be presented as the production page or as evidence of finished content.

Review-only content, fixtures, and overrides MUST NOT be imported by production modules or reach the
production build graph.

## Translation Behavior

- Every new label, control, status, notice, and accessible name is externalized.
- The catalogue includes `View details` / `Ver detalles`, `Hide details` / `Ocultar detalles`, the
  full language names, the visible `EN`/`ES` codes, the language-selector group name, the active-state
  text, and the menu trigger's open/close accessible names.
- English is complete.
- Spanish structural labels for the new controls are added; body copy remains pending owner
  approval and is not machine-translated.
- Missing translations are a defect or pending-content signal, not approved parity.
- Proper nouns and technologies remain unchanged across locales.
- The document `lang` attribute follows the active locale.

## Honesty Rules

- No invented achievement, technology, date, employer, client, product state, photography, or
  destination.
- Globant clients are not presented as independent employers or as direct employment relationships.
- No product screenshot or visual may imply unavailable functionality.
- No public WCAG conformance claim; D-003 remains the documented caption limitation and OI-15
  remains open.
- No analytics, tracking, backend, CMS, authentication, form, external form service, or message
  storage.

## Test Contract

- Production fixtures with pending records render no pending marker, no invented copy, and no dead
  destination.
- Contact keeps its heading and renders no action when destinations are pending; when the invitation
  is also pending, it renders the heading alone.
- An employer card with incomplete approved facts is omitted in production.
- A product with an unassigned state renders no state in production and a neutral marker in review.
- The preview entry is not imported by the production entry.
- `src/test/fixtures/**` is imported only by tests and preview tests, never by production modules.
- Contract tests assert that production modules contain no review-only placeholder path.
