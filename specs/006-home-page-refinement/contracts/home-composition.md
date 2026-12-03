# Contract: Home Composition

**Feature**: `specs/006-home-page-refinement/spec.md`
**Applies to**: `src/pages/home/**`, `src/widgets/site-chrome/**`, `src/features/site-navigation/**`

## Section Order

The page exposes exactly these regions, once each, in this order:

1. Header (`<header>` / banner)
2. Hero (`#top`, only H1)
3. Skills & Capabilities (`#skills`, H2)
4. About Me (`#about`, H2)
5. Professional Experience (`#experience`, H2)
6. Wal Ecosystem (`#ecosystem`, H2)
7. Video Introductions (conditional, H2)
8. Life Outside Code (H2)
9. Contact (`#contact`, H2, navy)
10. Footer (`<footer>` / contentinfo)

Video Introductions is the only conditional region. When it is omitted, Life Outside Code follows
Wal Ecosystem and precedes Contact. Life Outside Code remains part of the supported order because
D-007 approves its inclusion. No section may be added, removed, reordered, merged, or consolidated
without a new owner decision. Skills, About, and Experience remain independent.

## Headings and Landmarks

- One `<main>`, one banner, one contentinfo.
- Exactly one H1, inside the Hero.
- Content sections use level-2 headings; card and disclosure hierarchy descends without skipping
  levels.
- Header and Footer are landmarks, never fragment destinations.
- The skip link is the first focusable element and targets `#main-content`.

## Navigation

- Header navigation order remains About, Skills, Experience, Ecosystem.
- Contact is **not** a header navigation list item; it appears once as the desktop Contact CTA.
- At every non-desktop width, the header places the flag-plus-code language selector immediately to
  the left of the hamburger/X menu trigger. The trigger is in the upper-right and keeps its position
  in both states.
- The mobile overlay presents the same section destinations and the single Contact CTA. It does not
  render a language selector in its body; the open-state top bar contains the only selector beside
  the trigger, the underlying header is inert, and no brand is duplicated.
- The Contact CTA is never duplicated between the header bar and the overlay.
- Every navigation destination resolves to a stable, unique section id.
- No dead or duplicated destination.
- Footer Explore and Connect groups remain coherent; Footer contact links reuse the approved
  Contact destinations.

## Composition and Fidelity

- Preserve the Airfolio band rhythm, diagonal boundaries, and composition language from the
  existing implementation.
- Header: language options show the official United States flag (50 stars, 13 stripes) and the civil
  Spain flag (red-yellow-red, no coat of arms), plus visible `EN`/`ES` codes; the flag is not the only
  identifier. Flags come from a verified official source with recorded provenance/license, preserve
  native aspect ratio, are not cropped or distorted, and render in a 32 px × 16 px slot using
  `space-6` × `space-4`. The mobile trigger is a hamburger/X icon button with a meaningful accessible
  name and `aria-expanded`.
- Hero: two columns; name/title/introduction/actions on one side; the personal photograph is the only
  visual element on the other. No secondary abstract or decorative image is rendered.
- Hero has no Contact action. Its actions target Wal Ecosystem (primary) and Professional Experience
  (secondary), remain anchors with their approved `href` values, and are visually distinguishable. On
  mobile they stack vertically, occupy the same width, wrap naturally, and preserve the hierarchy;
  desktop layout is unchanged.
- About: two columns, photograph left, title/description right.
- Experience: two columns; employer/project hierarchy left; abstract or typographic composition
  right; no personal photograph.
- Wal Ecosystem: exactly two centered cards side by side on desktop; stacked on mobile.
- Life Outside Code: two columns, photograph left, title/description right, no CTA.
- Contact: navy band, heading, invitation (only when approved), direct actions; no form. When
  destinations are pending, the heading and any approved invitation remain and all contact actions
  are omitted. When the invitation copy is also pending, the heading renders alone.
- Every changed section reflows without horizontal overflow at 375, 768, 1024, 1280, and 1440 px.

## Production vs. Review

- Production omits pending copy, facts, states, imagery, and destinations. It must not render a
  review marker or provisional asset as final content.
- Development Review Mode is a separate entry and may render clearly marked placeholders.
- Both modes use the same layout and section order; only the resolved view model differs.

## Acceptance Checks

- Ten regions appear in order; only Video is conditional; no extra section.
- One H1, sequential headings, one of each landmark.
- Contact appears exactly once in the desktop header, as a CTA, and exactly once inside the mobile
  overlay; it is absent from the navigation list and never duplicated within one width.
- The mobile header groups the language selector immediately left of the hamburger/X trigger at all
  non-desktop widths; the trigger is the only close control and there is no bottom close button.
- While the overlay is open, exactly one trigger and one language selector are exposed; the underlying
  header is inert and no brand is duplicated.
- The flags use official geometry (US 50 stars/13 stripes; civil Spain without coat of arms),
  preserve native aspect ratio, are not cropped or distorted, and are validated at the rendered size.
- The Hero renders one personal photograph and no secondary decorative image; mobile actions remain
  anchors with their approved `href` values, are stacked, equal width, and preserve the
  primary/secondary hierarchy.
- Every changed section resolves in EN and ES without untranslated approved labels.
- No horizontal overflow at the supported widths.
