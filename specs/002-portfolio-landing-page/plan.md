# Implementation Plan: Main Portfolio Landing Page

**Branch**: `feat/002-portfolio-landing-page` | **Date**: 2026-11-28 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `specs/002-portfolio-landing-page/spec.md`

> **URL-strategy amendment 2026-12-03 (D-017):** This plan's in-memory locale and "no URL change"
> statements describe the pre-D-017 Home implementation. The Home now uses `/` and `/es/` URLs, a
> language link to the paired URL, self-canonical and reciprocal `hreflang`, and build-time
> prerendering. See `docs/decisions/D-017-bilingual-urls-and-prerendering.md` and the Spec 007
> implementation plan for the current approach.

**Execution rule:** do not execute the in-memory/no-URL steps below; they are historical and
superseded for execution.

## Summary

Replace the Spec 001 shell with the complete landing page: eight ordered sections (Header, Hero,
Skills & Capabilities, About Me, Professional Experience, Wal Ecosystem, Contact, Footer) built as
React 19 + TypeScript function components over the existing governed Tailwind v4 tokens, with the
reference's band rhythm and diagonal boundaries, native anchor navigation with correct focus
transfer, an accessible mobile disclosure, an in-memory header language switcher, a typed
English/Spanish-ready content and translation model, and metadata that refuses to emit canonical or
alternate links without an approved base URL.

Simplicity drives every choice: no router, no i18n library, no animation or headless-UI library,
no new dependencies, and no state beyond the mobile-menu disclosure and the active locale (held in
memory). The page uses native fragments, React state for the menu and the locale, `Intl` for dates,
a typed fallback resolver for translations, and document metadata sourced statically with a
locale-aware update for the active language. Content that the owner has not approved is represented as a typed
`pending` record rendered through an honest, clearly marked content slot; it is never filled with
invented copy or fabricated assets. The structure is buildable now; **release remains blocked**
by the spec's content, asset, base-URL, and rendering-strategy open items.

**Implementation status: READY TO BUILD STRUCTURE — NOT RELEASABLE.** Section composition,
navigation, accessibility, i18n plumbing and the header switcher, metadata guard, and test
scaffolding can be implemented against pending content records. Release requires all remaining
blocking OQ items closed, approved assets and full English/Spanish parity content (OD-01 / D-010), a passing release
checklist, and the deferred rendering decision (DEF-01) for indexability evidence.

## Technical Context

**Language/Version**: TypeScript 5.x with `strict`, `noUncheckedIndexedAccess`,
`exactOptionalPropertyTypes`; React 19; Node.js 26 LTS (owner decision D-001, `.nvmrc` `26`).

**Primary Dependencies**: Existing dependencies only — runtime `react`, `react-dom`; existing
dev tooling (`vite`, `tailwindcss` v4, `vitest`, `@testing-library/react`, `axe-core`, ESLint,
Prettier). **No runtime or development dependency is added.** Router, rendering strategy, SSG,
i18n library, and hosting remain deferred and are not selected here. The active locale is in-memory
React state; the switcher does not change the URL or select routing.

**Storage**: N/A. All content, translations, and assets are authored in the repository. No
backend, API, CMS, database, authentication, or form.

**Testing**: Vitest + React Testing Library + jsdom; `axe-core` over the complete rendered page
(`color-contrast` disabled in jsdom, contrast verified manually); `fireEvent`/`focus()` assertions
instead of adding `@testing-library/user-event`; existing console/rejection guard; existing 80%
global coverage thresholds.

**Target Platform**: Static browser application built to `dist/`. Validation widths: 375, 768,
1024, 1280, 1440 px; 1440 px is the verified reference width, the others are Proposed adaptations.

**Project Type**: Single frontend application at the repository root (no `frontend/`/`backend/`).

**Performance Goals**: No numeric budgets are approved. No new dependency, font service, or media
library; below-the-fold media lazy-loaded with declared dimensions; no fixed heights; decoration
kept to lightweight inline SVG/CSS.

**Constraints**: No router, rendering strategy, SSG, i18n library, hosting, analytics, backend, or
contact form may be introduced. Native fragments must work as direct URLs. Canonical and
`hreflang` links are prohibited until an owner-approved absolute base URL exists (OQ-24), and
indexability evidence is blocked by DEF-01. Token additions must update `design-system.md` first.
The header language switcher is always visible and uses in-memory locale state; it does not change
the URL, select a router, persist across reloads, or emit `hreflang` without an approved base URL.
A single H1, one `main`, one header/footer, and the five-item header navigation are fixed. The
header navigation order (About, Skills, Experience, Wal, Contact) intentionally differs from the
section order (Skills before About) because FR-008 mandates it; this divergence is documented,
not "corrected".

**Scale/Scope**: One page; 8 sections; 5 header anchors; 3–6 capability cards; 1–6 role cards; 2
Wal products; English and Spanish complete with full parity, per-key English fallback only as a defect safeguard; roughly 12 shared
primitives, 8 section components, and 2 interaction features (site navigation and language
switcher).

## Constitution Check

*GATE: evaluated before Phase 0 research and re-evaluated after Phase 1 design.*

| Principle | Gate | Status |
| --- | --- | --- |
| I. Clean Code, Simplicity, Maintainability | Only real responsibilities; no speculative layers | **PASS** — two real interaction features (navigation, language switcher), page-scoped content, shared primitives with multiple consumers; no `widgets`/`entities` |
| II. Strict TypeScript and Type Safety | Strict flags preserved; no `any`; no unjustified assertions | **PASS** — typed content records, discriminated unions for link/asset/status variants, no non-null assertions |
| III. Design Fidelity and Token Governance | Verified desktop composition; semantic tokens; no arbitrary values | **PASS with prerequisites** — `color.teal-primary-accessible` is already documented in `design-system.md`; `layout.target-min` must be recorded there before use; diagonal boundaries are a recreated decorative asset, not raw geometry |
| IV. FSD-Lite Architecture and Module Boundaries | `app`/`pages`/`features`/`shared`; downward imports; `@/` alias | **PASS** — `features/site-navigation` (mobile disclosure + anchor focus), `features/language-switcher`, `pages/home` (composition/content), `shared/ui` (primitives), `shared/i18n` (resolver + locale context) |
| V. Component Design and Function Syntax | Arrow functions; explicit props; presentational components without data access | **PASS** — sections receive typed props from page composition; the two stateful interactions (menu, locale) are isolated in their features |
| VI. Accessibility as a Requirement | Semantic landmarks, one H1, keyboard operation, focus, targets, reduced motion, no conformance claim | **PASS** — skip link, native disclosure with Escape/focus return, focus transfer to target headings, token-based 44 px targets, manual keyboard verification; no WCAG claim |
| VII. Internationalization Readiness | Externalized text, descriptive keys, full EN/ES parity, `Intl`, locale metadata | **PASS with content pending** — typed `en` catalogue, `es` catalogue requiring full parity (D-010), fallback resolver as defect handling, in-memory locale switcher, `Intl` date formatting; document `lang` and metadata resolve per active locale with approved localized copy; no library, no URL change |
| VIII. Testing, Zero-Warning, Coverage | Vitest/RTL, behavior tests, console guard, thresholds enforced | **PASS** — suites defined for structure, navigation, i18n, metadata, a11y; no new test tooling; thresholds unchanged |
| IX. Performance and Media Efficiency | Minimal deps, media dimensions, lazy loading, font fallback | **PASS** — no new runtime dependency; no web-font loading change (D-005); asset slots declare aspect ratio |
| X. SEO, Metadata, Semantic Structure | Accurate metadata; no rendering assumption; canonical/alternates rules | **PASS with release blocker** — one title/description/share metadata source per active locale (English fallback, no machine translation), no canonical/`hreflang` while the base URL is `null`, DEF-01 kept open; page is not indexable-proof until DEF-01 resolves |
| XI. Honest Content and Product-Status Accuracy | No invented claims, status explicit, placeholders marked | **PASS** — approval manifest, pending markers, release gate; no invented metrics, roles, products, or availability |
| XII. Static Architecture, Privacy, Security | No backend/CMS/auth/analytics; safe external links | **PASS** — static build; `rel`/new-context handling; no secrets or tracking |
| XIII. Technology Stack and Dependency Governance | Approved stack only; new dependency justified | **PASS** — zero new dependencies or technology; deferred decisions untouched |
| XIV. Quality Gates, Git Workflow, Commit Convention | Canonical scripts, hooks/CI unchanged, no bypass | **PASS** — no script or workflow change; commits only with explicit authorization |
| XV. Documentation, Decision Records, Visual Validation | ADR for durable decisions; real evidence; deviations documented | **PASS** — ADR `D-002` (`docs/decisions/D-002-portfolio-landing-page.md`) records content-gating, anchor-focus, i18n, and metadata decisions; evidence captured from the running page; deviations recorded |

**Gate result**: no constitutional violations. Complexity Tracking is empty. External blockers
(content OQ-09…OQ-23, remaining decisions OQ-03/OQ-05/OQ-06/OQ-07 final sign-off, base URL OQ-24,
DEF-01) block **release**, not the construction of the structure and its tests. OQ-01, OQ-02,
OQ-04, and OQ-08 are resolved.

## Project Structure

### Documentation (this feature)

```text
specs/002-portfolio-landing-page/
├── plan.md              # This file
├── research.md          # Phase 0 decisions and rejected alternatives
├── data-model.md        # Content, link, asset, and metadata entities
├── quickstart.md        # Runnable and manual validation guide
├── contracts/
│   ├── page-structure.md
│   ├── navigation-links.md
│   ├── content-i18n.md
│   └── metadata.md
├── checklists/
│   └── requirements.md
└── tasks.md             # Created by /speckit.tasks, not here
```

### Source Code (repository root)

```text
src/
├── main.tsx                         # unchanged bootstrap
├── app/
│   ├── App.tsx                      # renders HomePage inside LocaleProvider
│   ├── App.test.tsx                 # updated for provider + shell
│   └── styles/
│       ├── tokens.css               # add --color-teal-primary-accessible, --layout-target-min
│       └── global.css               # base layer, focus-visible, reduced motion (unchanged rules)
├── pages/
│   └── home/
│       ├── index.ts                 # public slice API
│       ├── ui/
│       │   ├── HomePage.tsx         # skip link, header, main sections in order, footer
│       │   ├── HomePage.test.tsx
│       │   └── sections/
│       │       ├── SiteHeader.tsx
│       │       ├── HeroSection.tsx
│       │       ├── SkillsSection.tsx
│       │       ├── AboutSection.tsx
│       │       ├── ExperienceSection.tsx
│       │       ├── EcosystemSection.tsx
│       │       ├── ContactSection.tsx
│       │       └── SiteFooter.tsx
│       └── model/
│           ├── sections.ts          # ordered section metadata, ids, surfaces, transitions
│           ├── content.ts           # typed content records + approval manifest
│           └── navigation.ts        # header/footer/hero/contact link registry
├── features/
│   ├── site-navigation/
│   │   ├── index.ts
│   │   ├── model/
│   │   │   ├── useDisclosure.ts     # aria-expanded state, Escape, focus return
│   │   │   └── useAnchorFocus.ts    # fragment activation → focus target heading
│   │   └── ui/
│   │       └── MobileNav.tsx
│   └── language-switcher/
│       ├── index.ts
│       └── ui/
│           ├── LanguageSwitcher.tsx      # EN/ES toggle, active state, always visible in header
│           └── LanguageSwitcher.test.tsx
├── shared/
│   ├── ui/
│   │   ├── Container.tsx
│   │   ├── SectionShell.tsx         # section landmark, id, surface, heading association
│   │   ├── SectionHeader.tsx        # split / centered variants
│   │   ├── ButtonLink.tsx           # primary-accessible, secondary, inverted variants
│   │   ├── CapabilityCard.tsx
│   │   ├── RoleCard.tsx
│   │   ├── ProductCard.tsx
│   │   ├── StatusTag.tsx
│   │   ├── AngledDivider.tsx        # decorative SVG boundary, aria-hidden
│   │   ├── AssetSlot.tsx            # approved image or marked pending slot
│   │   └── PendingContent.tsx       # clearly marked non-release content marker
│   ├── i18n/
│   │   ├── en.ts                    # complete English catalogue (expanded, section-scoped)
│   │   ├── es.ts                    # Spanish catalogue (full parity required; content pending)
│   │   ├── locale.tsx               # LocaleProvider + useLocale; in-memory 'en' default
│   │   ├── locale.test.tsx
│   │   ├── messages.ts              # locale type, deep partial type, fallback resolver
│   │   └── messages.test.ts
│   ├── config/
│   │   └── site.ts                  # baseUrl: null (unapproved), release metadata constants
│   └── lib/
│       ├── formatDateRange.ts       # Intl-based, locale-aware
│       └── formatDateRange.test.ts
└── test/
    ├── setup.ts                     # unchanged console/rejection guard
    ├── axe.ts                       # unchanged helper
    ├── accessibility.test.tsx       # updated for the full page
    ├── document.test.ts             # updated for metadata per active locale
    ├── styles.contract.test.ts      # updated for tokens and cross-cutting rules
    └── target-size.contract.test.ts # source-level control/target contract
```

**Structure Decision**: Single application at the repository root using FSD-lite. `features`
appears because the mobile disclosure, anchor focus transfer, and the language switcher are real
user interactions with distinct behavior and tests; `widgets`/`entities` remain unjustified.
Sections
are page-scoped composition under `pages/home/ui/sections`, not `shared`. Primitives with more than
one consumer live in `shared/ui`. Content and link records are page-scoped under `pages/home/model`
because they describe this page; reusable translation resolution infrastructure and date
formatting live in `shared`. The English/Spanish catalogues keep their Spec 001 location under
`shared/i18n` as data consumed by the resolver (translation infrastructure, not page composition),
while page-specific structured records remain under `pages/home/model`. The active-locale provider
and `useLocale` hook live in `shared/i18n/locale.tsx` and are mounted in `app/App.tsx`, so features
consume locale downward without importing from `app`. Tests are colocated (`*.test.tsx`/`*.test.ts`)
or in `src/test` when they cover the document or cross-cutting contracts.

## Phase 0: Research Outcomes

Full detail in [research.md](./research.md). Decisions that shape this plan:

1. **Deferred decisions stay deferred**: native fragments instead of a router; no rendering or
   SSG change; no i18n library; the metadata source stays in `index.html`, with the active locale's
   approved record applied at runtime (no second source). Indexability evidence remains a DEF-01
   release blocker.
2. **Content honesty is structural**: page-scoped typed records plus an approval manifest; every
   pending record renders through a clearly marked development slot; release requires zero pending
   records/assets. No invented copy, role, metric, or product status.
3. **Translations without a library**: expanded typed English and Spanish catalogues with full
   parity required, a deep-fallback resolver that returns English before a raw key only as defect
   handling, and `Intl` for dates. The
   header language switcher is an owner-approved Proposed addition; it switches in-memory locale
   without a reload, does not change the URL or select routing, and keeps full English/Spanish
   parity content (D-010) as a release gate.
4. **Native navigation with managed focus**: `href="#…"` links remain real links; a click/hashchange
   handler moves focus to the destination heading (`tabIndex={-1}`) without hijacking modified
   clicks. The header is non-sticky by owner decision (OQ-08 resolved), which avoids anchor
   occlusion.
5. **Accessible disclosure without dependencies**: a controlled button with `aria-expanded`/
   `aria-controls`, Escape close, focus return, close-on-selection, and no hover dependency.
6. **Metadata guard**: one metadata source block resolved per active locale; canonical and
   `hreflang` are rejected by test while `site.ts` `baseUrl` is `null`; no placeholder domain. The
   language switcher updates `lang`, title/description/share from approved localized records or the
   approved English fallback, never machine translation, and never adds canonical/`hreflang`.
7. **Token prerequisites**: add `--color-teal-primary-accessible` (#08837B, already documented as
   Proposed/Provisional) and the Proposed `layout.target-min` 44 px token to `design-system.md`
   before `tokens.css`, then consume them. `color.teal-primary` remains unchanged.
8. **Diagonal boundaries as assets**: one reusable decorative SVG boundary with token-driven fill
   and `aria-hidden`; geometry lives in the asset, not in arbitrary CSS values.
9. **Testing without new tooling**: RTL `fireEvent` + explicit `focus()` assertions, axe over the
   full page, source-level target-size contract, and a manual width/keyboard/contrast matrix.

## Design and Token Prerequisites (before implementation)

| Item | Current state | Required action | Blocks |
| --- | --- | --- | --- |
| `color.teal-primary-accessible` `#08837B` | Documented in `design-system.md` §2.1/§6.1/§11 (working tree), absent from `tokens.css` | Add `--color-teal-primary-accessible` and use it only for text-bearing primary buttons | FR-084, AC-060 |
| `layout.target-min` 44 px | Not a token; required by FR-090/FR-077 | Record as `Proposed` in `design-system.md` §4.1, then add `--layout-target-min: 44px` to `tokens.css`; consume with `min-h-(--layout-target-min)` and padding | FR-090, AC-040 |
| Diagonal boundary | Verified composition device, no measurements | Recreate as a decorative inline SVG (`AngledDivider`), fill from surface tokens, `aria-hidden`; no raw CSS geometry | FR-004, FR-079 |
| `color.teal-primary` | Verified `#088D84` | Leave unchanged and do not apply to white-text buttons | FR-084 |
| Any other visual value | — | No new token without updating `design-system.md` first; otherwise record a documented deviation | FR-077, FR-082 |

Token work is a small, explicit design-governance step, not a redesign. If the `layout.target-min`
token is not approved, the plan uses the existing spacing token `--space-8` (48 px, which exceeds
44 px) plus padding and records the deviation; it never uses a raw pixel literal or a suppressed
failure.

## Content Readiness and Release Gating

The page is implemented against a typed approval manifest. Pending records render only through
`PendingContent`/`AssetSlot` markers (clearly marked temporary development state, per FR-076) and
are listed in the manifest with the blocking spec item:

| Area | Pending until | Spec items |
| --- | --- | --- |
| Hero copy, CTA labels | OQ-09 | AC-008, AC-010 |
| About copy | OQ-10 | AC-015, AC-016 |
| Roles, organizations, dates | OQ-11 | AC-018…AC-022 |
| Capability groups (3–6) | OQ-03 | AC-012 |
| Product descriptions and status | OQ-05, OQ-12 | AC-023, AC-024 |
| Contact invitation and destinations | OQ-06, OQ-13 | AC-028…AC-031 |
| Footer line, legal wording, Connect links | OQ-06, OQ-14 | AC-032, AC-033 |
| Page title, description, share copy (EN and ES; Spanish required with the switcher) | OQ-15 | AC-051, AC-054 |
| Navigation and section labels (both languages) | OQ-16 | AC-003, AC-048 |
| Language-switcher labels and active-state text | OQ-16 | AC-050 |
| Full English/Spanish parity content | OD-01 / D-010 (switcher itself confirmed by OQ-04) | AC-048, SC-011 |
| Wordmark, favicon, portrait, photos, product visuals, icons, share image | OQ-17…OQ-23 | AC-009, AC-015, AC-022, AC-026, AC-033, AC-059 |
| Canonical base URL | OQ-24 | AC-051, AC-052 |
| Rendering/indexability evidence | DEF-01 | AC-053 |

`pages/home/model/content.ts` exposes a `releaseReady`-style aggregate used by tests and the
release checklist: zero pending records, zero pending assets, approved link registry, and approved
metadata. The `test` gate asserts schema integrity and that no component contains literal copy,
but it does not pretend that owner approval exists. Shipping remains a manual, documented decision.

## Phase 1: Design Artifacts

- [data-model.md](./data-model.md) — PageSection, ApprovedContentRecord, RoleEntry, CapabilityEntry,
  ProductEntry, ContactDestination, NavigationTarget, TranslationResource, Asset, MetadataRecord;
  validation rules, approval lifecycle, and release aggregate.
- [contracts/page-structure.md](./contracts/page-structure.md) — landmark/section/heading/DOM
  contract, band map, diagonal boundaries, responsive reflow, prohibited content, typography and
  token rules.
- [contracts/navigation-links.md](./contracts/navigation-links.md) — header/footer/hero/contact
  destinations, anchor focus transfer, mobile disclosure behavior, language-switcher placement and
  behavior, external-link rules, target-size element categories, link-resolution invariant.
- [contracts/content-i18n.md](./contracts/content-i18n.md) — content record/approval schema,
  translation key organization and fallback, language-switcher and locale-state rules, date data,
  placeholder and asset policy, honesty rules, content ranges.
- [contracts/metadata.md](./contracts/metadata.md) — one metadata source with per-locale
  resolution, canonical/`hreflang` conditions, base-URL guard, document language, DEF-01 boundary.
- [quickstart.md](./quickstart.md) — install/run commands, automated gates, and manual validation
  scenarios for structure, keyboard, screen reader, widths, text resize, reduced motion, target
  size, translation fallback, metadata, and release readiness.

## Dependency Inventory

| Dependency | Type | Justification | Risk / mitigation |
| --- | --- | --- | --- |
| (none added) | — | Every need is met by React, platform CSS/HTML, a thin React context for the active locale, `Intl`, Vitest/RTL, and `axe-core` | If a future need justifies a library (e.g. `user-event` for richer interaction simulation), it requires a written decision; this feature does not add one |
| Rejected: router | — | A single page with native fragments needs no router; DEF-14 is open | Revisit only when product pages require routing |
| Rejected: i18n library | — | Typed catalogue + fallback resolver satisfies current behavior; DEF-15 is open | Swap behind the resolver interface once approved |
| Rejected: headless UI/menu library | — | One disclosure is small and fully testable; FR-121–FR-124 require explicit behavior | Keep behavior in `features/site-navigation` |
| Rejected: animation/scroll library | — | Native scrolling + reduced-motion CSS is sufficient | No motion dependency added |
| Rejected: `@testing-library/user-event` | — | `fireEvent` + focus assertions cover required keyboard behavior | Add later only with justification |

## Testing Plan

| Level | Coverage |
| --- | --- |
| Content model | Section order/ids/uniqueness; counts 3–6/1–6/2; required fields; approval references present when approved; incomplete/non-representable dates block approval; navigation targets resolve; no duplicate destinations; pending records enumerated |
| Page composition | 8 sections in order; exactly one `main`/H1; section headings H2, cards H3; header/footer/landmark structure; skip link first and targeting `#main-content`; no commerce/form/extra sections |
| Navigation | Five header links in FR-008 order; brand → top; all `href="#…"` targets exist; activation focuses the target heading; direct fragment load; back/forward; modified clicks untouched; footer/hero/contact destinations from the registry; external links have `rel`, new-context announcement, and accessible names |
| Mobile disclosure | Trigger has name and `aria-expanded`; opens; Escape closes and returns focus; destination selection closes; state conveyed programmatically; desktop hides the trigger and shows links |
| i18n | 100% of rendered strings resolve from resources; the header switcher toggles EN/ES without a reload, announces the active language, and updates `lang`, title/description/share, and locale signals; Spanish fixture overrides selected keys; missing Spanish keys fall back to English; no raw key/blank; no machine translation; no `hreflang` while `baseUrl` is `null`; dates via `Intl` for `en`/`es` with fixed dates; one page implementation |
| Metadata | Exactly one title and one description rendered per active locale from an approved localized record or approved English fallback (never machine translation); description absent only while no approved description exists; share tags consistent; zero canonical/`hreflang` while `baseUrl` is `null`; switching to Spanish updates `lang`, title/description/share, and locale signals without adding canonical or `hreflang`; fixture-with-base-URL branch emits one canonical and alternates only with Spanish; index title matches the metadata source |
| Accessibility | axe over the complete rendered page (contrast disabled in jsdom with documented reason); landmark/heading/name queries; console guard applies; manual keyboard/focus/contrast checklist linked in quickstart |
| Target size | Source contract asserts every control/standalone-link primitive consumes `--layout-target-min` (or the approved fallback) and includes padding; inline prose links are explicitly exempt; manual 44 × 44 measurement recorded per element category |
| Styles contract | Updated token registry includes the new tokens; no global overflow masking; no fixed card heights; header is not sticky; no raw color/geometry values in page components; focus-visible and reduced-motion rules preserved |
| Manual | Five widths for overflow/stacking; keyboard traversal; language switch and metadata update; screen reader landmarks/headings; 200% text; reduced motion; contrast; visual comparison at 1440 px against `docs/design/references/airfolio/`; evidence captured from the running implementation |

## Risks and Mitigations

| Risk | Mitigation |
| --- | --- |
| Missing content tempts invented copy | Approval manifest + `PendingContent` slot + release aggregate; no section fabricates entries |
| Missing assets tempt stock/fabricated visuals | `AssetSlot` renders only approved sources; pending state is honest and blocks release; text wordmark used until OQ-17 |
| 44 px target cannot be measured in jsdom | Source contract + manual measurement procedure per element category; no suppression |
| jsdom cannot measure contrast | axe contrast rule disabled with reason; manual contrast verification uses documented token pairs |
| Token change bypasses governance | `design-system.md` is updated before `tokens.css`; `color.teal-primary` untouched; no raw values |
| Anchor focus double-scroll or stolen focus | Focus with `preventScroll` after native navigation; no focus on initial load; test same-hash and modified clicks |
| Header nav order differs from section order | Follow FR-008 exactly and record the divergence; verify keyboard order is still logical and every target resolves |
| Sticky header would cover anchors | OQ-08 resolved as non-sticky; no scroll-margin assumption is required |
| Long Spanish strings or enlarged text break cards | No fixed heights, fluid type, wrapping tests with long fixtures, manual 200% text check |
| Switcher surfaces partial Spanish | Per-key English fallback is explicit defect handling; full parity content gates release (D-010); tests assert fallback and forbid invented Spanish |
| Metadata not localized on switch | Approved EN/ES metadata records resolve per active locale; English fallback; no machine translation; tests assert title/description/share per locale |
| In-memory locale is not shareable or indexable | Documented; no URL/routing selected (DEF-14) and no SEO claim; Spanish indexability stays blocked by DEF-01 |
| Diagonal decoration causes overflow or clips focus | Decorative SVG constrained to its section, `aria-hidden`, no focusable content; manual overflow checks at all widths |
| Canonical emitted without approval | `baseUrl: null` + metadata test rejects canonical/`hreflang`; no placeholder domain |
| Indexability claimed without a rendering decision | Export/indexability evidence stays an explicit DEF-01 blocker; no claim is made |
| Static metadata diverges from page content | Metadata is the single source, validated by `document.test.ts`; update is a release-gated content task |
| Coverage drops while adding sections | Page integration tests exercise every section; coverage thresholds unchanged |

## Constitution Check (post-design)

Re-evaluated after Phase 1: unchanged. The design adds no dependency, no layer without a real
responsibility, no unapproved technology, no conformance claim, and no resolved deferred decision.
The language switcher is an owner-approved Proposed addition implemented as in-memory locale state;
it selects no router, rendering strategy, or i18n library. Content and assets are modeled as
approval-gated records rather than fabricated data, and metadata cannot emit canonical/`hreflang`
without an approved base URL. The two token additions are
governance-tracked prerequisites that preserve `color.teal-primary` and must land in
`design-system.md` first. Principles I, II, IV, V, VI, VIII, IX, XI, XII, XIII, XIV, and XV are
satisfied; III, VII, and X are satisfied subject to the recorded prerequisites and release
blockers.

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
| --- | --- | --- |
| None | — | — |
