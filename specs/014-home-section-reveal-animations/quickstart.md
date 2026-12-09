# Quickstart Validation: Home Section Reveal Animations

**Feature**: `014-home-section-reveal-animations` | **Date**: 2026-12-09

This guide proves the feature end to end. It describes how to run the canonical checks and how to
perform the manual browser validation that jsdom cannot cover. It does not contain implementation
code; see [contracts/home-section-reveal.contract.md](./contracts/home-section-reveal.contract.md)
for the observable contract and [data-model.md](./data-model.md) for the reveal decision and state
machine.

## 1. Prerequisites

- Node.js 26 LTS (`.nvmrc`), npm, and installed repository dependencies.
- A modern browser with `IntersectionObserver` and `matchMedia` support.
- A mobile emulator or real device for the 375 px and touch checks.
- Access to the development server, normally `npm run dev`.
- A baseline production build captured before the feature for bundle comparison (see §6).

## 2. Automated validation

From the repository root:

```bash
npm run lint
npm run format:check
npm run typecheck
npm test
npm run build
```

Expected outcomes:

| Command | Expected result |
| --- | --- |
| `npm run lint` | No errors and no warnings. |
| `npm run format:check` | No formatting differences. |
| `npm run typecheck` | No type errors under the strict project configuration. |
| `npm test` | All Vitest suites pass, coverage thresholds hold, no unexpected console output or unhandled rejections. |
| `npm run build` | Vite build, prerender, and dist checks pass. Prerendered Home documents contain all sections with no hidden reveal state. |

## 3. Targeted automated scenarios

Run the focused suites while implementing (names may be finalized during `/speckit.tasks`):

```bash
npx vitest run src/features/home-section-reveal
npx vitest run src/pages/home/ui/HomePage.test.tsx
npx vitest run src/test/home-section-reveal.contract.test.tsx
npx vitest run src/test/accessibility.test.tsx
npx vitest run src/test/prerender.contract.test.ts
```

Coverage expected from these suites:

1. **Decision model**: reduced motion, hash target, initial-viewport section, below-fold section,
   above-fold section on a hash load, and sections inside the post-destination viewport window.
2. **Boundary behavior**: client arming, reveal on `triggerIntersection(true)`, once-only, no replay
   on a second intersection, instant hash reveal, reduced-motion bypass, and preference change while
   pending.
3. **Composition**: one boundary for each eligible seeded section, no boundary for Hero or Footer,
   conditional Video/Life boundary presence, and identical behavior in English and Spanish.
4. **SSR**: rendered Home HTML has no `opacity:0`/`translateY(24px)` on reveal boundaries.
5. **Observer cleanup**: after all sections reveal, observed targets are 0; no scroll, resize, or
   orientation listeners are registered by the feature; no timers are used.
6. **Dependency boundary**: Motion is imported only by the reveal feature; product, not-found,
   site-chrome, gallery, lightbox, navigation, and `SectionShell` modules are clean.
7. **Accessibility**: axe reports no new critical/serious violations in the default and
   reduced-motion states.

## 4. Manual browser validation

Start the app with `npm run dev` and use the Home route (`/`) and the Spanish route (`/es/`).

### 4.1 Scroll reveal (English and Spanish)

At 1440, 1280, 1024, 768, and 375 px:

1. Load Home at the top.
2. Scroll to Skills, About, Experience, Ecosystem, Video Introductions (when published), Life Outside
   Code (when published), and Contact.
3. Confirm each eligible section starts slightly below and transparent, then reaches full opacity and
   its normal position in about 500 ms, without moving surrounding content.
4. Confirm Hero and Footer do not animate.
5. Scroll away from revealed sections and back; confirm no replay.
6. Confirm layout, order, surfaces, diagonal boundaries, spacing, and content are unchanged from the
   approved design.

### 4.2 Reduced motion

1. Enable the OS/browser reduced-motion setting.
2. Load Home and scroll through every section; confirm content is immediately visible, with no
   vertical movement and no entrance transition.
3. While a reveal is pending (or after a reload), toggle the preference; confirm any pending section
   resolves immediately and nothing remains transparent or offset.

### 4.3 No JavaScript and hydration failure

1. Disable JavaScript and load Home; confirm all sections are visible and readable.
2. Optionally block hydration (or simulate a hydration failure in a local build); confirm the
   prerendered content remains visible.

### 4.4 Anchor, hash, and history

1. Click each Home navigation link (`#about`, `#skills`, `#experience`, `#ecosystem`, contact).
   Confirm the destination is visible immediately, focus moves as before, and navigation is not
   delayed.
2. From a product detail page, follow a `/#section` link; confirm the Home document loads and the
   destination is visible immediately.
3. Load and refresh each hash URL directly; confirm the destination and its neighbours are visible.
4. Click an in-page link to a section that has not yet been revealed; confirm it becomes visible
   immediately, without waiting for a scroll/observer event.
5. Use browser back and forward; confirm revealed sections stay visible and history behavior is
   unchanged.

### 4.5 Locale change

1. Reveal several sections in English.
2. Switch to Spanish in place and back.
3. Confirm sections stay visible, keep position, preserve the hash, and do not replay.

### 4.6 Keyboard and assistive technology

1. Tab through the page; confirm focus order, visible focus, links, and controls are unchanged.
2. Navigate sections with a screen reader; confirm headings, landmarks, and reading order are
   unchanged and content is announced before, during, and after reveal.

## 5. Visual validation evidence

- Capture real screenshots or a short recording of the running implementation at the supported
  widths for both locales.
- Show: initial Home, a section mid-reveal, the final revealed page, reduced-motion immediate
  visibility, and a direct hash destination.
- Do not use design references or mockups as implementation evidence.
- Record any width that could not be checked and why.

## 6. Bundle-impact measurement

Record the production Home entry cost before and after the feature; do not invent a budget.

1. Capture a baseline from the branch point without the feature:

   ```bash
   npm run build
   # Record the Home entry chunk size and gzip size from the build output.
   ```

2. Build the feature branch and record the same measurements:

   ```bash
   npm run build
   ```

3. Report the Home entry delta and note whether any shared or product chunk changed. The product
   entries should be unchanged because Motion is confined to the Home reveal feature.
4. Record the measured values in the implementation PR and in this quickstart's validation notes.
5. If the Home delta is unacceptable, evaluate a Motion code-split first, then the documented native
   CSS + `IntersectionObserver` fallback from the specification (§2.4, §8).

## 7. Acceptance checklist

- [ ] All canonical checks pass with zero unexpected warnings and no unhandled rejections.
- [ ] Every eligible section reveals once; Hero and Footer do not.
- [ ] No replay after scroll return, locale change, or history traversal.
- [ ] No hidden content in SSR, no-JavaScript, reduced motion, direct hash, refresh, or cross-page
      arrival.
- [ ] Final geometry matches the non-animated layout at all supported widths.
- [ ] No observer remains attached after reveal; no manual scroll listeners; no timers.
- [ ] Axe shows no new critical/serious violations in default and reduced-motion states.
- [ ] Real visual evidence captured for desktop and responsive widths in both locales.
- [ ] Production Home gzip delta measured and reported.

## 8. Implementation validation record (2026-12-09)

Recorded on the implementation branch. Only results that actually ran are listed; no browser
end-to-end framework was added.

### 8.1 Automated gates

| Command | Result |
| --- | --- |
| `npm run lint` | Passed, zero errors and zero warnings. |
| `npm run format:check` | Passed, all files formatted. |
| `npm run typecheck` | Passed under the strict project configuration. |
| `npm test` | Passed: 104 files, 828 tests, coverage 95.75% statements / 89.44% branches / 96.88% functions / 95.96% lines. |
| `npm run build` | Passed: Vite build, 8 prerendered documents, and `check-dist` passed. Prerendered Home boundaries emit `data-reveal-state="idle"` with `opacity:1;transform:none`. |

### 8.2 Headless browser validation

Executed against the production build served by `vite preview`, using headless Chrome over the
Chrome DevTools Protocol at `1280×720` unless stated. This is an automated browser run, not a
human visual review.

- **Scroll reveal**: at load all six rendered boundaries were `armed` (`opacity 0`). Scrolling
  Contact into view produced `visible`, `opacity 1`, `transform none`, and its height stayed 268 px.
  Scrolling away and back kept it `visible` (no replay).
- **Direct hash and refresh**: loading and re-loading `/#experience` left Experience `visible` with
  `opacity 1`, while the other sections stayed `armed`.
- **In-page hash change**: clicking the header Contact link changed the hash to `#contact`, rendered
  Contact `visible` without an observer callback, and focused `contact-heading` (existing
  `useAnchorFocus` ownership).
- **Back/forward**: after the in-page navigation, browser back and forward preserved the revealed
  sections and never re-armed them.
- **Cross-page arrival**: from `/products/walday`, following the footer `/#skills` link loaded Home
  with Skills `visible` and `opacity 1`. Initial sheet load does not steal focus (existing behavior).
- **Reduced motion**: with `prefers-reduced-motion: reduce`, all boundaries were `visible` with
  `opacity 1`. Changing the preference from `no-preference` to `reduce` after load completed every
  armed boundary immediately.
- **No JavaScript**: with `*/assets/*.js` blocked, all six boundaries stayed `idle` with `opacity 1`
  and the Contact heading was present.
- **Print**: print media computed `opacity 1` and `transform none` for every boundary.
- **Widths**: at 375, 768, 1024, 1280, and 1440 px the page rendered the same six boundaries in the
  same order, excluded Hero and Footer, and had no horizontal overflow.
- **Locales**: `/es/` rendered the same six boundaries, armed on load, with Spanish content.
  In-place English/Spanish switching is covered by the jsdom `HomePage.reveal-locale` tests because
  the production switcher is a real link to the paired URL.
- **Visual captures**: reviewed temporary 1440 px English and 375 px Spanish screenshots of the
  running build; both showed the expected header, Hero, and layout. Mid-animation easing was not
  captured as a still image; initial and final states were measured programmatically.

### 8.3 Produced bundle measurement

Baseline captured on the branch before the reveal feature was imported (Motion installed but unused),
then rebuilt with the feature. Values are from the `vite build` gzip report.

| Chunk | Baseline | With feature | Delta (gzip) |
| --- | --- | --- | --- |
| `global` shared chunk | 361.71 kB / 109.13 kB gzip | 460.70 kB / 146.47 kB gzip | +37.34 kB gzip |
| `main` Home entry | 0.34 kB / 0.26 kB gzip | 0.40 kB / 0.30 kB gzip | +0.04 kB gzip |
| `product` chunk | 58.26 kB / 12.29 kB gzip | 58.35 kB / 12.34 kB gzip | +0.05 kB gzip |
| `global` CSS | 28.04 kB / 6.49 kB gzip | 28.23 kB / 6.53 kB gzip | +0.04 kB gzip |

Additional Motion async chunks (`measure`, `drag-measure`, `layout-fetched`, and a shared rolldown
runtime) total roughly 18.5 kB gzip but are not on the initial Home route.

Result: the feature adds about **+37.4 kB gzip** to the Home entry. The `product` chunk itself is
effectively unchanged, but the shared `global` chunk grew because `App` statically imports
`HomePage`; every page that loads the shared chunk therefore pays the Motion cost. Motion remains
source-confined to `src/features/home-section-reveal/`. No bundle budget is approved, so the
deviation is reported rather than treated as a pass. The first mitigation to evaluate is isolating
Motion from the shared chunk (for example, removing the static `App` → `HomePage` default import so
Home entries own the dependency); it was not implemented because it is outside this feature's
approved scope.

