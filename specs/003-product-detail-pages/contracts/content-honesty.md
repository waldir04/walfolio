# Contract: Content Honesty and Publication

**Feature**: `003-product-detail-pages` | **Type**: Content, evidence, and publication contract

Product content is authored in the repository and version-controlled. It is honest, approved, and
traceable. No CMS, runtime content engine, backend, or automatic repository synchronization exists
(FR-010/FR-105).

## Record and approval schema

Every copy value, asset, destination, and claim is an approval-gated record:

| Field | Rule |
| --- | --- |
| `status` | `pending` or `approved` |
| `approvalReference` | Required and non-empty when `approved` |
| `notes` | Explains the blocking open item or the approval constraint |
| Translation keys | Copy resolves from the catalogue; no visible string is hardcoded in a component |

- A pending record never renders invented final copy.
- A pending record may render a clearly marked development marker while the page is non-release;
  the marker must disappear before publication.
- Pending claim/link records may hold null evidence ids, hrefs, or last-verified dates; an approved
  record requires those values to be non-null and the evidence to resolve. Pending records are not
  placeholders to delete from the repository.
- Approved content that is withdrawn or changed returns to `pending` until re-approved.

## Evidence

- Every published capability, technical, and process claim has an `EvidenceRecord` with source,
  verification date, and owner approval reference (FR-107).
- A claim without evidence does not publish. Absence of evidence is a content gap, never proof that
  a capability does not exist (A-015).
- Evidence records are not rendered.

## Capability states

- `implemented`, `in-progress`, and `planned` are explicit text states.
- Planned and in-progress items are never grouped with implemented items and never described as
  available, usable, released, or demonstrated (FR-030/FR-031).
- Any approved count and order is allowed; no fixed card count, percentage, or rating.

## Omission rule

| Region | Omitted when |
| --- | --- |
| Overview | No approved overview copy |
| Features | No approved, evidence-backed capability |
| Technical | No approved stack/architecture record |
| Process | No approved process material |
| Project links | No approved link |
| Sibling navigation | Sibling is not published |
| Introduction visual | No approved asset |

Omission removes the heading, container, and spacing. No placeholder stands in. No page claims an
empty set of features or links.

## Minimum publishable content set

A product page must not be published, linked, or indexed until all of the following are approved:

1. name (FR-015);
2. one-sentence description (FR-018);
3. problem statement (FR-019);
4. an owner-approved availability state drawn from the approved three-state vocabulary (D-012),
   shared with the landing card (FR-016/FR-017/FR-025);
5. approved path (FR-001);
6. approved page title and meta description (FR-088/FR-089).

Overview copy is **not** required; the region is omitted when absent. Everything else that is
rendered must also be approved with evidence. Publication additionally requires the shared-chrome,
base-URL, share-metadata, design-approval, and owner sign-off gates in spec Section 13.

## One shared source

- Status wording, product path, and the catalog's owner-published flag come from `entities/product`.
- The landing card, detail page, and sibling navigation read those values; they never duplicate
  status copy.
- The catalog `publication` flag must agree with the derived publication aggregate: a product marked
  `published` must have every Section 13 gate satisfied, and changing content back to pending must
  return the aggregate to draft. Tests assert both surfaces agree.
- Changing status updates one record, and tests assert both surfaces agree.

## Honesty rules

- No availability date, committed roadmap date, version schedule, completion percentage, user count,
  adoption, revenue, benchmark, testimonial, client, or business-impact claim without approved
  factual evidence (FR-022/FR-023/AC-015).
- No page implies release, general availability, or production readiness without owner confirmation.
- A prototype is described as a prototype (FR-026).
- A screenshot or caption never implies functionality that does not exist (FR-034/FR-035).
- Credentials, secrets, private endpoints, private configuration, internal hostnames, and personal
  data never appear in content, assets, or build output (FR-042/AC-024).

## Test fixtures

- Approved-content fixtures live under `src/test/fixtures/` and are imported only by tests.
- Fixtures must not be imported by production modules, included in a shipped chunk, or published.
- Contract tests assert that production source does not import the fixture directory.
- Fixtures exercise approved rendering and omission; they are not evidence of owner approval.

## Verification obligations

Automated:

- Every rendered capability carries a state and resolves to an evidence record.
- No planned/in-progress claim appears in the implemented group.
- Every conditional region is absent when its content is removed, with no heading or wrapper left.
- The publication aggregate is `false` while any minimum-set or rendered record is pending, false
  while design approval, shared-chrome finalization, base URL, share metadata, or owner sign-off is
  missing, and true only when every Section 13 gate is present.
- The catalog `publication` flag and the derived aggregate agree in tests.
- No fixture import in production; no hardcoded product copy in components.

Manual:

- Owner review of each product's content accuracy and sign-off before publication.
- Claim-by-claim traceability check against approved sources.
