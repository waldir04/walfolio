# Implementation Plan: Home Section Reveal Animations

**Branch**: `feat/014-home-section-reveal-animations` | **Date**: 2026-12-09 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/014-home-section-reveal-animations/spec.md`

## Summary

Add a restrained, one-time scroll-reveal entrance to the published Home content sections below the
Hero. Each eligible section fades from opacity 0 to 1 while moving 24 px upward into its normal
layout position over 500 ms with the existing standard easing. The reveal is a
presentation-only enhancement built with the owner-approved Motion for React package
(`motion`, imported from `motion/react`), using its `useInView` viewport detection with `once`
and a 20% threshold. The animation boundary sits inside the existing `SectionShell` content area so
the `<section>` landmark, fragment `id`, `aria-labelledby`, surface, diagonal boundary, padding, and
document geometry are untouched. The prerendered/server document and the no-JavaScript document
remain fully visible: the hidden starting state is applied only on the client, before paint, to
below-fold, non-destination sections. Hash destinations, reduced-motion users, sections already in
the initial viewport, and any pending reveal after a preference change resolve immediately to the
final visible state. No replay occurs on scroll return, locale change, StrictMode, or history
traversal. Motion is confined to the Home reveal feature, no manual scroll listeners are added, and
the production Home gzip delta is measured and reported before acceptance.

## Technical Context

**Language/Version**: TypeScript 5.x in strict mode (`strict`, `noUncheckedIndexedAccess`,
`exactOptionalPropertyTypes`) on React 19; Node.js 26 LTS for tooling (D-001).

**Primary Dependencies**: Existing React 19, React DOM 19, Vite 8, Tailwind CSS v4, Vitest 3,
React Testing Library, and axe-core. One new runtime dependency is added: **Motion for React**
(`motion`, resolved to `15.x`; evaluated at `15.0.2`), MIT licensed, declaring React `^18`/`^19`
peer support, imported from `motion/react`. Owner approval is recorded in the specification
Clarifications (2026-12-09) and completed with the measured bundle report required by FR-054/FR-055.
No other runtime dependency is added.

**Storage**: N/A. All reveal state is in-memory for the current document visit. No `localStorage`,
cookie, URL state, cross-tab state, backend, or analytics is used.

**Testing**: Vitest with jsdom and React Testing Library; the existing controllable
`IntersectionObserver` double (`src/test/intersectionObserver.ts`) and `matchMedia` doubles drive
reveal, once-only, cleanup, and reduced-motion behavior deterministically; axe-core runs over the
composed Home page in default and reduced-motion states; source/file contract tests assert SSR
output, dependency boundaries, token values, and absence of manual scroll listeners. No browser
end-to-end framework exists, so cross-page, refresh, back/forward, and no-JavaScript journeys are
covered by manual browser validation in the quickstart.

**Target Platform**: Static, build-time-prerendered React/Vite multi-page site for modern desktop
and mobile browsers, served as the existing English and Spanish URL pairs and hydrated by the client
entry.

**Project Type**: Single React/Vite frontend using the repository's FSD-lite layers (`app`, `pages`,
`features`, `shared`, `widgets`, `entities`) with the application at the repository root.

**Performance Goals**: Animate only `opacity` and `transform`; no layout, color, dimension, spacing,
shadow, border, or paint-heavy property animation. At most one viewport observer per eligible
section, shared by Motion where possible, released after the first reveal; zero manual
scroll/resize/orientation listeners; zero layout shift attributable to the reveal; no replay or
duplicate observers under StrictMode. Production Home entry gzip delta measured against a recorded
baseline.

**Constraints**: Eligible sections are exactly Skills, About, Experience, Ecosystem, Video
Introductions (when published), Life Outside Code (when published), and Contact. Hero and Footer are
excluded. Initial state opacity 0 / `translateY(24px)`; final state opacity 1 / `translateY(0)`;
duration 500 ms; existing `cubic-bezier(0.2, 0, 0, 1)` easing; 20% visibility threshold; no stagger
by default. Only opacity and transform change. No hidden style may appear in prerendered HTML. Hash
destinations, reduced motion, initial-viewport sections, and pending reveals after a preference
change resolve immediately. No `setTimeout`/fixed delay for routing or hydration compensation. No
change to section order, content, IDs, headings, layout, conditional rendering, locale behavior,
anchors, history, or footer. Motion must not be imported into product, not-found, site-chrome,
gallery, lightbox, or navigation modules. No backend, API, CMS, auth, analytics, router, or new
token bypass.

**Scale/Scope**: One Home page family in two locales; seven eligible sections (five always, two
conditional); one feature slice (provider, boundary, pure decision model, constants), one design
token group, edits to seven section components, one provider insertion in `HomePageLayout`, targeted
tests, and one runtime dependency.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Check | Result |
| --- | --- | --- |
| I. Clean Code, Simplicity, and Maintainability | One small Home-scoped feature slice with a provider, a boundary, a pure decision function, and constants. No per-item animation, speculative abstraction, global store, or duplicated layout container. Section components wrap only their content. | PASS |
| II. Strict TypeScript and Type Safety | Props, context, and decision inputs/outputs are explicitly typed; `motion` props are typed by the library; no `any`, assertion, non-null assertion, or suppression is required. `ref` access is guarded. | PASS |
| III. Design Fidelity and Token Governance | Only opacity and transform are animated. The 500 ms duration, 24 px offset, 20% threshold, and existing standard easing are owner-approved (2026-12-09) and will be recorded in `design-system.md` before code uses them. CSS tokens plus typed constants are cross-checked by a contract test; no arbitrary value bypasses the token system. | PASS |
| IV. FSD-Lite Architecture and Module Boundaries | The reveal lives in `features/home-section-reveal`; `pages/home` imports it downward; `shared/ui/SectionShell` is reused unchanged and does not import Motion. Product pages never import the feature or Motion. | PASS |
| V. Component Design and Function Syntax | `RevealBoundary` is a small presentational/client boundary; decision and reduced-motion logic live in focused hooks/helpers; props are typed; arrow-function convention is followed; no unjustified memoization. | PASS |
| VI. Accessibility as a Requirement | Content is only visually offset via opacity/transform and stays in the accessibility tree; reduced motion bypasses the effect and completes pending reveals; no focus, reading-order, landmark, heading, or control changes; axe coverage in default and reduced states; manual keyboard/focus verification required. | PASS |
| VII. Internationalization Readiness | No user-facing copy is added; behavior, duration, threshold, and eligibility are language-independent; the existing locale provider and in-place switch are preserved and reveal state is never reset on locale change. | PASS |
| VIII. Testing, Zero-Warning Policy, and Coverage | Pure decision tests, boundary/state tests, once-only and cleanup tests, reduced-motion tests, hash/navigation tests, contract tests, and axe coverage are planned. Motion's known one-time reduced-motion dev warning is asserted in the dedicated reduced-motion test; no unexpected warnings or unhandled rejections are allowed; coverage thresholds remain unchanged. | PASS |
| IX. Performance and Media Efficiency | Only compositor-friendly properties are animated; one observer per section at most with release after reveal; no manual scroll listeners; no layout shift; Motion kept out of non-Home modules; production Home gzip delta measured and reported. | PASS |
| X. SEO, Metadata, and Semantic Structure | No metadata, canonical, hreflang, heading hierarchy, landmark, or content change. The prerendered document remains visible and indexable. The reveal wrapper adds no heading or landmark. | PASS |
| XI. Honest Content and Product-Status Accuracy | No content, claim, metric, availability, imagery, or editorial change. Only a presentation wrapper and design-token documentation are added. | PASS |
| XII. Static Architecture, Privacy, and Security | Client-only presentational behavior; no backend, API, CMS, auth, analytics, tracking, secrets, external data, or HTML injection. Server output stays visible. | PASS |
| XIII. Technology Stack and Dependency Governance | Stays inside the approved React, TypeScript, Vite, and Tailwind CSS v4 stack. Motion is a new runtime dependency explicitly approved by the owner on 2026-12-09; its need, alternatives, bundle impact, MIT license, React 19 fit, and confinement to Home are documented in the spec and this plan, with a mandatory production measurement. Router, i18n library, SSG, and hosting remain deferred and untouched. | PASS |
| XIV. Automated Quality Gates, Git Workflow, and Commit Convention | Work stays on `feat/014-home-section-reveal-animations`. This plan performs no commit, push, pull request, or gate bypass. The canonical `lint`, `format:check`, `typecheck`, `test`, and `build` gates apply at implementation. | PASS |
| XV. Documentation, Decision Records, and Visual Validation | Plan, research, data model, UI contract, and quickstart are produced; `design-system.md` token documentation is a prerequisite implementation task; desktop and responsive visual validation plus real implementation evidence are required. No ADR is needed because no durable architectural boundary changes. | PASS |

No gate violations; Complexity Tracking is empty. The new dependency is not a violation because it is
owner-approved under Principle XIII and carries the required written justification and measured
bundle acceptance.

**Post-design re-evaluation**: Phase 1 keeps the same boundaries. The design adds one Home-scoped
feature slice, one provider insertion in the Home composition, seven content-only wrappers, two
design tokens plus one documented threshold, a test-environment observer stub, and contract tests.
All fifteen principles still pass, including the Motion exclusion boundary and the SSR-visible
requirement.

## Project Structure

### Documentation (this feature)

```text
specs/014-home-section-reveal-animations/
├── plan.md                               # This file
├── research.md                           # Phase 0 decisions
├── data-model.md                         # Phase 1 reveal decision and state model
├── quickstart.md                         # Phase 1 runnable validation guide
├── contracts/
│   └── home-section-reveal.contract.md   # DOM, SSR, observer, navigation, dependency contracts
└── spec.md                               # Feature specification
```

### Source Code (repository root)

```text
src/
├── app/
│   └── styles/
│       ├── tokens.css                    # Add approved reveal duration/offset tokens
│       └── global.css                    # Print + reduced-motion safety for [data-reveal]
├── features/
│   └── home-section-reveal/
│       ├── index.ts                      # Public feature API
│       ├── model/
│       │   ├── revealConstants.ts        # Duration, offset, threshold, easing constants
│       │   ├── revealDecision.ts         # Pure arming decision (hash, reduced, viewport, target)
│       │   ├── revealDecision.test.ts
│       │   ├── usePrefersReducedMotion.ts # matchMedia read + change subscription
│       │   └── usePrefersReducedMotion.test.tsx
│       └── ui/
│           ├── RevealSystem.tsx          # Home-scoped MotionConfig + hash/reduced context
│           ├── RevealBoundary.tsx        # One motion.div content boundary per eligible section
│           ├── RevealBoundary.test.tsx   # Arm/reveal/once/cleanup/hash/reduced behavior
│           └── RevealSystem.test.tsx
├── pages/
│   └── home/
│       ├── ui/
│       │   ├── HomePageLayout.tsx        # Wrap <main> section content in RevealSystem
│       │   └── sections/
│       │       ├── SkillsSection.tsx     # Wrap content in RevealBoundary sectionId="skills"
│       │       ├── AboutSection.tsx      # sectionId="about"
│       │       ├── ExperienceSection.tsx # sectionId="experience"
│       │       ├── EcosystemSection.tsx  # sectionId="ecosystem"
│       │       ├── VideoIntroductionsSection.tsx # sectionId="video" (conditional)
│       │       ├── LifeOutsideCodeSection.tsx    # sectionId="life" (conditional)
│       │       ├── ContactSection.tsx    # sectionId="contact"
│       │       └── HeroSection.tsx       # Unchanged; no boundary
│       └── ui/HomePage.test.tsx          # Eligibility, conditional sections, locales
├── shared/
│   └── ui/SectionShell.tsx               # Unchanged; no Motion import
└── test/
    ├── setup.ts                          # jsdom-safe default IntersectionObserver stub
    ├── intersectionObserver.ts           # Existing controllable double (reused)
    ├── accessibility.test.tsx            # Default + reduced-motion axe coverage
    └── home-section-reveal.contract.test.tsx # SSR, dependency, listener, token contracts
```

**Structure Decision**: Single project at the repository root, using the existing FSD-lite layers. A
new `features/home-section-reveal` slice owns the Motion dependency, the Home-scoped provider, the
content boundary, and the pure decision model. `pages/home` composes the provider and wraps eligible
section content, preserving the `SectionShell` boundary and all product-page modules. `shared` stays
Motion-free. Tokens and safety CSS live in the existing `app/styles` files.

## Complexity Tracking

> No Constitution Check violations; no complexity justification required.

| Violation | Why Needed | Simpler Alternative Rejected Because |
| --- | --- | --- |
| None | — | — |
