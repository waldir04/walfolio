# Implementation Validation: Home Page Refinement

**Feature**: `specs/006-home-page-refinement/`
**Date**: 2026-12-03
**Scope**: structural implementation of the approved 2026-12-03 refinements. Pending owner content
and assets are not approved, so the page remains not releasable.

## Pre-change baseline (T002)

Before the refinement source edits, `npm run lint`, `npm run format:check`, `npm run typecheck`,
`npm run test`, and `npm run build` all passed on the starting `feat/006-home-page-refinement`
state. No pre-existing failure was observed.

## Canonical checks

Run from the repository root after the refinements; real results:

| Command | Result |
| --- | --- |
| `npm run lint` | PASS (0 errors, 0 warnings) |
| `npm run format:check` | PASS (all matched files use Prettier style) |
| `npm run typecheck` | PASS |
| `npm run test` | PASS — 68 files, 455 tests, coverage above the 80% global thresholds |
| `npm run build` | PASS — production build emits `dist/` with no preview entry |

The suite includes behavior tests for the native dialog top bar, the hamburger/X trigger, flag-plus-
code options, the single-image Hero, independent experience disclosures with chevron controls and
token-driven motion, product detail actions, the four video enablement combinations, fail-closed
production rendering, contract tests, and `axe-core` checks with no unexpected violations.

## Responsive validation (T059)

Production home page (`http://localhost:5173/`) measured with headless Chrome against
`document.documentElement.scrollWidth` and `clientWidth`:

| Width | scrollWidth | clientWidth | Horizontal overflow |
| --- | --- | --- | --- |
| 375 px | 375 | 375 | None |
| 768 px | 768 | 768 | None |
| 1024 px | 1024 | 1024 | None |
| 1280 px | 1280 | 1280 | None |
| 1440 px | 1440 | 1440 | None |

- At 375, 768, and 1024 px the trigger computes to `display: flex`, the desktop navigation to
  `display: none`, exactly one language group renders, it precedes the trigger in document order,
  and exactly one Contact link renders in the header.
- At 1280 and 1440 px the trigger computes to `display: none`, the desktop navigation to
  `display: flex`, and exactly one Contact CTA remains in the header.
- The Hero renders exactly one visual asset (the personal portrait) at every width.
- At 375 px the two Hero actions stack vertically with equal width. At tablet widths they wrap
  naturally within the two-column composition; at 1280/1440 px they sit on one row. The desktop
  reference composition is preserved.

## Mobile header and overlay (T059)

Measured at 375 px with the production home page:

- the trigger is an icon button with `aria-expanded="true"` while open, `aria-controls` pointing at
  the dialog, a changing accessible name (`Open menu` → `Close menu`), and the same position in both
  states; it measures 44 × 44 px;
- the open top-bar X is drawn by cross-fading the dedicated close glyph (`opacity: 1`) over the
  hamburger glyph (`opacity: 0`), so the X stays centered on mobile browsers without line-transform
  origin differences;
- the outer header trigger is removed from the accessibility tree (`aria-hidden="true"`,
  `tabindex="-1"`) while the modal is open, so exactly one trigger and one language selector are
  exposed;
- the dialog is a native `<dialog>` with `open: true`, one exposed language group, four section
  destinations, and exactly one Contact action;
- the top bar contains the flag-plus-code selector immediately left of the X trigger; there is no
  duplicated brand and no bottom close control;
- the computed overlay navigation size is **18 px** (inside the required 17.6–19.2 px range);
- the dialog content region computes to `overflow-y: auto` while the top bar stays fixed, so short
  viewports scroll instead of clipping;
- the `<dialog>` and backdrop use `overscroll-behavior: contain`; root `html`/`body` overflow and
  position are not mutated.

Close by the X trigger, Escape, and destination selection, focus return when closing without
navigation, and cross-breakpoint close are covered by behavior tests. Native top-layer inertness and
focus containment are browser behavior, confirmed with the native modal and covered by the test-only
dialog shim contract.

## Flags (T060)

`UnitedStatesFlag.tsx` and `SpainFlag.tsx` were compared at the rendered selector size against the
recorded sources in `src/features/language-switcher/ui/flags/README.md`:

- US flag: 13 alternating stripes and a 50-star union in 9 alternating rows (6/5);
- Spain: civil red-yellow-red 1:2:1 bands with no coat of arms;
- each flag renders inside the 32 px × 16 px (`--space-6` × `--space-4`) slot with
  `preserveAspectRatio="xMidYMid meet"`, so the 1.9:1 and 1.5:1 native ratios are letterboxed rather
  than cropped or distorted; the measured slot is 32 × 16 px and the visible `EN`/`ES` code is 12 px;
- each flag is `aria-hidden` and accompanied by a visible `EN`/`ES` code, so imagery and color are
  never the only identifier;
- the recorded source URL and public-domain license match the artwork.

## Experience hierarchy

In Development Review Mode at 768 px:

- four employer cards, each with organization, role title, and dates;
- every level shows a downward chevron with `View details` when collapsed and an upward chevron with
  `Hide details` when expanded; no text-only `+`/`−` control remains;
- the disclosure control is borderless (measured `border-width: 0`), left-aligned with the summary
  content (measured summary text and control text both start at 74 px), and uses no horizontal
  padding;
- vertical padding is symmetric: the card measured 32 px above the summary and 32 px below the
  collapsed control;
- the chevron renders inside a 24 px pale-teal circle with a teal stroke and the control uses
  `cursor: pointer`, making the affordance read as clickable without a container outline;
- the collapsed card no longer reserves the expanded height: the first employer card measured
  227 px collapsed and 678 px expanded. The animated `0fr → 1fr` grid wrapper is retained, and the
  inner clipping box now uses `min-height: 0` so the animated panel can actually reach zero height;
- expanding the first employer exposed client engagements and an independently expandable
  achievement;
- client engagements stack with a measured row gap of 0 px, so no extra inter-item gap adds to the
  card's bottom edge;
- expanding one disclosure did not close another;
- the right column is the abstract composition with `aria-hidden="true"` and no photograph.

Approved fixtures in tests cover Globant with exactly five client engagements, four employers, and
achievements tied to one project. Production renders no employer cards while role/date facts are
pending, as required by the fail-closed contract.

## Wal Ecosystem

- Production renders exactly two product cards.
- Each card shows a visible `aria-disabled="true"` non-link action with no `href` and the localized
  “Coming soon” / “Próximamente” label.
- No external product-application link, dead link, third card, price, or roadmap claim.
- Review mode shows the neutral pending state marker; production shows none.

## Video matrix

Production hides the section because no language has approved assets and copy. Review mode at
1024 px renders two viable languages and the selector. Tests cover all four enablement combinations:

- general off → hidden;
- both language flags off → hidden;
- one language on → single version, no selector;
- both on → selector with only viable languages;
- enabled but unapproved language omitted; no viable language → whole section hidden.

## Deviations and limitations

- Production content is intentionally sparse: employer cards, capability cards, About body, contact
  actions, and the video section are omitted until the owner approves the pending records. This is
  the approved fail-closed behavior, not missing implementation.
- Screenshots use real headless Chrome output from the running implementation, never design
  references. Reduced-motion appearance was verified through the token and transition classes plus
  tests, not through a video capture.
- Development Review Mode uses placeholder employers, projects, and products; it is not production
  content and is not release evidence.
- Release remains blocked by the pending §7 content/assets, OI-15, and the deferred
  rendering/hosting decisions.

## Evidence

Captured from the running implementation with headless Chrome:

- `evidence/home-375.png`
- `evidence/home-768.png`
- `evidence/home-1024.png`
- `evidence/home-1280.png`
- `evidence/home-1440.png`
- `evidence/mobile-overlay-open-375.png`
- `evidence/experience-expanded-768.png`
- `evidence/experience-collapsed-768.png`
- `evidence/ecosystem-pending-action-1024.png`
- `evidence/video-two-language-1024.png`
