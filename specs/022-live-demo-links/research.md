# Research: Public Live Demo Links and Availability Status

**Feature**: `022-live-demo-links` | **Date**: 2026-12-15

All Technical Context unknowns are resolved by the specification, the constitution, the existing
decision records, and the current repository implementation. No `NEEDS CLARIFICATION` remains.

## R1. Availability status as a single catalog source

**Decision**: Change both product records in `src/entities/product/model/catalog.ts` from
`statusKey: 'ecosystem.availability.functionalPrototype'` to
`statusKey: 'ecosystem.availability.available'`. Keep the approved product order (Walplay, Walday)
and `publication: 'published'`. Update the product record approval reference to `D-025`, which
supersedes D-018's status clause and re-records publication under the new decision; D-018's order
and publication rules otherwise remain consistent.

**Rationale**: The Home ecosystem cards, product detail header/introduction, and sibling navigation
already resolve status from this shared catalog (FR-001). Changing the single key guarantees
identical `Available` / `Disponible` wording across every production surface in both locales and
removes any risk of per-surface drift. The existing key `ecosystem.availability.available` already
resolves to `Available` in English and `Disponible` in Spanish, so no new copy is authored.

**Alternatives considered**:

- Editing each page/section separately: rejected; duplicates status and violates FR-001.
- Adding a fourth status state: rejected; D-012 and FR-005 preserve the three-state vocabulary.
- Changing i18n labels: rejected; the approved D-012 labels already exist in both catalogues.

## R2. Approving the existing pending demo link records

**Decision**: In `src/pages/product/model/content.ts`, replace the two pending demo records with
approved records using reference `D-025`:

- Walday: `id: 'walday-link-demo'`, `kind: 'demo'`,
  `href: 'https://walday.waldir04.workers.dev/'`, `lastVerified: '2026-12-15'`, `external: true`,
  `newContext: true`.
- Walplay: `id: 'walplay-link-demo'`, `kind: 'demo'`,
  `href: 'https://walplay.waldir04.workers.dev/'`, `lastVerified: '2026-12-15'`, `external: true`,
  `newContext: true`.

Both keep the existing `labelKey: 'product.linkKinds.demo'`, `cardLabelKey:
'product.linkCards.demo.label'`, and `descriptionKey: 'product.linkCards.demo.description'`. The
source/GitHub records stay byte-identical.

**Rationale**: The records, presenter resolution, card component, and localized copy already exist.
`toProjectLinkCardViews` filters only approved records with non-empty `href` and `lastVerified`
(`renderableLink`), so approving these two records renders the Live Demo card in the existing
GitHub-then-Live-Demo link order (FR-007–FR-013); the only later presenter/component change is the
owner-approved inline `GlobeIcon` destination branch for demo links. The
existing i18n values already match the approved labels/descriptions exactly:
`Live Demo` / `Explore the deployed application.` and `Demo en vivo` / `Explora la aplicación
desplegada.`.

**Alternatives considered**:

- Adding a new `liveDemo` field or component: rejected; duplicates the Project Link Card pattern and
  violates FR-011.
- Updating `ProductLinkCard`/`ProductLinks`: initially rejected; `ProductLinks` remains unchanged.
  A post-implementation owner-approved adjustment updates `ProductLinkCard` only to render the
  inline `GlobeIcon` destination icon for demo links, keeping the existing layout and external
  indicator (contract §4).
- Appending a locale query/path to the URLs: rejected; the spec requires byte-identical URLs and the
  external apps choose their language internally.

## R3. Same URL for both languages

**Decision**: Store one locale-independent `href` per product in the product content record. No
locale branch is added anywhere; both English and Spanish pages resolve the exact approved URL.

**Rationale**: `ProjectLink.href` is already locale-neutral and the URL is rendered verbatim by
`ProductLinkCard`. This satisfies FR-008, FR-009, and SC-004 by construction and avoids coupling
the external applications' internal language configuration to Walfolio's locale.

**Alternatives considered**:

- Per-locale URL maps: rejected; would introduce append/localized-path behavior contrary to the
  approval.
- Language claim copy: rejected; Walfolio must not imply control over the external app's language.

## R4. New decision record and supersession

**Decision**: Add `docs/decisions/D-025-live-demo-links-and-availability-status.md` in the existing
ADR table format. It records the owner approval, both definitive URLs, the 2026-12-15 verification,
the shared-URL-for-both-languages rule, the move of both products to Available, the preservation of
D-012's three-state vocabulary, and the supersession of D-018's status clause (decision 1) and
catalog approval reference, while D-018's order and publication decisions remain in force.

**Rationale**: FR-017 and Principle XV require durable architectural/decision records. D-018
explicitly stated neither product may claim Available until the owner approved a status change after
a real public deployment; D-025 is that subsequent approval and must be traceable without altering
D-012's vocabulary.

**Alternatives considered**:

- Editing D-018 in place: rejected; decisions are immutable historical records; new decisions
  supersede prior clauses.
- Relying only on the feature spec: rejected; the spec directory is transient, while decisions are
  durable governance records.

## R5. Content document updates

**Decision**: Update `docs/content/walday-content-v1.md`,
`docs/content/walplay-content-en-v1.md`, and `docs/content/walplay-content-es-v1.md`:

- §9 Project Links / Enlaces del proyecto: list the approved Live Demo URL as active, verified on
  2026-12-15, shared across both languages, noting the external app selects its own language and
  Walfolio does not control it.
- Publication Readiness tables: change `Project Links` from Partially ready / pending deployment to
  Approved/Ready with GitHub + Live Demo verified; reflect Available status where the product
  presentation is described.
- Implementation Notes: replace "keep the live demo pending" with "render the approved Live Demo
  card alongside GitHub using the Project Link Card"; replace the "must be presented as an evolving
  functional prototype" guidance with "present as an evolving product with Availability status,
  without implying feature completeness or production launch readiness".
- Preserve the evolving-product narrative, implemented-vs-planned capability distinctions, and all
  unrelated approval statuses (screenshots, architecture diagram, logo, accessibility, provider
  verification, etc.).

**Rationale**: FR-018 and SC-007 require the content records to stop describing the demo as pending
or requiring unpublished functional-prototype framing, while FR-006 preserves the honest narrative
and FR-019 keeps product-overview/design/constitution untouched.

**Alternatives considered**:

- Updating `docs/product-overview.md` or design docs: explicitly prohibited by FR-019.
- Rewriting capability claims: rejected; FR-006 keeps visible narrative and capability honesty
  unchanged beyond the status label.

## R6. Test strategy and stale assertions

**Decision**: Add one consolidated contract test
(`src/test/live-demo-links.contract.test.tsx`) covering FR-020 across both products and locales, and
update existing tests whose assertions encode the old pending-demo/functional-prototype state:

- `src/entities/product/model/catalog.test.ts` — status keys `available`, approval ref `D-025`.
- `src/test/project-link-card.contract.test.tsx` — exactly two cards, GitHub then Live Demo,
  localized labels/descriptions/accessible names, exact URLs, new-context attributes.
- `src/test/walday-links.contract.test.ts` and
  `src/test/walplay-links-publication.contract.test.ts` — approved demo records and Available
  status.
- `src/test/ecosystem.contract.test.tsx` — Available/Disponible on Home, zero Functional prototype.
- `src/test/walday-content.contract.test.tsx` and
  `src/test/walday-production-gating.contract.test.tsx` — replace "leaves demo unavailable" and
  "does not render demo/Available" with positive approved assertions.
- `src/pages/home/model/content.test.ts` and `presenters.test.ts` — update expected status key if
  they assert the catalog-derived value.
- `src/preview/model/previewProductContent.ts` — update review-fixture status literals to
  `Available` / `Disponible` (keeping the "Review example — not an owner claim" marker and preview
  isolation) so no locale surface retains the old wording.

The consolidated test also asserts absence of the Live Demo card on Home cards and footer and
keyboard/focus-visible behavior on detail pages, and verifies the decision/content documents contain
the approved URLs, date, Available status, and no stale pending-prototype guidance.

**Rationale**: FR-020 asks for automated coverage of all of the above. Reusing existing contracts,
updating stale expectations, and adding one focused contract avoids duplicating coverage while
ensuring no regression in routing, prerender, SEO, accessibility, responsive, motion, gallery, or
publication suites (FR-021).

**Alternatives considered**:

- Only adding a new test without updating stale ones: rejected; existing tests would fail because
  they assert the previous owner decision.
- Snapshot tests: rejected; brittle and not behavior-oriented (Principle VIII).
- Adding E2E/network checks: out of scope and prohibited from real network calls.
