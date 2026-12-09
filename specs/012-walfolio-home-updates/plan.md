# Implementation Plan: Walfolio Home Page Updates

**Branch**: `feat/012-walfolio-home-updates` | **Date**: 2026-12-09 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/012-walfolio-home-updates/spec.md`

## Summary

This is an incremental content and composition update to the existing Home page. It fills the
pending Home records with the approved bilingual content from `docs/content/home-content-v1.md`,
wires the three supplied personal photographs and the two locale-specific product screenshots, and
corrects five composition differences: the Hero/About rhythm, the full-width Professional
Experience, the single-screenshot Wal Ecosystem cards, the Contact/Footer destinations, and the
automatic copyright year. It also activates the owner-approved product publication state so the
Ecosystem detail links work.

The implementation extends the existing approval-gated Home model, presenters, section components,
shared primitives, chrome registry, and i18n catalogues. It preserves the existing section order,
landmarks, tokens, routing, bilingual infrastructure, Video conditional behavior, Life section
implementation, and all validation infrastructure. The only dependency change is the owner-approved
`lucide-react` addition for the six conceptual capability icons (OD-05). No backend, CMS, form,
analytics, authentication, token, or SEO/metadata change is introduced.

**Owner clarification resolved (CL-01)**: the 2026-12-09 update to
`docs/content/home-content-v1.md` now supplies bilingual Experience prose for all four employers and
all five Globant projects, including the Spanish Globant description. Experience can be implemented
without inventing, machine-translating, or inferring copy. The resolution is recorded in
`research.md` R-012 and the content contract. The updated document also fixes the approved bilingual
navigation labels, the Spanish section headings, the Life heading, and the Experience narrative
voice; the plan reflects those values.

## Technical Context

**Language/Version**: TypeScript 5.x under strict mode (including `noUncheckedIndexedAccess` and
`exactOptionalPropertyTypes`) on React 19; Node.js 26 LTS pinned in `.nvmrc` for tooling (D-001).

**Primary Dependencies**: Existing React 19, React DOM 19, Vite 8, Tailwind CSS v4, Vitest 3, React
Testing Library, and axe-core. One runtime dependency is added: `lucide-react`, approved solely for
the six named conceptual icons (OD-05), imported individually for tree-shaking. No other library,
router, i18n library, SSG tool, or build tool is added.

**Storage**: N/A. Content is authored in the repository. No backend, API, CMS, authentication, or
database exists or is introduced.

**Testing**: Vitest and React Testing Library component/unit/contract tests, axe accessibility
checks, and manual keyboard, focus, 200% zoom, contrast, reduced-motion, and responsive validation at
375, 768, 1024, 1280, and 1440 px plus the desktop reference width.

**Target Platform**: Static prerendered React/Vite site for modern desktop and mobile browsers,
with English and Spanish URL pairs already implemented.

**Project Type**: Single React/Vite frontend using the repository's FSD-lite layers (`app`, `pages`,
`features`, `shared`, `widgets`, `entities`).

**Performance Goals**: No measurable layout shift from new content or media; images declare an
aspect ratio; the Hero portrait loads eagerly and all other images lazy-load; six tree-shaken icons
add no library payload beyond the imported glyphs; no new runtime work beyond locale-aware asset
selection.

**Constraints**: Static MVP boundary; full English/Spanish parity; no invented facts, dates,
technologies, statuses, or destinations; preserve the Video and Life implementations; no new design
token, color, font, or arbitrary visual value; product detail pages stay `noindex` and metadata
remains pending; no SEO, hosting, deployment, commit, or pull-request work; the canonical content
document remains authoritative.

**Scale/Scope**: One Home page in two locales, ten ordered regions, six capability cards plus one
complementary tools area, four employers with five nested Globant projects, two product cards with
one locale-specific screenshot each, three personal photographs, and the existing Contact/Footer.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Gate | Pre-design status | Evidence / notes |
| --- | --- | --- | --- |
| **I. Clean Code, Simplicity, and Maintainability** | Reuse existing records/components; no speculative abstraction | PASS | Extends the existing Home content model, presenters, sections, and shared primitives. The shared paragraph splitter is a consolidation, not a new layer. No duplicate section or content source is created. |
| **II. Strict TypeScript and Type Safety** | No `any`; explicit public contracts; no unjustified assertions | PASS | New union types (`CapabilityIconName`, contact rank), locale-aware asset fields, and optional date/location fields are explicitly typed. No assertion or suppression is planned. |
| **III. Design Fidelity and Token Governance** | Semantic tokens only; preserve identity | PASS | Icon containers use existing `surface-pale-teal`, `teal-primary`, `radius-*`, and spacing tokens. No token is added or changed. The canonical content document's approved visual directions are implemented without a redesign. |
| **IV. FSD-Lite Architecture and Module Boundaries** | Downward imports only; shared stays business-free | PASS | Home records stay in `pages/home/model`; presentational sections stay in `pages/home/ui`; the generic paragraph splitter moves to `shared/lib`; contact destination config moves to `shared/config`; chrome stays in `widgets/site-chrome`. No upward import is added. |
| **V. Component Design and Function Syntax** | Small presentational components; typed props; arrow functions | PASS | Sections continue to receive resolved views. The capability icon is a small presentational component; no data fetching or business logic enters UI. |
| **VI. Accessibility as a Requirement** | Landmarks, one H1, names, focus, target size, reduced motion, WCAG 2.2 AA internal target | PASS | Hero GitHub and Contact complementary links get accessible names and 44 px targets; meaningful images get locale-specific alt text; no-proficiency rule preserved; manual verification required. |
| **VII. Internationalization Readiness** | Externalized copy; English/Spanish parity | PASS | All new copy, including the Experience descriptions, the approved navigation labels, and the section headings, goes to `en.ts`/`es.ts` with parity. The updated master document supplies both languages and the narrative-voice rule; CL-01 is resolved (R-012). |
| **VIII. Testing, Zero-Warning Policy, and Coverage** | Vitest/RTL, observable behavior, zero warnings | PASS | Existing contracts are updated only for the approved behavior changes; new behavior tests are added; no coverage threshold is lowered. |
| **IX. Performance and Media Efficiency** | Lightweight deps; dimensions/aspect ratio; lazy loading | PASS | `lucide-react` is tree-shaken to six icons; images declare aspect ratio; Hero eager, others lazy; no new media beyond the approved files. |
| **X. SEO, Metadata, and Semantic Structure** | Semantic structure; metadata unchanged | PASS | Heading order and landmarks are preserved. Product metadata, canonical, `hreflang`, and `noindex` remain untouched; only the catalog publication flag changes. |
| **XI. Honest Content and Product-Status Accuracy** | Approved facts only; consistent status | PASS (caveats recorded) | Both products use "Functional prototype" / "Prototipo funcional"; no "Available" or "In development" claim; descriptions are derived from approved product introductions; no invented achievement or technology. The tools description's `propuesta` label and the pending screenshot/photo confirmations are recorded, not hidden. |
| **XII. Static Architecture, Privacy, and Security** | No backend; safe external links; no secrets | PASS | Only direct links and repository content; external new-context links keep `noopener noreferrer`; no tracking or secret. |
| **XIII. Technology Stack and Dependency Governance** | New dependency justified; approved stack only | PASS (approved exception) | `lucide-react` is explicitly approved by OD-05 for six icons. Need, alternatives, bundle impact, license, and security posture are recorded in `research.md` R-004. No other dependency changes. |
| **XIV. Automated Quality Gates, Git Workflow, and Commit Convention** | Canonical scripts; no unauthorized commit | PASS | Implementation must pass `lint`, `format:check`, `typecheck`, `test`, and `build`. This plan creates no commit, push, or PR; the optional pre-plan hook is offered, not executed. |
| **XV. Documentation, Decision Records, and Visual Validation** | Constitution Check; ADRs; real evidence | PASS | This plan includes the check. D-018 and D-019 formalize the approved §8 decisions before implementation. Evidence must come from the running implementation; unavailable checks must be reported as unavailable. |

**Gate result**: PASS. No constitutional violation or exception requires `Complexity Tracking`. The
only previous content clarification (CL-01, bilingual Experience prose) was resolved by the
2026-12-09 canonical-document update. No missing copy may be guessed or machine-translated.

## Resolved Owner Content Clarification

| ID | Item | Resolution |
| --- | --- | --- |
| **CL-01** | Bilingual Experience prose for the five Globant projects and the Scotiabank Colpatria, Domicilios.com, and Joonik descriptions. | **Resolved 2026-12-09.** The updated canonical document now records English and Spanish descriptions for all four employers and five projects, including the Spanish Globant employer description. The implementation uses those approved strings verbatim; no translation is authored by engineering. |

The updated document also supplies the approved Spanish section headings (`Habilidades y
capacidades`, `Sobre mí`, `Experiencia profesional`, `Ecosistema Wal`, `Mi vida fuera del código`,
`Contacto`), the approved full bilingual navigation labels, the Experience narrative-voice rule, and
the localized Video Introductions name for future enablement. The plan reflects those values in the
content model and contracts.

## Project Structure

### Documentation (this feature)

```text
specs/012-walfolio-home-updates/
├── plan.md              # This file
├── research.md          # Phase 0 decisions and the resolved CL-01 record
├── data-model.md        # Phase 1 records, views, invariants, and key inventory
├── quickstart.md        # Phase 1 end-to-end validation guide
├── contracts/
│   ├── home-content.contract.md
│   ├── home-composition.contract.md
│   ├── home-ecosystem.contract.md
│   ├── home-contact-footer.contract.md
│   └── home-media-accessibility.contract.md
└── tasks.md             # Generated later by /speckit.tasks
```

### Source Code (repository root)

```text
src/
├── entities/product/model/
│   ├── catalog.ts                         # order, status, summary, publication, approval
│   └── catalog.test.ts                    # intentional update: published state and order
├── pages/home/
│   ├── model/
│   │   ├── content.ts                     # approved records, localized assets, contacts
│   │   ├── presenters.ts                  # locale-aware assets, paragraphs, contact groups
│   │   ├── navigation.ts                  # Hero GitHub registry target
│   │   └── *.test.ts                      # intentional updates
│   └── ui/
│       ├── HomePage.tsx                   # resolved view wiring (locale-aware assets)
│       └── sections/
│           ├── HeroSection.tsx            # two paragraphs, GitHub social link
│           ├── SkillsSection.tsx          # tags, complementary tools area
│           ├── AboutSection.tsx           # four paragraphs
│           ├── ExperienceSection.tsx      # full width, no side panel
│           ├── experience/
│           │   ├── EmployerCard.tsx       # optional location/dates, paragraphs
│           │   ├── ProjectCard.tsx        # optional dates, paragraphs
│           │   └── AchievementItem.tsx    # unchanged contract
│           ├── EcosystemSection.tsx        # order and locale visuals from the model
│           ├── ContactSection.tsx          # primary/complementary hierarchy
│           └── LifeOutsideCodeSection.tsx  # approved image + paragraph blocks
├── shared/
│   ├── config/contact.ts                   # single source for the three destinations
│   ├── i18n/
│   │   ├── en.ts                           # approved English copy
│   │   ├── es.ts                           # approved Spanish copy and inventory
│   │   └── translation-inventory.test.ts   # intentional snapshot update
│   ├── lib/paragraphs.ts                   # shared splitter moved from product model
│   └── ui/
│       ├── CapabilityCard.tsx              # tags, icon, no forced height
│       ├── CapabilityIcon.tsx              # six lucide icons, decorative
│       └── icons.tsx                       # existing GitHub icon reused
├── widgets/site-chrome/
│   ├── model/chrome-navigation.ts           # Contact + Footer Connect destinations
│   └── ui/SiteFooter.tsx                    # personal brand, Connect links, copyright
├── features/life-outside-code/
│   ├── model/lifeContent.ts                 # approved image record, new copy/facts
│   └── index.ts                             # public exports
├── pages/product/ui/sections/
│   ├── ProductProcess.tsx                   # import shared paragraph splitter
│   └── ProductSiblingNav.tsx                # import shared paragraph splitter
├── preview/
│   ├── model/previewContent.ts              # compile parity for new view shapes
│   └── model/previewCopy.ts                 # preview-only copy parity
└── test/
    ├── fixtures/                            # typed fixtures for new shapes
    └── *.contract.test.*                    # intentional updates plus new contracts

docs/decisions/
├── D-018-home-product-status-and-publication.md
└── D-019-life-outside-code-content-supersession.md

public/images/home/
└── life-outside-code.jpeg                   # renamed from life-outside-code..jpeg

package.json / package-lock.json             # only lucide-react is added
```

**Structure Decision**: Keep the existing single-page composition and FSD-lite layers. Add one small
presentational icon component and one shared pure utility; do not introduce a new page, feature
slice, or parallel content source. No `frontend/` or `backend/` directory is introduced.

## Implementation Approach

### 1. Governance records and file correction (before code)

- Create `docs/decisions/D-018-home-product-status-and-publication.md` recording OD-04: both Walplay
  and Walday use "Functional prototype" / "Prototipo funcional", the card order is Walplay then
  Walday, and the existing detail pages are approved for linking and publication. State explicitly
  that the catalog publication flag is the owner publish action, while the derived publication
  aggregate continues to gate metadata/hosting readiness; product metadata remains pending and
  `noindex` under FR-226. Supersede D-012 decisions 5–7 for these two products only.
- Create `docs/decisions/D-019-life-outside-code-content-supersession.md` recording OD-03: the v1
  three-paragraph copy, the Spanish heading `Mi vida fuera del código`, the September 19, 2026 fact,
  the three-month adoption age, the personal photograph, and the approved alternative text
  supersede the D-007 copy/facts. State explicitly that the D-007 70-word note limit is superseded by
  the approved v1 copy and that the section implementation remains preserved.
- Rename `public/images/home/life-outside-code..jpeg` to the canonical
  `public/images/home/life-outside-code.jpeg`. Do not substitute another image.

### 2. Content records and bilingual copy

- Fill the Home records with approved values:
  - Hero headline, two paragraphs, portrait alt text, and the GitHub link label.
  - Six capability entries with bilingual title/description keys, the six approved lucide icon
    names, and the approved technology tags as identical proper nouns. Add the complementary
    Development Tools & Practices description and two tags.
  - About four paragraphs and photo alt text.
  - Four employers and five nested Globant projects with approved roles, locations, dates where
    documented, technologies, descriptions, and responsibilities. Leave undocumented dates null;
    never infer a project date range from the employer range.
  - Product summaries derived from each product introduction, the shared "Functional prototype"
    status, and the existing gallery `home` alt-text keys.
  - Contact invitation and the three destination labels.
  - Footer personal brand and copyright template.
  - Life v1 copy, photo alt text, and approved facts.
- Mark all implemented content records approved with references to the canonical document and the
  relevant §8/§D records. Keep metadata records pending and do not fabricate a base URL.
- Add every new Spanish leaf to `es.ts` and to `approvedSpanishStructuralKeys`; update the
  translation-inventory snapshot deliberately. Do not add untranslated English fallback or machine
  translation. Keep product names, technology names, and proper nouns identical across locales.
- Use the updated canonical document's approved Spanish section headings: `Habilidades y
  capacidades`, `Sobre mí`, `Experiencia profesional`, `Ecosistema Wal`, `Mi vida fuera del código`,
  and `Contacto`. Record the localized Video Introductions name (`Presentaciones en video`) for the
  future video-copy approval; the section remains omitted while video copy/assets are pending.
- Update the visible navigation labels to the approved bilingual names:
  `Home` / `Inicio`, `About Me` / `Sobre mí`, `Skills & Capabilities` / `Habilidades y capacidades`,
  `Professional Experience` / `Experiencia profesional`, `Wal Ecosystem` / `Ecosistema Wal`, and
  `Contact` / `Contacto`. The header brand remains `Walfolio`; `Home` / `Inicio` is the Footer top
  label. Preserve the existing navigation order, anchors, behavior, mobile dialog, and skip link. Do
  not add Video or Life navigation entries; they remain non-navigable conditional sections.
- Use the updated bilingual Experience prose and the Scotiabank Colpatria title
  (`Frontend Developer`) verbatim. Keep the document's narrative voice: English implicit
  first person, Spanish explicit first person, no third-person description of Waldir, and no
  upgrading `Contributed` to `Led`. Engineering does not translate or invent copy.

### 3. Assets, media, and locale resolution

- Extend the Home `Asset` record with an approved `src` and an optional per-locale source record that
  carries the locale-specific `src` and `aspectRatio`. Keep `altKey`, role, rights, and approval
  reference authoritative.
- Resolve approved assets into `AssetView` with the active locale's source, the resolved localized
  alt text, and the exact aspect ratio. Pending assets keep the existing marked placeholder; no
  stock, generated, or invented image is introduced.
- Wire `hero-portrait.jpeg` (1/1, 336×336, eager), `about-me.jpeg` (3/4, 3024×4032, lazy), and
  `life-outside-code.jpeg` (3/4, 2316×3088, lazy) through their canonical paths.
- Wire the product visuals to `/projects/walplay/{en|es}/home.png` and
  `/projects/walday/{en|es}/home.png` with their real per-locale aspect ratios
  (1425/1892, 1425/1495, 1425/1527). Render exactly one screenshot per card and swap it when the
  locale changes.
- Keep the Hero image eager and every other image lazy. Preserve aspect ratio so rendering does not
  shift layout.

### 4. Presentation changes

- **Hero**: render the approved role title as the single H1, both approved paragraphs as separate
  paragraph elements, the portrait on the right at desktop, and a discreet GitHub icon link with an
  accessible name and no primary-CTA styling. Keep the two existing in-page actions and destinations.
- **Skills**: render six capability cards in the approved order with the approved icon, title,
  description, and tags. Remove any forced equal height. Add the complementary Development Tools &
  Practices block with a more discreet treatment. Do not add percentages, bars, scores, or levels.
- **About**: render four paragraphs in order with the photo on the left at desktop, distinct from
  the Hero portrait.
- **Experience**: remove the half-width column and the abstract side panel; render the employer →
  project → achievement hierarchy across the full section width. Allow different card heights.
  Render location/date lines only from documented values. Nest all five Globant clients beneath
  Globant; keep Scotiabank Colpatria, Domicilios.com, and Joonik as separate employers. Do not add
  Node.js to Globant general technologies; keep the >90% coverage fact only under Aeroméxico.
- **Ecosystem**: render Walplay then Walday from the shared catalog. Render the approved summary,
  exactly one locale-specific screenshot, the shared status, and a working detail link resolved to
  the current language. Do not add a third card or a gallery/collage.
- **Contact**: render the invitation, Email and LinkedIn as primary actions, and GitHub as a
  complementary, visually subordinate link. No form or third-party service.
- **Footer**: render the personal brand "Waldir", the existing Home section navigation led by the
  `Home` / `Inicio` label, GitHub, LinkedIn, and Email, and a copyright line whose year is computed at
  render time. Keep it secondary and simple; Contact and Footer must resolve the same destinations.
- **Preserved**: Video conditional behavior, Life section composition/component/interaction, the
  navigation model, skip link, language switcher, mobile dialog, disclosure behavior, and product
  detail pages are verified, not rebuilt. Life receives only the approved image, copy, and paragraph
  rendering needed to present the v1 copy.

### 5. Shared primitives and dependency

- Add `lucide-react` and a small `CapabilityIcon` component that imports only `Code2`, `Blocks`,
  `Workflow`, `TestTube`, `Gauge`, and `Layers`. The icon is decorative (`aria-hidden`), uniform in
  size, and uses the existing soft/accent token treatment.
- Move the existing `splitParagraphs` utility to `src/shared/lib/paragraphs.ts` and update its two
  product-detail imports and its test. Reuse it for Hero, About, Experience, and Life copy. Do not
  change its behavior.
- Add a shared contact destination config so Contact and Footer cannot drift. Map it into the chrome
  registry and the Home contact records with the approved hierarchy.

### 6. Publication activation and status consistency

- Reorder the product catalog to Walplay then Walday.
- Set each product's `statusKey` to `ecosystem.availability.functionalPrototype`, `summaryKey` to its
  approved Home summary, `publication` to `published`, and its approval to approved under D-018.
- Resolve Home detail links to `/products/{product}` or `/es/products/{product}` from the active
  locale; never emit an English-only detail path on the Spanish page.
- The detail page already reads the same catalog, so its status and the sibling navigation stay
  consistent. Product metadata remains pending and `noindex`; no SEO change is made.
- Do not set or fake a base URL. `releaseReady` may remain false for that separately deferred reason;
  the implementation must not bypass the approval model to make it true.

### 7. Tests, contracts, and validation

- Update only the contracts that assert intentionally changed behavior: publication state, Home
  pending/action states, Life image presence, product sibling links, registry destinations, HomePage
  source signature, provider/asset shapes, and the Spanish inventory snapshot.
- Add behavior tests for: the six capability cards and tools area; the no-proficiency rule; the
  Experience hierarchy, optional dates, full-width structure, narrative voice, and Node.js/coverage
  placement; the approved bilingual navigation labels; the two product cards, order, locale
  screenshot swap, status, and detail destinations; Contact hierarchy and identical Footer
  destinations; the automatic copyright year; the Hero GitHub link; and the four-paragraph
  About/Hero compositions.
- Run `lint`, `format:check`, `typecheck`, `test`, and `build`. Perform manual keyboard, focus,
  200% zoom, contrast, reduced-motion, and responsive checks at the required widths. Capture real
  implementation evidence; never present a design export as implementation proof.

## Constitution Check (Post-Design)

Re-evaluated after the Phase 0/Phase 1 artifacts:

| Principle | Post-design status | Evidence |
| --- | --- | --- |
| I. Clean Code, Simplicity, Maintainability | PASS | The artifacts extend existing records/sections; the only extraction is the tested paragraph splitter and the shared contact source. |
| II. Strict TypeScript and Type Safety | PASS | The data model defines explicit fields, unions, and null rules; no `any` or assertion is planned. |
| III. Design Fidelity and Token Governance | PASS | Contracts restrict new treatments to existing semantic tokens; no token or raw value appears in the design. |
| IV. FSD-Lite Architecture and Module Boundaries | PASS | Every changed path stays within its layer; shared utilities remain business-free. |
| V. Component Design and Function Syntax | PASS | New UI is presentational and driven by resolved views; no fetching or business logic moves into components. |
| VI. Accessibility as a Requirement | PASS | The media/accessibility contract specifies names, alt text, focus, target size, zoom, and reduced motion; manual checks remain required. |
| VII. Internationalization Readiness | PASS | The key inventory and inventory contract enforce parity; the updated master document supplies both languages for Experience, the approved navigation labels, and the Spanish section headings, with the narrative-voice rule recorded. |
| VIII. Testing, Zero-Warning Policy, and Coverage | PASS | The quickstart and contracts enumerate observable behavior checks and forbid threshold lowering. |
| IX. Performance and Media Efficiency | PASS | One tree-shaken icon dependency, exact aspect ratios, eager Hero, lazy media, no new network work. |
| X. SEO, Metadata, and Semantic Structure | PASS | Metadata, robots, canonical, and `hreflang` stay unchanged; only the owner publication flag changes. |
| XI. Honest Content and Product-Status Accuracy | PASS | Approved copy only; both products are functional prototypes; no planned capability is presented as delivered. The content-status caveats and pending visual confirmations are documented. |
| XII. Static Architecture, Privacy, and Security | PASS | Direct links only; safe new-context links; no backend or secret. |
| XIII. Technology Stack and Dependency Governance | PASS | OD-05 is the sole dependency change and R-004 records its justification. |
| XIV. Automated Quality Gates, Git Workflow, and Commit Convention | PASS | The quickstart uses the canonical script contract; no commit or push is authorized. |
| XV. Documentation, Decision Records, and Visual Validation | PASS | D-018/D-019, this check, the research decisions, and the evidence rules satisfy the principle. |

**Post-design gate result**: PASS. No constitutional violation and no blocking content prerequisite
remains after the 2026-12-09 canonical-document update.

## Complexity Tracking

No violations. No additional project, parallel content source, or design token is introduced. The
single approved dependency is recorded under Principle XIII and `research.md` R-004.

## Risks and Open Items

- **CL-01 (resolved 2026-12-09)**: the updated canonical document supplies bilingual Experience
  prose. Verify the implementation uses it verbatim and add a content-audit test for both locales.
- **Longer navigation labels**: the approved full names are longer than the previous short header
  labels. Verify the desktop header and mobile dialog wrap or reflow without overlap or horizontal
  overflow in both locales, at all supported widths.
- **Publication semantics**: the catalog flag is the owner publish action, while the derived
  aggregate still includes deferred metadata/hosting gates. D-018 must record the boundary so the
  tests are updated for the approved state without weakening an unrelated guard.
- **Life layout direction conflict**: the canonical document describes text-left/photo-right, but
  FR-130/FR-134 preserve the existing composition. The implementation preserves the existing
  composition and wires the approved image/copy; the visual direction remains a documented
  deviation for owner review, not a silent redesign.
- **Pending confirmations**: the master document still lists the definitive Walplay/Walday captures
  and the personal-photograph visual validation as pending, and labels the Development Tools
  description as `propuesta` while the spec treats it as approved. Use the current approved copy and
  real captures; if the owner keeps the tools text proposed, omit that area until approval.
- **Language selector**: the master document prefers a flag icon, but the spec preserves the existing
  accessible language switcher. This content update does not redesign it; flag adoption would be a
  separate approved change.
- **Hero image resolution**: 336×336 is small for a desktop portrait. It is used as supplied, without
  artificial alteration; optimization remains deferred.
- **Detail-page side effects**: activating publication enables the existing sibling navigation
  between the two published products. This is an approved consequence of OD-04, not a new content
  change.
- **SEO metadata**: product pages remain `noindex` and metadata-free until a separate decision; the
  feature must not imply full indexability.
- **`releaseReady`**: it remains false while the base URL is unapproved. Do not fabricate a base URL
  or relax the gate.
