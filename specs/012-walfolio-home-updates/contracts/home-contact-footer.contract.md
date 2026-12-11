# Home Contact and Footer Contract

**Feature**: `specs/012-walfolio-home-updates`  
**Scope**: Contact invitation/actions, Footer identity/navigation/contact/legal, and shared
destinations.

## Approved destinations

Exactly these three destinations exist, with these exact targets:

| Channel | Target | Rank |
| --- | --- | --- |
| Email | `mailto:waldir04@gmail.com` | Primary |
| LinkedIn | `https://www.linkedin.com/in/waldirmartinez` | Primary |
| GitHub | `https://github.com/waldir04` | Complementary |

- Email and LinkedIn are the primary Contact actions.
- GitHub is complementary and visually subordinate to the primary actions.
- No fourth destination or label is introduced.
- The destinations behave identically in both locales.

## Contact section

- Renders the approved bilingual invitation.
- Renders the three actions with clear accessible names.
- External new-context links (`LinkedIn`, `GitHub`) announce the new tab and use
  `target="_blank"` with `rel="noopener noreferrer"`.
- Email uses a direct `mailto:` link and does not claim a new context.
- No contact form, input, textarea, select, backend, message handling, or third-party form service
  exists.
- The Contact heading remains the approved bilingual equivalent.

## Footer

The Footer renders:

1. The personal brand "Waldir" in both locales.
2. Navigation to the main Home sections using the existing shared navigation model and valid
   anchors. The top navigation item uses `Home` / `Inicio`, and the section links use the approved
   full labels (`About Me` / `Sobre mí`, `Skills & Capabilities` / `Habilidades y capacidades`,
   `Professional Experience` / `Experiencia profesional`, `Wal Ecosystem` / `Ecosistema Wal`).
3. GitHub, LinkedIn, and Email as secondary contact access.
4. A copyright line whose year is computed at render time and is not hardcoded.
5. Visible navigation and contact labels localized per the approved catalogue; no English fallback
   in the Spanish release.

Rules:

- The Footer section links follow the existing navigation model (About, Skills, Experience,
  Ecosystem) plus the `Home` top item. Contact remains reachable through the existing header CTA,
  the Contact section, and the Footer Connect links; Video and Life remain non-navigable conditional
  sections.
- The copyright year equals the current year in both locales without manual editing.
- The Footer remains simple and does not visually duplicate the Contact section.
- No empty, broken, `#`, or invented link renders.
- No invented tagline or legal claim is added; the line is not rendered unless approved.

## Shared source and equality

- Contact and Footer derive their destinations from the same approved source.
- The Contact href set and the Footer Connect href set must be identical.
- The primary/complementary hierarchy applies in Contact; the Footer presents all three as
  secondary links.
- No destination may drift between the two surfaces.

## Metadata and scope

- No SEO/metadata, canonical, `hreflang`, share-image, or robots change is included.
- No backend, CMS, authentication, analytics, tracking, newsletter, or e-commerce is introduced.
- No secret, credential, or environment value is committed or shipped.

## Verification

- Contract tests assert the exact three hrefs, Contact/Footer equality, no form, the new-context
  announcement, and the computed year.
- The unique-link test asserts no empty or `#` href.
- Manual checks use every destination in both locales.
