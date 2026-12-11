# Implementation Plan: Bilingual Video Introductions

**Branch**: `feat/004-bilingual-video-introductions` | **Date**: 2026-11-30 | **Spec**:
[spec.md](./spec.md)

**Input**: Feature specification from `specs/004-bilingual-video-introductions/spec.md`

## Summary

Add one conditional landing-page section after Wal Ecosystem and before Contact (D-004) that lets a
visitor choose between an English and a Spanish introduction and play it with a native, keyboard
operable media player. The section is built from the existing Spec 002 landing page: the same
`SectionShell`/`SectionHeader`/`Container` composition, the same semantic tokens, the same in-memory
locale and English-fallback catalogue, and the same approval-gated content model.

The implementation uses **no new dependency and no custom player**. Two owner-supplied MP4 files
(H.264/AAC, ADR 0003) and two owner-supplied posters (D-006) are self-hosted from `public/`. A
`<video controls preload="none">` element uses the platform's native media controls; an
`IntersectionObserver`-gated `poster` attribute prevents the below-the-fold poster from being
fetched on first load. Native controls provide play/pause and seek; volume/mute is
platform-dependent and is recorded where a target browser delegates volume to hardware. The
language choice is in-memory only, initialized once from the active site locale, never persisted,
and never overridden by a later site-language change. Each version is an
independent media element instance keyed by language and retry attempt, so switching language always
starts the other version paused at its beginning and reselecting the active language is a no-op.

Publication remains **blocked** by the missing videos, posters, and approved copy. The production
asset record and copy record stay `pending`, so `HomePage` renders no section at all — not a
placeholder, fake player, or "coming soon" band. Component tests and contract tests use clearly
marked fixtures under `src/test/`; those fixtures are never imported by production modules and never
reach `dist/`.

**Implementation status: READY TO BUILD THE GATED SECTION — NOT PUBLISHABLE.** Structure,
interaction, accessibility, lazy loading, error recovery, publication resolver, and validation
checks can be implemented and tested against pending records. Release requires the assets in
§2.4 of the spec, approved English/Spanish copy, and visual + manual accessibility evidence. The
Product Overview/design-document amendments for D-003–D-005 are drafted in the working tree;
committing and approving them through the documented process remain release items, and this feature
does not edit those governing documents as a side effect.

## Technical Context

**Language/Version**: TypeScript 5.x with the existing `strict` configuration; React 19; Node.js 26
LTS (D-001, `.nvmrc` `26`).

**Primary Dependencies**: Existing dependencies only — runtime `react` and `react-dom`; existing
dev tooling (`vite`, `tailwindcss` v4, `vitest`, `@testing-library/react`, `axe-core`, ESLint,
Prettier). **No dependency is added.** The player is the native HTML `<video>` element; media
laziness uses the platform `IntersectionObserver` API. No external player, embed, analytics, or
media service is introduced.

**Storage**: N/A. Media and posters are version-controlled static assets under `public/media/`.
Language choice, retry state, and error state live only in component memory for the current page
view. Nothing is written to `localStorage`, `sessionStorage`, cookies, or a URL.

**Testing**: Vitest + React Testing Library + jsdom; `axe-core` over the composed section and the
complete page (color contrast remains a manual check); `IntersectionObserver` is stubbed in tests;
synthetic `error` events simulate media failures (no network). Existing 80% global coverage
thresholds and the console/rejection guard remain unchanged.

**Target Platform**: Static browser application built to `dist/`. Validation widths: 375, 768, 1024,
1280, and 1440 px. 1440 px is the verified landing-page width; the video section itself has no
Airfolio reference and is Proposed (D-005).

**Project Type**: Single frontend application at the repository root. No `frontend/`, `backend/`,
API, CMS, or authentication.

**Performance Goals**: No numeric budget is approved. First load with no interaction downloads zero
video and zero caption bytes; only the poster may be requested, and only when the section approaches
the viewport. Video elements declare integer `width`/`height` and reserve aspect ratio to avoid
layout shift. Media is measured and reported, not assigned an invented budget.

**Constraints**:

- No autoplay, background video, loop, muted autoplay, or motion that ignores reduced motion.
- No caption track, caption control, transcript, or caption claim in the MVP (D-003). The section
  shows a localized limitation notice and makes no WCAG conformance claim.
- No download control or link; browser-level saving is outside the section's control.
- No new runtime or development dependency; no router, i18n library, SSG, or hosting decision.
- No section navigation entry (D-004); the header remains five items.
- Only existing semantic tokens; no new token, color, gradient, or decorative video motif.
- Media is one MP4 per language with no fallback source (ADR 0003); errors are handled honestly.
- Publication is gated by approved assets and copy; pending records render nothing.
- The section must not assume equal duration, synchronized progress, or a shared timeline.

**Scale/Scope**: One conditional section; two language versions; two posters; one language control;
one native player; one limitation notice; one error state per version. Roughly two feature model
modules, one state hook, two presentational components, one page section, and focused tests.

## Constitution Check

*GATE: evaluated before Phase 0 research and re-evaluated after Phase 1 design.*

| Principle | Gate | Status |
| --- | --- | --- |
| I. Clean Code, Simplicity, and Maintainability | Simplest mechanism; responsibilities separated; no speculative abstraction | **PASS** — native video, one state hook, one resolver, no player library or custom control layer |
| II. Strict TypeScript and Type Safety | Strict flags; no `any`; no unjustified assertions | **PASS** — discriminated approval records, typed locale map, `unknown` free; no assertions planned |
| III. Design Fidelity and Token Governance | Semantic tokens; no arbitrary values; Proposed patterns labeled | **PASS** — reuses `SectionShell`, `radius.media`, `shadow.small`, `color.surface-subtle`, `layout.target-min`; layout is Proposed (D-005), no token change |
| IV. FSD-Lite Architecture and Module Boundaries | `app`/`pages`/`features`/`shared`; downward imports | **PASS** — interaction and media model in `features/video-introductions`; section composition in `pages/home`; shared primitives unchanged |
| V. Component Design and Function Syntax | Small components; explicit props; logic extracted | **PASS** — presentational language control and player; state in a feature hook; page section composes |
| VI. Accessibility as a Requirement | Keyboard, focus, names, no color-only, reduced motion, no conformance claim | **PASS** — native controls, group label, pressed state plus visible marker, described-by notice, focus retained on language buttons; manual verification planned; no claim |
| VII. Internationalization Readiness | Externalized text; full EN/ES parity; no library | **PASS with pending copy** — `video.*` keys are added only with owner-approved English and Spanish copy (D-010); pending copy record means the section is omitted, not filled with invented text |
| VIII. Testing, Zero-Warning, and Coverage | Vitest/RTL, behavior tests, a11y, console guard | **PASS** — resolver, state, player, error, omission, order, and axe suites; fixtures only in tests |
| IX. Performance and Media Efficiency | Lazy media, dimensions, minimal dependencies | **PASS** — `preload="none"`, gated poster, explicit dimensions, no autoplay, no dependency |
| X. SEO, Metadata, and Semantic Structure | Heading hierarchy; no false claims | **PASS** — one H2 inside `main`; omission removes heading and anchor; no metadata change |
| XI. Honest Content and Product-Status Accuracy | No invented assets or claims; placeholders marked | **PASS with release blocker** — pending records and omission; no placeholder section; assets/copy remain owner-gated |
| XII. Static Architecture, Privacy, and Security | Static only; no analytics; first-party media | **PASS** — files under `public/`, no third-party request, no backend, no secrets |
| XIII. Technology Stack and Dependency Governance | Approved stack; new dependency justified | **PASS** — zero additions; native platform APIs only |
| XIV. Automated Quality Gates and Git Workflow | Canonical scripts; no bypass | **PASS** — no script or workflow change; existing gates apply |
| XV. Documentation, Decision Records, and Visual Validation | ADR/decision records; real evidence; deviations documented | **PASS with pending evidence** — D-003–D-006 and ADR 0003 already record the decisions; Proposed screenshots at five widths are release evidence, not a new reference |

**Gate result**: no constitutional violations; Complexity Tracking is empty. The release blockers
(videos, posters, approved copy, manual accessibility and visual evidence, hosting MIME
configuration) block **publication**, not the construction and testing of the gated section.

**Post-design re-check**: the Phase 1 design introduces no new dependency, token, route, request, or
storage. The only architecture addition is the `features/video-introductions` slice and one
conditional page section, both within FSD-Lite. All gates remain PASS with the same external
release blockers.

## Project Structure

### Documentation (this feature)

```text
specs/004-bilingual-video-introductions/
├── plan.md              # This file
├── research.md          # Phase 0 decisions and rejected alternatives
├── data-model.md        # Asset record, copy record, resolver, availability states
├── quickstart.md        # Runnable and manual validation guide
├── contracts/
│   ├── video-section-ui.md
│   ├── asset-record.md
│   └── i18n-copy.md
├── checklists/
│   └── requirements.md
├── release-evidence.md  # Created during release validation
├── spec.md
└── tasks.md             # Created by /speckit.tasks, not here
```

### Source Code (repository root)

```text
public/
└── media/
    └── introductions/                 # Owner-supplied only; empty until delivery
        ├── introduction-en.mp4        # H.264/AAC (ADR 0003)
        ├── introduction-en.jpg        # text-free, aspect-matched poster
        ├── introduction-es.mp4
        └── introduction-es.jpg

src/
├── features/
│   └── video-introductions/
│       ├── index.ts                   # Public slice API
│       ├── model/
│       │   ├── introVideos.ts         # Asset record types, pending record, resolver
│       │   ├── introVideos.test.ts    # Gate, pair, file/dimension/rights checks
│       │   ├── sectionContent.ts      # Pending/approved copy record + view resolver
│       │   ├── sectionContent.test.ts
│       │   ├── useVideoIntroductions.ts
│       │   └── useVideoIntroductions.test.tsx
│       └── ui/
│           ├── VideoLanguageControl.tsx
│           ├── VideoLanguageControl.test.tsx
│           ├── VideoPlayer.tsx
│           ├── VideoPlayer.test.tsx
│           ├── useNearViewport.ts     # IntersectionObserver poster gate
│           └── useNearViewport.test.tsx
├── pages/
│   └── home/
│       ├── model/
│       │   ├── sections.ts            # Add conditional `video` region; no nav entry
│       │   ├── sections.test.ts
│       │   ├── content.ts             # Release readiness expects nine sections
│       │   └── content.test.ts
│       └── ui/
│           ├── HomePage.tsx           # Conditional insertion between ecosystem and contact
│           ├── HomePage.test.tsx
│           ├── HomePage.video.test.tsx
│           └── sections/
│               ├── VideoIntroductionsSection.tsx
│               └── VideoIntroductionsSection.test.tsx
├── shared/
│   └── i18n/
│       └── en.ts                      # `video.*` keys added only with approved copy
└── test/
    ├── intersectionObserver.ts         # Shared IntersectionObserver test double
    ├── fixtures/
    │   └── videoIntroductions.ts      # Approved test record + copy fixture
    ├── accessibility.test.tsx         # Extend with the composed section
    ├── target-size.contract.test.ts   # Include language and error-recovery controls
    └── styles.contract.test.ts        # Include the new components in raw-value checks
```

**Structure Decision**: The single frontend application at the repository root is retained. The
media interaction, asset record, copy record, and resolution logic live in a new
`features/video-introductions` slice because they are one coherent use case with its own state and
publication rules. The page section lives in `pages/home` because pages compose features into the
landing-page band rhythm. Shared primitives are reused, not copied. No `entities` or `widgets` layer
is introduced: there is no second consumer and no repeated composition.

The production asset/copy records remain `pending`. `HomePage` resolves them and renders the section
only when both language versions and both posters are approved and the copy is approved; otherwise
the section is absent. `pageSections` gains a conditional `video` region between `ecosystem` and
`contact` for the owner-confirmed order (D-004), with its `order` union widened to 9 and its
`headingKey` allowed to be `null` until approved copy exists; it is excluded from
`contentSectionIds` and `headerNavSectionIds`: it has no navigation entry and no fragment link, so
omission cannot leave a broken anchor.

### Key implementation notes

- `VideoIntroductionsSection` renders, in order: `SectionHeader` (H2), optional supporting copy, the
  language group, a visible version label associated with the player, the player/error area, and the
  limitation notice. It uses `SectionShell id="video"`, `surface="light"`, `topBoundary="straight"`,
  which places a light band between the white Ecosystem band and the diagonal navy Contact band
  without introducing a new visual identity.
- `useVideoIntroductions({ initialLanguage })` owns `language`, per-language error flags, and a
  retry counter. It initializes from the site locale once; `selectLanguage` is a no-op when the
  language is unchanged, and a change remounts the media element at its beginning, paused.
- `VideoPlayer` renders `<video controls preload="none" width={...} height={...}
  poster={nearViewport ? poster.src : undefined} src={video.src} aria-label={playerName}>` inside an
  aspect-ratio frame. Production passes `captionTrack={null}`, so no `<track>` or caption control is
  rendered in the MVP; an optional typed track slot is exercised only by the future-path fixture
  test (SC-015), which proves a track can be attached without changing the frame or replacing the
  player. On `error` it renders an alert panel with
  a retry action and a control to switch to the other version instead of the player. A poster failure
  is never replaced by another image: the frame's neutral token background remains and the visible
  version label stays associated with it.
- `useNearViewport` observes the frame with a small `rootMargin`; until it intersects, no `poster`
  attribute is set, so the browser cannot fetch it. If `IntersectionObserver` is unavailable, the
  hook fails open (poster allowed) because the media file still uses `preload="none"`; this fallback
  is documented, not silent.
- The asset record stores the media source, poster source, integer poster dimensions, aspect ratio,
  video and poster approval states, and the D-006 rights note. A contract test checks that every
  `approved` record points to an existing non-empty file, has an approved poster, and declares
  positive integer poster dimensions and an aspect ratio; a `pending` or unapproved record never
  resolves to a published section.
- Test fixtures under `src/test/fixtures/` supply approved fake records and copy. Production
  modules must not import them; the copy contract test is extended accordingly.

## Complexity Tracking

No constitutional violations. No entry is required.

## Risks and Mitigations

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Native control accessibility varies by browser, including volume availability and target size | Keyboard/screen-reader or target-size gaps | Verify in target browsers; authored controls meet the 44 × 44 px baseline; record platform volume/target behavior; any native gap is a release defect requiring an owner-approved decision, not a custom-player shortcut |
| Native media lazy-loading semantics are not relied upon | Poster fetched early | `IntersectionObserver` gates the `poster` attribute; `preload="none"` protects media bytes |
| Public asset paths break under a subpath deployment | Broken media after hosting selection | Build sources from `import.meta.env.BASE_URL`; hosting/MIME remains DEF-03 release work |
| Missing MP4/MIME configuration on the host | Player error | Runtime error state + retry; verify `video/mp4` at hosting selection |
| Copy approval lag | Section cannot publish | Pending copy record; no invented labels; fixture tests keep implementation ready |
| Large owner files | Slow media start | Measure; no invented budget; owner encodes; efficient format fixed by ADR 0003 |
| Two versions differ in duration/aspect | Misleading shared timeline | Independent element instances; no shared progress; per-version poster dimensions |
| Browser exposes a caption control without a track | Apparent caption claim | Production renders no `<track>` (`captionTrack={null}`); manual verification; if a target browser shows an active caption affordance without a track, treat as a release defect and raise a decision |
| Fixtures leak into production | Dishonest content | Fixtures live in `src/test/`; resolver requires production approval; contract test guards imports |

## Phase 0 Output

See `research.md`: native player, lazy-loading strategy, language/error state, publication gate,
copy/i18n, placement, accessibility, and testing decisions with rejected alternatives.

## Phase 1 Output

See `data-model.md`, `contracts/video-section-ui.md`, `contracts/asset-record.md`,
`contracts/i18n-copy.md`, and `quickstart.md`.
