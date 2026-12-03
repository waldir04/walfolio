# Quickstart: Main Portfolio Landing Page

**Feature**: `002-portfolio-landing-page` | **Date**: 2026-11-28

A validation guide, not an implementation guide. It proves the page works end to end and records
which checks are automated and which are manual. Implementation details live in
[tasks.md](./tasks.md) and the code.

> **Bilingual URL amendment 2026-12-03 (D-017):** Checks below that expect an in-memory language
> switch with no URL change are superseded. Validate `/` and `/es/`, the language link, and
> self-canonical/reciprocal `hreflang` using the Spec 007 quickstart and plan. Do not run any check
> below that expects same-URL switching or the absence of `hreflang`.

## Prerequisites

- Node.js 26 LTS (owner decision D-001; `.nvmrc` value `26`).
- Repository dependencies installed from the committed lockfile.
- The design reference exports under `docs/design/references/airfolio/` (desktop-only evidence).
- Owner-approved content, assets, decisions, and base URL for release validation; until then the
  page is buildable but **not releasable**.
- No real network access is required by any test.

## Setup and commands

```bash
npm ci
npm run dev        # Vite dev server for manual validation
npm run lint
npm run format:check
npm run typecheck
npm run test       # Vitest + coverage + console/rejection guard
npm run build      # production build to dist/
```

Expected: the dev server renders the page; all five gates exit 0 with zero warnings; the test run
performs no network calls and reports no unexpected console output or unhandled rejections.

## Automated validation

| Check | Command / suite | Expected |
| --- | --- | --- |
| Section composition | `npm run test` (page suite) | 8 sections once each, in order; one `main`, one H1; header/footer landmarks; skip link first targeting `#main-content` |
| Headings | page suite | H1 only in Hero; section H2s; card H3s; no skipped level |
| Navigation | navigation suite | Five header links in FR-008 order; brand → `#top`; every fragment resolves; focus moves to the destination heading; same-hash and back/forward handled; modified clicks untouched |
| Mobile menu | disclosure suite | `aria-expanded` toggles; Escape closes and returns focus; destination selection closes; no hidden links remain focusable |
| Links | navigation suite | Every `href` comes from the registry; no `#`-only, dead, or speculative link; product links only with an approved destination |
| External links | navigation suite | `rel` present when opening a new context; new context announced; accessible names meaningful |
| i18n | i18n suite | All rendered strings resolve; the header switcher toggles EN/ES without a reload and updates `lang` plus the active locale's title/description/share; Spanish fixture falls back per key; no raw key/blank; no machine translation; no `hreflang` while `baseUrl` is `null`; dates via `Intl` for `en`/`es` |
| Metadata | document suite | One title and one approved description per active locale (approved localized copy or approved English fallback, never machine translation); description absent only while no approved description exists; zero canonical/`hreflang` while `baseUrl` is `null`; share tags only when approved; `lang` reflects the active locale |
| Accessibility | axe suite | Zero axe violations over the full page (contrast rule disabled in jsdom with the documented reason) |
| Target size | source contract suite | Control/standalone-link primitives consume the target token; prose links exempt |
| Styles contract | styles suite | New tokens present; no global overflow masking; no fixed heights; no raw colors/geometry |
| Content integrity | content suite | Counts/ranges valid; unique ids; approval references present for approved records; pending inventory complete |

Coverage must remain at or above the existing 80% global thresholds. Do not lower thresholds to
pass.

## Manual validation

Record the date, viewport, browser, and result for each item. Screenshots must come from the
running implementation, never from design references or mockups.

### 1. Widths and overflow

1. Open the page at 375, 768, 1024, 1280, and 1440 px (device toolbar or window resize).
2. At each width, scroll the whole page and check:
   - no horizontal scrollbar or sideways pan;
   - no clipped headings, cards, buttons, or footer text;
   - all eight sections present and ordered;
   - grids follow 3–4 → 2 → 1 capability columns, ≤3 columns for 5–6 groups without an orphan,
     two product columns becoming one, and stacked splits when the text measure cannot be held;
   - diagonal boundaries stay inside the page and cover no content or focus ring;
   - no fixed-height card clips long text.

Expected: every width passes with zero overflow/clipping. 1440 px is the verified reference;
tablet/mobile are the Proposed adaptations and must not be described as verified.

### 2. Keyboard and focus

1. Load the page and press Tab once: the skip link appears and targets the main content.
2. Continue tabbing: brand, five header links in order, contact CTA, language switcher, hero
   actions, cards/links, contact actions, footer links. Order is logical; every stop shows a
   visible, unclipped focus indicator.
3. Activate each header link: the page moves to the section and focus lands on that section heading.
4. Activate the same link twice: focus still lands correctly.
5. Use browser Back/Forward after fragment navigation: focus target remains consistent and content
   is reachable.
6. At 375/768 px, open the mobile menu with the keyboard: `aria-expanded` becomes true; Escape
   closes it and returns focus to the trigger; choosing a destination closes it and moves focus to
   the section heading; Tab cannot reach links while it is closed.
7. Confirm no keyboard trap and that Shift+Tab reverses in the same logical order.

### 3. Screen reader and semantics

1. Traverse by landmarks: banner, navigation, main, contentinfo; exactly one main.
2. Traverse by headings: one H1, then H2 per section, H3 card titles; no skipped levels.
3. Confirm decorative shapes/dividers and decorative images are ignored; meaningful images have
   appropriate alternative text.
4. Confirm status tags and menu state are announced as text/programmatic state, not color alone.

### 4. Reduced motion, text size, and zoom

1. Enable the OS reduced-motion preference. Confirm no non-essential motion plays and navigation
   still reaches every destination.
2. Increase browser text size to 200% (or zoom) at 375 px and 1440 px. Confirm no clipped content,
   hidden controls, or overlap.
3. Confirm no autoplay media, carousel, or decorative animation exists.

### 5. Target size (44 × 44)

For each category — header/nav links, brand, language switcher and its options, CTA, disclosure
trigger, standalone card actions, footer Explore/Connect, contact actions — inspect the activated
area in DevTools (box model including padding). Confirm at least 44 × 44 CSS px at every validated
width. Inline links inside running paragraphs are exempt. Record any failure; do not waive it.

### 6. Contrast

axe cannot compute contrast in jsdom. Manually inspect the documented token pairs, especially:
white on `color.teal-primary-accessible` (≈4.62:1), navy text on light/white surfaces, and white
text on navy. Confirm text-bearing primary buttons use the provisional accessible teal and that
`color.teal-primary` is not used behind white text. Record results; no formal conformance level may
be claimed.

### 7. Translation behavior

1. Run the i18n suite with the Spanish fixture: available keys render Spanish, missing keys fall
   back to English, structure is unchanged, and no raw key appears.
2. Use the header language switcher: English → Spanish and back, with the keyboard, at 375 and
   1440 px. Confirm it is always visible (not inside the collapsed menu), announces the active
   language, switches without a page reload or URL change, and updates `lang`.
3. Confirm no hardcoded copy exists in components and no invented Spanish appears; unavailable
   Spanish keys fall back to English.
4. Check long-string fixtures and long organization names wrap without clipping at all widths.

### 8. Metadata

1. Inspect the built page head: exactly one title and, once approved, exactly one description per
   active locale (approved localized copy or approved English fallback); `lang` reflects the active
   locale.
2. Switch to Spanish in the header and confirm `lang`, title, description, share metadata, and
   locale signals update with no URL change, no machine translation, and no `hreflang`.
3. Confirm **no** canonical and **no** `hreflang` while no approved base URL exists; no placeholder
   domain.
4. Confirm share tags are absent until approved copy/image exist.
5. Once OQ-15/OQ-23/OQ-24 are approved, re-run the metadata tests and inspect a share preview.
6. Record the DEF-01 rendering/indexability decision separately; do not treat the static head as
   indexability evidence.

### 9. Visual fidelity and evidence

1. Run the page at 1440 px and compare section order, band rhythm, diagonal boundaries, split/grid
   compositions, card language, typography hierarchy, and the navy contact/footer treatment with
   `docs/design/references/airfolio/01.jpg`–`06.jpg`.
2. Capture full-page screenshots at 1440, 1280, 1024, 768, and 375 px from the running page.
3. List every deviation with its cause (missing asset, accessibility correction, content gap,
   the owner-approved language switcher absent from the reference) and review it. Never present a
   mockup or the reference images as implemented evidence.
4. Confirm no Wal product branding replaces the Airfolio visual language and no invented section
   occupies omitted template space.

## Release-readiness gate

Do not release until all of the following are true and recorded:

- [ ] Remaining open owner decisions are closed as applicable (OQ-03, OQ-05, OQ-06, OQ-07 final
      sign-off, OQ-24); OQ-01, OQ-02, OQ-04, and OQ-08 are resolved. Full English/Spanish parity
      content (OD-01 / D-010) and OQ-09…OQ-23 content/assets are delivered.
- [ ] Zero pending content records and zero pending assets; zero placeholders; the language switcher
      works without a reload and shows no invented Spanish.
- [ ] Approved English and Spanish metadata exist for the switcher; metadata uses approved localized
      copy or the approved English fallback, never machine translation.
- [ ] Every link resolves to an approved destination; product links exist only for real pages.
- [ ] Canonical/alternates follow the base-URL rule; no placeholder domain.
- [ ] DEF-01 rendering decision resolved and indexability demonstrated.
- [ ] All five canonical gates pass with zero warnings.
- [ ] Manual keyboard, focus, screen reader, language switch, reduced motion, 200% text, target
      size, and contrast results recorded.
- [ ] Visual validation at 1440 px and the four responsive widths recorded, with deviations
      documented.
- [ ] No WCAG conformance level is claimed anywhere.

A green test suite alone does not satisfy this gate.
