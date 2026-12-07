# Contract: Five-Component Architecture Diagram

**Feature**: `010-walplay-detail-content`  
**Scope**: `src/pages/product/model/{content,presenters,architectureLayout}.ts`, `src/pages/product/ui/sections/ArchitectureDiagram.tsx`, `src/shared/i18n/{en,es}.ts`

---

## 1. Components

Exactly five nodes, no more:

| id | Label (EN) | Role |
| --- | --- | --- |
| `frontend` | Frontend — React SPA | User interface, navigation, catalog exploration, search, title details, guest collections, language/region, local reads/writes, backend requests, provider experiences when enabled. |
| `storage` | Local Storage | Versioned browser-local persistence for watchlist, favorites, language preference, and selected region. Not a remote database or cloud storage. |
| `express` | Backend — Express API | API boundary for catalog/search/details/related/availability requests, validation, TMDB provider adapters, bounded in-memory TTL caching, normalized responses. No guest data, auth, or server-side collections. |
| `tmdb` | TMDB | External entertainment metadata provider reached through the Express API. |
| `youtube` | YouTube promotional video integration | Privacy-enhanced embed activated explicitly by the user; promotional previews only; separate from the TMDB data flow. |

Each node has a localized label and description.

---

## 2. Relationships

| From | To | Label (EN) | Direction |
| --- | --- | --- | --- |
| `frontend` | `storage` | Reads and writes local data | reciprocal (`bidirectional: true`) |
| `frontend` | `express` | API requests and responses | reciprocal (`bidirectional: true`) |
| `express` | `tmdb` | Metadata requests and responses | reciprocal (`bidirectional: true`) |
| `frontend` | `youtube` | Explicit trailer activation | forward (`bidirectional: false`) |

- The text alternative states both directions for reciprocal edges and the activation direction for YouTube.
- No edge implies that YouTube is part of the TMDB request flow.
- Every endpoint resolves to a declared node; otherwise the diagram is omitted.

---

## 3. Rendering

- Reuse the existing accessible HTML/CSS renderer, layered layout, node cards, connectors, and text alternative.
- No static image, Mermaid public rendering, diagram library, canvas, or chart library.
- Labels stay concise and localized.
- The diagram remains readable at desktop and small widths with wrapping labels and descriptions.
- The visual layer is hidden from assistive technology and the equivalent text alternative is exposed.
- Walday keeps its four-node diagram, layout, and rendering unchanged.

---

## 4. Forbidden Implications

The diagram and copy MUST NOT imply:

- a database,
- authentication or account sessions,
- server-side persistence of guest collections,
- cloud or cross-device synchronization,
- direct frontend-to-TMDB access with provider credentials,
- in-app movie or TV show playback,
- YouTube inside the main TMDB API flow,
- Live TV.

Planned account features and future exploration are not part of the current architecture.

---

## 5. Verification

- Every component, responsibility, and connection is checked against the approved content and the brief.
- The repository contains no Walplay application source; verification against the Walplay repository remains pending and MUST be reported, not claimed.
- Any discovered discrepancy is reported rather than silently rewritten or “fixed” by inventing architecture.

---

## 6. Acceptance Checks

| ID | Check |
| --- | --- |
| AD-1 | Exactly 5 approved components render. |
| AD-2 | Exactly 4 relationships render with the approved directions and labels. |
| AD-3 | Frontend ↔ storage, frontend ↔ express, and express ↔ TMDB are reciprocal; frontend → YouTube is forward. |
| AD-4 | The text alternative lists all five components and both directions where applicable. |
| AD-5 | No forbidden component or implication appears. |
| AD-6 | The diagram is responsive, non-image, and accessible. |
| AD-7 | Walday's four-node diagram is unchanged. |

---

## 7. Non-Goals

- No new diagram renderer, token, visual language, dependency, or public Mermaid rendering.
- No architecture claim beyond the approved content.
