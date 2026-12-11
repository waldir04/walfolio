# Contract: Architecture Diagram

**Feature**: `009-walday-production-content`  
**Source of truth**: `docs/content/walday-content-v1.md` v1.1 §7  
**Implementation**: `src/pages/product/ui/sections/ArchitectureDiagram.tsx`, `src/pages/product/model/architectureLayout.ts`, `src/pages/product/model/content.ts`

---

## 1. Approved Components (4)

| id | Label | Responsibility |
| --- | --- | --- |
| `frontend` | React SPA | Renders the interface; manages tasks and commitments; shows the agenda; calculates available time; generates deterministic rule-based suggestions; manages preferences; reads/writes local data; requests weather/geocoding through the backend. |
| `storage` | Local Storage | Browser-local versioned persistence for tasks, commitments, preferences, weather snapshots, and suggestion dismissals. Not a remote database or cloud storage. |
| `express` | Express API | Weather forecast and location search/geocoding; request validation; provider communication; in-process caching; retries and rate limiting. Does not manage tasks, commitments, agenda, or suggestions. |
| `open-meteo` | Open-Meteo | External provider for weather forecasts and geocoding. |

The diagram MUST visually distinguish the frontend, browser-local persistence, backend, and external provider through the existing visual language (labels, descriptions, emphasis).

---

## 2. Approved Relationships (3, bidirectional)

| From | To | Meaning |
| --- | --- | --- |
| `frontend` | `storage` | The SPA reads and writes locally persisted application data. |
| `frontend` | `express` | The SPA sends weather/location requests; the API returns responses. |
| `express` | `open-meteo` | The API requests weather/geocoding data; the provider returns it. |

Rendering rules:

- A bidirectional edge renders a double-headed connector and preserves the relationship label.
- Edge endpoints remain node ids (`frontend`, `storage`, `express`, `open-meteo`); visible text resolves labels from the node map, so layering and display cannot diverge.
- The accessible text alternative names both endpoints and states that the relationship is bidirectional.
- The layout treats a bidirectional edge as one forward edge for dependency layering; it does not introduce a reverse edge or a cycle.
- Nodes are ordered by the approved dependency layers: frontend → local storage / Express API → Open-Meteo.

### Relationship mapping (v1.1 §7.5)

v1.1 §7.5 states five directed arrows. They are preserved as three reciprocal relationships, so both directions remain explicit in the connector and text alternative:

| v1.1 §7.5 arrow | Rendered relationship |
| --- | --- |
| Frontend ↔ Local Storage | `frontend ↔ storage` (one bidirectional edge) |
| Frontend → Express API | `frontend ↔ express` (one bidirectional edge; request direction) |
| Express API → Frontend | `frontend ↔ express` (same edge; response direction) |
| Express API → Open-Meteo | `express ↔ open-meteo` (one bidirectional edge; request direction) |
| Open-Meteo → Express API | `express ↔ open-meteo` (same edge; response direction) |

This is a representation of the approved flows, not a structural reinterpretation: no component, responsibility, or direction is removed.

---

## 3. Forbidden Implications

The public diagram and surrounding copy MUST NOT imply or introduce:

- A database.
- User authentication.
- Cloud synchronization.
- Remote/server-side persistence of user planning data.
- Server-side agenda calculations.
- Server-side planning suggestion calculations.
- Direct frontend-to-Open-Meteo requests as the application's primary integration path.

MUST NOT be added:

- A static PNG/JPG substitute.
- A diagram/graph/canvas/chart library.
- A directly rendered Mermaid diagram.
- A redesign or structural reinterpretation of the approved four components and flows.

These are structural prohibitions: no node, edge, or claim may introduce a forbidden capability. Approved copy MAY explicitly negate a forbidden capability (for example, describing local storage as "not a remote database or cloud storage"), and validation MUST NOT reject such a negation as if it implied the capability.

---

## 4. Responsive and Accessible Rendering

- Editable HTML/CSS (with inline SVG/CSS affordances) using the existing Walfolio diagram component and visual language.
- Readable at desktop and mobile; concise labels and clear directional connections.
- Nodes and relationships are exposed through a readable text alternative; the purely visual layout is hidden from assistive technology.
- The diagram does not rely on color alone to convey direction or meaning.
- Labels wrap instead of clipping.

---

## 5. Architecture Validation

- The approved diagram was validated against the actual Walday application; its four components and flows match the implementation observed.
- If a discrepancy between documentation and implementation is discovered, it MUST be reported, not silently resolved by inventing components or changing the architecture.
- No Walday application source exists in this repository; v1.1 is the only approved reference in scope.

---

## 6. Acceptance Checks

| ID | Check |
| --- | --- |
| AR-1 | Exactly four nodes with the approved labels and responsibilities. |
| AR-2 | Exactly three bidirectional relationships with the approved directions/labels. |
| AR-3 | The layout renders a readable layered diagram, not a flat fallback. |
| AR-4 | The text alternative lists the nodes and states both directions for each relationship. |
| AR-5 | Zero forbidden implications (database, auth, cloud sync, remote planning persistence, server-side planning logic, direct provider path). |
| AR-6 | Readable and contained at all supported widths. |
| AR-7 | No static image, diagram library, or Mermaid rendering is introduced. |
