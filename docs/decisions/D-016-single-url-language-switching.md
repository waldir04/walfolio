# D-016: Single-URL Language Switching

| Field | Value |
| --- | --- |
| Status | Superseded by D-017 (2026-12-03) |
| Date | 2026-12-03 |
| Owner | Walfolio owner |
| Related | `docs/product-overview.md` §7, §10 E8; `specs/003-product-detail-pages/spec.md` FR-094, AC-052, SHR-03, A-009; `specs/007-wal-product-detail-pages/spec.md` FR-103, C-08, OQ-007; Constitution Principle X, Principle VII, DEF-04; D-010, D-014 |

> **Superseded 2026-12-03 by D-017.** The owner reversed the single-URL decision and approved
> distinct `/es/` URLs plus build-time prerendering. This document is retained for history only; do
> not implement its single-URL/no-`hreflang` decisions.

## Context

D-010 approved full English/Spanish parity but did not approve a distinct Spanish URL, rendering
strategy, canonical, or `hreflang` architecture. Spec 003 and Spec 007 therefore rejected
language-specific URLs and emitted no `hreflang`, while Constitution Principle X still contained an
unconditional requirement to provide language alternates whenever Spanish is implemented. That
conflict was recorded as Spec 007 C-08 / OQ-007.

On 2026-12-03 the owner decided that Walfolio will use exactly one URL per section/page, using the
English path, and that changing language will never change the URL.

## Decisions

1. **One URL per page** — Every page and in-page section has exactly one URL. The English path is
   the canonical path. No Spanish path, query parameter, hash, or other language-specific
   destination is created.
2. **In-place language switching** — The language selector changes the active locale in place. The
   URL remains byte-identical for English and Spanish.
3. **No `hreflang` alternates** — Because no distinct Spanish URL exists, no `hreflang` alternate is
   emitted, even after an approved base URL exists. No canonical or alternate output is invented.
4. **Locale metadata** — The document `lang` attribute, title, description, share metadata, and all
   visible content follow the active locale and update without a full reload.
5. **Persistence** — The selected locale persists across internal navigation and reloads through the
   approved best-effort browser preference (`walfolio.locale`); it does not alter the URL.
6. **Constitution alignment** — Constitution Principle X was amended on 2026-12-03 so the language
   alternate requirement applies when Spanish is implemented through a distinct language URL. With
   the approved single-URL strategy, no alternate exists to emit.
7. **No other approvals** — This decision does not approve a base URL, canonical output, product
   content, translations, assets, links, availability states, or publication. Those remain governed
   by their own gates.

## Consequences

- Spec 003 FR-094, AC-052, SHR-03, A-009, D-006, and the release checklist are updated to record the
  single-URL/no-`hreflang` decision. The separate OI-16 composition approval is recorded in the
  design documents and Spec 007.
- Spec 007 C-08/OQ-007 is resolved by this decision; the implementation emits no `hreflang` and no
  language-specific URL.
- `hreflang`-based discovery is intentionally not provided; search engines see one URL whose
  rendered language follows the selected locale. This is an accepted plain-language consequence, not
  a conformance claim.
- Canonical output remains blocked until an approved absolute base URL exists.

## References

- `docs/decisions/D-010-full-bilingual-parity.md`
- `.specify/memory/constitution.md` Principle X and DEF-04
- `specs/003-product-detail-pages/spec.md`
- `specs/007-wal-product-detail-pages/spec.md`
