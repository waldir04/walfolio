# Quickstart Validation Guide: Walfolio Home Page Updates

**Feature**: `specs/012-walfolio-home-updates`  
**Purpose**: Prove the approved Home content, composition, media, publication, and contact behavior
end-to-end in both locales without duplicating implementation details. Behavior contracts are in
[`contracts/`](./contracts/); records and invariants are in [`data-model.md`](./data-model.md).

## Prerequisites

- Node.js 26 LTS, matching `.nvmrc`.
- Dependencies installed with `npm ci`.
- The approved assets present at their canonical paths, including the renamed
  `public/images/home/life-outside-code.jpeg`.
- A browser with responsive and touch emulation, plus a screen reader for manual name checks.
- The updated `docs/content/home-content-v1.md` (2026-12-09), which supplies bilingual Experience
  prose and the approved Spanish section headings. CL-01 is resolved; no Experience scenario is
  blocked.

## Automated validation

Run the canonical script contract from the repository root:

```bash
npm run lint
npm run format:check
npm run typecheck
npm run test
npm run build
```

Expected outcomes:

- All five commands pass with no unexpected warnings.
- Vitest reports no unhandled rejections and no skipped Home contracts.
- The translation-inventory snapshot matches the approved Spanish leaves.
- `build` completes prerendering and `scripts/check-dist.mjs` succeeds.
- Home renders in English and Spanish with no pending markers.

If a script is unavailable or fails, record the real result and do not claim it passed.

## Run the implementation

```bash
npm run dev
```

Open:

- `/` and `/es/` for the Home page.
- `/products/walplay`, `/es/products/walplay`, `/products/walday`, `/es/products/walday` to confirm
  the Home detail links and status consistency.
- `/preview.html` and `/es/preview.html` only for the development review surface; they are not proof
  of production publication or content approval.

## Scenario 1 — Hero and About

1. Load `/` and confirm the single H1 is "Frontend Developer", followed by both approved paragraphs.
2. Confirm the portrait is on the right at desktop, uses `/images/home/hero-portrait.jpeg`, has a
   descriptive alt, and is the Hero's only visual.
3. Confirm the GitHub icon link is discreet, has an accessible name, opens in a new tab with
   `rel="noopener noreferrer"`, and is not styled as the primary action.
4. Confirm "Explore the Wal Ecosystem" resolves to `#ecosystem` and "Professional Experience" to
   `#experience`.
5. Load `/es/` and confirm the Spanish title, both paragraphs, alt text, and GitHub label.
6. Confirm the visible Spanish section headings are `Habilidades y capacidades`, `Sobre mí`,
   `Experiencia profesional`, `Ecosistema Wal`, `Mi vida fuera del código`, and `Contacto`; no
   unintended English heading fallback remains.
7. Confirm the header and Footer navigation labels use the approved full names in both locales
   (`About Me` / `Sobre mí`, `Skills & Capabilities` / `Habilidades y capacidades`, `Professional
   Experience` / `Experiencia profesional`, `Wal Ecosystem` / `Ecosistema Wal`, `Contact` /
   `Contacto`, `Home` / `Inicio`), while the anchor order and destinations are unchanged.
8. Confirm About renders four paragraphs in order, with a different photograph on the left at
   desktop and the text on the right; it must not duplicate the Hero copy.
9. Confirm no pending marker, provisional label, or placeholder appears in either locale.

Contract: [`contracts/home-content.contract.md`](./contracts/home-content.contract.md) and
[`contracts/home-composition.contract.md`](./contracts/home-composition.contract.md).

## Scenario 2 — Skills & Capabilities

1. Confirm exactly six cards in the approved order.
2. Confirm each card shows the approved icon, title, description, and technology tags.
3. Confirm the icons are the six approved conceptual icons, uniform in size and treatment, with a
   soft background and accent color; no brand or technology logo is used.
4. Confirm the Full-Stack card communicates ongoing learning.
5. Confirm the Development Tools & Practices area is visually more discreet, separate from the six
   cards, with the two approved tags.
6. Confirm no percentage, progress bar, score, rating, or level exists anywhere in the section.
7. Confirm card heights follow their content; equal heights are not forced.
8. Repeat in Spanish and confirm the longer strings wrap without clipping or overflow.

Contract: [`contracts/home-content.contract.md`](./contracts/home-content.contract.md).

## Scenario 3 — Professional Experience

1. Confirm the section uses the full content width with no side photograph or half-width decorative
   panel.
2. Confirm Globant is the main employer with all five documented clients nested beneath it:
   Pluto TV, Aeroméxico, Royal Caribbean, Disney Parks, Sportian.
3. Confirm Scotiabank Colpatria, Domicilios.com, and Joonik are separate employers.
4. Confirm roles, documented locations, documented dates, descriptions, technologies, and
   responsibilities match the canonical document; undocumented dates are absent, not inferred.
   Scotiabank Colpatria uses the title `Frontend Developer`.
   English descriptions use implicit first person and Spanish descriptions use explicit first person
   per the document's narrative-voice rule; no third-person description appears.
5. Confirm every employer and project description renders in both English and Spanish using the
   updated approved copy; no English fallback or machine translation appears.
6. Confirm Node.js does not appear in the Globant general technology list.
7. Confirm the >90% coverage detail appears only under Aeroméxico.
8. Confirm cards grow with their content and the disclosure interaction, focus behavior, and
   reduced-motion behavior are unchanged.
9. Repeat in Spanish and confirm paragraph blocks and wrapping.

Contract: [`contracts/home-content.contract.md`](./contracts/home-content.contract.md) and
[`contracts/home-composition.contract.md`](./contracts/home-composition.contract.md).

## Scenario 4 — Wal Ecosystem

1. Confirm exactly two cards in the order Walplay, Walday; no Walfolio or third card.
2. Confirm each card shows the approved summary, the status "Functional prototype" / "Prototipo
   funcional", and exactly one real screenshot.
3. On `/`, confirm the English product screenshots; on `/es/`, confirm the Spanish screenshots swap
   without changing the card structure.
4. Confirm the screenshots are the real `home.png` captures, are not collages, and preserve their
   aspect ratio without cropping essential UI.
5. Confirm each card's detail action opens the current-language detail page and the detail page
   shows the same status as the Home card.
6. Confirm the detail pages still render their existing galleries and the sibling navigation enabled
   by publication, with safe external-link behavior where applicable.
7. Confirm no "Coming soon", "Available", or "In development" status is applied to either card.

Contract: [`contracts/home-ecosystem.contract.md`](./contracts/home-ecosystem.contract.md).

## Scenario 5 — Contact and Footer

1. Confirm Contact renders the approved bilingual invitation.
2. Confirm Email and LinkedIn are the primary actions and GitHub is complementary and visually
   subordinate.
3. Confirm the exact targets: `mailto:waldir04@gmail.com`,
   `https://www.linkedin.com/in/waldirmartinez`, `https://github.com/waldir04`.
4. Confirm no contact form, field, backend, or third-party service exists.
5. Confirm the Footer shows "Waldir", the Home section navigation led by `Home` / `Inicio`, GitHub,
   LinkedIn, and Email, and a copyright year equal to the current year.
6. Confirm the Contact and Footer href sets are identical and no empty or `#` link renders.
7. Repeat in Spanish; the year must update without manual editing and the navigation labels must use
   the approved Spanish text.

Contract: [`contracts/home-contact-footer.contract.md`](./contracts/home-contact-footer.contract.md).

## Scenario 6 — Life Outside Code preservation

1. Confirm the section order, composition, component, and interaction are unchanged.
2. Confirm the approved v1 three-paragraph body renders in both locales.
3. Confirm the approved photograph renders from `/images/home/life-outside-code.jpeg`, lazy-loads,
   preserves its aspect ratio, and exposes localized alt text.
4. Confirm there is no caption, call to action, or navigation added to the photograph.
5. Confirm no pending or review marker appears and no substitute image is used.
6. Record the text-left/photo-right direction from the canonical document as an observed deviation
   if the preserved composition differs; do not silently re-lay it out.

Contract: [`contracts/home-media-accessibility.contract.md`](./contracts/home-media-accessibility.contract.md).

## Scenario 7 — Video Introductions conditional behavior

1. Confirm the Video Introductions section is entirely absent: no heading, card, placeholder,
   poster, anchor, or navigation entry.
2. Confirm the Home page builds and releases with no approved video.
3. Do not add sample or fixture video content to production to make the section visible.

Contract: [`contracts/home-composition.contract.md`](./contracts/home-composition.contract.md).

## Scenario 8 — Accessibility, responsive, and performance

1. Confirm one `main`, one H1, one `banner`, one `contentinfo`, and a sequential heading hierarchy.
2. Tab through the Home page in both locales; confirm logical order, visible focus, the skip link as
   the first focusable element, and access to the GitHub, Contact, and Footer links.
3. Confirm meaningful images have descriptive alt text and decorative icons are hidden from assistive
   technology.
4. Confirm the GitHub and complementary links have accessible names and 44 px effective targets.
5. Confirm layout at 375, 768, 1024, 1280, 1440 px and the desktop reference width has no horizontal
   overflow, clipping, overlap, or unreadable cropping.
6. Confirm 200% text zoom remains usable and reduced motion is honored for disclosures/transitions.
7. Confirm images declare an aspect ratio, the Hero portrait loads eagerly, other images lazy-load,
   and no obvious layout shift occurs.
8. Run the existing axe checks and confirm no new violations; do not present axe as conformance proof.

Contract: [`contracts/home-media-accessibility.contract.md`](./contracts/home-media-accessibility.contract.md)
and [`contracts/home-composition.contract.md`](./contracts/home-composition.contract.md).

## Scenario 9 — Bilingual parity and gating

1. Confirm every changed key exists in both catalogues with equivalent meaning and no raw key,
   empty string, or unintended English fallback in the Spanish release.
2. Switch language and confirm the page and section intent are preserved, including product
   screenshot locale and detail-link locale.
3. Confirm the Experience copy follows the narrative-voice rule: English implicit first person,
   Spanish explicit first person, no third-person description of Waldir, and no strengthened
   participation claim.
4. Confirm the navigation labels use the approved full names in both locales with no English
   fallback.
5. Confirm no pending marker, placeholder, or review-only text renders in production.
6. Confirm product metadata, canonical, `hreflang`, and `noindex` are unchanged.
7. Confirm the absence of approved videos does not block the build or release.

Contract: [`contracts/home-content.contract.md`](./contracts/home-content.contract.md).

## Evidence

Capture real screenshots or recordings of the running implementation for the Hero/About, Skills,
Experience, Ecosystem, Contact/Footer, and Life regions in both locales at the required widths.
Identify any screen or interaction that could not be checked and state what remains to be captured.
Never use the design reference exports as implementation evidence.
