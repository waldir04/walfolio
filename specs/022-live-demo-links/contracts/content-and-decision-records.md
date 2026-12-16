# Contract: Decision and Content Records

**Feature**: `022-live-demo-links`

This contract defines the documentation artifacts required by FR-017 and FR-018 and the files that
must remain untouched (FR-019).

## 1. New decision record

Path: `docs/decisions/D-025-live-demo-links-and-availability-status.md`

Header table (matching existing ADR style):

| Field | Required value |
| --- | --- |
| Status | Accepted (owner decision) |
| Date | 2026-12-15 |
| Owner | Walfolio owner |
| Related | D-012; D-018; product content docs; this specification; catalog/content modules |

Required content:

1. Context: D-012 approved the vocabulary but no product state; D-018 assigned Functional prototype
   and pending demos; on 2026-12-15 the owner approved definitive public deployments.
2. Decisions:
   - Walplay live demo is exactly `https://walplay.waldir04.workers.dev/`.
   - Walday live demo is exactly `https://walday.waldir04.workers.dev/`.
   - Both URLs were verified publicly accessible and functional on `2026-12-15` and are definitive
     until further notice.
   - The same URL is used for English and Spanish; Walfolio must not add locale parameters or
     localized paths and must not claim control of the external application's language.
   - Both products move to **Available** / **Disponible** under the D-012 three-state vocabulary;
     Available means publicly accessible and does not claim feature completeness, production
     readiness, or implemented planned capabilities.
   - Supersession: D-018 decision 1 (Functional prototype status) and its catalog approval
     reference are superseded; D-018 order and publication decisions remain in force. D-012 remains
     the governing three-state vocabulary.
   - Scope boundary: no feature-completeness claim, no production-launch claim, no new
     availability state, no SEO/hosting/backend/CMS/dependency change.
3. Consequences: demo cards appear only on product detail pages; status is consistent across
   surfaces; content documents reflect the approved destinations and status.
4. References to D-012, D-018, content documents, specification, catalog and content modules.

## 2. Updated content documents

Paths:

- `docs/content/walday-content-v1.md`
- `docs/content/walplay-content-en-v1.md`
- `docs/content/walplay-content-es-v1.md`

Per document:

| Section | Required change |
| --- | --- |
| §9 Project Links / Enlaces del proyecto | Replace pending-demo text with the approved active demo URL, verification date `2026-12-15`, shared-URL language behavior (external app selects its language; Walfolio does not control or promise it). |
| Publication Readiness / Preparación para la publicación | Project Links row: ready/approved with GitHub source and Live Demo verified. Product presentation/status reflects Available/Disponible where stated. |
| Implementation Notes / Notas de implementación | Replace "keep the live demo pending" with render the approved Live Demo card alongside GitHub using the existing Project Link Card. Replace "must be presented as an evolving functional prototype" with evolving product under Available status, without implying feature completeness or production launch readiness. |
| Unchanged | Evolving-product narrative, implemented vs planned/exploratory capability distinctions, unrelated pending items (screenshots, architecture diagram, logo, accessibility, provider verification, third-party assets, etc.). |

No document may still state that the live demo is pending deployment or that the product must be
presented as an unpublished functional prototype. No document may add a feature-completeness or
production-launch claim.

## 3. Protected files

The following MUST NOT be modified by this feature:

- `docs/product-overview.md`
- `docs/design/*`
- `.specify/memory/constitution.md`

## 4. Verification

Automated contract tests may read the decision and content files (via Node `fs` or raw import) and
assert:

- D-025 exists and contains both exact URLs, `2026-12-15`, `Available`, `Disponible`, the same-URL
  language rule, D-012 reference, and D-018 supersession statement.
- Each of the three content documents contains its product's exact URL and verification date, and
  contains no stale phrases such as "live demo will be added", "pendiente de despliegue",
  "keep the live demo pending", or "evolving functional prototype" / "prototipo funcional en
  evolución".
- Protected files are absent from the feature diff.
