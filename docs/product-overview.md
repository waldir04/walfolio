# Walfolio — Product Overview

**Document type**: Product definition
**Status**: Draft
**Last updated**: 2026-12-01
**Owner**: Waldir

---

## 1. Document Purpose and Status

This document defines *what* Walfolio is and *why* it exists. It covers product vision, audience, scope, and product-level requirements.

It deliberately does **not** cover:

- Technical architecture, frameworks, hosting, or build tooling — those belong in `constitution.md` and the technical specification.
- Agent or contributor working rules — those belong in `AGENTS.md`.
- Per-feature behavior and acceptance criteria — those belong in `/specs/*`.

### Status legend

Every substantive statement in this document carries one of these labels or sits under a section that does:

| Status | Meaning |
| --- | --- |
| **Confirmed** | Explicitly stated by the project owner and treated as a requirement. |
| **Proposed** | Suggested direction awaiting approval; may change or be dropped. |
| **Open** | Undecided. Listed in [Section 14](#14-open-decisions) with an identifier; no assumption should be made. |

Where a statement is unlabeled, the section heading defines its status.

### SDD workflow context

Walfolio is built using Spec-Driven Development. The intended flow is:

**Figma → Design Analysis → Specification → Implementation → Visual Validation**

This document is the product-level input to that flow. It precedes design analysis and feature specifications; it does not replace them.

---

## 2. Product Summary

**Confirmed**

Walfolio is a personal developer portfolio belonging to Waldir, a Senior Frontend / Web UI Developer.

The site exists to present:

- Professional experience and technical approach.
- Technical skills and frontend expertise.
- Personal projects and products from the Wal ecosystem.
- Professional journey, interests, and personality.

Walfolio is a **personal brand website**, not a commercial landing page for the Wal ecosystem. Wal products appear as work being built by the site's owner, not as offerings being marketed or sold.

---

## 3. Brand Structure

**Confirmed**

Three distinct concepts must remain visually and verbally separate:

| Level | Name | Role |
| --- | --- | --- |
| Personal brand | **Waldir** | The individual. Voice, authorship, professional identity. |
| Product ecosystem | **Wal** | The family of products built by Waldir. |
| Portfolio project | **Walfolio** | This website. The presentation layer for both of the above. |

Implications:

- The portfolio speaks in Waldir's first person.
- The Wal ecosystem is presented *within* the portfolio as a body of work, with its own subsection and detail pages.
- Walfolio must never read as the Wal ecosystem's marketing site, pricing page, or product funnel.

---

## 4. Product Vision

**Confirmed**

Walfolio should accomplish four things:

1. **Communicate professional identity** — who Waldir is as a developer, clearly and credibly.
2. **Demonstrate frontend capability** — the site itself is evidence of design-to-code skill, not merely a description of it.
3. **Present the products being built** — an honest, current view of the Wal ecosystem.
4. **Document the process** — serve as a working example of shipping a real interface through Spec-Driven Development.

The fourth point is a deliberate constraint on ambition: the project should stay small enough that the specification and validation steps are genuinely exercised rather than nominal.

---

## 5. Audience and Expectations

**Proposed** audience set, based on the target audiences identified in the project context. It is not a confirmed prioritization and does not exclude other visitors. Expected findings are **Proposed** content priorities.

| Audience | What they need | Where they should find it |
| --- | --- | --- |
| Technical recruiters | Role fit, seniority, stack relevance, location/availability, a fast way to make contact | Hero, Skills, Experience, Contact |
| Hiring managers | Evidence of ownership and delivery, scope of past work, communication quality | Hero, Experience, About |
| Engineering leads | Depth of frontend judgment, practices, trade-off reasoning, code quality signals | Experience, Skills, About, the site's own implementation |
| Software development teams | Collaboration style, working principles, reliability | About, Experience, Contact |
| Developers and peers | Interesting projects, technical curiosity, the Wal ecosystem, the SDD approach | Wal Ecosystem, About, Life Outside Code |

Cross-cutting expectation: from the opening section onward, a visitor should be able to establish **who this person is, what they do, and how to reach them** without reading through extended narrative. Identity and a contact path must not be buried deep in the page. This is a usability objective, not a viewport measurement.

---

## 6. Design Reference and Fidelity Intent

**Confirmed**

The primary visual reference is the **Airfolio** portfolio template, available in this repository as seven exported JPG references.

- The intention is to implement the original design **faithfully**, adapting content, imagery, and selected sections to Waldir's personal brand.
- The template is **not** loose inspiration. Proposing a different visual identity is out of scope for this project.
- Fidelity is evaluated during a dedicated Visual Validation step against the reference, not by subjective preference during implementation.
- Fidelity refers to visual structure and design language — section layout patterns, visual hierarchy, band rhythm, diagonal transitions, spacing, and composition. It does not require reproducing Airfolio's original commercial content, sections, or functionality (D-013).

**Resolved 2026-12-02**

The reference section order, naming, and layout composition are documented in `docs/design/design-reference.md` §5, based on the seven exported JPG references of record. The Walfolio mapping — which sections are kept, adapted, added, or omitted — is recorded in `docs/design/implementation-decisions.md` §4. Section order and mapping are resolved by **OD-05** / **D-013**; per-section visual fidelity remains Proposed pending visual validation.

This document describes **Walfolio's intended sections**, not a claim about what the template contains.

---

## 7. Site Structure

**Confirmed**: the one-page portfolio is the primary surface, and the subjects below correspond to confirmed product intent — professional experience, skills, the Wal ecosystem, personal journey and interests, and a way to make contact.

**Resolved**: this section set and its order (OD-05 / D-013). **Proposed**: each section's visual composition, pending visual validation.

| # | Section | Content intent | Composition status | Purpose | Content expectation |
| --- | --- | --- | --- | --- | --- |
| 1 | Hero / Introduction | Confirmed | Proposed | Establish identity and value proposition immediately | Professional introduction, main value proposition, profile photograph, primary contact or navigation action |
| 2 | Skills and Capabilities | Confirmed | Proposed | Make technical breadth legible | Technical skills, frontend expertise, development practices |
| 3 | About Me | Confirmed | Proposed | Explain background and approach | Professional background, development philosophy, motivations |
| 4 | Professional Experience | Confirmed | Proposed | Prove seniority and delivery history | Work history, relevant projects, responsibilities, technologies, contributions |
| 5 | Wal Ecosystem | Confirmed | Proposed | Showcase products being built | Ecosystem introduction, product cards, product status, links to detail pages |
| 6 | Video Introductions | Proposed | Conditional | Human, spoken introduction | Spanish introduction, English introduction; captions and transcripts are future enhancements, with the limitation disclosed at launch (D-003) |
| 7 | Life Outside Code | Confirmed | Proposed | Add personality and memorability | Owner-approved note about Zelda (D-007); one optional photograph |
| 8 | Contact | Confirmed | Proposed | Convert interest into contact | Professional contact information, professional and social links |

How to read the status columns:

- **Content intent** — the subject must be represented somewhere on the site. "Confirmed" means that obligation comes from the confirmed product context, not that this section is the approved way to satisfy it.
- **Composition status** — this named section, at this position, with this composition. Inclusion and order are resolved by OD-05 / D-013; the composition remains Proposed or Conditional pending visual validation.

Notes:

- Section **order** is fixed by D-013 (2026-12-02): Header → Hero → Skills and Capabilities → About Me → Professional Experience → Wal Ecosystem → Video Introductions → Life Outside Code → Contact → Footer. The video section placement after Wal Ecosystem and before Contact is owner-confirmed by D-004 (2026-11-30); Life Outside Code is placed after Video Introductions and before Contact by D-008.
- Skills and Capabilities, About Me, and Professional Experience are independent sections and MUST NOT be merged or consolidated (D-013). Content validation may adjust content within a section but not the section set or order. The depth of experience and skills content is a separate open question (OD-08).
- **Video Introductions** (row 6) is conditional on the video content: it ships only if the
  owner-approved videos exist at build time, and it is dropped rather than stubbed if they do not
  (OD-10). Captions and transcripts are future enhancements and do not block publication; the
  absence of captions is disclosed as a known accessibility limitation (D-003).
- **Life Outside Code** (row 7) is included in the MVP by D-007 (2026-12-01) and placed after Video
  Introductions and before Contact by D-008. The English and Spanish heading and note are
  owner-approved. The compact split layout is approved as a Proposed extension, not Airfolio-verified
  (D-009). One photograph of Zelda is optional and not yet selected; the section may ship without it.
  No navigation entry is added.
- **Bilingual parity** — every section and every product page must provide equivalent English and
  Spanish experiences in the initial public release (E8 / D-010). Missing content in either language
  blocks release; the per-key English fallback is a defect safeguard only.

---

## 8. Wal Product Ecosystem

**Confirmed**

The portfolio presents the Wal ecosystem as a set of products in progress, each with its own detail page.

### Structure

- The one-page portfolio contains an **ecosystem section** that introduces Wal and lists available product entries.
- Each listed product links to a **dedicated product page** with a fuller description.
- The structure must accept **additional products** in the future without redesigning the section or the page template. A new product is a new entry plus a new page, not a new layout.

### Initial products

| Product | Described as | Maturity |
| --- | --- | --- |
| **Walday** | A daily planning application | Not yet approved (OD-04) |
| **Walplay** | A personal streaming-related application | Not yet approved (OD-04) |

### Content rules

- Descriptions must reflect **actual maturity**. No feature may be presented as available, released, or usable unless it is.
- Status language must be explicit and visible on both the ecosystem section and the product page, using one of the three owner-approved availability states — In development, Functional prototype, or Available — with the same label in each locale (D-012).
- No availability dates, roadmaps with committed dates, user counts, or traction claims are to be published.
- No screenshots or demos may imply finished functionality that does not exist.

**Vocabulary approved (D-012)**: product availability uses three states — In development, Functional prototype, and Available — with natural English and Spanish labels. **Open**: each product's current state, its description, and whether any product has a public destination to link to remain undecided (OD-04). No product state is assigned by this document.

---

## 9. Product Goals

**Confirmed** as product goals, derived from the stated purpose of the project. These are directional, not measurable targets.

1. Present Waldir's professional experience and technical capabilities clearly.
2. Strengthen his professional online presence with a credible, current reference point.
3. Showcase real projects and the technical decisions behind them.
4. Demonstrate the ability to translate a Figma design into a functional, faithful interface.
5. Demonstrate Spec-Driven Development as a working practice, through this project's own artifacts.
6. Make it straightforward for recruiters and potential collaborators to make contact.
7. Establish a scalable structure for presenting future Wal products.

No quantitative targets, conversion goals, traffic expectations, or performance scores are defined here. Whether any measurement or quantitative target is adopted at all is **OD-09**.

---

## 10. MVP Scope

**Confirmed** scope boundary. Item-level classification is **Proposed** and derived from the confirmed context.

### Essential

The MVP is complete when all of the following are true:

- **E1 — Responsive one-page portfolio** served as the primary experience, usable on mobile, tablet, and desktop.
- **E2 — Core content sections** present and populated with real content: Hero, Skills and Capabilities, About Me, Professional Experience, Wal Ecosystem, Contact. Their inclusion and order are resolved by OD-05 / D-013; Skills, About, and Experience must not be merged or consolidated. Per-section visual composition remains Proposed pending visual validation; content depth follows OD-08.
- **E3 — Two Wal product detail pages**, one each for Walday and Walplay, reachable from the ecosystem section, describing each product at its true maturity.
- **E4 — Contact path**: at least one working, verifiable route to reach Waldir, using direct contact links only: email (`mailto:`), LinkedIn, GitHub, or another channel explicitly approved by the owner. Contact forms, backend message handling, external form services, and message storage are excluded. The owner resolved **OD-02** as direct contact links (D-011). Individual destination URLs and labels remain owner-approved content.
- **E5 — Basic SEO**: meaningful page titles, descriptions, shareable link metadata, semantic document structure, and one indexable page per published product.
- **E6 — Accessibility baseline**: keyboard-operable navigation and controls, sufficient color contrast, alternative text for imagery, visible focus states, correct heading structure, and captions on published video where they are supplied. WCAG 2.2 AA is the internal design, development, and validation target for all published pages and both locales (OD-06 / D-014); no public conformance is claimed. The video introductions ship without captions as a disclosed known limitation (D-003), and that audiovisual exception does not exclude the rest of the section from validation.
- **E7 — Honest presentation**: every claim about experience, skills, and product status is accurate, and no unfinished capability is implied to be available.
- **E8 — Full bilingual parity**: English and Spanish MUST provide equivalent experiences in the initial public release, covering the landing page, both Wal product detail pages, the video introductions, navigation and the language switcher, metadata, SEO and social sharing content, and the footer and contact sections. The owner resolved **OD-01** as full content parity (D-010). Both language versions MUST be owner-approved before release; per-key English fallback is a defect safeguard, not an approval or release path.

### Conditional

- **C1 — Bilingual video introductions** (site section 6, Video Introductions), shipped when the owner-approved English and Spanish videos are available; captions and transcripts are future enhancements and do not block publication (D-003).
- **C3 — Additional Wal product entries**, only if a third product reaches a state where an honest page can be written.

### Included by owner decision

- **C2 — Life Outside Code** (site section 7), included in the MVP by D-007 (2026-12-01). The English and Spanish heading and note are owner-approved. One photograph of Zelda is optional and not yet selected; the section may publish without it. The position is recorded by D-008 (after Video Introductions and before Contact; after Wal Ecosystem when Video Introductions is omitted). The compact split layout is approved as a Proposed extension by D-009 and is not Airfolio-verified.

### Deferred

Not part of the MVP. These are not permanent exclusions unless a section states otherwise:

- Additional Wal product detail pages beyond the two initial products.
- Languages beyond English and Spanish.
- Rich media beyond portrait photography and the optional introduction videos.
- WebVTT captions and transcripts for the introduction videos — future accessibility enhancements;
  the MVP discloses their absence (D-003).
- Analytics or measurement instrumentation — none is included in the MVP unless OD-09 permits it.

### MVP readiness signals

Because no numeric targets are permitted, readiness is assessed qualitatively:

- A first-time visitor can state who Waldir is and what he does after reading the Hero and one adjacent section.
- A recruiter can reach a contact action without searching.
- Both Wal product pages accurately describe an unfinished product without overstating it.
- Both language versions present equivalent content, navigation, metadata, and sharing information; neither locale is a reduced experience.
- The rendered site can be compared side by side with the design reference and defended in a visual review.
- Every required section is populated — no placeholder marketing copy, no lorem ipsum, no "coming soon" panels standing in for missing content.

---

## 11. Out of Scope

**Confirmed** exclusions for the initial portfolio. Each is a deliberate boundary, not an oversight.

| Excluded | Reason |
| --- | --- |
| User registration and authentication | No user accounts exist in a portfolio; there is nothing to authenticate for. |
| Administrative dashboards | Content is authored by one person in the repository; an interface for editing it adds no product value. |
| Custom backend services and APIs | The initial portfolio is a presentation surface; presenting content does not require a server that this project builds or operates. This is an **MVP scope decision**, not a permanent architectural restriction — a later approved feature that genuinely needs server capability would be a change to this scope, not a workaround smuggled into implementation. |
| Content management systems | Conflicts with SDD-authored, version-controlled content for this project (see C3 in Section 10). Adopting one would be a scope change, not an implementation detail. |
| Contact forms and message handling | Resolved by OD-02 / D-011: direct contact links only (email, LinkedIn, GitHub, or another owner-approved channel). No form, backend message handling, external form service, or message storage. |
| E-commerce, pricing, or checkout | Walfolio is explicitly not a commercial surface for the Wal ecosystem. |
| Complex interactive features unrelated to presentation | Motion, effects, or interactions that do not serve communication, fidelity, or navigation are excluded regardless of novelty. |
| Advertising, remarketing, and monetization scripts | Walfolio is not a commercial surface (Section 2), so ad delivery and monetization are excluded. |
| Blog, articles, or changelog | Not part of the confirmed purpose. May be reconsidered later, but not by assumption. |

One adjacent item is deliberately **not** in this list, because it depends on an open decision:

- **Analytics and tracking** are not excluded here. Whether any analytics or measurement is permitted at all is **OD-09**. Only advertising and monetization scripts are excluded outright, as listed above.

Any addition to this list requires explicit owner approval and should be recorded as a change to this document, not decided inside an implementation task.

---

## 12. Product Principles

**Confirmed** principles. These govern product decisions only.

1. **Design fidelity** — the reference design is implemented as designed; deviations are deliberate, documented, and justified.
2. **Responsive experience** — the portfolio is fully usable at every realistic viewport, not a desktop layout that degrades.
3. **Accessibility** — the site is usable with a keyboard, with a screen reader, and at low vision; accessibility is a requirement, not a polish pass. WCAG 2.2 AA is the internal design, development, and validation target for all published pages and both locales; it is not a public conformance claim. The missing video captions remain a disclosed limitation (D-003), and OI-15 remains a separate open design decision (OD-06 / D-014).
4. **Performance** — pages load quickly on ordinary connections and devices; heavy media is used only where it earns its cost.
5. **Maintainability** — content and structure can be updated by one person without specialist knowledge or ceremony.
6. **Honest presentation** — no inflated titles, invented achievements, or implied product availability. Accuracy outranks impressiveness.
7. **Full bilingual experience** — English and Spanish provide equivalent, natural-reading experiences from the initial release, not a primary language with a reduced translation. Full parity is an owner decision (OD-01 / D-010).
8. **Simple navigation** — a visitor always knows where they are and how to move or make contact.
9. **Reusable product structure** — adding a Wal product is a content exercise, never a redesign.
10. **The site is the proof** — because the portfolio claims frontend skill, its own quality is part of the product, not a separate concern.

How these principles are technically satisfied is defined in `constitution.md` and the technical specification, not here.

---

## 13. Assumptions

**Proposed** — defaults carried in this document, except items explicitly marked resolved by an owner decision. Each remaining proposed default is falsifiable; if any is wrong, the affected section must be revised.

- **A1** — English is the primary language of this document and the default site experience; Spanish is supported with full content parity from the initial public release (OD-01 / D-010). Both locales require owner-approved content.
- **A2** — Walday and Walplay detail pages are internal pages of Walfolio. No external product URLs are assumed to exist.
- **A3** (resolved 2026-12-01 by D-011) — Contact uses direct contact links only: email (`mailto:`), LinkedIn, GitHub, or another channel explicitly approved by the owner. No contact form, backend message handling, external form service, or message storage is part of the MVP. Individual destination URLs remain owner-approved content (OQ-06); the invitation and link labels remain owner-approved content (OQ-13 / OI-09).
- **A4** — All copy, photography, video, and personal imagery are supplied by the owner; any future captions or transcripts are owner-supplied or owner-approved. They are content dependencies, not deliverables of this document.
- **A5** — The one-page portfolio is the entry point; product detail pages are shallow, content-only pages reached from it.
- **A6** — No analytics or tracking is included in the MVP by default. This is a proposed default, not a confirmed exclusion: whether measurement is permitted at all is OD-09, and video hosting is OD-03. Advertising and monetization scripts remain excluded outright (Section 11).
- **A7** — All content is authored in the repository and version-controlled. There is no editorial interface (consistent with Section 11).
- **A8** — The site is publicly accessible and indexable; there is no gated or private area.

---

## 14. Open Decisions

**Open and resolved** — no assumption should be made about any entry still open. Resolved entries are retained for traceability, and each entry is listed with its impact so it can be closed before the relevant specification work begins.

| ID | Decision | Options | Blocks |
| --- | --- | --- | --- |
| **OD-01** | Depth of the Spanish experience | **Resolved 2026-12-01**: (a) full content parity in both languages across the landing page, product detail pages, video introductions, navigation, metadata/SEO/social sharing, and footer/contact; translations natural rather than literal; product names, technologies, and proper nouns unchanged (D-010) | All section content models; release gate |
| **OD-02** | Contact mechanism | **Resolved 2026-12-01**: (a) direct contact links only — email (`mailto:`), LinkedIn, GitHub, or another channel explicitly approved by the owner; no contact form, backend message handling, external form service, or message storage (D-011) | Contact mechanism resolved; individual destination URLs (OQ-06) and labels/invitation copy (OQ-13 / OI-09) remain owner-approved content |
| **OD-03** | Video hosting | **Resolved 2026-11-30**: (b) self-hosted files served from the site's own static hosting; no external platform embed | Conditional item C1; privacy and performance trade-offs |
| **OD-04** | Walday and Walplay status wording | **Partially resolved 2026-12-02**: the three-state availability vocabulary is approved — In development, Functional prototype, Available — with natural English and Spanish labels (D-012). Still open: each product's current state, its description, and whether any public destination exists to link to. This decision assigns no product state | Ecosystem section copy and both product pages remain blocked by the per-product state, description, and destination |
| **OD-05** | Airfolio section mapping | **Resolved 2026-12-02**: the section mapping and fixed order are approved (D-013). Retained Airfolio sections keep their relative reference order; Video Introductions and Life Outside Code are approved extensions at their D-004/D-008 positions; Skills, About Me, and Professional Experience remain independent and may not be merged. Per-section visual fidelity remains Proposed pending visual validation | Nothing remains blocked for order or mapping; per-section visual validation and content validation (OI-02) remain open |
| **OD-06** | Accessibility conformance target | **Resolved 2026-12-02**: WCAG 2.2 AA is the internal accessibility design, development, and validation target for all published pages and both locales; no public conformance claim is made; D-003 keeps the missing video captions as a documented audiovisual exception while the rest of the video section remains in scope; no external audit is required for the MVP; OI-15 remains independent and open (D-014) | E6 acceptance criteria resolved as an internal target; OI-15 remains a separate design decision |
| **OD-07** | Inclusion of "Life Outside Code" | **Resolved 2026-12-01**: (a) in MVP; see D-007 | Conditional item C2 (now included) |
| **OD-08** | Depth of experience and skills content | Per-role detailed history versus a summarized senior-level narrative | Skills and Capabilities and Professional Experience sections |
| **OD-09** | Measurement | Whether any analytics or success measurement is permitted at all; if permitted, which signals are acceptable and whether a third-party service is involved | Privacy posture; E5 and Section 9; the deferred analytics item in Section 10 |
| **OD-10** | Availability of introduction videos | Which language versions exist; the owner committed to both English and Spanish on 2026-11-30. Captions (WebVTT) and transcripts are future enhancements and do not gate publication (D-003) | Conditional item C1 |

---

## 15. Related Documents

| Document | Relationship |
| --- | --- |
| `constitution.md` | Defines engineering principles and non-negotiables. This document defers all technical expression to it. |
| `AGENTS.md` | Defines how contributors and agents work in this repository. Not duplicated here. |
| `/specs/*` | Feature-level specifications and acceptance criteria derived from this overview. |
| Airfolio reference exports | Visual source of truth for layout and styling: the seven JPG exports in `docs/design/references/airfolio/`. Mapping and order are resolved by OD-05 / D-013. No accessible Figma source is assumed (OI-01). |

### Change policy

This document is the product source of truth. Changes to vision, audience, scope, or the out-of-scope list should be made here first, with the owner's approval, before appearing in a feature specification.
