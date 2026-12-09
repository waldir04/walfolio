# D-020: Hero GitHub Link and Experience Refinements

| Field | Value |
| --- | --- |
| Status | Accepted (owner decision) |
| Date | 2026-12-09 |
| Owner | Walfolio owner |
| Related | `docs/content/home-content-v1.md` §7.2, §10.2, §10.6, §10.7, §10.8; `specs/012-walfolio-home-updates/spec.md` FR-031, FR-085; D-018; D-019 |

## Context

The 2026-12-09 Home implementation shipped the Hero GitHub link as a discreet icon-only control and
left Domicilios.com and Joonik with partially documented experience metadata. The owner reviewed the
result and requested these refinements: make the Hero GitHub link more noticeable, correct the
Domicilios.com period and location, add the Joonik location, tighten the bottom spacing of the
collapsed Globant client disclosures, and correct the Scotiabank Colpatria role title.

## Decisions

1. **Hero GitHub link** — The Hero keeps a single GitHub social link outside the primary actions. It
   now shows the GitHub icon and the approved localized link label as visible text inside a secondary
   pill treatment using existing semantic tokens. It remains a link (not a primary button) and keeps
   its safe new-context behavior and accessible name.
2. **Domicilios.com** — The approved period is **March 2016 – September 2018** and the location is
   **Bogotá, Colombia**. The role title, description, and technologies are unchanged.
3. **Joonik** — The approved location is **Barranquilla, Colombia**. The period, role title,
   description, and technologies are unchanged.
4. **Collapsed Globant clients** — Collapsed project disclosures use reduced bottom spacing so the
   nested client list reads as a compact group. Expanded disclosures retain their content spacing.
5. **Scotiabank Colpatria role** — The official role title is **Frontend Developer**, replacing the
   previous **Senior Frontend Developer** wording. The period, location, description, and technologies
   are unchanged.
6. **Scope boundary** — No section, route, product status, contact destination, Life content, video
   behavior, or navigation destination changes. No new token, dependency, or component is added.

## Consequences

- The canonical Home content document records the corrected periods, locations, role title, Hero link
  treatment, and collapsed-spacing rule.
- `src/pages/home/model/content.ts`, `HeroSection`, and `ProjectCard` implement these approved
  refinements; affected tests assert the corrected facts and spacing behavior.
- The changes are documentation and presentation refinements, not new product functionality.

## References

- `docs/content/home-content-v1.md` §7.2, §10.2, §10.6, §10.7, §10.8
- `specs/012-walfolio-home-updates/spec.md` FR-031, FR-085
- `docs/decisions/D-018-home-product-status-and-publication.md`
- `docs/decisions/D-019-life-outside-code-content-supersession.md`
