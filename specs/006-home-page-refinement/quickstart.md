# Quickstart Validation: Home Page Refinement

**Feature**: `specs/006-home-page-refinement/spec.md`
**Use**: runnable and manual scenarios that prove the refined behavior end-to-end.

This guide validates the structural refinements. It does not imply that pending owner content is
approved or that the page is release-ready.

## Prerequisites

- Repository root: `/Users/waldir/Sites/walfolio`
- Node.js 26 LTS (`cat .nvmrc` → `26`)
- Existing dependencies installed with `npm install`
- Approved test fixtures under `src/test/` for content-dependent behavior
- Development Review Mode entry for placeholder inspection
- No new dependency or environment variable is required

## Canonical Checks

Run from the repository root:

```sh
npm run lint
npm run format:check
npm run typecheck
npm run test
npm run build
```

Expected:

- All five commands pass.
- No unexpected `console.warn`, `console.error`, or unhandled rejection.
- Coverage remains at or above the existing 80% global thresholds.
- The production build contains no preview entry assets or review-only placeholders.

## Manual Run

```sh
npm run dev
```

Open the home page at the Vite URL. Use the development preview entry for the review-mode graph when
validating placeholders.

## Scenario 1 — Section Composition

At 1440, 1280, 1024, 768, and 375 px:

- Header, Hero, Skills, About, Experience, Ecosystem, Video (when enabled), Life, Contact, and Footer
  appear once each in the D-013 order.
- Video omitted leaves Life immediately after Ecosystem.
- Exactly one H1 exists, inside the Hero.
- Header navigation order is About, Skills, Experience, Ecosystem.
- Contact appears once in the desktop header as a CTA, not as a separate navigation item.
- The language selector shows both options with the United States/Spain flag and visible `EN`/`ES`
  code; flag imagery or color is not the only identifier.
- The skip link is the first focusable element and targets `#main-content`.
- No horizontal overflow, clipped meaning, or hidden control at any width.
- The Hero visual column contains only the personal photograph; no secondary abstract brush is
  rendered.
- On mobile, the two Hero actions remain anchors with their approved `href` values, are stacked, equal
  width, and wrap naturally; desktop layout is unchanged.

## Scenario 1A — Mobile Header Controls

At 375, 768, and 1024 px:

1. Confirm the menu trigger is a hamburger icon in the upper-right, not a text button.
2. Confirm the language selector sits immediately to the left of the trigger, with both controls
   aligned and adequate touch targets.
3. Confirm both `EN` and `ES` options are visible with their flags and codes, and the active option
   is communicated visually and programmatically.
4. Confirm the United States flag shows 50 stars and 13 stripes, the Spain flag is the civil
   red-yellow-red variant without the coat of arms, both preserve native aspect ratio inside the
   32 px × 16 px slot, and neither is cropped or distorted. Compare the rendered flags at the actual
   selector size against the verified source.
5. Activate the trigger; confirm it becomes an X in the same position, exposes expanded state, and is
   the only close control. Confirm exactly one trigger and one language selector are exposed, the
   underlying header is inert, and no brand is duplicated in the top bar.
6. Confirm there is no bottom close button and no duplicate language selector inside the overlay.
7. Confirm the overlay navigation uses noticeably larger typography and spacing than the previous
   mobile menu; measure the computed navigation font size at 17.6–19.2 px and confirm desktop
   navigation remains unchanged.
8. At a short viewport height, confirm the top bar remains available and the overlay content scrolls
   without clipping.

## Scenario 2 — Mobile Overlay

At 375, 768, and 1024 px (all below the 1280 px desktop breakpoint):

1. Activate the menu trigger.
2. Confirm a full-screen dialog with vertical navigation and the single Contact action.
3. Confirm the trigger becomes an X in the same position, the header language selector remains
   visible beside it, Contact exists only inside the overlay at this width, and exactly one trigger
   and one selector are exposed. Confirm the underlying header is inert and no brand is duplicated.
4. Confirm there is no bottom close control and no second language selector.
5. Close with the X trigger; confirm focus returns to the trigger and the page is usable.
6. Reopen and press Escape; confirm the same result.
7. Reopen, select a section; confirm the dialog closes and focus moves to the section heading.
8. Reopen and switch EN/ES from the selector beside the trigger; confirm labels update without a full
   reload and only that selector is present.
9. Tab through the overlay; confirm focus stays inside and no background control receives focus.
10. Confirm the page does not jump, the scroll position is preserved, and no layout shift occurs.
11. While the overlay is open, resize past 1280 px; confirm the dialog closes, focus moves to the
    desktop navigation, and no hidden trigger remains in the tab order.

Expected: native modal semantics, no background focus, no scroll-lock reflow, one visible language
selector, and no duplicated close control. The test-only jsdom dialog shim is not part of this manual
scenario.

## Scenario 3 — Professional Experience

With approved experience fixtures:

- Four employer cards render: Globant, Scotiabank Colpatria, Domicilios.com, Joonik.
- Each collapsed employer keeps organization, role title, and dates visible once approved.
- Each collapsed control shows a downward chevron with `View details` (`Ver detalles`); each expanded
  control shows an upward chevron with `Hide details` (`Ocultar detalles`), consistently at all three
  levels. No `+`/`−` text-only control remains.
- Expand Globant; confirm Aeroméxico, Pluto TV, Disney Parks, Royal Caribbean, and Sportian appear
  as client engagements, not employers.
- Expand two projects; expand a third; confirm the first two remain open.
- Expand achievements in two different projects; confirm each stays inside its project and neither
  closes the other.
- Expand Scotiabank Colpatria, Domicilios.com, and Joonik; confirm role details only and no project
  sub-level.
- Use keyboard only; confirm every control is reachable in logical order and reports
  `aria-expanded`.
- Confirm the right column has an abstract/typographic composition, not a personal photograph.
- Expand and collapse at each level; confirm height/layout and opacity transition smoothly, the
  chevron rotates with the state, the `motion.easing-standard` token is used, there is no abrupt jump
  or clipped content, and focus rings are not clipped.
- Enable reduced motion; confirm expansion and collapse are instantaneous and content remains
  accessible.
- Switch the site language while one or more panels are open; confirm the hierarchy remains usable
  and no untranslated fallback appears as approved content.
- Repeat at 375 and 768 px; confirm level association, wrapping, and no overflow.

## Scenario 4 — Wal Ecosystem

- Exactly two cards render side by side on desktop and stack on mobile.
- With unpublished product detail pages, each card shows a visible Explore project control with
  `aria-disabled="true"`, no `href`, and “Coming soon” / “Próximamente”.
- No external product-application link, dead link, third card, price, roadmap, or tracking claim.
- In review mode, an unassigned availability state shows the neutral pending marker; in production
  it is omitted.
- An approved state shows exactly one of In development, Functional prototype, or Available, with
  the exact Spanish labels En desarrollo, Prototipo funcional, or Disponible from the i18n catalogue.
  A review marker is not a fourth state.

## Scenario 5 — Video Configuration Matrix

Exercise the four enablement combinations:

| General | EN | ES | Expected production |
| --- | --- | --- | --- |
| off | any | any | no section |
| on | off | off | no section |
| on | on | off | English only, no selector |
| on | off | on | Spanish only, no selector |
| on | on | on | both, selector with only those languages |

Also verify:

- Site locale Spanish with only English video enabled presents the English video without implying a
  Spanish version.
- Production omits an enabled language with unapproved or unavailable assets.
- Production hides the section when no enabled language is viable.
- Production shows no placeholder as a real introduction.
- Review mode may show clearly provisional placeholders for enabled languages.
- Captions and transcripts remain absent; the limitation notice remains (D-003).
- Video availability does not change when the site locale changes.

## Scenario 6 — Contact and Footer

- With destinations pending, production keeps the Contact heading (and approved invitation if one
  exists) and renders no contact action. When the invitation copy is also pending, only the heading
  renders.
- With approved destinations, Contact and Footer resolve to the same URLs and labels.
- No form, input, backend handling, external form service, or storage.
- External destinations are identifiable and new-context behavior is announced.

## Scenario 7 — Internationalization and Accessibility

- Switch EN/ES at every changed section; confirm natural labels and no untranslated approved text.
- Confirm `View details` / `Ver detalles`, `Hide details` / `Ocultar detalles`, the language names,
  the visible `EN`/`ES` codes, and the menu open/close accessible names resolve in both locales.
- Confirm proper nouns and technologies are unchanged.
- Confirm the document `lang` reflects the active locale.
- Confirm the flags are accompanied by visible codes and accessible names, and the hamburger/X
  trigger has a meaningful accessible name in both states.
- Confirm the United States flag uses official 50-star/13-stripe geometry, the Spain flag uses the
  civil red-yellow-red variant without the coat of arms, and both preserve native aspect ratio inside
  the 32 px × 16 px slot with no crop or distortion at the rendered size.
- Confirm the language selector sits immediately left of the trigger at every non-desktop width.
- Run `axe-core` through the test suite; confirm no unexpected violations.
- Manually check keyboard order, visible focus, Escape behavior, focus return, target sizes
  (including the mobile header controls and overlay), and reduced motion.
- Do not claim WCAG 2.2 AA conformance; OI-15 and the D-003 caption limitation remain open.

## Scenario 8 — Production Fail-Closed

Using the production entry with pending records:

- No pending marker, placeholder copy, provisional asset, product state, or contact action appears.
- Approved headings and section destinations remain.
- An employer card with incomplete approved facts is absent.
- Product names and the required disabled Explore project action remain; description/state are
  omitted if unapproved.
- Video is hidden when no enabled language has approved assets/copy.
- No review-only fixture or preview module is present in the production bundle.

## Validation Evidence

Record:

- the exact commands run and their real results;
- the widths checked;
- the flag source/provenance/license record and the rendered-size comparison against the verified
  flag source;
- screenshots or recordings of the mobile header controls, the open/closed experience hierarchy, the
  single-image Hero, the ecosystem card action, and each video combination;
- manual keyboard/focus notes;
- any unavoidable deviation caused by pending content, missing assets, or OI-15.

Do not present design references, mockups, or fabricated images as implemented evidence.
