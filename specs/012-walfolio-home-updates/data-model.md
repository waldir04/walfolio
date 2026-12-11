# Phase 1 Data Model: Walfolio Home Page Updates

**Feature**: `specs/012-walfolio-home-updates`  
**Date**: 2026-12-09

This feature changes content and presentation data only. It adds no persistence, backend, CMS,
authentication, analytics, or new domain aggregate. The canonical editorial source is
`docs/content/home-content-v1.md`; the product content documents supply the Home card summaries.

The model is approval-gated. A record renders in production only when its approval is `approved`
with a non-empty reference, all required fields resolve in the active locale, and any structural
invariant below holds. Pending records are omitted, never guessed.

## 1. Content records

### 1.1 `Asset` (extended)

Location: `src/pages/home/model/content.ts`

| Field | Type | Change | Rules |
| --- | --- | --- | --- |
| `id` | `string` | — | Unique. |
| `role` | `'meaningful' \| 'decorative'` | — | Meaningful assets require alt text. |
| `altKey` | `TranslationKey \| null` | — | Required for meaningful assets; null for decorative. |
| `source` | `'approved' \| 'pending'` | — | Approved assets must have an approval reference and a real source. |
| `src` | `string \| null` | New | Locale-neutral approved path, or null when only per-locale sources exist. |
| `srcByLocale` | `Readonly<Record<Locale, { src: string; aspectRatio: string }>> \| null` | New | Per-locale source and exact aspect ratio; null for locale-neutral assets. |
| `aspectRatio` | `string` | — | Fallback/exact CSS aspect ratio. |
| `context` | `AssetContext` | — | Descriptive; not rendered as copy. |
| `rights` | `string \| null` | — | Required for approved assets. |
| `approvalReference` | `string \| null` | — | Required for approved assets. |

**Resolution rule**: for an approved asset, the view uses
`srcByLocale?.[locale].src ?? src` and `srcByLocale?.[locale].aspectRatio ?? aspectRatio`; alt text
is resolved from `altKey` in the active locale. A pending asset keeps the existing aspect-ratio
placeholder and never renders a substitute image.

**Production assets**:

| Asset | Role | Source(s) | Aspect | Alt key | Loading |
| --- | --- | --- | --- | --- | --- |
| `asset-hero-portrait` | meaningful | `/images/home/hero-portrait.jpeg` | `1 / 1` | `hero.portraitAlt` | eager |
| `asset-about-photo` | meaningful | `/images/home/about-me.jpeg` | `3 / 4` | `about.photoAlt` | lazy |
| `asset-walplay-visual` | meaningful | EN `/projects/walplay/en/home.png`, ES `/projects/walplay/es/home.png` | `1425 / 1892` | `walplay.gallery.home.alt` | lazy |
| `asset-walday-visual` | meaningful | EN `/projects/walday/en/home.png` (1425 / 1495), ES `/projects/walday/es/home.png` (1425 / 1527) | per locale | `walday.gallery.home.alt` | lazy |

The Life photograph is owned by the Life feature record, not this asset list (see §1.6).

### 1.2 `CapabilityEntry` / `CapabilityView` (extended)

| Field | Type | Change | Rules |
| --- | --- | --- | --- |
| `id` | `string` | — | Unique. |
| `titleKey` | `TranslationKey \| null` | — | Required to render. |
| `descriptionKey` | `TranslationKey \| null` | — | Required to render. |
| `iconName` | `'code-2' \| 'blocks' \| 'workflow' \| 'test-tube' \| 'gauge' \| 'layers' \| null` | Replaces `icon: AssetRef` | Exactly the six approved conceptual icons; decorative. |
| `technologies` | `readonly string[]` | — | Approved tags; proper nouns identical across locales. |
| `approval` | `Approval` | — | Must be approved with a reference. |

**Order (exactly six)**: Frontend Development → Frontend Architecture → State Management & API
Integration → Testing & Code Quality → Performance & Optimization → Full-Stack Development.

**Invariants**:

- No percentage, progress bar, score, rating, or level field exists anywhere.
- `MIN_CAPABILITIES`/`MAX_CAPABILITIES` (5–6) remain; the production set is six.
- Full-Stack copy communicates ongoing learning.
- Cards do not force equal heights.

**Complementary record** `DevelopmentTools`:

| Field | Type | Rules |
| --- | --- | --- |
| `descriptionKey` | `TranslationKey` | Complementary description; the master document labels it `propuesta`, while the spec treats it as approved (see §7). |
| `technologies` | `readonly string[]` | Exactly `Kiro Specs`, `Spec-Driven Development (SDD)`; one is a tool, the other an approach, and they must not be presented as the same thing. |
| `approval` | `Approval` | Approved under the feature spec; the content-status caveat in §7 applies. |

It renders outside the six cards with a visually more discreet treatment.

### 1.3 `EmployerEntry` (extended)

| Field | Type | Change | Rules |
| --- | --- | --- | --- |
| `id` | `string` | — | Unique. |
| `organization` | `string \| null` | — | Globant, Scotiabank Colpatria, Domicilios.com, Joonik. |
| `organizationMark` | `AssetRef \| null` | — | Not used by this feature; stays null. |
| `titleKey` | `TranslationKey \| null` | — | Required to render. |
| `location` | `string \| null` | New | Documented location only (`Bogotá, Colombia` for Globant and Scotiabank; null otherwise). |
| `startDate` | `DatePoint \| null` | Optional | Documented only; never inferred. |
| `endDate` | `DateRangeEnd \| null` | Optional | Documented only; never inferred. |
| `descriptionKey` | `TranslationKey \| null` | — | Multi-paragraph copy; rendered as blocks. |
| `technologies` | `readonly string[]` | — | Globant general list excludes Node.js. |
| `projects` | `readonly ProjectEntry[]` | — | Only Globant has projects. |
| `approval` | `Approval` | — | Approved with reference. |

**Order**: Globant → Scotiabank Colpatria → Domicilios.com → Joonik.

**Render rules**:

- The date range renders only when both dates are present; an undocumented range is omitted.
- The location renders only when present.
- The description renders as one or more paragraphs via `splitParagraphs`.
- Card height grows with content; equal heights are not forced.

### 1.4 `ProjectEntry` (extended)

| Field | Type | Change | Rules |
| --- | --- | --- | --- |
| `id` | `string` | — | Unique. |
| `client` | `string \| null` | — | One of the five documented clients. |
| `contextKey` | `TranslationKey \| null` | — | Required to render. |
| `startDate` | `DatePoint \| null` | Optional | No per-project dates are documented; stays null unless the owner supplies them. |
| `endDate` | `DateRangeEnd \| null` | Optional | Same rule. |
| `technologies` | `readonly string[]` | — | Project-specific list from the document. |
| `responsibilitiesKey` | `TranslationKey \| null` | — | Multi-paragraph responsibility text. |
| `achievements` | `readonly AchievementEntry[]` | — | Empty unless the document separates an achievement; outcomes remain inside the responsibility copy. |
| `approval` | `Approval` | — | Approved with reference. |

**Order (documented)**: Pluto TV → Aeroméxico → Royal Caribbean → Disney Parks → Sportian.

**Invariants**:

- Clients are nested under Globant; no client is an independent employer.
- Node.js is not a general Globant technology; it may appear only in the Joonik record and the
  Full-Stack capability tag.
- The >90% coverage detail appears only in the Aeroméxico context.
- The date requirement is removed from the project approval guard so an undocumented range does not
  block an otherwise approved project.

**Documented roles (2026-12-09 master document)**: Globant — Senior Web UI Developer; Scotiabank
Colpatria — Frontend Developer; Domicilios.com — Frontend Developer; Joonik S.A.S. — Backend
Developer. Every Experience description has approved English and Spanish values, including the
Globant employer description; CL-01 is resolved.

**Narrative voice**: English descriptions use implicit first person (`Worked`, `Developed`,
`Contributed`, `Led`, `Participated`); Spanish descriptions use explicit first person (`Trabajé`,
`Desarrollé`, `Contribuí`, `Lideré`, `Participé`). No third-person description of Waldir is allowed,
and participation nuance is preserved (`Contributed` is not rewritten as `Led`).

### 1.5 `ProductEntry` / `ProductIdentity` (changed)

Location: `src/entities/product/model/catalog.ts` and `src/pages/home/model/content.ts`

| Field | Walplay | Walday | Rules |
| --- | --- | --- | --- |
| Order | 1st | 2nd | Catalog order matches the Home cards. |
| `nameKey` | `ecosystem.products.walplay.name` | `ecosystem.products.walday.name` | Proper nouns identical in both locales. |
| `statusKey` | `ecosystem.availability.functionalPrototype` | same | "Functional prototype" / "Prototipo funcional". |
| `summaryKey` | `ecosystem.products.walplay.summary` | `ecosystem.products.walday.summary` | Approved Home summaries derived from each product introduction. |
| `publication` | `published` | `published` | Owner publication action under D-018. |
| `approval` | approved, reference `D-018` | approved, reference `D-018` | Non-empty reference. |
| `detailHref` | enabled | enabled | Home presenter localizes to `/products/...` or `/es/products/...`. |

**Derived Home summaries (approved Home copy derived from the product introductions)**:

- **Walplay EN**: "Walplay is an entertainment discovery application that brings movies and TV
  shows together in one place, making it easier to explore what to watch and keep track of it."
- **Walplay ES**: "Walplay es una aplicación de descubrimiento de entretenimiento que reúne
  películas y series en un solo lugar, facilitando explorar qué ver y llevar un registro."
- **Walday EN**: "Walday is a daily planning application that brings tasks, commitments, and
  available time together in one place, helping you see your day as a whole."
- **Walday ES**: "Walday es una aplicación de planificación diaria que reúne tareas, compromisos y
  tiempo disponible en un solo lugar, ayudándote a ver tu día como un todo."

These summaries introduce no capability, status, or claim absent from the product documents; they
compress the approved introductions. The owner may revise wording without changing the model.

**Publication invariant**: the catalog `publication` flag is the single source for Home card links,
detail-page status, and sibling navigation. The catalog must agree with the owner decision D-018. The
derived publication aggregate (`pages/product/model/publication.ts`) continues to represent the
separate metadata/hosting readiness checklist and is not used as the link switch.

**Detail paths**: English `/products/walplay`, `/products/walday`; Spanish
`/es/products/walplay`, `/es/products/walday`. The Home card must use the active locale's path.

### 1.6 Life content and image (changed)

Locations: `src/features/life-outside-code/model/lifeContent.ts` and `src/shared/i18n/{en,es}.ts`

`LifeContentRecord`:

| Field | Value | Rules |
| --- | --- | --- |
| `status` | `approved` | Section publishes. |
| `approvalReference` | `D-019` | Supersedes D-007 copy/facts. |
| `headingKey` | `life.heading` | Preserved key; Spanish value updates to `Mi vida fuera del código` per the 2026-12-09 document. |
| `bodyKey` | `life.body` | New three-paragraph v1 copy in both locales. |
| `approvedFacts` | September 19, 2026; three months old at adoption | D-019 records the year and supersedes the D-007 "no year" fact. |

`LifeImageRecord`:

| Field | Value |
| --- | --- |
| `status` | `approved` |
| `src` | `/images/home/life-outside-code.jpeg` |
| `altKey` | `life.imageAlt` |
| `width` / `height` | `2316` / `3088` |
| `aspectRatio` | `3 / 4` |
| `rights` | Owner-provided personal photograph; all rights reserved. |
| `thirdPartyConsent` | `not-applicable` |
| `approvalReference` | `D-019` |

The section remains one heading, the approved body, and at most one photograph; no caption, CTA, or
navigation is added. The body is split into paragraphs with the shared splitter. The preserved
composition is not rebuilt; the canonical document's text-left/photo-right sentence is recorded as a
deviation for owner review.

### 1.7 Contact destinations (changed)

Location: `src/shared/config/contact.ts`, consumed by the chrome registry and the Home model.

| ID | Label key | Target | External | New context | Rank |
| --- | --- | --- | --- | --- | --- |
| `contact-email` | `contact.email` | `mailto:waldir04@gmail.com` | false | false | primary |
| `contact-linkedin` | `contact.linkedin` | `https://www.linkedin.com/in/waldirmartinez` | true | true | primary |
| `contact-github` | `contact.github` | `https://github.com/waldir04` | true | true | complementary |

**Invariants**:

- Contact and Footer derive from the same list; their href sets must be identical.
- No form, field, backend, or third-party service exists.
- New-context external links announce the new tab and keep `rel="noopener noreferrer"`.
- The Contact section renders primary actions first, then the complementary GitHub link; no fourth
  destination is added.
- The Footer Connect group renders all three as secondary navigation.

### 1.8 Footer view (changed)

| Field | Source | Rules |
| --- | --- | --- |
| `brand` | `footer.brand` | "Waldir" in both locales. |
| `explore` | existing chrome footer navigation | Same anchors; top item uses `footer.home` (`Home` / `Inicio`), section labels use the approved full navigation names, destinations unchanged. |
| `connect` | shared contact links | GitHub, LinkedIn, Email; identical targets to Contact. |
| `legal` | `footer.copyright` template + current year | `© {year} Waldir`; year computed at render. |
| `line` | null | No invented tagline. |

## 2. Resolved view models

| View | Location | Key fields |
| --- | --- | --- |
| `HeroView` | `HomePage.tsx` / `HeroSection.tsx` | headline, paragraphs (2), primary, secondary, github, portrait |
| `SkillsView` | `SkillsSection.tsx` | heading, items (6), tools area, no pending ids |
| `AboutView` | `AboutSection.tsx` | heading, paragraphs (4), photo |
| `EmployerView` | `presenters.ts` | organization, title, location, dateRange (nullable), description (nullable), technologies, projects, mark |
| `ProjectView` | `presenters.ts` | client, context, dateRange (nullable), technologies, responsibilities (nullable), achievements |
| `ProductView` | `presenters.ts` | name, description, availability, detailAction (published), visual (locale) |
| `ContactView` | `presenters.ts` | invitation, primaryActions, complementaryActions |
| `FooterView` | `HomePage.tsx` | brand, explore, connect, legal |
| `LifeSectionView` | `features/life-outside-code` | heading, body, image |

All presenters remain pure and approval-filtering. UI components receive resolved values and do not
read approval state.

## 3. Invariants and approval gates

1. A production record renders only when approved with a non-empty reference and all required fields
   resolve in the active locale.
2. No placeholder, review marker, "coming soon" substitute, or provisional label renders in
   production for approved content.
3. Exactly one H1, one `main`, one `banner`, one `contentinfo`, and the approved ten-region order are
   preserved.
4. The four employers and five nested Globant projects are validated structurally; clients are not
   independent employers.
5. Six capability categories and one complementary tools area render; zero proficiency indicators.
6. Two product cards render in the order Walplay, Walday; one screenshot each; both statuses are
   "Functional prototype"; no third card; detail links resolve in the current language.
7. Contact and Footer expose exactly the same three destinations; no form.
8. Metadata records, canonical links, `hreflang`, and product `noindex` remain unchanged.
9. The Video section renders only when at least one approved video exists; with none it is entirely
   absent.
10. `releaseReady` must not be forced true while the base URL is unapproved; no fake URL is added.

## 4. State transitions

| Record | From | To | Trigger |
| --- | --- | --- | --- |
| Home content records | pending | approved | Owner approves the canonical v1 copy and this feature records the references. |
| Capability entries | pending slots | six approved entries | Canonical §4 content. |
| Employer/project records | pending structural facts | approved records | Canonical §6 content in both languages (CL-01 resolved 2026-12-09). |
| Product identity | unpublished/pending | published/approved | D-018 (OD-04). |
| Life content | approved (D-007) | approved (D-019) | OD-03 supersession. |
| Life image | absent | approved | OD-03 and the supplied photograph. |
| Contact destinations | empty | three approved destinations | Canonical §10–11 and D-011. |
| Footer Connect | empty | three approved destinations | Canonical §11. |
| Metadata records | pending | unchanged pending | Out of scope (FR-226). |

## 5. Bilingual key inventory

New or changed keys (every one must exist in both catalogues unless marked otherwise). Product names,
technology names, and proper nouns remain identical where the canonical document keeps them
identical.

| Area | Keys |
| --- | --- |
| Hero | `hero.headline` (changed value), `hero.body`, `hero.githubLabel`, `hero.portraitAlt` |
| Skills | `skills.capabilities.frontendDevelopment.{title,description}`, `skills.capabilities.frontendArchitecture.{title,description}`, `skills.capabilities.stateManagement.{title,description}`, `skills.capabilities.testing.{title,description}`, `skills.capabilities.performance.{title,description}`, `skills.capabilities.fullStack.{title,description}`, `skills.tools.heading`, `skills.tools.description` |
| About | `about.body`, `about.photoAlt` |
| Experience | `experience.employers.globant.{title,description}`, `experience.employers.globant.projects.{plutoTv,aeromexico,royalCaribbean,disneyParks,sportian}.context`, `experience.employers.scotiabankColpatria.{title,description}`, `experience.employers.domiciliosCom.{title,description}`, `experience.employers.joonik.{title,description}` — both languages approved |
| Ecosystem | `ecosystem.products.walplay.name` (ES), `ecosystem.products.walday.name` (ES), `ecosystem.products.walplay.summary`, `ecosystem.products.walday.summary`; reuse `ecosystem.availability.functionalPrototype` and the existing `*.gallery.home.alt` keys |
| Contact | `contact.heading` (ES `Contacto`), `contact.invitation`, `contact.email`, `contact.linkedin`, `contact.github` |
| Footer | `footer.brand`, `footer.home` (`Home` / `Inicio`), `footer.copyright` (`© {year} Waldir`) |
| Navigation | `header.nav.about` (EN `About Me`, ES `Sobre mí`), `header.nav.skills` (EN `Skills & Capabilities`, ES `Habilidades y capacidades`), `header.nav.experience` (EN `Professional Experience`, ES `Experiencia profesional`), `header.nav.ecosystem` (EN `Wal Ecosystem`, ES `Ecosistema Wal`), `header.contactCta` (EN `Contact`, ES `Contacto`). Footer section links reuse these keys; the Footer top item uses `footer.home`. |
| Life | `life.heading` (ES changed to `Mi vida fuera del código`), `life.body` (changed value), `life.imageAlt` |
| Section headings | `skills.heading` (ES `Habilidades y capacidades`), `about.heading` (ES `Sobre mí`), `experience.heading` (ES `Experiencia profesional`), `ecosystem.heading` (ES `Ecosistema Wal`), `contact.heading` (ES `Contacto`), `life.heading` (ES `Mi vida fuera del código`), `hero.headline` |
| Future video copy | The updated document approves the visible name `Video Introductions` / `Presentaciones en video`. It is not added to the live catalogue while the video copy record and assets remain pending; the section stays omitted (FR-121). |

**Resolved content clarification (CL-01)**: the 2026-12-09 update supplies English and Spanish
Experience prose, including the Globant employer description and the five project descriptions. The
implementation uses the approved strings verbatim; no engineering translation is required.

## 6. Traceability matrix

| Requirement group | Records / artifacts |
| --- | --- |
| FR-020–FR-027 (Hero) | `Asset` hero, `hero.*` keys, `HeroSection`, GitHub registry target |
| FR-040–FR-049 (Skills) | `CapabilityEntry`, `DevelopmentTools`, `CapabilityIcon`, `CapabilityCard` |
| FR-060–FR-065 (About) | `Asset` about, `about.*` keys, `AboutSection` |
| FR-080–FR-090 (Experience) | `EmployerEntry`, `ProjectEntry`, `ExperienceSection`, experience cards |
| FR-100–FR-112 (Ecosystem) | `ProductIdentity`, `ProductEntry`, `Asset` visuals, `ProductCard`, locale paths |
| FR-120–FR-124 (Video) | Existing video feature; verified unchanged |
| FR-130–FR-134 (Life) | `LifeContentRecord`, `LifeImageRecord`, `LifeOutsideCodeSection` |
| FR-140–FR-146 (Contact) | `shared/config/contact`, `ContactDestination`, `ContactSection` |
| FR-150–FR-156 (Footer) | `chrome-navigation`, `SiteFooter`, `footer.copyright` |
| FR-170–FR-174 (Bilingual) | `en.ts`, `es.ts`, `approvedSpanishStructuralKeys`, inventory test |
| FR-180–FR-190 (Accessibility) | Contracts and manual validation |
| FR-200–FR-206 (Responsive/visual) | Composition contract, manual validation |
| FR-210–FR-215 (Performance/media) | `Asset` sources/aspects, eager/lazy rules |
| FR-220–FR-226 (Integrity/gating) | Approval records, contracts, tests |

## 7. Deferred items

- Product metadata, canonical, `hreflang`, share image, and robots: unchanged pending/deferred.
- Base URL: unapproved; `releaseReady` may remain false for that reason.
- Personal photograph final visual validation: pending owner review.
- Walplay/Walday screenshot finality: the master document lists confirming the definitive captures as
  pending. The implementation uses the current real captures; replacing them later is a content
  update, not a code change.
- Development Tools & Practices description status: the master document labels the bilingual
  description as `propuesta`, while the feature spec treats it as approved. The implementation uses
  the documented copy; if the owner intends it to remain proposed, the area must be omitted until
  approval.
- Hero image optimization: deferred.
- Video assets: still pending; the section remains absent.
