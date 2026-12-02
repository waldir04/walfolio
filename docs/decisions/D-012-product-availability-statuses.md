# D-012: Product Availability Statuses

| Field | Value |
| --- | --- |
| Status | Accepted (owner decision) |
| Date | 2026-12-02 |
| Owner | Walfolio owner |
| Related | `docs/product-overview.md` §8, §10 E3/E7, §12 principle 6, §13 A2, §14 OD-04; `docs/design/implementation-decisions.md` §5.6, §7.4, §9.5, OI-07; `docs/design/component-inventory.md` §9, §11.1, §11.2; `docs/design/design-system.md` §7; `specs/002-portfolio-landing-page/spec.md` FR-050, FR-098, OQ-05, `data-model.md` §5; `specs/003-product-detail-pages/spec.md` §1, A-007, OQ-01, WLD-04, WLP-04, `data-model.md` §1/§3, `contracts/content-honesty.md`; Constitution Principle XI and DEF-10; D-010, D-011 |

## Context

OD-04 left the Walday and Walplay status wording open: which label each product uses, which
description accompanies it, and whether any public destination exists to link to. The Product
Overview recorded "In development" for both products, but that value was never approved as a
per-product availability state under OD-04.

On 2026-12-02 the owner approved a single three-state availability vocabulary for Walfolio. This
decision approves that vocabulary only. It does not approve a state, description, URL, or public
access claim for either product.

## Decisions

1. **Three states only** — Walfolio MUST present product availability using exactly these three
   states. No additional state may be introduced without a new owner-approved product decision.
2. **State meanings** — The states mean:
   - **In development** — The product does not yet have a functional, demonstrable version.
   - **Functional prototype** — The product has a functional, demonstrable version, but it is not
     publicly available.
   - **Available** — The product has a publicly accessible version.
3. **Bilingual labels** — Each state has a natural English and Spanish label that preserves the
   same meaning in both languages:

   | State | English label | Spanish label |
   | --- | --- | --- |
   | In development | In development | En desarrollo |
   | Functional prototype | Functional prototype | Prototipo funcional |
   | Available | Available | Disponible |

   The labels are natural equivalents in each language and preserve the same meaning. Product names,
   technologies, and proper nouns remain unchanged across languages.
4. **Consistent cross-surface use** — The landing page ecosystem card and the product detail page
   MUST present the same state and label for a product in the same locale. The two surfaces cannot
   diverge (D-010).
5. **No current product state is assigned** — This decision assigns no state to Walday or Walplay.
   The state of each product remains pending explicit owner approval. No state may be inferred from
   implementation progress, repository state, previously drafted wording, screenshots, demos, or
   earlier discussions.
6. **Separate approval required** — Each product's actual state requires a separate explicit owner
   approval and the content approval record required by the governing specification (OD-04; Spec
   002 OQ-05; Spec 003 OQ-01, WLD-04, WLP-04). This decision approves no product status, product
   description, availability claim, or evidence record.
7. **No public destination approved** — This decision approves no product URL and makes no claim
   that either product is publicly accessible. Whether any product has a public destination to link
   to remains open (OD-04; DEF-12; Spec 002 OQ-05; Spec 003 OQ-01).
8. **Full bilingual parity preserved** — D-010 remains in force. When a product state is approved,
   its English and Spanish labels and its surrounding status content MUST both be complete and
   owner-approved. Fallback is a defect safeguard, not an approval path.
9. **Direct contact links preserved** — D-011 remains in force. This decision does not change the
   contact mechanism, destinations, labels, or any other contact requirement.
10. **Scope boundary** — This decision adds no state, feature, product fact, URL, backend, CMS,
    authentication, analytics, form service, or third language. It approves vocabulary only.

## Superseded governing text

- Product Overview §8 no longer treats "In development" as an approved per-product maturity value.
  The three-state vocabulary is approved; each product's state remains pending owner approval.
  §14 OD-04 is partially resolved: the vocabulary is resolved by this decision, while per-product
  state, descriptions, and public destinations remain open.
- Design implementation-decisions §5.6, §7.4, §9.5, and OI-07 no longer describe the status
  vocabulary as open. The per-product state and descriptions remain Open.
- Component-inventory §9, §11.1, and §11.2 and design-system status-label guidance no longer
  describe the vocabulary as open; they use the approved three-state vocabulary and keep the
  per-product state Open.
- Spec 002 FR-050, FR-098, OQ-05, and the `ProductEntry.statusKey` model rule no longer treat the
  status vocabulary as open. The per-product state and description remain open.
- Spec 003 §1, A-007, OQ-01, WLD-04, WLP-04, and the `ProductStatusRecord` model rule no longer
  treat the status vocabulary as open. No maturity label is assumed for either product, and the
  per-product state remains open.
- Constitution Principle XI and DEF-10 record the approved vocabulary while preserving the rule
  that assigning a product's state is an owner product decision, not an engineering choice
  (constitution version 1.1.2).

## Consequences

- Engineering may implement a three-state availability presentation and reject any other status
  wording. It still cannot assign a state to a product.
- Walday and Walplay cannot publish, and their landing cards cannot present a final status, until
  the owner approves each product's state, description, and any public destination.
- No product is described as available or publicly accessible by this decision.
- This decision changes documentation only. No application code, content record, asset, or test is
  changed, and implementation remains subject to review.

## References

- `docs/product-overview.md` §8, §10, §12, §13, §14
- `docs/design/implementation-decisions.md` §5.6, §7.4, §9.5, OI-07
- `docs/design/component-inventory.md` §9, §11.1, §11.2
- `docs/design/design-system.md` §7
- `specs/002-portfolio-landing-page/spec.md` §4.7, §8, §9, `data-model.md` §5
- `specs/003-product-detail-pages/spec.md` §1, §5.2, §9, §10, §11, `data-model.md` §1/§3, `contracts/content-honesty.md`
- `.specify/memory/constitution.md` Principle XI, DEF-10
- `docs/decisions/D-010-full-bilingual-parity.md`, `docs/decisions/D-011-direct-contact-links.md`
