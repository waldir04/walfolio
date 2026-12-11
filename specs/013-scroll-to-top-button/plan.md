# Implementation Plan: Global Scroll to Top Button

**Branch**: `feat/013-scroll-to-top-button` | **Date**: 2026-12-09 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/013-scroll-to-top-button/spec.md`

## Summary

Add one shared, floating scroll-to-top control that is composed once by the application shell
(`src/app/App.tsx`) and inherited by every page rendered through it, including Home, Walday,
Walplay, the not-found page, and future pages. Visibility is derived only from the current document
scroll position against a threshold of one viewport height. The control is a semantic button with a
catalogue-sourced bilingual accessible name, a 44 px target, token-based styling, safe-area-aware
bottom-right placement, and native smooth scrolling that degrades to an immediate jump under
reduced motion. It remains behind native `<dialog>` top layers, transfers focus to the start of page
content on activation or when it hides while focused, and re-evaluates on scroll, resize,
orientation change, history traversal, bfcache restore, and any scroll produced by a future
client-side route transition. No new dependency, router, animation library, token, backend, or
metadata change is introduced.

## Technical Context

**Language/Version**: TypeScript 5.x in strict mode (including `noUncheckedIndexedAccess` and
`exactOptionalPropertyTypes`) on React 19; Node.js 26 LTS for tooling (D-001).

**Primary Dependencies**: Existing React 19, React DOM 19, Vite 8, Tailwind CSS v4, Vitest 3,
React Testing Library, and axe-core. No runtime or development dependency is added. The control uses
only platform APIs (`useSyncExternalStore`, passive scroll listeners, `matchMedia`, `window.scrollTo`,
`inert`, safe-area env values) and the existing inline icon set.

**Storage**: N/A. The feature has no persisted data. Its only state is an in-memory, derived boolean
computed from `window.scrollY` and `window.innerHeight`; nothing is stored in `localStorage`,
cookies, URL state, or a backend.

**Testing**: Vitest with jsdom and React Testing Library, deterministic `window.scrollY`,
`window.innerHeight`, `matchMedia`, and `scrollTo` doubles, axe accessibility scans, and structural
contract tests. The complete cross-page and cross-history journey is covered by manual browser
validation because no browser end-to-end framework is configured.

**Target Platform**: Static prerendered React/Vite multi-page site for modern desktop and mobile
browsers, served as the existing English and Spanish URL pairs. React Server Rendering must produce
a valid hidden control through `getServerSnapshot`.

**Project Type**: Single React/Vite frontend using the repository's FSD-lite layers (`app`, `pages`,
`features`, `shared`, `widgets`, `entities`) with the application at the repository root.

**Performance Goals**: A single passive scroll subscription and O(1) boolean snapshot; component
re-renders occur only when the visibility result changes; no document-flow space, layout shift, or
content movement; no per-scroll layout reads beyond `scrollY` and `innerHeight`; no new bundle
dependency.

**Constraints**: Threshold is one current viewport height; the control must be page-agnostic, single
instance, hidden from keyboard and assistive technology when not visible, at least 44 px, clear of
safe-area insets, behind native dialog top layers, and must not touch existing anchors, skip link,
galleries, lightboxes, menu, scroll lock, metadata, or content. No new token, color, typography,
router, state manager, or animation library.

**Scale/Scope**: One shared control across the Home, Walday, Walplay, and not-found page families in
both locales, with future pages inheriting it automatically. One new feature slice, one shared focus
helper extraction, one icon addition, and one catalogue label per locale.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Check | Result |
| --- | --- | --- |
| I. Clean Code, Simplicity, and Maintainability | One small feature slice with a hook, a presentational button, and a native-scroll helper. No speculative abstraction, global state, or duplicated listener. The existing focus helper is extracted rather than copied. | PASS |
| II. Strict TypeScript and Type Safety | Props and hook results are explicitly typed; no `any`, assertion, non-null assertion, or compiler suppression is required. `useSyncExternalStore` snapshot types are explicit. | PASS |
| III. Design Fidelity and Token Governance | Uses only existing semantic colors, spacing, radius, shadow, motion, and target-size tokens through Tailwind v4 token shorthand. No raw visual value, arbitrary utility, new token, or visual redesign. The fixed placement rule uses token spacing plus `env()` safe-area insets and is documented as Proposed responsive behavior. | PASS |
| IV. FSD-Lite Architecture and Module Boundaries | The control lives in `features/scroll-to-top` and is composed by `app/App.tsx`; imports flow downward. The extracted focus helper belongs in `shared/lib`. Pages do not import the feature. | PASS |
| V. Component Design and Function Syntax | The button is small, presentational, and takes explicit typed props (none beyond context). Logic lives in model hooks/helpers. Functions use arrow syntax. Memoization is limited to the stable external-store object required by `useSyncExternalStore`. | PASS |
| VI. Accessibility as a Requirement | Semantic `button`, catalogue-sourced name, decorative icon, single logical tab stop only when visible, `inert` plus `aria-hidden` and `tabIndex={-1}` when hidden, 44 px target, visible global focus indicator, reduced-motion support, focus transfer to page start, and no keyboard trap. | PASS |
| VII. Internationalization Readiness | Label comes from the shared catalogue: `common.scrollToTop` in English and Spanish. The Spanish leaf is added to the approved structural-key inventory and the fallback inventory snapshot is updated deliberately. No hardcoded copy. | PASS |
| VIII. Testing, Zero-Warning Policy, and Coverage | Component, hook, i18n, contract, and axe coverage are planned; `window.scrollTo` is mocked to avoid jsdom console errors; no unexpected warnings or unhandled rejections; coverage targets remain unchanged. | PASS |
| IX. Performance and Media Efficiency | One passive scroll subscription, no duplicate global listeners, no expensive per-scroll layout work, no layout shift, no new dependency, and no added media. | PASS |
| X. SEO, Metadata, and Semantic Structure | No page metadata, canonical, hreflang, heading hierarchy, landmark, or content change. The control is an inert overlay button outside landmarks. | PASS |
| XI. Honest Content and Product-Status Accuracy | Adds one structural control label per locale. No product claim, metric, availability, imagery, or editorial content is added. | PASS |
| XII. Static Architecture, Privacy, and Security | Client-only presentational UI; no backend, API, CMS, authentication, analytics, tracking, secrets, external data, or HTML injection. | PASS |
| XIII. Technology Stack and Dependency Governance | Stays inside the approved React, TypeScript, Vite, and Tailwind CSS v4 stack. No dependency addition or replacement. Router, i18n library, and SSG remain deferred and untouched. | PASS |
| XIV. Automated Quality Gates, Git Workflow, and Commit Convention | Work stays on `feat/013-scroll-to-top-button`. No commit, push, pull request, or gate bypass is performed by this plan. The canonical `lint`, `format:check`, `typecheck`, `test`, and `build` gates apply at implementation. | PASS |
| XV. Documentation, Decision Records, and Visual Validation | This plan, research, data model, UI contract, and quickstart are produced. Desktop and responsive visual validation, keyboard verification, and real implementation evidence are required. No ADR is needed because no durable architectural boundary changes (the MPA model and stack are preserved). | PASS |

No gate violations; Complexity Tracking is empty.

**Post-design re-evaluation**: The Phase 1 design keeps the same boundaries. The only additions are
a feature slice, a shared focus-helper extraction, an inline icon, two catalogue leaves, and a
token-based placement rule in the global stylesheet. All fifteen principles still pass.

## Project Structure

### Documentation (this feature)

```text
specs/013-scroll-to-top-button/
├── plan.md                                  # This file
├── research.md                              # Phase 0 decisions
├── data-model.md                            # Phase 1 derived state and transitions
├── quickstart.md                            # Phase 1 runnable validation guide
├── contracts/
│   └── scroll-to-top.contract.md            # UI, DOM, i18n, and placement contract
├── checklists/                              # Existing specification checklist
├── spec.md                                  # Feature specification
└── tasks.md                                 # Created later by /speckit.tasks
```

### Source Code (repository root)

```text
src/
├── app/
│   ├── App.tsx                              # Composes ScrollToTopButton once inside LocaleProvider
│   ├── App.test.tsx                         # Shared-composition and single-instance coverage
│   └── styles/global.css                    # .scroll-to-top fixed placement + safe-area insets
├── features/
│   └── scroll-to-top/
│       ├── index.ts                         # Public feature API
│       ├── model/
│       │   ├── scrollVisibility.ts          # External store: scrollY >= innerHeight, subscriptions
│       │   ├── scrollVisibility.test.ts     # Threshold, resize, history, bfcache, cleanup
│       │   ├── scrollToTop.ts               # Native scroll + reduced-motion selection
│       │   └── scrollToTop.test.ts          # Smooth vs reduced-motion behavior
│       └── ui/
│           ├── ScrollToTopButton.tsx        # Semantic button, hidden/inert state, focus transfer
│           └── ScrollToTopButton.test.tsx   # Visibility, a11y, focus, i18n, activation
├── shared/
│   ├── i18n/
│   │   ├── en.ts                            # common.scrollToTop: "Scroll to top"
│   │   ├── es.ts                            # common.scrollToTop: "Volver al inicio"
│   │   └── translation-inventory.test.ts    # Updated approved-key and fallback snapshots
│   ├── lib/
│   │   └── focusTarget.ts                   # Extracted focusElementById used by anchors and this feature
│   └── ui/
│       └── icons.tsx                        # ArrowUpIcon in the existing decorative icon set
├── features/site-navigation/model/useAnchorFocus.ts
│                                            # Imports the extracted helper; behavior unchanged
└── test/
    ├── accessibility.test.tsx               # Visible-state axe coverage on Home and product pages
    ├── scroll-to-top.contract.test.ts       # Shared placement, no page-level copies, token usage
    ├── styles.contract.test.ts              # Safe-area and token placement assertions
    └── target-size.contract.test.ts         # Adds the control to the 44 px contract list
```

**Structure Decision**: The repository is a single-root React/Vite application with FSD-lite layers.
The control is a user interaction, so it belongs in `features/scroll-to-top`; the only application
composition point that wraps every published page and supplies the locale is `src/app/App.tsx`.
Page components remain unaware of the control. The existing focus-target logic in
`useAnchorFocus.ts` is not feature-specific, so it is moved to `shared/lib/focusTarget.ts` and reused
without changing anchor behavior.

## Complexity Tracking

No constitution violations or justified exceptions were introduced.
