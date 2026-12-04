# Contract: Walday Approved Content

**Feature**: `009-walday-production-content`  
**Source of truth**: `docs/content/walday-content-v1.md` v1.1 (English canonical)

This contract defines what the resolved Walday page MUST render and what it MUST NOT claim. It is behavior- and content-level; implementation details live in `tasks.md`.

---

## 1. Section Order

The existing order MUST be preserved:

1. Introduction (`#introduction`): H1 product name, main description, The Challenge, Who It's For.
2. Overview (`#overview`).
3. Product Experience gallery (`#gallery`).
4. Features & Capabilities (`#features`).
5. Technical Implementation (`#technical`), including the architecture diagram.
6. Design and Development Process (`#process`).
7. Project Links (`#links`).
8. Sibling navigation (`#sibling`) only when the sibling is published.
9. Shared contact/footer chrome.

The "ecosystem navigation" in the approved story is the existing back-to-ecosystem link plus this sibling region. The sibling region is omitted while Walplay is unpublished; this is not missing content and does not authorize a Walplay link.

Conditional regions remain omitted when their resolved content is empty. The page has exactly one H1 and sequential heading levels.

---

## 2. Copy Provenance

- All visible editorial copy resolves from the approved v1.1 English text and its faithful Spanish translation.
- Copy MUST NOT be rewritten, shortened, expanded, or reinterpreted.
- No provisional, pending-owner-approval, outdated, placeholder, fabricated, or unsupported visible content may remain in production mode.
- Proper nouns and technology names (`Walday`, `Walfolio`, `React`, `Express`, `Open-Meteo`, `GitHub`, `Inter`, repository URL) remain untranslated.

---

## 3. Introduction

| Field | Requirement |
| --- | --- |
| Name | `Walday` from the product catalog name key. |
| Description | v1.1 §1 intro. Dominant paragraph under the H1. |
| The Challenge | v1.1 §2, under the existing `The Challenge` heading. |
| Who It's For | v1.1 §3, under the existing `Who It's For` heading. |
| Status badge | MUST remain absent; product status is a catalog decision and stays pending. |

---

## 4. Features & Capabilities

### Implemented — exactly 8, in this order

1. Task Management
2. Commitment Management
3. Daily Agenda
4. Available Time
5. Planning Suggestions
6. Weather Information
7. Preferences and Personalization
8. Bilingual Experience

### Planned — exactly 2, in this order

1. Authentication (including the approved email and Google sign-in direction)
2. Cloud Synchronization and PWA Support

### Rules

- No `In Progress` group or item is rendered.
- Planned items MUST NOT be presented as available.
- Planning suggestions MUST be described as deterministic and rule-based, not AI-generated.
- Local-first MUST NOT be described as cloud synchronization.
- The current application MUST NOT be described as providing authentication.
- Manual validation activities MUST NOT be presented as unfinished features.
- Every item has a visible title, description, and textual state label in both locales.

---

## 5. Overview

v1.1 §4 overview renders as a single approved paragraph under the existing Overview heading. No supporting text is invented.

---

## 6. Technical Implementation

- Technology group lists the approved frontend and backend technologies from v1.1 §7.
- Architecture group carries the approved narrative: client-rendered React SPA, browser-local persistence, stateless Express API, Open-Meteo provider; planning logic runs on the frontend.
- The challenge kind remains in the model but is not rendered in this section.
- The architecture diagram is governed by `contracts/architecture-diagram.md`.
- No database, authentication, cloud sync, server-side persistence of user planning data, or server-side agenda/suggestion calculation may be implied.

---

## 7. Design and Development Process

Exactly four approved stages, in order:

1. Discovery & Planning
2. Design & Architecture
3. Development
4. Testing & Refinement

Each stage renders the approved title and body, numbered from source order. No metrics, ceremony names, or methodology claims are added.

---

## 8. Project Links

| Link | Behavior |
| --- | --- |
| Source code | Active link to `https://github.com/waldir04/walday`, external, new context, safe rel behavior. |
| Live Demo | Absent. No dead link, placeholder, or invented URL. |
| Walplay | Not shown as available while unpublished. If Walplay becomes published under existing rules, the existing sibling pattern applies with no new navigation pattern. |

---

## 9. Locale Parity

For the same page in English and Spanish:

- The same sections, feature count, planned items, process stages, and link set are present.
- Every visible editorial/interface string resolves in the active locale.
- No visible Spanish page string is supplied by the English fallback, except proper nouns allowed by FR-014.
- Brand/product/technology names and the repository URL remain correctly untranslated.
- Switching locale re-renders the same structure; the URL remains authoritative in production.

The Spanish copy is authored under the approved parity requirement and remains subject to owner review before any publication decision. The page is not published by this feature.

---

## 10. Acceptance Checks

| ID | Check |
| --- | --- |
| AC-1 | English and Spanish each render all approved sections in order. |
| AC-2 | Exactly 8 implemented and 2 planned capabilities; 0 in-progress; in both locales. |
| AC-3 | Four process stages in order in both locales. |
| AC-4 | Source link active with the approved URL; no demo or Walplay-available link. |
| AC-5 | No pending/placeholder text in production mode. |
| AC-6 | Spanish page contains no English-fallback string other than approved proper nouns. |
| AC-7 | Architecture copy matches the four components and responsibilities. |

---

## 11. Out of Scope

Page redesign, new sections, mobile screenshots, a second gallery, Walday application changes, new dependencies, deployment/hosting, catalog approval/status/summary, page SEO/share metadata, base URL, publication/indexing changes, and unrelated page changes.
