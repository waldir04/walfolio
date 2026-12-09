# Home Content Contract

**Feature**: `specs/012-walfolio-home-updates`  
**Scope**: Approval-gated Home copy and records for both locales.

## Sources and authority

1. `docs/content/home-content-v1.md` is the canonical editorial source for Hero, Skills, About,
   Experience, Ecosystem, Life, Contact, Footer, and labels.
2. `docs/content/walday-content-v1.md`, `docs/content/walplay-content-en-v1.md`, and
   `docs/content/walplay-content-es-v1.md` supply the product introductions from which the Home card
   summaries are derived.
3. D-018 records the product status/publication assignment. D-019 records the Life copy/photo
   supersession. No other decision record overrides the canonical document.
4. No capability, status, date, technology, achievement, destination, or availability claim may be
   invented, inferred, or machine-translated.

## Required records

### Hero

- Exactly one H1: "Frontend Developer" / "Desarrollador Frontend".
- Exactly two approved body paragraphs, in order, in the active locale.
- The portrait alt text and GitHub link label exist in both locales.
- The two existing in-page actions remain with their existing destinations.

### Skills & Capabilities

- Exactly six capability entries in this order: Frontend Development; Frontend Architecture; State
  Management & API Integration; Testing & Code Quality; Performance & Optimization; Full-Stack
  Development.
- Each entry has an approved bilingual title and description, the six approved conceptual icon
  names, and the approved technology tags.
- The Full-Stack entry communicates ongoing learning, not established specialization.
- One complementary Development Tools & Practices record exists with the approved description and
  the tags `Kiro Specs` and `Spec-Driven Development (SDD)`.
- No proficiency percentage, bar, score, rating, or level exists anywhere.

### About Me

- Exactly four approved paragraphs in order in both locales.
- The copy is distinct from the Hero copy.
- The photograph alt text exists in both locales.

### Professional Experience

- Four employers in order: Globant; Scotiabank Colpatria; Domicilios.com; Joonik.
- Five Globant client projects nested beneath Globant, in the documented order: Pluto TV;
  Aeroméxico; Royal Caribbean; Disney Parks; Sportian.
- Clients are not independent employers.
- Each record carries only documented roles, locations, dates, technologies, descriptions, and
  responsibilities. Undocumented dates are null and are not rendered.
- Every employer and project description exists in both English and Spanish, using the approved copy
  verbatim. Scotiabank Colpatria uses the title `Frontend Developer`.
- English descriptions use implicit first person (`Worked`, `Developed`, `Contributed`, `Led`,
  `Participated`); Spanish descriptions use explicit first person (`Trabajé`, `Desarrollé`,
  `Contribuí`, `Lideré`, `Participé`). No third-person description of Waldir is allowed, and the
  participation nuance is preserved (`Contributed` is not rewritten as `Led`).
- Node.js is absent from the Globant general technologies.
- The >90% coverage detail appears only under Aeroméxico.
- Descriptions and responsibilities render as paragraph blocks.

### Wal Ecosystem

- Exactly two product cards in the order Walplay, Walday.
- Each card has the approved summary derived from its product introduction, the status
  "Functional prototype" / "Prototipo funcional", and one real screenshot.
- The summaries introduce no capability, status, or claim absent from the product documents.
- Walfolio is not a card.

### Life Outside Code

- The approved three-paragraph v1 body renders in both locales.
- The heading uses the approved values: `Life Outside Code` / `Mi vida fuera del código`.
- No caption, call to action, or navigation is added.
- The approved facts are September 19, 2026 and three months old at adoption.

### Contact and Footer

- Contact uses the approved bilingual invitation.
- Footer uses the personal brand "Waldir" and a copyright template with a computed year.
- Destinations are governed by the contact/footer contract.

## Bilingual parity

- Every new or changed leaf exists in both catalogues with equivalent meaning and editorial quality.
- Product names, proper nouns, technology names, and approved tags remain identical across locales.
- The Spanish release must not expose a raw key, an empty string, or an unintended English fallback.
- The translation-inventory contract is updated deliberately when an approved Spanish leaf is added.

## Section headings

The updated canonical document supplies these visible Spanish headings, which must render instead of
an English fallback:

| English | Español |
| --- | --- |
| Skills & Capabilities | Habilidades y capacidades |
| About Me | Sobre mí |
| Professional Experience | Experiencia profesional |
| Wal Ecosystem | Ecosistema Wal |
| Life Outside Code | Mi vida fuera del código |
| Contact | Contacto |

The localized Video Introductions name (`Video Introductions` / `Presentaciones en video`) is
recorded for the future approved video-copy record; it is not rendered while the section is omitted
for lack of approved video copy/assets.

## Navigation labels

The header and Footer navigation use the approved bilingual labels. The order, anchors, behavior,
mobile dialog, and skip link are preserved.

| English | Español |
| --- | --- |
| Home | Inicio |
| About Me | Sobre mí |
| Skills & Capabilities | Habilidades y capacidades |
| Professional Experience | Experiencia profesional |
| Wal Ecosystem | Ecosistema Wal |
| Contact | Contacto |

Rules:

- The header brand remains `Walfolio`; the Footer top navigation item is `Home` / `Inicio`.
- Footer section links reuse the same approved labels.
- Video Introductions and Life Outside Code remain non-navigable conditional sections; their names
  are labels for the visible sections, not new navigation entries.
- No navigation destination, order, or anchor is added, removed, or changed.

## Resolved content clarification (CL-01)

The 2026-12-09 update to `docs/content/home-content-v1.md` supplies English and Spanish Experience
prose for all four employers and five projects, including the Globant employer description. The
contract no longer blocks those leaves; engineering uses the approved strings verbatim and does not
translate or paraphrase them.

## Approval and omission rules

- A production record renders only when approved with a non-empty reference and all required fields
  resolve in the active locale.
- Pending, blank, or unresolved records are omitted; they are never replaced with guessed values,
  "coming soon" copy, or review markers.
- The approval manifest is updated to reflect the approved content; it is not bypassed.
- Metadata records, canonical links, `hreflang`, share images, and robots remain unchanged.

## Verification

- Unit/contract tests assert the six categories, four employers, five nested projects, four About
  paragraphs, two Hero paragraphs, and two product cards.
- Content-audit tests compare the rendered strings with the canonical document and the derived
  summaries.
- No test deletes, skips, or weakens a preserved-behavior guard.
