# Walplay — Content Document

**Version:** 1.0  
**Status:** Approved content and visual specifications  
**Product:** Walplay  
**Website:** Walfolio  
**Last updated:** December 4, 2026

---

## Document Purpose

This document consolidates the approved content, messaging, visual requirements, and presentation decisions for the Walplay product detail page in Walfolio.

It serves as the editorial and visual reference for implementing the page.

The English version is the canonical editorial source. The Spanish version must be a faithful, natural translation that preserves the meaning, tone, structure, and level of detail of the English content.

The document also records the approved Product Experience screenshots, architecture diagram requirements, project links, and publication requirements.

The goal is to present Walplay accurately, highlighting its purpose, implemented capabilities, technical foundations, and development process without making unsupported claims or presenting planned functionality as available.

---

## 1. Product Introduction

### Meet Walplay

**Your personal companion for discovering what to watch.**

Walplay is an entertainment discovery application designed to bring movies and TV shows closer together in one place. It helps you explore titles, discover relevant information, find where content is available to stream, and organize what you want to watch.

Built around a simple and accessible experience, Walplay brings together entertainment discovery and personal organization, making it easier to explore your next movie or series.

---

## 2. The Challenge

Finding something to watch can become a fragmented experience.

Movies and TV shows are spread across multiple streaming platforms, each with its own catalog and discovery experience. Exploring what's available often means switching between services, searching for information in different places, and keeping track of titles through separate lists or notes.

Walplay explores a simpler approach: bringing entertainment discovery, title information, streaming availability, and personal collections together in one place.

The goal is to make it easier to explore options, decide what to watch, and keep track of interesting titles without adding unnecessary complexity.

---

## 3. Who It's For

Walplay is designed for people who enjoy movies and TV shows and use one or more streaming services to find something to watch.

It is particularly relevant to viewers who:

- Enjoy exploring movies and TV shows across different genres and categories.
- Use multiple streaming platforms and want a convenient way to check content availability.
- Like keeping track of titles they plan to watch or want to save as favorites.
- Prefer a simple, organized experience without unnecessary distractions.
- Value having entertainment information and personal collections in one place.

Walplay focuses on individual viewers looking for a more organized way to discover and keep track of entertainment.

---

## 4. Overview

Walplay brings together the main steps of discovering and organizing entertainment in a single application.

Users can explore movies and TV shows through curated catalog sections, search for specific titles, and access detailed information to learn more about each one.

When deciding what to watch, they can explore streaming availability where supported and save interesting titles to their watchlist or favorites. These personal collections are available to guest users and stored locally in the browser.

The experience is organized around a responsive interface with English and Spanish language support, making entertainment discovery accessible across desktop and mobile devices.

Walplay is built as an evolving project, with its current experience focused on discovery and personal organization. Account-based features and further personalization remain part of its planned evolution.

---

## 5. Product Experience

The Product Experience section presents seven representative screenshots of the implemented application.

The gallery uses one main image and six supporting images, preserving the existing gallery design and interaction model.

Users can open an image in a lightbox to inspect it in greater detail. The lightbox supports proportional image scaling, vertical scrolling for long screenshots, and zoom controls.

### Approved screenshots

The seven approved screenshots represent the following application areas:

| Screenshot | Filename | Description | Image type |
|---|---|---|---|
| Home | `home.png` | Main application view and entertainment discovery experience | Full-page |
| Browse | `browse.png` | Movie and TV show catalog exploration | Full-page |
| Search | `search.png` | Unified movie and TV show search experience | Full-page |
| Saved | `saved.png` | Guest watchlist and favorites experience | Full-page |
| Settings | `settings.png` | Application settings and preferences | Full-page |
| Title Details | `details.png` | Detailed information about a selected movie or TV show | Full-page |
| Title Details with Trailer | `details_trailer.png` | Visible application viewport showing a title detail experience with its promotional trailer | Viewport |

`home.png` is the main gallery image. The remaining six screenshots are supporting images.

The `details_trailer.png` screenshot represents only the visible application viewport. It must not be treated as a full-page screenshot or artificially extended, cropped, or resized to imitate one.

### Approved asset organization

The screenshots are organized by language.

```text
public/
└── projects/
    └── walplay/
        ├── en/
        │   ├── home.png
        │   ├── browse.png
        │   ├── search.png
        │   ├── saved.png
        │   ├── settings.png
        │   ├── details.png
        │   └── details_trailer.png
        └── es/
            ├── home.png
            ├── browse.png
            ├── search.png
            ├── saved.png
            ├── settings.png
            ├── details.png
            └── details_trailer.png
```

**Production asset paths:**

- English: `/projects/walplay/en/`
- Spanish: `/projects/walplay/es/`

The `/public` directory is the source location in the repository. Public asset URLs should follow the conventions of the existing application.

All seven screenshots must be available in both language directories. Each localized version must correspond to the active Walfolio language.

### Language behavior

The gallery must display screenshots that match the active Walfolio language:

- English Walfolio displays screenshots from `/projects/walplay/en/`.
- Spanish Walfolio displays screenshots from `/projects/walplay/es/`.

Changing the active language must update the gallery images.

The lightbox must use the same localized image sources as the gallery.

There must be one gallery component, not separate galleries for each language.

### Approved lightbox behavior

The lightbox must provide an accessible and usable way to inspect the selected screenshot in greater detail while preserving the image's original proportions.

When an image is opened:

- Display the image centered within the lightbox.
- Initially fit the image to the available width while preserving its aspect ratio.
- Never crop, stretch, or distort the image.
- Account for modal controls and navigation when calculating the available image area.
- Allow vertical scrolling inside the lightbox when a screenshot is taller than the available viewport.
- Do not force long screenshots to shrink until their entire content fits within the viewport if doing so makes the content difficult to read.
- Provide zoom controls to inspect image details.
- Provide a way to return to the initial fitted view.
- Keep the image navigable within the lightbox.
- Prevent background page scrolling while the lightbox is open.
- Restore the background page to its previous scroll position when the lightbox closes.
- Provide an accessible way to close the modal.
- Preserve keyboard navigation and appropriate focus management.

The `details_trailer.png` screenshot must preserve its original dimensions and aspect ratio. When it fits within the available viewport, it should be displayed completely without introducing unnecessary internal scrolling.

The lightbox must accommodate both full-page screenshots and viewport screenshots without stretching, cropping, or forcing them into a uniform display size.

These requirements apply to desktop and mobile screen sizes.

### Screenshot guidelines

The approved full-page desktop screenshots use a viewport width of 1440 CSS pixels and the natural height of the complete page.

The following guidelines apply:

- Keep a consistent 1440 CSS-pixel viewport width for full-page desktop screenshots.
- Capture the full page at its natural content height.
- Allow the image height to vary according to the actual content.
- Preserve each image's original aspect ratio and dimensions.
- Do not artificially crop, stretch, or resize screenshots to make them visually uniform.
- Keep `details_trailer.png` as a viewport screenshot rather than converting it into a full-page capture.
- Use representative sample data.
- Keep application preferences and visual states consistent.
- Do not include personal or sensitive information.

Mobile screenshots are not part of the initial publication scope.

**Asset status: Seven screenshot selections and gallery specifications approved. Asset integration and final review remain separate publication-readiness activities.**

---

## 6. Features & Capabilities

This section presents Walplay's functionality according to its actual implementation and the agreed first-version scope.

Features must be grouped by their current status. Planned and exploratory capabilities must not be presented as available functionality.

### Implemented

The following capabilities are implemented and intended for the first version:

1. **Movie and TV Show Discovery**  
   Explore movies and TV shows through trending, popular, and top-rated catalog sections.

2. **Category Browsing**  
   Browse catalog categories and load additional titles.

3. **Unified Search**  
   Search for movies and TV shows through a unified search experience.

4. **Detailed Title Information**  
   Access descriptions, key facts, cast, crew, seasons, episodes, similar titles, and collections where available.

5. **Streaming Availability**  
   Explore streaming availability by selected region, where provider data is available.

6. **Guest Personal Collections**  
   Maintain separate watchlist and favorites collections without creating an account.

7. **Promotional Trailers**  
   Access embedded YouTube promotional previews when available and explicitly activated by the user.

8. **Discovery Recommendations**  
   Explore provider-popularity-based title recommendations. These suggestions are not personalized.

9. **Responsive Experience**  
   Use the application across desktop and mobile screen sizes.

10. **Bilingual Experience**  
    Use the application in English or Spanish.

11. **Accessibility Foundations**  
    Benefit from semantic structure and keyboard interaction foundations.

12. **Provider Attribution**  
    Display relevant provider attribution in accordance with applicable requirements.

### Planned

The following capabilities are planned for future development:

1. **User Accounts and Authentication**  
   Introduce user accounts and authentication to support an account-based experience.

2. **User Preferences**  
   Extend the application with additional user preferences and personalization settings.

These capabilities are not currently implemented and must be presented as planned.

### Future Exploration

1. **Live TV**  
   Explore the feasibility and suitability of integrating live television functionality. This possibility requires further technical and product validation before it can be considered a committed feature.

### Important product distinctions

- Streaming availability, promotional trailers, and recommendations are implemented in the codebase but are currently controlled by feature flags that are disabled by default. They are intended for the first version, subject to the required provider, coverage, attribution, and applicable legal checks.
- Streaming availability depends on external provider data and regional coverage.
- Promotional trailers are previews, not in-app movie or TV show playback.
- Recommendations are based on provider popularity and are not personalized.
- Guest watchlist and favorites are stored locally in the browser.
- The current application does not provide user authentication or cross-device synchronization.
- User Accounts and User Preferences are planned, not currently available.
- Live TV is exploratory and must not be presented as a committed capability.
- Accessibility foundations do not imply that the application has completed a formal accessibility audit.

---

## 7. Technical Implementation

Walplay uses a React frontend application supported by a Node.js and Express backend API.

The frontend is responsible for the user interface, navigation, catalog exploration, title details, and guest personal collections.

The backend provides the API boundary for entertainment data and communicates with TMDB through provider adapters. It also handles validation and bounded in-memory caching.

The current architecture keeps guest personal data in the browser while external entertainment information is retrieved through the backend.

### Technology stack

**Frontend**

- React 19
- React DOM 19
- TypeScript 5.9
- Vite 7
- Tailwind CSS 4
- React Router 7
- TanStack Query 5
- Zod 4
- i18next
- Feature-Sliced Design
- Inter

**Backend**

- Node.js 22 LTS
- Express 5
- TypeScript 5.9
- Zod 4
- TMDB provider adapters
- In-memory TTL caching

### Data persistence

The application uses versioned localStorage to persist guest-related application data locally.

The stored information includes:

- Watchlist titles.
- Favorite titles.
- Language preference.
- Selected region.

Personal collections are managed by the frontend and are not sent to the backend.

The current implementation does not use a database or server-side persistence for personal collections.

It also does not provide authentication, account sessions, or cross-device synchronization.

Account-based functionality and additional user preferences are planned for future development.

### Architecture diagram

The Walplay architecture diagram is a required visual asset for the Technical Implementation section of the product detail page.

It must represent the five main architectural components and their relationships:

1. **Frontend — React SPA**
2. **Local Storage**
3. **Backend — Express API**
4. **External Provider — TMDB**
5. **Promotional Video Integration — YouTube**

The diagram must communicate the separation of responsibilities between the frontend, browser-local persistence, backend services, external entertainment data, and promotional video integration.

The diagram must represent the current implementation, not planned account-based functionality.

#### 7.1. Frontend — React SPA

The React single-page application is the main user-facing component.

It is responsible for:

- Rendering the application interface.
- Managing navigation and catalog exploration.
- Providing unified search.
- Displaying movie and TV show details.
- Managing guest watchlist and favorites collections.
- Managing language and region selection.
- Reading and writing locally persisted personal collections and preferences.
- Requesting entertainment information through the backend API.
- Displaying streaming availability and promotional trailer experiences when enabled.
- Displaying provider-popularity-based recommendations when enabled.

The frontend does not communicate directly with TMDB using provider credentials.

The frontend follows Feature-Sliced Design to organize application functionality and shared structures.

#### 7.2. Local Storage

Local Storage represents the browser-based persistence layer.

It stores guest-related application information using versioned localStorage.

The persisted information includes:

- Watchlist titles.
- Favorite titles.
- Language preference.
- Selected region.

The relationship between the React SPA and Local Storage is bidirectional:

- The frontend reads locally persisted information.
- The frontend writes application changes to localStorage.

Personal collections remain in the user's browser. They are not sent to the backend or synchronized across devices.

This component must be represented as browser-local persistence, not as a remote database or cloud storage service.

#### 7.3. Backend — Express API

The Express API provides the backend services required by the frontend.

Its responsibilities include:

- Handling catalog and discovery requests.
- Handling unified search requests.
- Handling title detail and related information requests.
- Handling cast, crew, seasons, episodes, similar titles, and collection requests.
- Handling streaming availability requests where supported.
- Validating incoming requests and relevant data.
- Communicating with TMDB through provider adapters.
- Applying bounded in-memory TTL caching.
- Returning normalized API responses to the frontend.

The backend keeps provider credentials on the server side.

It does not manage guest watchlists or favorites and does not provide authentication, account sessions, or server-side personal collection persistence.

#### 7.4. External Provider — TMDB

TMDB is the external provider used for entertainment metadata and related information.

It provides:

- Trending, popular, and top-rated catalog information.
- Movie and TV show search.
- Title details and metadata.
- Cast and crew information.
- Seasons and episodes.
- Similar titles and collections.
- Promotional video information.
- Streaming availability through its JustWatch integration, where supported.

The Express API communicates with TMDB to retrieve the required information.

The backend handles provider responses and returns relevant data to the frontend through the application's API.

The frontend does not need to communicate directly with TMDB for these requests.

Streaming availability depends on regional coverage and the availability of provider data. Applicable terms, attribution, and release requirements must be verified before public activation.

#### 7.5. Promotional Video Integration — YouTube

YouTube provides the embedded promotional video experience for supported titles.

The integration uses a privacy-enhanced embed and is activated explicitly by the user.

The frontend loads the promotional video experience when the user chooses to play an available trailer.

This integration is separate from the main TMDB data request flow.

YouTube integration is limited to promotional previews. It does not provide in-app movie or TV show playback.

Trailer availability and embedding behavior depend on the external platform and the availability of the selected video.

#### 7.6. Main data flows

The diagram must make the following relationships and directions understandable.

**Frontend ↔ Local Storage**

The React SPA reads and writes locally persisted guest collections and application preferences.

This connection represents the application's browser-local persistence model.

**Frontend → Express API**

The frontend sends requests related to catalog browsing, search, title details, related information, and streaming availability.

These requests are handled and validated by the backend.

**Express API → TMDB**

The backend requests entertainment metadata and related information from the external provider through its provider adapters.

**TMDB → Express API**

The external provider returns the requested information to the backend.

**Express API → Frontend**

The backend processes the provider response and returns relevant information to the frontend.

**Frontend → YouTube**

When a user explicitly activates an available promotional trailer, the frontend loads the corresponding privacy-enhanced YouTube embed.

This connection represents the promotional video experience, not the main entertainment data flow.

These connections must not imply that the backend stores personal collections, that the frontend holds TMDB credentials, or that Walplay provides in-app title playback.

### Architecture boundaries

The diagram must accurately communicate the current implementation.

It must not introduce or imply:

- A database.
- User authentication or account sessions.
- Server-side persistence of guest collections.
- Cloud synchronization.
- Cross-device personal collection synchronization.
- Direct frontend-to-TMDB requests using provider credentials.
- In-app movie or TV show playback.
- A YouTube integration managed as part of the main TMDB API request flow.
- Live TV functionality.

These capabilities are not part of the current implementation.

### Architecture visual requirements

The public architecture diagram must follow the approved Walfolio visual language.

Implementation requirements:

- Represent the five approved architectural components.
- Preserve their responsibilities and relationships.
- Preserve the direction and meaning of the data flows.
- Keep labels concise and understandable.
- Use clear directional connections between components.
- Visually distinguish the frontend, browser-local persistence, backend, external provider, and promotional video integration.
- Maintain visual consistency with the existing Walfolio typography, colors, surfaces, and spacing.
- Ensure the diagram remains readable at desktop and mobile viewport sizes.
- Provide accessible labels or an equivalent textual description.

The preferred public implementation is an editable web-based diagram using SVG/CSS, integrated into the existing page. It should not be replaced with a static PNG/JPG or a directly rendered Mermaid diagram.

A Mermaid representation may be used as a technical reference for the architecture and its relationships. It is not the required rendering technology for the public diagram.

The diagram must be created from the approved architecture requirements and validated against the actual implementation. It must not introduce unsupported components or future functionality.

### Architecture validation

Before publication, verify that the diagram remains consistent with the actual application implementation.

If a discrepancy is found between the diagram, technical documentation, and source code, report it instead of silently changing the architecture or introducing unsupported components.

### Architecture limitations

The current architecture does not include a database, authentication, account sessions, cloud synchronization, or server-side persistence of personal collections.

Guest watchlist and favorites data remain in the browser where they were created.

Entertainment information and streaming availability depend on external provider APIs, regional coverage, and applicable provider terms.

Promotional trailers depend on YouTube availability and embedding conditions.

The current architecture provides a foundation for potential future account-based capabilities, but those capabilities are not part of the current implementation.

---

## 8. Design and Development Process

Walplay was developed through an iterative process that combined product exploration, technical planning, architecture decisions, implementation, and continuous refinement.

The project provided an opportunity to apply Spec-Driven Development to a full-stack application, using structured specifications and implementation plans to align product requirements, technical decisions, and code.

The project was developed independently, with product definition, frontend and backend architecture, implementation, testing, and CI handled as part of the same development process.

### Discovery & Planning

The initial work focused on defining the product's purpose, main capabilities, and first-version scope.

Product requirements and feature boundaries were progressively organized into structured specifications to guide implementation.

### Design & Architecture

The application structure, user experience, technical foundations, and data flows were defined and refined throughout development.

The architecture separates browser-local personal data from external entertainment information retrieved through the backend and provider integrations.

The technical foundation was designed to support the current discovery and personal organization experience without introducing account or server-side personal data requirements.

### Development

The application was built iteratively, implementing frontend and backend capabilities through structured feature specifications.

The process involved technical planning, task breakdown, API integrations, reusable application structures, and progressive implementation of the defined features.

### Testing & Refinement

Testing and refinement were part of the development process.

The project includes automated frontend and backend tests, type validation, linting, build verification, and CI checks.

The application was refined iteratively to improve consistency and reliability across its main capabilities.

The process remains exploratory and iterative rather than following a rigid, predefined methodology.

---

## 9. Project Links

### Source Code

The Walplay repository is publicly available:

[GitHub — Walplay](https://github.com/waldir04/walplay)

### Live Demo

The Walplay live demo is publicly available:

[Live Demo — Walplay](https://walplay.waldir04.workers.dev/)

Verified publicly accessible and functional on 2026-12-15.

The English and Spanish Walfolio detail pages use the same URL. Do not append locale parameters or localized paths. The external application selects its own language; Walfolio does not control or promise the external application's language.
---

## 10. Explore Wal Ecosystem

Walplay is part of the Wal ecosystem, a collection of independent projects built to explore product development, technology, and user experiences.

Each project has its own purpose and identity while sharing an interest in building thoughtful digital products.

Walday is another project within the ecosystem, focused on everyday planning and personal organization.

Walfolio brings these projects together through a personal portfolio that presents their purpose, development process, and technical foundations.

Explore more projects from the Wal ecosystem as they become available.

---

## Publication Readiness

The following table records the current approval and publication status of the Walplay detail-page materials.

| Area | Status | Notes |
|---|---|---|
| Product Introduction | Approved | Editorial content approved |
| The Challenge | Approved | Editorial content approved |
| Who It's For | Approved | Editorial content approved |
| Overview | Approved | Editorial content approved |
| Product Experience | Approved | Seven-image gallery structure and updated lightbox behavior approved |
| Seven application screenshots | Pending | Integrate and review the seven English and Spanish assets in the agreed folders |
| Locale-specific gallery behavior | Approved | One gallery displaying screenshots according to the active language |
| Lightbox behavior | Approved | Proportional image display, internal vertical scrolling for long screenshots, zoom, background scroll lock, and scroll restoration |
| Features & Capabilities | Approved | Implemented, planned, and exploratory functionality clearly distinguished |
| Technical Implementation | Approved | Based on the current application architecture and implementation |
| Architecture diagram | Pending | Create the editable visual asset and validate it against the implementation |
| Design and Development Process | Approved | Editorial content approved |
| Product logo and wordmark | Pending | Prepare a suitable high-resolution visual asset |
| Project Links | Approved | Public GitHub repository and Live Demo verified (2026-12-15); product presentation reflects Available status |
| Explore Wal Ecosystem | Approved | Editorial content approved; project links must reflect actual page availability |
| Provider functionality | Pending verification | Confirm coverage, applicable terms, attribution, and release requirements before enabling availability, trailers, and recommendations for public release |
| Third-party visual assets | Pending verification | Review applicable usage and attribution requirements for provider marks and title imagery |
| Accessibility review | Pending | Perform manual validation with assistive technologies and relevant viewport sizes |
| Production deployment | Pending | No public production deployment has been verified |
| Spanish content | Approved | Translation approved; final implementation parity remains to be validated |

---

## Implementation Notes

The content and visual specifications in this document are approved references for the Walplay product detail page.

The implementation should:

1. Reuse the existing Walfolio page structure and shared components.
2. Replace outdated or provisional content with the approved copy.
3. Preserve English and Spanish parity, using the English version as the canonical editorial source.
4. Integrate all seven selected screenshots using the specified directory structure and filenames.
5. Use `home.png` as the main gallery image and the other six screenshots as supporting images.
6. Ensure that the active locale determines the screenshot sources.
7. Preserve each screenshot's original dimensions and aspect ratio.
8. Treat `details_trailer.png` as a viewport screenshot, not a full-page screenshot.
9. Implement the approved gallery and lightbox behavior, including internal scrolling for long images, zoom, background scroll lock, and scroll restoration.
10. Create and integrate the architecture diagram according to the approved requirements, without changing its meaning or introducing unsupported technical elements.
11. Include the public GitHub repository link.
12. Render the approved Live Demo card alongside the GitHub card using the existing Project Link Card, using `https://walplay.waldir04.workers.dev/` in both languages.
13. Avoid redesigning the page or introducing unrelated functionality.

Do not invent missing screenshots, logos, architecture details, product capabilities, or publication status.

Do not imply that pending accessibility, provider, legal, or deployment checks have been completed.

The project must be presented as an evolving product with Available status, not as a launched production application.

Approval of content and visual specifications does not automatically mean that every asset has already been integrated into the page.
The implementation and final validation should be tracked separately from editorial and visual approval.

---

**Document status:** Version 1.0 — Approved content and visual specifications.  
**Editorial source:** English version.  
**Translation requirement:** Faithful and natural Spanish version with full content parity.