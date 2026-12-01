# Validation Record: Main Portfolio Landing Page

**Feature**: `002-portfolio-landing-page` | **Branch**: `feat/002-portfolio-landing-page`
**Recorded**: 2026-11-30 | **Environment**: Node.js 26 LTS, Vitest + jsdom, local macOS runner

This record separates what was executed from what still requires a browser, assistive technology,
or owner-supplied content. A green automated suite is **not** release approval.

## Status summary

| Area | Status | Evidence |
| --- | --- | --- |
| Automated quality gates (lint, format, typecheck, test, build) | Passed | Exact results below |
| Automated accessibility (axe over the full page) | Passed (`color-contrast` disabled in jsdom) | `src/test/accessibility.test.tsx` |
| Manual widths / keyboard / screen reader / reduced motion / 200 % text | **Outstanding** — requires a real browser and AT; not executed in this environment | Procedure below |
| 44 × 44 measurements per element category | **Outstanding** — source contract passes, physical measurement not executed | `src/test/target-size.contract.test.ts` |
| Contrast verification of documented token pairs | **Outstanding** — manual inspection required | Procedure below |
| Visual evidence at 1440/1280/1024/768/375 px | **Not captured** — no browser capture was available; no reference image is used as evidence | `evidence/README.md` |
| Release gate | **NOT PASSED** — owner content, assets, full English/Spanish parity content, base URL, and DEF-01 remain open | Audit below |

## Automated gate results

| Gate | Command | Result |
| --- | --- | --- |
| Lint | `npm run lint` | Passed, zero warnings |
| Format | `npm run format:check` | Passed, all files match Prettier |
| Typecheck | `npm run typecheck` | Passed, no errors |
| Test | `npm run test` | 26 files / 155 tests passed; zero console output or unhandled rejections |
| Coverage | `npm run test` | Statements 96.54 %, Branches 86.52 %, Functions 97.54 %, Lines 97.08 % — above the existing 80 % thresholds |
| Build | `npm run build` | Passed; static output written to `dist/` |

These figures reflect the implementation in this working tree on 2026-11-30 and must be re-run
after any content, token, or dependency change.

## Automated coverage of the contracts

- **Structure**: eight sections once each, in order; one `main`/`banner`/`contentinfo`; one H1; the
  skip link is the first focusable element and targets `#main-content`; all five fragment targets
  exist; no form, commerce, or extra section.
- **Navigation**: five header destinations in FR-008 order; brand `#top`; every rendered `href` is a
  registry destination (plus the structural skip target); no `#`-only or dead link; focus transfers
  to the destination heading; same-hash and hash-change handled; modified clicks ignored.
- **Disclosure**: trigger name, `aria-expanded`, `aria-controls`; closed list removed from layout and
  tab order; Escape close with focus return; close-on-selection; desktop trigger hidden.
- **Content honesty**: capability/role/product counts, uniqueness, approval references, representable
  dates, pending inventory, and the `releaseReady` aggregate; pending content renders only through
  `PendingContent`/`AssetSlot` markers.
- **i18n and metadata**: English fallback per key, no raw keys or blanks, `Intl` date ranges for
  `en`/`es`, in-memory switcher updates `lang` without a URL change, and no canonical/`hreflang`
  while `baseUrl` is `null`; the approved-base-URL fixture emits one canonical and matching
  alternates without shipping a placeholder domain.
- **Style and target contracts**: new tokens present; `color.teal-primary` unchanged; accessible teal
  consumed only by the primary button variant; no global overflow masking, fixed card heights,
  sticky header, raw hex/rgba, or arbitrary utility values; no WCAG conformance claim.

## Manual validation (outstanding — run before release)

Record the date, viewport, browser, and result for each item. Nothing here may be marked passed
without an actual browser/AT run.

### Widths and overflow — 375 / 768 / 1024 / 1280 / 1440 px

- No horizontal scrollbar, sideways pan, clipped heading/card/button/footer text.
- All eight sections present and ordered; capability grid 3–4 → 2 → 1, 5–6 in ≤3 columns without an
  orphan; products two → one; splits stack when the text measure cannot hold.
- Diagonal boundaries stay inside the page and cover no content or focus ring.
- 1440 px is the verified reference; tablet/mobile are Proposed adaptations, not verified.

### Keyboard and focus

- Tab once: skip link appears and targets main content.
- Order: brand, five header links (About, Skills, Experience, Ecosystem, Contact), Contact CTA,
  language switcher, hero actions, cards, contact actions, footer links.
- Each header link lands on its section with focus on the heading; same link twice still lands.
- Back/Forward after fragment navigation keeps the target reachable.
- At 375/768 px the disclosure opens by keyboard, Escape returns focus, selection closes; no trap.

### Screen reader and semantics

- One banner, one navigation landmark for primary navigation, one main, one contentinfo.
- Headings: one H1 in the Hero, H2 per section, H3 per card; no skipped level.
- Decorative dividers/shapes and decorative images ignored; meaningful images have alt text.
- Status tags and menu state announced as text/programmatic state, not color alone.

### Reduced motion, 200 % text, zoom

- Reduced-motion preference plays no non-essential motion; navigation still reaches every
  destination.
- 200 % text at 375 px and 1440 px: no clipped content, hidden controls, or overlap.
- No autoplay media, carousel, or decorative animation.

### Target size (44 × 44)

Measure the activated box (including padding) in DevTools for: header/nav links, brand, language
switcher and options, CTA, disclosure trigger, card actions, footer Explore/Connect, contact actions.
Inline prose links are exempt. Record any failure; do not waive it.

### Contrast

Manually inspect: white on `color.teal-primary-accessible` (≈4.62:1), navy text on light/white
surfaces, white text on navy. Confirm text-bearing primary buttons use the accessible teal and that
`color.teal-primary` is not behind white text. No conformance level is claimed.

### Identity and header occlusion (SC-010, FR-018)

- Waldir's role and a contact action are identifiable from the opening screen without scrolling past
  the Hero.
- The non-sticky header does not obscure the Hero or any anchored destination.

## Visual evidence

No screenshots were captured in this environment, and no design reference image is used as
evidence. `evidence/README.md` lists the required captures. This absence is recorded as an
outstanding release requirement, not a pass.

Known implementation deviations to review against the reference:

- Pending content and assets render as clearly marked development markers (owner content/assets
  outstanding).
- The header language switcher is an owner-approved addition not present in the Airfolio reference.
- The text wordmark is used until the logo asset (OQ-17) is approved.
- Only governed Airfolio tokens are used; no Walday/Walplay branding or colors replace the identity.

## Release-readiness audit (against `quickstart.md`)

| Condition | Status |
| --- | --- |
| Open owner decisions closed as applicable (OQ-03, OQ-05, OQ-06, OQ-07, OQ-24) | **Open** |
| Zero pending content records and assets; full English/Spanish parity (OD-01 / D-010) | **Open** — all records/assets pending; Spanish resource still incomplete |
| Approved English and Spanish metadata for the switcher | **Open** (OQ-15/OQ-23) |
| Every link resolves to an approved destination; product links only for real pages | **PASS** for the current registry; contact/product destinations remain approval-gated |
| Canonical/alternates follow the base-URL rule; no placeholder domain | **PASS** — `baseUrl: null`, no canonical/hreflang |
| DEF-01 rendering decision resolved and indexability demonstrated | **Open** |
| All five canonical gates pass with zero warnings | **PASS** (2026-11-30) |
| Manual keyboard, focus, screen reader, language switch, reduced motion, 200 % text, target size, contrast recorded | **Outstanding** |
| Visual validation at 1440 px and four responsive widths recorded | **Outstanding** |
| Lighthouse or equivalent performance measurement | **Blocked by hosting selection (DEF-03); not run** |
| No WCAG conformance level claimed | **PASS** |

**Conclusion: the page is not releasable.** The structure, interaction behavior, token governance,
i18n plumbing, and metadata guard are implemented and automatically verified; release remains
blocked by the owner items and the manual/visual evidence above.
