# Implementation Plan: Wal Product Detail Pages

**Branch**: `feat/003-product-detail-pages` | **Date**: 2026-11-30 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `specs/003-product-detail-pages/spec.md`

> **Bilingual URL amendment 2026-12-03 (D-017):** This plan's single-URL/no-`hreflang` statements
> describe the pre-D-017 product pages. The product pages now use `/products/{product}` and
> `/es/products/{product}` pairs, a language link, self-canonical/reciprocal `hreflang`, and
> build-time prerendering. See `docs/decisions/D-017-bilingual-urls-and-prerendering.md` and the
> Spec 007 plan for the current approach.

**Execution rule:** do not execute the single-URL/no-`hreflang` steps below; they are historical and
superseded for execution.

## Summary

Deliver one reusable product-detail template and two routes, `/products/walday` and
`/products/walplay`, inside the existing Walfolio application. The template renders the shared
header/footer chrome, a required introduction with name, textual status, one-sentence description,
and problem statement, plus conditional Overview, Features, Technical, Process, and Project Links
regions. Any region without approved content is omitted with its heading and container.

All product copy is modelled as typed, approval-gated records in the repository. There is no CMS,
backend, API, router library, SSG tool, or new dependency. The page is buildable and testable now
with pending records and test-only fixtures; publication is blocked by the owner content,
shared-chrome, base-URL, share-metadata, and design-approval gates in spec Section 13. Nothing in
this plan invents product capability, status, stack, media, link, or metric.

The routes are served by a static Vite multi-page build (three HTML entries plus a `404.html`)
rather than a client router, so direct URLs work without SPA host rewrites. This renders the same
React components and declares per-page static metadata; it does **not** resolve the deferred
indexability decision (DEF-01). The approach is recorded in a new ADR
(`docs/adr/0002-static-multi-page-routing.md`) and requires owner acceptance before route wiring
lands; until then, component and content-model work proceeds under Vitest only.

## Technical Context

**Language/Version**: TypeScript 5.x (`strict`, `noUncheckedIndexedAccess`,
`exactOptionalPropertyTypes`), React 19, Node.js 26 LTS (D-001, `.nvmrc` `26`).

**Primary Dependencies**: Existing only — runtime `react`, `react-dom`; dev tooling `vite`,
`tailwindcss` v4, `vitest`, `@testing-library/react`, `axe-core`, ESLint, Prettier. **No dependency
is added.** Router, rendering strategy, SSG, i18n library, and hosting remain deferred decisions;
this plan selects no library and does not resolve DEF-01/02/03/14/15/16.

**Storage**: N/A. Content, translations, and assets are version-controlled files. No backend, API,
CMS, database, authentication, or form.

**Testing**: Vitest + RTL + jsdom, `axe-core` over each rendered page (`color-contrast` disabled in
jsdom, verified manually), `fireEvent` plus explicit focus assertions, existing console/rejection
guard, existing 80 % global coverage thresholds. Test-only product fixtures live under
`src/test/fixtures/` and are never imported by production code.

**Target Platform**: Static browser build to `dist/`. Validation widths: 375, 768, 1024, 1280,
1440 px. Product layouts are `Proposed`; only the 1440 px reference informs band rhythm, and no
product-page reference design exists.

**Project Type**: Single frontend application at the repository root (no `frontend/`/`backend/`).

**Performance Goals**: No numeric budgets approved. Three small static HTML entries with one shared
React chunk per page entry (MPA gives route-level code splitting for free); below-the-fold media
lazy-loaded with declared aspect ratio; no fixed heights; no new media library.

**Constraints**: No backend, CMS, auth, analytics, router library, SSG, or i18n library. No raw
token values. One H1 per page, region H2s, capability H3s. Shared chrome destinations must resolve
to `/#section` from product pages (FR-059). Canonical and `hreflang` remain prohibited while
`siteConfig.baseUrl` is `null` (OQ-24); `hreflang` additionally requires an approved distinct-Spanish
URL strategy, and the in-memory locale toggle must not construct a `/es` path (DEF-15; distinct-Spanish-URL decision).
Product pages must not be linked or indexed until their minimum publishable content set is approved
(FR-105); unpublished HTML carries `noindex` and no landing link. No video is published in this
feature; FR-070/FR-071/AC-067 are conditional and recorded as not applicable, not as untested.

**Scale/Scope**: Home remains one page; add 2 product pages, 1 not-found page, 1 `404.html`, 1 static
Vite entry set, 10 ordered template rows (7 content sections plus shared header, contact path via
footer, and footer), 2 product content records, English-complete/Spanish-partial catalogue additions,
~7 product section components, 1 chrome widget slice, and 1 product entity slice.

## Constitution Check

*GATE: evaluated before Phase 0 research and re-evaluated after Phase 1 design.*

| Principle | Gate | Status |
| --- | --- | --- |
| I. Clean Code, Simplicity, and Maintainability | Real responsibilities only; no speculative layers | **PASS** — `widgets/site-chrome` is justified by three real consumers (home, product, not-found); `entities/product` is the real shared identity/status/publication model required by FR-017/FR-025/FR-063; no other layer added |
| II. Strict TypeScript and Type Safety | Strict flags, no `any`, justified assertions only | **PASS** — typed records, discriminated unions for capability state, link kind, region presence, and page entry; dataset parsing validated at the bootstrap boundary |
| III. Design Fidelity and Token Governance | Semantic tokens, no arbitrary values, Proposed stays Proposed | **PASS with prerequisite** — reuses existing container, surface, type, tag, button, focus, and section patterns; zero new tokens; product-page composition recorded as Proposed and requires the SHR-01/SHR-08 design-document update before the expanded regions ship |
| IV. FSD-Lite Architecture and Module Boundaries | `app`/`pages`/`features`/`shared`, downward imports, public slice APIs | **PASS** — add `widgets` and `entities` only where repeated composition and a shared domain model justify them; product pages import chrome and product identity through public APIs, never page internals |
| V. Component Design and Function Syntax | Arrow functions, explicit props, presentational components | **PASS** — sections receive resolved view models; content resolution and approval rules live in page model/presenters, not JSX |
| VI. Accessibility as a Requirement | Landmarks, one H1, keyboard, focus, targets, reduced motion, no conformance claim | **PASS** — one `main`/H1 per page, region H2s, chrome parity, back link first in the product flow, sibling nav keyboard operable, 44 px targets via existing primitives, no WCAG claim |
| VII. Internationalization Readiness | Externalized text, descriptive keys, English fallback, `Intl`, locale metadata | **PASS** — product copy and interface labels resolve from the existing catalogue/resolver; English fallback per key; page metadata re-resolves on locale change; no library, no machine translation |
| VIII. Testing, Zero-Warning, Coverage | Vitest/RTL, behavior tests, console guard, thresholds unchanged | **PASS** — template, omission, content, navigation, sibling, metadata, link safety, i18n fallback, and accessibility suites defined; fixtures test-only; thresholds unchanged |
| IX. Performance and Media Efficiency | Minimal deps, dimensions, lazy loading, no fixed heights | **PASS** — no dependency; MPA entries split page code; image slots declare aspect ratio and lazy-load; no video |
| X. SEO, Metadata, Semantic Structure | Accurate per-page metadata; no rendering assumption; canonical rules | **PASS with release blocker** — each page entry has one title source and one description source per locale; no canonical/`hreflang` without an approved base URL; unpublished pages are `noindex` and unlinked; indexability evidence remains DEF-01 |
| XI. Honest Content and Product-Status Accuracy | No invented claims; status explicit; placeholders marked | **PASS** — approval manifest, evidence records, omission of incomplete regions, one shared status source, publishable state requires approvals; no invented content |
| XII. Static Architecture, Privacy, Security | No backend/CMS/auth/analytics; safe external links | **PASS** — static build; external links use existing safe-link behavior; no secrets, private configuration, or tracking |
| XIII. Technology Stack and Dependency Governance | Approved stack only; architecture decisions documented | **PASS with prerequisite** — Vite/React/TS/Tailwind only, zero dependencies; static MPA is an architectural rendering decision and must be recorded in ADR 0002 and owner-approved before route wiring |
| XIV. Quality Gates, Git Workflow, Commit Convention | Canonical scripts, no bypass | **PASS** — scripts, hooks, and CI unchanged except the Vite build input list; no commit/push without authorization |
| XV. Documentation, Decision Records, Visual Validation | ADRs for durable decisions; real evidence; deviations documented | **PASS with prerequisite** — ADR 0002 (routing/rendering) and the design-document update are required; evidence must be captured from the running build at the supported widths |

**Gate result**: no unjustified constitutional violation. Complexity Tracking is empty. The
owner-gated prerequisites below block implementation of their specific areas, and the spec's Section
13 content/base-URL/design gates block **publication**, not the construction and test of the template:

| Gate | Blocks | Resolution owner |
| --- | --- | --- |
| ADR 0002 accepted (static Vite MPA, no router) | Route wiring, static HTML entries, build config | Owner |
| SHR-01/SHR-08 design-document update (expanded Proposed regions) | Rendering the Features/Process/Project-Links regions in the production composition | Owner + design docs update |
| SHR-04/SHR-05/SHR-06 base URL, share metadata, contact destinations; distinct-Spanish-URL decision | Canonical, `hreflang`, share tags, footer finalization, release | Owner |
| WLD-01…13 / WLP-01…13 content | Each product's publication, landing link, indexing | Owner |
| OD-04 per-product availability state (vocabulary approved by D-012); OD-01 full parity content (D-010) | Status assignment, status parity, and complete English/Spanish content | Owner |
| DEF-01 indexability evidence | AC-049 and release | Owner/architecture |

## Project Structure

### Documentation (this feature)

```text
specs/003-product-detail-pages/
├── plan.md              # This file
├── research.md          # Phase 0 decisions and rejected alternatives
├── data-model.md        # Product identity, detail content, evidence, publication model
├── quickstart.md        # Automated and manual validation guide
├── contracts/
│   ├── routes-rendering.md
│   ├── page-template.md
│   ├── content-honesty.md
│   ├── navigation-links.md
│   └── metadata-i18n.md
└── tasks.md             # Created by /speckit.tasks, not here
```

### Source Code (repository root)

```text
index.html                              # home entry (unchanged location; metadata unchanged)
products/walday/index.html              # NEW static route entry, data-page="product"
products/walplay/index.html             # NEW static route entry, data-page="product"
404.html                                # NEW not-found entry
vite.config.ts                          # appType 'mpa' + explicit rollup inputs (no new dep)

src/
├── main.tsx                            # home bootstrap → App(page=HomePage, metadata=home)
├── entries/                            # thin product/not-found bootstraps, excluded from coverage
│   ├── product-walday.tsx
│   ├── product-walplay.tsx
│   └── not-found.tsx
├── app/
│   ├── App.tsx                         # App({ page, metadata }) inside LocaleProvider
│   └── App.test.tsx
├── widgets/
│   └── site-chrome/                    # NEW: real repeated composition (home/product/404)
│       ├── index.ts
│       ├── model/chrome-navigation.ts  # homePath-aware brand/header/footer/contact registry
│       └── ui/
│           ├── SiteHeader.tsx          # moved from pages/home/ui/sections
│           ├── SiteFooter.tsx          # moved from pages/home/ui/sections
│           └── SkipLink.tsx            # extracted from HomePage
├── entities/
│   └── product/                        # NEW: one shared identity/status/publication source
│       ├── index.ts
│       ├── model/catalog.ts            # ProductId, path, nameKey, statusKey, publication
│       └── model/catalog.test.ts
├── pages/
│   ├── home/                           # existing; imports chrome + product identity
│   │   ├── model/content.ts            # product entries derive link/status from entities/product
│   │   ├── model/navigation.ts         # home-only hero/contact targets; chrome registry is the global source
│   │   └── ui/HomePage.tsx
│   ├── product/                        # NEW
│   │   ├── index.ts
│   │   ├── model/
│   │   │   ├── regions.ts              # ordered 1–10 region contract + presence rules
│   │   │   ├── content.ts              # per-product detail records, pending by default
│   │   │   ├── presenters.ts           # approved-only view models + region omission
│   │   │   └── publication.ts          # minimum publishable set + release aggregate
│   │   └── ui/
│   │       ├── ProductPage.tsx
│   │       └── sections/
│   │           ├── ProductHero.tsx
│   │           ├── ProductOverview.tsx
│   │           ├── ProductFeatures.tsx
│   │           ├── ProductTechnical.tsx
│   │           ├── ProductProcess.tsx
│   │           ├── ProductLinks.tsx
│   │           └── ProductSiblingNav.tsx
│   └── not-found/                      # NEW: unknown product route; unpublished products guarded separately
│       ├── index.ts
│       └── ui/NotFoundPage.tsx
├── shared/
│   ├── config/site.ts                  # PageMetadata keys; page-target canonical helper
│   ├── i18n/en.ts                      # add product/not-found interface labels + pending keys
│   ├── i18n/locale.tsx                 # applies the page's metadata on locale change
│   └── ui/                             # existing primitives, unchanged
└── test/
    ├── fixtures/products.ts            # test-only approved product records
    ├── routing.contract.test.ts        # NEW: HTML entries, Vite inputs, noindex, paths
    ├── document.test.ts                # extend per-page metadata and head guards
    ├── navigation-links.contract.test.tsx
    ├── accessibility.test.tsx
    ├── copy.contract.test.ts
    ├── styles.contract.test.ts
    └── target-size.contract.test.ts
```

**Structure Decision**: The home page remains a page slice. The global header, footer, and skip
link move to `widgets/site-chrome` because three pages now compose them; a widget is the
constitutionally justified home for repeated global composition. `entities/product` holds only the
shared product identity, status key, approved path, and publication state — the single source
required to keep the landing card, detail page, and sibling navigation consistent. Full detail-page
copy stays page-scoped under `pages/product/model` because it describes one page, not a domain-wide
entity. Test-only fixtures are isolated in `src/test/fixtures` and excluded from component-source
contract globs. The MPA entry files are thin and excluded from coverage; all behavior lives in
tested application modules.

## Phase 0: Research Outcomes

Full detail in [research.md](./research.md). Decisions shaping this plan:

1. **Static MPA, no router**: three explicit HTML entries plus `404.html`; Vite `appType: 'mpa'` and
   explicit rollup inputs; no history API, path parser, or router dependency. ADR 0002 required.
2. **Shared chrome widget**: move header/footer/skip link to `widgets/site-chrome`; accept a
   `homePath` (`''` on home, `'/'` elsewhere) so landing-section links become `/#about` on product
   pages (FR-059) and the brand returns to the landing top.
3. **Single product identity source**: `entities/product` owns id, path, name key, status key, and
   publication; the landing card, detail page, and sibling nav derive from it. No duplicated status
   wording (FR-025).
4. **Honest content model**: typed detail records with per-field approval and evidence references;
   presenters emit only approved content; absent approved content omits the region and its heading.
5. **Capability states are structural**: implemented, in progress, and planned are explicit text
   states and separate groups; the template accepts any approved count and order.
6. **Per-page metadata**: `PageMetadata` stores translation keys, not strings; the locale provider
   re-applies the active page's metadata on switch. Static heads carry one title and no
   description/share/canonical while those records are pending. The approved branch emits one
   page-specific canonical from `${baseUrl}${path}` and approved share metadata. `hreflang` is emitted
   only with an approved distinct-Spanish-URL strategy; the current in-memory toggle must not invent
   `/es` URLs.
7. **Unpublished route guard**: unpublished product HTML emits `robots noindex`; no landing card
   links to it; no sibling link appears. Removing the guard is a publication step, not an
   implementation side effect.
8. **Not-found behavior**: `404.html` renders a real page with shared chrome and a link back to the
   portfolio; host configuration for 404 delivery remains a hosting (DEF-03) release concern.
9. **i18n without a library**: extend the existing catalogue and resolver; product-specific copy
   uses descriptive keys; test fixtures merge approved English over the catalogue and never ship.
10. **No token or visual invention**: reuse the current tokens, section shell, tag, and link
    primitives; the product band map is Proposed and must be recorded in the design documents.

## Phase 1: Design Artifacts

- [data-model.md](./data-model.md) — ProductIdentity, ProductDetailContent, ProductStatusRecord,
  TemplateRegion, CapabilityClaim, TechnicalRecord, ProcessRecord, ProjectLink, MediaAsset,
  EvidenceRecord, PageMetadataRecord, PublicationRecord; validation rules and state transitions.
- [contracts/routes-rendering.md](./contracts/routes-rendering.md) — URL map, HTML entries, Vite
  inputs, 404 delivery, noindex/link guards, canonical base-URL rule, indexability boundary.
- [contracts/page-template.md](./contracts/page-template.md) — region order/presence, landmarks,
  heading levels, band map, token rules, responsive behavior, prohibited content.
- [contracts/content-honesty.md](./contracts/content-honesty.md) — record/approval/evidence schema,
  capability states, omission, minimum publishable content, fixture isolation.
- [contracts/navigation-links.md](./contracts/navigation-links.md) — chrome destinations and
  `homePath` resolution, back link, sibling rule, landing activation, link kinds, safe external
  behavior, target sizes.
- [contracts/metadata-i18n.md](./contracts/metadata-i18n.md) — per-page title/description/share,
  locale switch, canonical/alternates, static head rules, no-raw-key rule.
- [quickstart.md](./quickstart.md) — install/run, quality gates, automated scenarios, manual
  width/keyboard/contrast/metadata checks, release-readiness checklist.

## Dependency Inventory

| Dependency | Type | Justification | Risk / mitigation |
| --- | --- | --- | --- |
| (none added) | — | React, Vite MPA, platform HTML/CSS, the existing context/resolver, and the existing test stack meet every requirement | Any future library needs a written decision under Principle XIII |
| Rejected: React Router / TanStack Router | — | Two static URLs need no client router; DEF-14 stays open | Revisit only if client-side transitions become a product requirement |
| Rejected: SSG/prerender plugin | — | DEF-01/DEF-16 unresolved; build change without approval | Indexability remains an explicit release blocker |
| Rejected: i18n library | — | Existing typed catalogue + fallback resolver is sufficient | Swap behind the resolver only after DEF-15 approval |
| Rejected: new UI/motion library | — | Existing primitives and CSS cover the template | No dependency added |
| Rejected: `user-event`, Playwright | — | RTL `fireEvent` + manual matrix cover required behavior; E2E is not an approved gate (DEF-19) | Add only with an approved decision |

## Testing Plan

| Level | Coverage |
| --- | --- |
| Product identity | Exactly two products; stable paths match `/products/{id}`; status key is the single source; unpublished products expose no link; published-product rule requires approval |
| Routing contract | Each HTML entry exists, references the correct entry module, declares one title, and maps to the right product; Vite inputs include every entry; unpublished pages emit `noindex`; no client path parsing |
| Template composition | Region order 1–10; one `main`/H1/footer; region H2s; omitted regions leave no heading/container/gap; no placeholder copy |
| Media | At most one introduction visual; accurate alt/caption; decorative asset hidden; no per-section media; aspect ratio and lazy loading |
| Conditional regions | Overview requires approved copy; Features requires ≥1 approved claim; Technical requires approved stack/architecture; Process requires approved artifacts; Links requires ≥1 approved link; sibling requires a published sibling |
| Content honesty | Pending records never render as final copy; state labels are textual; planned items never appear in the implemented group; every published claim resolves to evidence |
| Navigation | Chrome matches home destinations; `/#section` on product pages; brand `/#top`; back link to `/#ecosystem`; sibling only when published; keyboard focus order; no dead links |
| Landing integration | Published product cards link to their route with an accessible name; unpublished cards render no link; existing home tests stay green |
| Metadata/i18n | One title/description per page and locale; fallback per key; no raw keys; locale switch updates title/description/share and `lang`; zero canonical/`hreflang` while base URL is `null`; approved fixture emits one page-specific canonical and approved share; no `hreflang` or `/es` URL until a distinct-Spanish-URL strategy is approved |
| Accessibility | axe over home, each product page fixture, and the not-found page; no serious/critical violations; contrast disabled in jsdom with documented manual check |
| Contracts | Copy contract (no literal catalogue copy, fixtures excluded), styles contract (no raw values, no fixed heights, no overflow masking), target-size contract (new control paths) |
| Release evidence | Record the block-level release checks: Lighthouse or equivalent measurement (Principle IX; or its documented hosting/DEF-19 blocker) and indexability evidence for both URLs (DEF-01/DEF-02; or its documented blocker). Do not claim an unperformed result. |
| Manual | Five widths; keyboard-only journey; 200 % text; reduced motion; screen-reader landmarks; link reachability; visual evidence from the running build at 1440 px plus responsive widths |

## Risks and Mitigations

| Risk | Mitigation |
| --- | --- |
| MPA is an unapproved rendering decision | ADR 0002 + explicit owner acceptance before wiring; no dependency; no indexability claim; fallback is component work under tests only |
| Moving chrome breaks Spec 002 | Move source and update its contract tests in one change; home behavior and destinations asserted unchanged |
| Product status diverges from the landing card | `entities/product` is the only status/path/publication source; tests compare both surfaces |
| Missing content tempts invented copy | Approval-gated records, omission rule, pending markers only in non-release state, publishable aggregate |
| Unpublished pages become indexable/linked | `noindex` in static head, no landing/sibling link, contract tests, deployment gate |
| `404.html` depends on hosting | Documented as a DEF-03 release concern; not claimed as verified for any host |
| Metadata stale after locale switch | Page metadata is passed to the locale provider and re-applied on every change; document tests cover both locales |
| Route entries drift from the product catalog | Routing contract test parses HTML and compares it with `entities/product` |
| Test fixtures leak into production | `src/test/fixtures` is excluded from component-source globs and coverage excludes; production imports are contract-tested |
| Design-doc expansion unapproved | Features/Process/Links visuals remain unshipped until SHR-01/SHR-08; all product layouts stay labeled Proposed |
| `hreflang` points at a nonexistent `/es` URL | The locale toggle keeps the URL unchanged; emit no alternates until an approved distinct-Spanish-URL strategy exists, and test that no `/es` path is constructed |
| Tests cover only the pending metadata branch | Extend metadata tests with an approved fixture for page-specific canonical, share tags, duplicate prevention, and the no-`/es` rule |
| Media behavior untested beyond axe | Add ProductHero presenter/component tests for one-visual maximum, alt/caption accuracy, decorative handling, and no per-section media |

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
| --- | --- | --- |
| None | — | — |
