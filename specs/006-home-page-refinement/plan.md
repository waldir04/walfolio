# Implementation Plan: Home Page Refinement

**Branch**: `feat/006-home-page-refinement` | **Date**: 2026-12-03 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `specs/006-home-page-refinement/spec.md`

## Summary

Refine the existing Walfolio home page in place: keep the ten-section D-013 order, replace the
inline mobile disclosure with an accessible full-screen native `<dialog>` menu, remove the
duplicated desktop Contact navigation entry, rebuild Professional Experience as an independent
three-level employer → project → achievement disclosure hierarchy, add the required Wal Ecosystem
detail action (visible, disabled, `aria-disabled`, no `href`, localized "Coming soon" /
"Próximamente"), and replace the all-or-nothing video resolver with explicit general plus
per-language configuration that fails closed in production.

The implementation reuses the existing React 19 + TypeScript + Vite + Tailwind v4 application,
the existing FSD-lite layers, the in-memory locale provider, the approval-gated content records,
and the development preview graph. **No dependency is added.** Native platform capabilities supply
the modal and disclosure behavior; the only test-only accommodation is a jsdom `<dialog>` shim,
because jsdom 26 does not implement `showModal()`.

Production remains fail-closed: pending copy, facts, imagery, product states, and destinations are
omitted rather than rendered as final content. Development Review Mode continues to display clearly
marked placeholders and pending markers. The feature is implementable now but **not releasable**
until the §7 content and assets are owner-approved; OI-15 and the D-003 caption limitation remain
unchanged.

## Technical Context

**Language/Version**: TypeScript 5.x with the existing `strict`, `noUncheckedIndexedAccess`, and
`exactOptionalPropertyTypes` configuration; React 19; Node.js 26 LTS (D-001, `.nvmrc` `26`).

**Primary Dependencies**: Existing dependencies only — runtime `react`, `react-dom`; existing dev
tooling (`vite`, `tailwindcss` v4, `vitest`, `@testing-library/react`, `axe-core`, ESLint,
Prettier). **No runtime or development dependency is added.** The mobile menu uses the native
HTML `<dialog>` element, `showModal()`, and CSS `overscroll-behavior`; the experience hierarchy
uses React state and an accessible button/panel disclosure. No navigation, accordion, animation, or
router library is introduced.

**Storage**: N/A. All content, translations, configuration, and assets are authored in the
repository. No backend, API, CMS, database, authentication, or analytics. Menu state, active
locale, and disclosure state are in memory only. No locale, menu, or expansion state is persisted
to storage, cookies, or the URL.

**Testing**: Vitest + React Testing Library + jsdom; `axe-core` over the composed page and each
changed section; existing console/rejection guard and 80% global coverage thresholds. A test-only
native `<dialog>` shim is added under `src/test/` because jsdom does not implement `showModal()` /
`close()`. Component tests use approved fixtures under `src/test/`; production modules never import
them. Keyboard, focus-return, nested-disclosure independence, production omission, and the four
video enablement combinations are covered by behavior tests.

**Target Platform**: Static browser application built to `dist/`. Validation widths: 375, 768,
1024, 1280, and 1440 px. 1440 px is the verified reference width; tablet and mobile behavior is
validated against the approved Proposed adaptations, not claimed as verified.

**Project Type**: Single frontend application at the repository root. No `frontend/`, `backend/`,
API, CMS, or authentication.

**Performance Goals**: No numeric budget is approved. No new dependency or media stack. The mobile
menu adds no scroll-lock reflow and does not mutate root overflow; the native top layer keeps the
page inert. Below-the-fold assets retain lazy loading and declared aspect ratios. No image, video,
or font loading strategy changes in this feature.

**Constraints**:

- No router, i18n library, SSG, hosting, analytics, backend, CMS, form, or new dependency.
- Content that is not owner-approved is never invented. Production omits or hides dependent output;
  review mode marks it as pending.
- Video availability is configuration-driven, independent per language, and independent of the
  active site locale. Production omits an enabled language whose assets/copy are unapproved and
  hides the section when no enabled language is viable.
- OQ-04 is closed for implementation: the general and per-language flags live in a typed,
  version-controlled configuration module owned by the owner; production eligibility additionally
  requires approved assets and copy.
- OQ-06 was resolved by the owner on 2026-12-03: review mode shows a neutral pending marker for an
  unassigned product state; production omits the state.
- The mobile overlay uses native modal semantics; no manual focus trap, `inert` toggling, or
  `role="dialog"` is added over the native dialog.
- Motion for the experience disclosure uses a Proposed motion token documented in the design
  system before use; no arbitrary duration bypasses the token system. Reduced motion is
  instantaneous.
- Token changes require `docs/design/design-system.md` first and remain provisional until owner
  approval. No visual token is finalized by this plan.
- The current working tree is on `develop`; the specification branch
  `feat/006-home-page-refinement` must be created/checked out before implementation. This plan
  creates no branch and no commit.
- Release remains blocked by PC-01…PC-13, OI-15, and the deferred rendering/hosting decisions.

**Scale/Scope**: One page; ten ordered regions (Video conditional); four employers with five
Globant client engagements and independent achievements; five or six capability cards; two product
cards; zero, one, or two enabled video languages; one full-screen mobile overlay; three disclosure
levels; English and Spanish catalogues; roughly one new shared disclosure primitive and several
revised section components.

## Constitution Check

*GATE: evaluated before Phase 0 research and re-evaluated after Phase 1 design.*

| Principle | Gate | Status |
| --- | --- | --- |
| I. Clean Code, Simplicity, Maintainability | Real responsibilities only; no speculative layers or empty files | **PASS** — one reusable disclosure primitive, one navigation overlay feature, page-scoped content models; no new layer or empty slice |
| II. Strict TypeScript and Type Safety | Strict flags preserved; no `any`; no unjustified assertions | **PASS** — discriminated unions for product action, video viability, disclosure state, and approval records; nullable fields stay explicit |
| III. Design Fidelity and Token Governance | Verified desktop composition; semantic tokens; no arbitrary values | **PASS with prerequisite** — no visual redesign; one Proposed motion duration token must be recorded in `design-system.md` before use; OI-15 remains open |
| IV. FSD-Lite Architecture and Module Boundaries | `app`/`pages`/`features`/`shared`; downward imports; `@/` alias | **PASS** — `features/site-navigation` owns the overlay; `features/video-introductions` owns video configuration; `shared/ui` owns the disclosure primitive; `pages/home` composes |
| V. Component Design and Function Syntax | Arrow functions; explicit props; presentational sections without data access | **PASS** — page resolvers build view models; sections stay presentational; disclosure state is local to the disclosed item |
| VI. Accessibility as a Requirement | Semantic landmarks, one H1, keyboard, focus, targets, reduced motion, no conformance claim | **PASS** — native modal provides focus containment, inert background, Escape dismissal, and focus return; disclosure controls expose `aria-expanded`; reduced motion respected; no WCAG claim |
| VII. Internationalization Readiness | Externalized text, descriptive keys, full EN/ES parity, `Intl` | **PASS with content pending** — every new control, notice, and label is externalized; structural labels are added to both catalogues; body copy remains pending and is omitted in production |
| VIII. Testing, Zero-Warning, Coverage | Vitest/RTL, observable behavior, console guard, thresholds | **PASS** — behavior tests for overlay, disclosures, product action, video matrix, fail-closed production; jsdom dialog shim is test-only |
| IX. Performance and Media Efficiency | Minimal deps, media dimensions, lazy loading | **PASS** — no new dependency; native dialog adds no scroll-lock reflow; media strategy unchanged |
| X. SEO, Metadata, Semantic Structure | Accurate metadata; no rendering assumption | **PASS with release blocker** — metadata records are unchanged; DEF-01 and the base-URL guard remain open; no canonical or alternate is invented |
| XI. Honest Content and Product-Status Accuracy | No invented claims, explicit product status, marked placeholders | **PASS** — approved employer/client names are distinguished from pending role/date/achievement facts; production omits pending facts; review markers are explicit |
| XII. Static Architecture, Privacy, Security | No backend/CMS/auth/analytics; safe external links | **PASS** — static build; contact links remain direct and approved-only; no tracking, form, or external service |
| XIII. Technology Stack and Dependency Governance | Approved stack only; new dependency justified | **PASS** — zero new dependencies; native `<dialog>` and CSS replace any need for a navigation library |
| XIV. Quality Gates, Git Workflow, Commit Convention | Canonical scripts, hooks/CI unchanged, no bypass | **PASS** — no script or workflow change; branch creation and commits require explicit authorization later |
| XV. Documentation, Decision Records, Visual Validation | ADR for durable decisions; real evidence; deviations documented | **PASS** — native overlay, video configuration, and fail-closed review separation are recorded as decisions; screenshots remain validation deliverables, not plan artifacts |

**Gate result**: no constitutional violations. Complexity Tracking is empty. Release blockers are
content, assets, OI-15, and deferred rendering/hosting decisions, not the structural design.

**Post-design re-check (Phase 1)**: **PASS** — the data model, contracts, and quickstart keep every
pending field nullable and approval-gated, preserve the FSD-lite boundaries, add no dependency,
expose no public conformance claim, and keep the production graph free of review-only content. The
only new prerequisite is the Proposed motion token in Principle III, which must be documented before
implementation and remains provisional until owner approval.

## Project Structure

### Documentation (this feature)

```text
specs/006-home-page-refinement/
├── plan.md                  # This file
├── research.md              # Phase 0 decisions and rejected alternatives
├── data-model.md            # Phase 1 entities and validation rules
├── quickstart.md            # Phase 1 runnable validation guide
├── contracts/
│   ├── home-composition.md
│   ├── mobile-menu.md
│   ├── experience-hierarchy.md
│   ├── ecosystem-and-video.md
│   └── content-gating.md
├── checklists/
│   └── requirements.md
└── tasks.md                 # Created by /speckit.tasks, not here
```

### Source Code (repository root)

```text
src/
├── app/                         # existing App entry and global styles/tokens
├── entities/product/            # existing product identity/publication catalog
├── features/
│   ├── language-switcher/       # existing in-memory EN/ES control
│   ├── life-outside-code/       # existing approved Life resolver
│   ├── site-navigation/         # revised: mobile <dialog> overlay + anchor focus
│   └── video-introductions/     # revised: explicit config, per-language viability
├── pages/
│   ├── home/
│   │   ├── model/               # navigation, section registry, content, presenters
│   │   └── ui/
│   │       ├── HomePage.tsx     # production fail-closed resolver
│   │       ├── HomePageLayout.tsx
│   │       └── sections/        # Hero, Skills, About, Experience, Ecosystem,
│   │                            # Video, Life, Contact, Footer composition
│   └── product/                 # existing product detail pages (out of scope)
├── preview/                     # Development Review Mode graph and banner
├── shared/
│   ├── i18n/                    # en/es catalogues and resolver
│   ├── lib/                     # utility helpers
│   └── ui/                      # disclosure primitive and existing primitives
├── test/                        # fixtures, jsdom dialog shim, axe and contract tests
└── widgets/site-chrome/         # header/footer chrome and navigation registry
```

**Structure Decision**: Single frontend at the repository root, preserving the existing FSD-lite
layers. No new layer or slice is introduced. The only new shared primitive is the accessible
disclosure used by the experience hierarchy. Mobile menu behavior stays in
`features/site-navigation`; video configuration stays in `features/video-introductions`; page
composition and fail-closed production resolution stay in `pages/home`.

## Implementation Sequence

1. **Models and labels first** — extend the content model with employer/project/achievement,
   product detail action, the three D-012 availability states with their approved English/Spanish
   labels, video configuration, and environment-mode view models; add the new structural translation
   keys to `en` and `es`. Keep pending fields nullable and approval-gated.
2. **Header and mobile/tablet overlay** — remove Contact from the header navigation list, keep one
   desktop Contact CTA, and replace the inline disclosure with a native full-screen `<dialog>` shown
   below the 1280 px desktop breakpoint, containing navigation, the single Contact CTA, one language
   selector, and a close control. On mobile and tablet widths the overlay CTA is the only Contact
   entry. Hide the header language control while the overlay is open.
3. **Professional Experience** — replace the flat role list and supporting photograph with the
   employer → project → achievement hierarchy, independent disclosure state, `aria-expanded`
   controls, an abstract/typographic right column, and reduced-motion-safe transitions.
4. **Wal Ecosystem** — render the two cards with an always-visible Explore project action; when the
   detail page is unpublished, render a non-link with `aria-disabled="true"`, no `href`, and the
   localized "Coming soon" / "Próximamente" label.
5. **Video Introductions** — replace the both-languages publication gate with a general flag plus
   independent English/Spanish flags and per-language approved assets. Resolve zero, one, or two
   versions; show the selector only when both are viable. Production omits unapproved enabled
   languages and hides the section when none remain; review mode may show provisional placeholders.
6. **Production fail-closed and preview separation** — production resolvers omit pending copy,
   facts, status, imagery, and destinations; the preview graph supplies placeholders and the neutral
   pending marker for unassigned product states. Pending markers never reach production as final
   content.
7. **Tests, contracts, and validation** — update existing tests and contracts, add the jsdom dialog
   shim, cover every changed behavior and edge case, finalize the supersession entry for Spec 002
   FR-013/FR-014/FR-021/FR-046/FR-053 and Spec 004's both-language publication gate recorded in
   Setup (tasks T001a/T078), run the canonical quality gates, and capture real visual evidence during
   implementation validation.

## Complexity Tracking

> **No constitutional violations require justification.**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| — | — | — |
