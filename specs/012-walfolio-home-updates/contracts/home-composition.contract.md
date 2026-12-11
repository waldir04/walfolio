# Home Composition Contract

**Feature**: `specs/012-walfolio-home-updates`  
**Scope**: Section order, landmarks, layout rhythm, and preserved behavior.

## Region order and landmarks

The Home page renders exactly these ten regions, once each, in this order:

1. Header (banner)
2. Hero
3. Skills & Capabilities
4. About Me
5. Professional Experience
6. Wal Ecosystem
7. Video Introductions (conditional)
8. Life Outside Code (conditional)
9. Contact
10. Footer (contentinfo)

Rules:

- Exactly one `main`, one H1, one `banner`, and one `contentinfo`.
- The skip link is the first focusable element and targets the main content.
- Fragment destinations are `#top`, `#skills`, `#about`, `#experience`, `#ecosystem`, and
  `#contact`. Video and Life have no fragment target or navigation entry.
- The header navigation order and destinations are preserved. Visible labels use the approved full
  bilingual names (`About Me`, `Skills & Capabilities`, `Professional Experience`, `Wal Ecosystem`,
  `Contact` and their Spanish equivalents), not the previous short labels.
- The Footer top navigation item uses `Home` / `Inicio`; Footer section links reuse the approved
  labels.
- No section is added, removed, merged, split, or reordered.
- Video and Life remain non-navigable conditional sections, even though their visible section names
  are localized.

## Hero composition

- Desktop: text column on the left, portrait on the right.
- The portrait is the Hero's only visual; the GitHub link is a small social control, not a visual.
- Narrower widths stack in a readable order (text before portrait).
- The two existing actions remain and keep their destinations.
- The GitHub link is visually subordinate to the actions.

## About composition

- Desktop: photograph on the left, text on the right, creating an intentional alternation with the
  Hero.
- The photograph is different from the Hero portrait.
- Narrower widths stack readably.
- The four paragraphs render as separate paragraph elements.

## Professional Experience

- The content uses the full available horizontal width of the section.
- No side photograph, abstract panel, or half-width column reduces the content width.
- The employer → project → achievement hierarchy is visually and semantically clear.
- Employer and project cards may have different heights; equal heights are not forced.
- The existing disclosure interaction, focus behavior, closure semantics, and reduced-motion
  behavior are preserved.
- No client is presented as an independent employer.
- Node.js appears only where documented (Joonik and the Full-Stack capability).
- The >90% coverage detail appears only under Aeroméxico.

## Skills composition

- Six capability cards render in a responsive grid.
- Card height follows content; equal heights are not forced.
- The complementary Development Tools & Practices area is visually more discreet than the six cards
  and sits outside the six-card grid.
- Icons use a uniform size and the approved soft background/accent treatment.

## Ecosystem composition

- Two cards render side by side on desktop and stack on narrow widths.
- Walplay is first and Walday second.
- Each card has exactly one screenshot, a summary, a status, and a detail link.
- No collage, gallery, third card, or Walfolio card appears.

## Contact and Footer composition

- Contact is a dedicated navy band with the heading, invitation, primary actions, and a subordinate
  GitHub link.
- The Footer is simple secondary navigation and contact access; it does not visually duplicate the
  Contact section.
- The Footer renders the personal brand, Home navigation, Connect links, and the copyright line.

## Preserved behavior

The following are verified, not rebuilt:

- Section order, landmarks, anchors, and the skip link.
- Header navigation, native-dialog mobile menu, language switcher, and Contact CTA.
- Video Introductions configuration-driven availability and total omission when no approved video
  exists.
- Life Outside Code composition, component, interaction, and accessibility behavior, except the
  approved image/copy correction.
- Professional Experience disclosure behavior.
- Shared UI primitives and semantic tokens.
- Walday/Walplay detail pages, except the approved publication activation and the resulting sibling
  navigation.
- Bilingual infrastructure and validation infrastructure.

## Responsive and visual rules

- The existing token palette, typography, diagonal composition, card language, radii, spacing, and
  target sizes are preserved.
- No new token, color, font, or arbitrary visual value is introduced.
- Tablet and mobile behavior is a Proposed adaptation, not verified reference design.
- The layout is verified at 375, 768, 1024, 1280, 1440 px and the desktop reference width.
- No horizontal overflow, clipping, overlap, or unreadable cropping occurs in either locale.
- Images preserve their aspect ratio; intentional cropping does not remove the subject or essential
  UI.
- Reduced motion is honored for disclosures and transitions.

## Verification

- Structure tests assert the ten-region order, one H1, one `main`, one `banner`, and one
  `contentinfo`.
- Composition tests assert the Hero/About order, full-width Experience, no side photo/panel, and the
  conditional Video/Life behavior.
- Manual browser checks cover the responsive and visual rules; jsdom structure alone is not proof.
