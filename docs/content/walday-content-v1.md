# Walday — Content Document

**Version:** 1.1  
**Status:** Approved content and visual assets  
**Product:** Walday  
**Website:** Walfolio  
**Last updated:** December 4, 2026

---

## Document Purpose

This document consolidates the approved content, messaging, visual assets, and presentation decisions for the Walday product detail page in Walfolio.

It serves as the editorial and visual reference for implementing the production version of the page.

The English version is the canonical editorial source. The Spanish version must be a faithful, natural translation that preserves the meaning, tone, structure, and level of detail of the English content.

The document also records the approved Product Experience screenshots, architecture diagram, and publication requirements.

The goal is to present Walday accurately, highlighting its purpose, implemented capabilities, technical foundations, and development process without making unsupported claims.

---

## 1. Product Introduction

### Meet Walday

Walday is a daily planning application designed to help people organize their tasks, commitments, and available time in one place.

It brings together daily activities, flexible tasks, scheduled commitments, and contextual information to provide a clearer view of the day.

Walday is designed around a local-first experience, allowing users to organize their day without creating an account.

The product focuses on making everyday planning more structured, understandable, and manageable.

---

## 2. The Challenge

Walday started from a personal need: finding a practical way to organize everyday activities without having to rely on multiple disconnected tools.

Tasks, scheduled commitments, and available time are often managed separately, making it difficult to understand how everything fits together.

The challenge was to bring these elements into a single experience that makes daily planning easier to understand and manage.

Rather than creating another generic task manager, the goal was to build a tool that helps users see their day as a whole.

---

## 3. Who It's For

Walday is designed for people who want a clearer and more structured way to organize their everyday activities.

It can be useful for people who:

- Manage several tasks and commitments throughout the day.
- Need to balance fixed schedules with flexible activities.
- Want to understand how much time is available between commitments.
- Prefer having their daily planning information in one place.
- Want a practical planning tool without needing to create an account.

Walday is intended to support everyday organization rather than impose a rigid productivity methodology.

---

## 4. Overview

Walday brings together the main elements of daily planning in one interface.

Users can organize tasks, manage fixed and flexible commitments, review their agenda, and understand where available time exists throughout the day.

The application also provides weather information and rule-based suggestions to help users make more informed planning decisions.

Its local-first approach keeps the current experience focused on personal organization without requiring authentication or cloud synchronization.

Walday is an evolving product, and its current capabilities should be distinguished clearly from features planned for future development.

---

## 5. Product Experience

The Product Experience section presents four representative screenshots of the implemented application.

The gallery uses one main image and three supporting images, preserving the existing gallery design and interaction model.

Users can open an image in a lightbox to inspect it in greater detail.

### Approved screenshots

The four approved screenshots represent the following application areas:

| Screenshot  | Filename          | Description                              |
| ----------- | ----------------- | ---------------------------------------- |
| Home        | `home.png`        | Main application view and daily overview |
| Tasks       | `tasks.png`       | Task management experience               |
| Commitments | `commitments.png` | Commitments and scheduled activities     |
| Settings    | `settings.png`    | Application settings and preferences     |

### Approved asset organization

The screenshots are organized by language.

```text
public/
└── projects/
    └── walday/
        ├── en/
        │   ├── home.png
        │   ├── tasks.png
        │   ├── commitments.png
        │   └── settings.png
        └── es/
            ├── home.png
            ├── tasks.png
            ├── commitments.png
            └── settings.png
```

**Production asset paths:**

- English: `/projects/walday/en/`
- Spanish: `/projects/walday/es/`

The `/public` directory is the source location in the repository. Public asset URLs should follow the conventions of the existing application.

### Language behavior

The gallery must display screenshots that match the active Walfolio language:

- English Walfolio displays screenshots from `/projects/walday/en/`.
- Spanish Walfolio displays screenshots from `/projects/walday/es/`.

Changing the active language must update the gallery images.

The lightbox must use the same localized image sources as the gallery.

There must be one gallery component, not separate galleries for each language.

### Approved lightbox behavior

The lightbox must provide a complete view of the selected screenshot.

When an image is opened:

- Display the entire image within the available viewport.
- Scale it proportionally to fit the available width and height.
- Preserve its original aspect ratio.
- Never crop, stretch, or distort the image.
- Center the image within the available space.
- Account for the modal controls and navigation when calculating the available image area.
- Do not require vertical or horizontal scrolling to view the complete image.
- Do not introduce an internal scroll container for the image.
- Prevent background page scrolling while the lightbox is open.
- Restore the page to its previous scroll position when the lightbox closes.
- Preserve keyboard navigation and provide an accessible way to close the modal.

If a screenshot is taller than the available viewport, it must scale down until the complete image fits.

The complete image should remain visible at once, even if it needs to be displayed at a smaller size.

These requirements apply to desktop and smaller screens.

### Screenshot guidelines

The approved screenshots use a desktop viewport width of 1440 CSS pixels.

Full-page screenshots may have different heights depending on the actual content.

The following guidelines apply:

- Keep a consistent 1440-pixel viewport width.
- Allow the image height to vary naturally.
- Preserve the original aspect ratio.
- Avoid artificial cropping or stretching.
- Use representative sample data.
- Keep application preferences and visual states consistent.
- Do not include personal or sensitive information.

Mobile screenshots are not part of the initial publication scope.

**Asset status: Approved.**

---

## 6. Features & Capabilities

This section presents Walday's functionality according to its actual implementation.

Features must be grouped by their current status. Planned capabilities must not be presented as available functionality.

### Implemented

The following capabilities are implemented:

1. **Task Management**  
   Create, organize, and manage everyday tasks.

2. **Commitment Management**  
   Manage scheduled activities and fixed commitments.

3. **Daily Agenda**  
   Visualize the day's activities in chronological order.

4. **Available Time**  
   Identify free time between scheduled commitments.

5. **Planning Suggestions**  
   Receive explainable, rule-based suggestions to help organize the day.

6. **Weather Information**  
   Access weather information through the application's backend integration with Open-Meteo.

7. **Preferences and Personalization**  
   Configure application preferences and planning behavior.

8. **Bilingual Experience**  
   Use the application in English or Spanish.

### Planned

The following capabilities are planned for future development:

1. **Authentication**  
   Support user authentication, including email authentication and a Google sign-in option.

2. **Cloud Synchronization and PWA Support**  
   Extend the local-first experience with cloud synchronization and Progressive Web App capabilities, including the planned offline experience.

These capabilities are not currently implemented and must be presented as planned.

### Important product distinctions

- Planning suggestions are deterministic and rule-based, not AI-generated.
- Local-first does not mean cloud synchronization.
- The current application does not provide user authentication.
- Planned functionality must not be described as available.
- Accessibility foundations do not imply that the application has completed a formal WCAG 2.2 AA audit.

---

## 7. Technical Implementation

Walday uses a frontend application supported by a lightweight backend API.

The frontend is responsible for the user interface, local application data, agenda calculations, and planning suggestions.

The backend provides weather-related functionality and communicates with external Open-Meteo services.

The architecture follows a local-first approach: user planning data is stored in the browser, while the backend handles external weather and geocoding requests.

### Technology stack

**Frontend**

- React 19
- TypeScript 5.9
- Vite 8
- React Router 7
- Tailwind CSS 4
- TanStack Query 5
- Zod 4
- i18next
- Lucide
- Inter

**Backend**

- Node.js 24
- Express 5
- Open-Meteo integration
- In-process caching

### Data persistence

The application uses versioned localStorage to persist user-related application data locally.

The stored information includes:

- Tasks.
- Commitments.
- Preferences.
- Weather snapshots.
- Suggestion dismissals.

The current implementation does not use a database or server-side persistence for user planning data.

### Architecture diagram

<badge color="success">Approved visual asset</badge>

The Walday architecture diagram is an approved visual asset for the Technical Implementation section of the product detail page.

It represents the four main architectural components and their relationships:

1. **Frontend — React SPA**
2. **Local Storage**
3. **Backend — Express API**
4. **External Provider — Open-Meteo**

The diagram must communicate the separation of responsibilities between the frontend, local persistence, backend services, and external provider.

#### 7.1. Frontend — React SPA

The React single-page application is the main user-facing component.

It is responsible for:

- Rendering the application interface.
- Managing tasks and commitments.
- Displaying the daily agenda.
- Calculating available time.
- Generating deterministic, rule-based planning suggestions.
- Managing application preferences.
- Reading and writing locally persisted application data.
- Requesting weather and geocoding information through the backend API.

The frontend is also responsible for the application's main planning logic. Agenda calculations and planning suggestions do not run on the backend.

#### 7.2. Local Storage

Local Storage represents the browser-based persistence layer.

It stores the application's user-related information using versioned localStorage.

The persisted information includes:

- Tasks.
- Commitments.
- User preferences.
- Weather snapshots.
- Suggestion dismissals.

The relationship between the React SPA and Local Storage is bidirectional:

- The frontend reads locally persisted information.
- The frontend writes application changes to localStorage.

This component must be represented as browser-local persistence, not as a remote database or cloud storage service.

#### 7.3. Backend — Express API

The Express API provides the backend services required by the frontend.

Its responsibilities include:

- Handling weather forecast requests.
- Handling location search and geocoding requests.
- Validating incoming requests and relevant data.
- Communicating with the external provider.
- Applying in-process caching.
- Managing retries and rate limiting.

The frontend communicates with the backend through API requests.

The backend does not manage the user's tasks, commitments, agenda, or planning suggestions.

It does not provide authentication or cloud synchronization.

#### 7.4. External Provider — Open-Meteo

Open-Meteo is the external provider used for weather-related functionality.

It provides:

- Weather forecast information.
- Geocoding services.

The Express API communicates with Open-Meteo to retrieve the required information.

The responses are handled by the backend and returned to the frontend through the application's API.

The frontend does not need to communicate directly with the external provider for these requests.

#### 7.5. Main data flows

The diagram must make the following relationships and directions understandable.

**Frontend ↔ Local Storage**

The React SPA reads and writes locally persisted application data.

This connection represents the application's local-first persistence model.

**Frontend → Express API**

The frontend sends requests related to weather forecasts and location search.

These requests are handled and validated by the backend.

**Express API → Open-Meteo**

The backend requests weather and geocoding information from the external provider.

**Open-Meteo → Express API**

The external provider returns the requested information to the backend.

**Express API → Frontend**

The backend processes the provider response and returns the relevant information to the frontend.

These connections must not imply that the backend stores user planning data or performs the frontend's agenda and suggestion calculations.

### Architecture boundaries

The diagram must accurately communicate the current implementation.

It must not introduce or imply:

- A database.
- User authentication.
- Cloud synchronization.
- Remote persistence of tasks or commitments.
- Server-side agenda calculations.
- Server-side planning suggestion calculations.
- Direct frontend-to-Open-Meteo requests as the application's primary integration path.

These capabilities are not part of the current implementation.

### Approved visual representation

The architecture diagram's visual structure and content are approved.

The public implementation should reuse the approved diagram and the existing Walfolio visual language.

Implementation requirements:

- Preserve the four approved architectural components.
- Preserve their responsibilities and relationships.
- Preserve the direction and meaning of the data flows.
- Keep labels concise and understandable.
- Use clear directional connections between components.
- Visually distinguish the frontend, browser-local persistence, backend, and external provider.
- Maintain visual consistency with the existing Walfolio typography, colors, surfaces, and spacing.
- Ensure the diagram remains readable at desktop and mobile viewport sizes.
- Provide accessible labels or an equivalent textual description.

The preferred public implementation is an editable web-based diagram using SVG/CSS, integrated into the existing page. It should not be replaced with a static PNG/JPG or a directly rendered Mermaid diagram.

The Mermaid representation in the technical documentation is a technical reference for the architecture and its relationships. It is not the required rendering technology for the public diagram.

The approved diagram must not be redesigned or structurally reinterpreted during integration.

### Architecture validation

Before publication, verify that the approved diagram remains consistent with the actual application implementation.

If a discrepancy is found between the diagram, technical documentation, and source code, report it instead of silently changing the architecture or introducing unsupported components.

### Architecture limitations

The current architecture does not include a database, authentication, cloud synchronization, or server-side persistence of user planning data.

Weather functionality depends on the backend API and the external Open-Meteo services.

---

## 8. Design and Development Process

Walday was developed through an iterative process that combined product exploration, technical decisions, implementation, and continuous refinement.

The project provided an opportunity to explore Spec-Driven Development as a way to structure requirements, guide implementation, and maintain alignment between product decisions and code.

### Discovery & Planning

The initial work focused on identifying the everyday planning problem and defining the product's main goals.

Requirements and product decisions were progressively organized to establish a clear scope and guide implementation.

### Design & Architecture

The application structure, user experience, technical foundations, and data flows were defined and refined throughout development.

The architecture was designed around a local-first experience supported by a lightweight backend for external weather services.

### Development

The application was built iteratively, implementing the core planning experience and progressively connecting its main capabilities.

The process involved frontend and backend development, integration, and refinement of the application structure.

### Testing & Refinement

Testing and refinement were part of the development process.

The project includes automated frontend and backend tests, along with iterative improvements to application behavior and reliability.

The process remains exploratory and iterative rather than following a rigid, predefined methodology.

---

## 9. Project Links

### Source Code

The Walday repository is publicly available:

[GitHub — Walday](https://github.com/waldir04/walday)

### Live Demo

The Walday live demo is publicly available:

[Live Demo — Walday](https://walday.waldir04.workers.dev/)

Verified publicly accessible and functional on 2026-12-15.

The English and Spanish Walfolio detail pages use the same URL. Do not append locale parameters or localized paths. The external application selects its own language; Walfolio does not control or promise the external application's language.
---

## 10. Explore Wal Ecosystem

Walday is part of the Wal ecosystem, a collection of independent projects built to explore product development, technology, and user experiences.

The section introduces other projects in the ecosystem while maintaining the distinction between each product and the personal portfolio that presents them.

Walplay can be linked from this section when its corresponding Walfolio page is available.

Do not present an unpublished project as publicly available.

---

# Publication Readiness

The following table records the current approval and publication status of the Walday detail-page materials.

| Area                             | Status                                  | Notes                                                                                                        |
| -------------------------------- | --------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Product Introduction             | Approved                                | Editorial content approved                                                                                   |
| The Challenge                    | Approved                                | Editorial content approved                                                                                   |
| Who It's For                     | Approved                                | Editorial content approved                                                                                   |
| Overview                         | Approved                                | Editorial content approved                                                                                   |
| Product Experience               | Approved                                | Gallery structure and behavior approved                                                                      |
| Four application screenshots     | Approved                                | English and Spanish assets, organized in the agreed folders                                                  |
| Locale-specific gallery behavior | Approved                                | One gallery displaying screenshots according to the active language                                          |
| Lightbox behavior                | Approved                                | Full image visibility, proportional scaling, background scroll lock, and scroll restoration                  |
| Features & Capabilities          | Approved                                | Implemented and planned functionality clearly distinguished                                                  |
| Technical Implementation         | Approved                                | Based on the current application implementation                                                              |
| Architecture diagram             | Approved                                | Visual diagram and architecture representation approved                                                      |
| Design and Development Process   | Approved                                | Editorial content approved                                                                                   |
| Project Links                    | Approved                                | Public GitHub repository and Live Demo verified (2026-12-15); product presentation reflects Available status |
| Explore Wal Ecosystem            | Partially ready                         | Walplay destination depends on its page being available                                                      |
| Spanish content                  | Pending final implementation validation | Must maintain full parity with the approved English content                                                  |

---

# Implementation Notes

The content and visual assets in this document are approved references for the Walday product detail page.

The implementation should:

1. Reuse the existing Walfolio page structure and shared components.
2. Replace outdated or provisional content with the approved copy.
3. Preserve English and Spanish parity.
4. Integrate the four approved screenshots using the specified directory structure and filenames.
5. Ensure that the active locale determines the screenshot sources.
6. Preserve the approved gallery and lightbox behavior.
7. Integrate the approved architecture diagram without changing its meaning or introducing unsupported technical elements.
8. Keep the GitHub repository link active.
9. Render the approved Live Demo card alongside the GitHub card using the existing Project Link Card, using `https://walday.waldir04.workers.dev/` in both languages.
10. Avoid redesigning the page or introducing unrelated functionality.
11. Present Walday as an evolving product with Available status, without implying feature completeness or production launch readiness.

Approval of content and visual assets does not automatically mean that every asset has already been integrated into the production page.

The implementation and final validation should be tracked separately from editorial and visual approval.

---

**Document status:** Version 1.1 — Approved content and visual assets.  
**Editorial source:** English version.  
**Translation requirement:** Faithful and natural Spanish version with full content parity.
