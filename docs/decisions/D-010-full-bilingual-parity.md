# D-010: Full Bilingual Parity

| Field | Value |
| --- | --- |
| Status | Accepted (owner decision) |
| Date | 2026-12-01 |
| Owner | Walfolio owner |
| Related | `docs/product-overview.md` §7, §10 E8, §12, §13 A1, §14 OD-01; `specs/002-portfolio-landing-page/spec.md`, `specs/003-product-detail-pages/spec.md`, `specs/004-bilingual-video-introductions/spec.md`, `specs/005-life-outside-code/spec.md`; Constitution Principle VII and DEF-04; D-002, D-003, D-007; OI-10 |

## Context

The Product Overview confirmed that English and Spanish are both intended site experiences, but left
the depth of the Spanish experience open as OD-01. Section content, metadata, the language switcher,
and the product and video features were therefore written to tolerate partial Spanish with a per-key
English fallback while OD-01 remained open.

On 2026-12-01 the owner resolved OD-01 in favour of full bilingual parity from the initial public
release.

## Decisions

1. **Full parity** — English and Spanish MUST provide equivalent experiences from the initial public
   release. Parity applies to the landing page, the Walday and Walplay product detail pages, the
   video introductions, navigation and the language switcher, metadata, SEO and social sharing
   content, and the footer and contact sections.
2. **Equivalent, not literal** — Each language MUST read naturally and idiomatically. Translations
   MUST NOT be strictly literal where a natural rendering communicates the same meaning, tone, and
   claim. Neither locale may omit a section, claim, capability, link, status, or interaction that the
   other locale presents. Product names, technologies, and proper nouns remain unchanged across
   languages.
3. **Approval and fallback** — Both the English and Spanish versions of all required content MUST be
   owner-approved before release. Machine translation is prohibited. Per-key English fallback
   remains a runtime defect safeguard; it is not an approval path, a publication state, or a
   substitute for missing Spanish content.
4. **No content approval by this decision** — This decision resolves the depth of the Spanish
   experience only. It approves no copy, no asset, no product fact, no contact destination, and no
   metadata value. Every content record still requires the approval described in its governing
   specification.
5. **Navigation and switcher** — The header language switcher remains required at every supported
   width under D-002. It continues to switch locale in memory without changing the URL or selecting
   a router. Full parity does not authorize canonical or `hreflang` output while the base URL is
   unapproved, and it does not decide a distinct Spanish URL strategy.
6. **Metadata, SEO, and social sharing** — Each page and locale MUST have an approved title,
   description, and social sharing record, and the document language MUST match the active locale.
   Fallback remains defect handling only. Canonical and language-alternate output remain governed by
   the approved base URL and a distinct Spanish URL strategy.
7. **Footer and contact** — Footer, contact, legal, and navigation labels MUST be complete in both
   languages. This decision does not approve any contact destination or mechanism; OD-02 was open
   at the time of this decision.
   *Amended 2026-12-01 by D-011:* OD-02 is resolved to direct contact links only. This decision still
   approves no contact destination; destination URLs and labels remain owner-approved content.
8. **Product detail pages** — Walday and Walplay MUST present equivalent, complete content in both
   languages. Product status wording MUST match the landing card in the same locale. This decision
   does not supply product facts, evidence, visuals, or links.
9. **Video introductions** — Both language versions and their posters remain required by D-003 and
   the video specification. All section copy, labels, accessible names, error messages, and the
   caption-limitation notice MUST exist in both site languages. The video-language control remains
   independent of the site interface language.
10. **Scope boundaries** — This decision adds no third language, i18n library, router, rendering
    strategy, backend, CMS, or analytics. It does not change existing approved copy, including the
    Life Outside Code content approved by D-007.

## Superseded governing text

- Product Overview §14 OD-01 is resolved as option (a): full content parity in both languages.
- Product Overview §10 E8, §12 principle 7, and §13 A1 no longer describe Spanish depth as open.
- Design implementation-decisions E8, §9.5, and OI-10 no longer describe Spanish depth as open.
- Component-inventory statements that make the language switcher conditional on Spanish being
  implemented are superseded; the switcher is required.
- Specification statements that forbid assuming or claiming Spanish parity (Spec 002 FR-108 and
  A-007; Spec 003 FR-104, A-008, SHR-03, and OQ-03; Spec 004 VOQ-09 and the associated depth
  statements) are superseded. Their fallback and owner-approval rules remain in force as defect
  safeguards.
- Existing decisions that govern how parity is delivered are preserved: D-002 for switcher
  behavior and metadata updates, D-003 for video captions and transcripts, and D-007 for the Life
  Outside Code copy.
- Constitution Principle VII and DEF-04 were amended on 2026-12-01 to record full English/Spanish
  parity as the approved requirement (constitution version 1.1.0). The amendment preserves distinct
  Spanish URL, rendering, canonical, and `hreflang` architecture as separate deferred decisions.

## Consequences

- Full bilingual parity becomes a release gate for the landing page, both product pages, the video
  section, navigation, metadata and social sharing, and footer/contact content.
- Missing Spanish or English content is now a content gap that blocks release, not an accepted
  partial experience. The content gaps listed in the Product Overview and affected specifications
  remain open until the owner supplies and approves the missing material.
- Canonical and `hreflang` output, distinct Spanish URLs, and the production base URL remain
  separately governed open items and are not resolved here. *Amended 2026-12-02 by D-014:* The
  accessibility target is resolved separately as a WCAG 2.2 AA internal target with no public
  conformance claim.
- Documentation references are updated to record this decision. No application code, content
  record, asset, or test is changed by this decision, and implementation remains subject to review.
