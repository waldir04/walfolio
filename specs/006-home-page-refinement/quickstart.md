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
- The skip link is the first focusable element and targets `#main-content`.
- No horizontal overflow, clipped meaning, or hidden control at any width.

## Scenario 2 — Mobile Overlay

At 375, 768, and 1024 px (all below the 1280 px desktop breakpoint):

1. Activate the menu trigger.
2. Confirm a full-screen dialog with vertical navigation, the single Contact action, one EN/ES
   selector, and a close control.
3. Confirm the trigger reports expanded state, the header language control is hidden, and Contact
   exists only inside the overlay at this width.
4. Close with the close control; confirm focus returns to the trigger and the page is usable.
5. Reopen and press Escape; confirm the same result.
6. Reopen, select a section; confirm the dialog closes and focus moves to the section heading.
7. Reopen and switch EN/ES; confirm labels update without a full reload and only the overlay selector
   is present.
8. Tab through the overlay; confirm focus stays inside and no background control receives focus.
9. Confirm the page does not jump, the scroll position is preserved, and no layout shift occurs.
10. While the overlay is open, resize past 1280 px; confirm the dialog closes, focus moves to the
    desktop navigation, and no hidden trigger remains in the tab order.

Expected: native modal semantics, no background focus, no scroll-lock reflow, and no duplicated
language control. The test-only jsdom dialog shim is not part of this manual scenario.

## Scenario 3 — Professional Experience

With approved experience fixtures:

- Four employer cards render: Globant, Scotiabank Colpatria, Domicilios.com, Joonik.
- Each collapsed employer keeps organization, role title, and dates visible once approved.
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
- Enable reduced motion; confirm expansion is instantaneous and content remains accessible.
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
- Confirm proper nouns and technologies are unchanged.
- Confirm the document `lang` reflects the active locale.
- Run `axe-core` through the test suite; confirm no unexpected violations.
- Manually check keyboard order, visible focus, Escape behavior, focus return, target sizes
  (including the new mobile menu dialog controls), and reduced motion.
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
- screenshots or recordings of the mobile overlay, the open/closed experience hierarchy, the
  ecosystem card action, and each video combination;
- manual keyboard/focus notes;
- any unavoidable deviation caused by pending content, missing assets, or OI-15.

Do not present design references, mockups, or fabricated images as implemented evidence.
