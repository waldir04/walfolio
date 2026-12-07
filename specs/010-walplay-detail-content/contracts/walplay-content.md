# Contract: Walplay Editorial Content and Feature Status

**Feature**: `010-walplay-detail-content`  
**Scope**: `src/pages/product/model/{content,presenters,pageView}.ts`, `src/pages/product/ui/ProductPage.tsx`, `src/pages/product/ui/sections/{ProductProcess,ProductSiblingNav}.tsx`, `src/shared/i18n/{en,es}.ts`

---

## 1. Section Mapping

All ten approved content-document sections render inside the existing eight page regions in the preserved order:

| Content-document section | Existing page region | Model field |
| --- | --- | --- |
| §1 Product Introduction | `introduction` (H1 + description) | `editorialDescription` |
| §2 The Challenge | `introduction` (secondary heading) | `problem` |
| §3 Who It's For | `introduction` (secondary heading) | `audience` |
| §4 Overview | `overview` | `overview` |
| §5 Product Experience | `gallery` | `screenshots` |
| §6 Features & Capabilities | `features` | `capabilities` |
| §7 Technical Implementation | `technical` | `technical` + `architectureDiagram` |
| §8 Design and Development Process | `process` | `processIntro` + `process` |
| §9 Project Links | `links` | `links` |
| §10 Explore Wal Ecosystem | `sibling` | `ecosystem` |

- No new page region, section id, heading level, or section order is introduced.
- The Challenge and Who It's For stay inside the introduction.
- Overview, gallery, features, technical, process, links, and sibling remain conditional; approved Walplay content makes them present.
- The ecosystem region renders its copy even when no sibling detail link is available.
- `processIntro` resolves to `ProductPageView.processIntro`, and `ProductPage` passes it to `ProductProcess`; the stage list and introduction are rendered separately in that order.

---

## 2. Editorial Copy Invariants

- English copy is verbatim from `docs/content/walplay-content-en-v1.md`.
- Spanish copy is verbatim from `docs/content/walplay-content-es-v1.md` and is a faithful translation with equal scope.
- No approved copy is shortened, expanded, rewritten, or reinterpreted; no invented facts, metrics, dates, coverage, or clearance claims.
- No provisional, pending-approval, placeholder, or outdated visible string remains for Walplay.
- The introduction includes the “Meet Walplay” framing and the subtitle “Your personal companion for discovering what to watch.”
- The Overview includes discovery, search, title information, streaming availability where supported, guest collections stored locally, responsive English/Spanish presentation, and the evolving-prototype framing.
- The process introduction describes Spec-Driven Development as applied and does not present it as rigid or certified.
- Testing, type validation, linting, build verification, and CI are described only as approved editorial statements; no test metric or coverage number is added.
- The Page presents Walplay as an evolving functional prototype; it does not claim deployment or public availability.

---

## 3. Feature Status

Exactly three public groups render in this order:

1. Implemented
2. Planned
3. Future Exploration

No public “Implemented in code but disabled by default” group or label exists.

Counts and membership:

| Group | Count | Items |
| --- | --- | --- |
| Implemented | 12 | Movie and TV Show Discovery; Category Browsing; Unified Search; Detailed Title Information; Streaming Availability; Guest Personal Collections; Promotional Trailers; Discovery Recommendations; Responsive Experience; Bilingual Experience; Accessibility Foundations; Provider Attribution |
| Planned | 2 | User Accounts and Authentication; User Preferences |
| Future Exploration | 1 | Live TV |

Rules:

- Titles and descriptions are verbatim from the approved content document and preserve the approved implemented order.
- Streaming Availability, Promotional Trailers, and Discovery Recommendations are Implemented and part of the intended product release. Their feature flags may remain disabled during development, but they MUST NOT appear under a disabled public category or be described as unavailable solely because of the flag.
- Streaming availability depends on region and external provider data; trailers are promotional previews, not in-app playback; recommendations are provider-popularity-based and not personalized.
- Every Implemented feature MUST be enabled and available in the production release once applicable release checks pass: provider coverage/regional availability, third-party integration verification, terms of service, attribution, legal/third-party content requirements, and any other production-readiness requirement. A blocker MUST be reported explicitly rather than publishing an inaccessible feature as available.
- Planned: not implemented and not currently available.
- Exploration: exploratory, not committed, subject to further validation.
- No planned or exploration item is presented as publicly available.
- No Walplay feature flag, application behaviour, or product functionality changes.

---

## 4. Capability Model

- `CapabilityState` is exactly `'implemented' | 'planned' | 'exploration'`; the former `'disabled'` and `'in-progress'` values are removed.
- Localized labels resolve from the catalogue:
  - `product.capabilityStates.implemented` → “Implemented” / “Implementado”
  - `product.capabilityStates.planned` → “Planned” / “Planificado”
  - `product.capabilityStates.exploration` → “Future Exploration” / “Exploración futura”
- Presenter group order is `implemented → planned → exploration`.
- Walday continues to render only its existing implemented/planned groups.
- `structuralLabelRecords` lists exactly the three public state keys.
- The development preview catalogue uses the same three states and contains no public disabled/in-progress label.

---

## 5. Technical Content

- Presents the approved React frontend and Node.js/Express backend narrative, provider integration, browser-local persistence, and bounded in-memory TTL caching.
- Frontend stack, backend stack, and architecture are approved editorial content, including the approved versions.
- Walplay's stack versions MUST NOT be replaced with Walfolio's own dependency versions.
- Verification against the Walplay repository remains pending; the implementation records it as pending and does not claim it as verified.
- Persistence is versioned browser Local Storage for watchlist, favorites, language preference, and selected region.
- The copy states there is no database, server-side personal collection persistence, authentication, account session, cloud synchronization, or cross-device synchronization.
- The frontend does not directly access TMDB using provider credentials; personal collections stay browser-local; YouTube is separate from the TMDB data flow.
- Planned account functionality, Live TV, and in-app playback are not described as current.

---

## 6. Localization

- Every visible Walplay editorial and interface string resolves in English and Spanish through the existing catalogue.
- No parallel translation mechanism or i18n library is introduced.
- The Spanish page has no visible English-fallback string; proper nouns and the repository URL stay untranslated.
- Section titles and bodies, the subtitle, capability titles/descriptions, status labels, technical copy, architecture labels/descriptions, text alternative, process stages, link labels, gallery captions, alt text, lightbox controls, position indicators, and ecosystem copy are localized.
- `approvedSpanishStructuralKeys` and the fallback inventory are updated deliberately for every newly authored Spanish leaf.

---

## 7. Acceptance Checks

| ID | Check |
| --- | --- |
| WC-1 | All ten sections render within the existing eight regions in order, in both locales. |
| WC-2 | No pending or placeholder copy remains; the subtitle and introduction framing are present. |
| WC-3 | Exactly 12/2/1 capabilities appear in the three ordered groups; the three flag-controlled features are Implemented. |
| WC-4 | No public disabled-by-default label appears; implemented qualifiers appear; planned/exploration items do not read as available. |
| WC-5 | Technical narrative, stack, persistence, and architecture boundaries match the approved content. |
| WC-6 | The process introduction and four ordered stages render. |
| WC-7 | Spanish parity holds for every visible Walplay-page string except approved proper nouns. |
| WC-8 | Walday content and capability groups are unchanged. |
| WC-9 | All Implemented capabilities are recorded as part of the intended production release, with release checks and any blocker documented. |

---

## 8. Non-Goals

- No content-document edit, new page, new section, new route, new product, or new i18n mechanism.
- No Walplay application change, feature-flag change, or application-source verification claim.
