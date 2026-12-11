/*
 * English catalogue — the complete, default translation resource.
 *
 * Only owner-approved copy and the provisional structural labels permitted by spec assumption
 * A-010 belong here (navigation labels, section headings, brand, skip link, "Present",
 * external-link suffix, menu labels, language-switcher labels and active-state text). Body copy
 * that the owner has not approved is NOT written here; it renders through `PendingContent`.
 */
export const en = {
  common: {
    skipToContent: 'Skip to content',
    scrollToTop: 'Scroll to top',
    present: 'Present',
    externalNewContext: 'opens in a new tab',
    pendingContent: 'Content pending owner approval',
    pendingAsset: 'Image pending owner approval',
    languageSwitcher: 'Language',
    activeLanguage: 'Active language',
    expand: 'Expand',
    collapse: 'Collapse',
    viewDetails: 'View details',
    hideDetails: 'Hide details',
    languages: {
      en: 'English',
      es: 'Español',
    },
  },
  header: {
    brand: 'Walfolio',
    navLabel: 'Primary',
    nav: {
      about: 'About Me',
      skills: 'Skills & Capabilities',
      experience: 'Professional Experience',
      ecosystem: 'Wal Ecosystem',
      contact: 'Contact',
    },
    contactCta: 'Contact',
    menuLabel: 'Main menu',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
  },
  hero: {
    headline: 'Frontend Developer',
    body: "I'm a frontend developer with over 12 years of experience building web applications and turning ideas into practical digital solutions.\n\nI'm a persistent and adaptable person who enjoys learning and taking on new challenges. I learn quickly, feel comfortable exploring new technologies, and enjoy finding better ways to solve problems. I strive to build robust and scalable products, following good development practices that support their long-term maintenance and evolution. Throughout my career, I've worked with different technologies, teams, and projects, which has helped me adapt to new environments and continue growing as a developer.",
    githubLabel: 'Waldir on GitHub',
    portraitAlt: 'Portrait photograph of Waldir.',
    primaryAction: 'Explore the Wal Ecosystem',
    secondaryAction: 'Professional Experience',
  },
  skills: {
    heading: 'Skills & Capabilities',
    capabilities: {
      frontendDevelopment: {
        title: 'Frontend Development',
        description:
          'Building responsive and user-friendly web applications using modern frontend technologies, with a focus on clean code, reusable components, and maintainable solutions.',
      },
      frontendArchitecture: {
        title: 'Frontend Architecture',
        description:
          'Structuring frontend applications with reusable components and maintainable architectures, choosing the right approach based on project requirements, including microfrontends when appropriate.',
      },
      stateManagement: {
        title: 'State Management & API Integration',
        description:
          'Managing application state and integrating APIs to handle data flow, synchronize information, and build reliable interactions between frontend applications and backend services.',
      },
      testing: {
        title: 'Testing & Code Quality',
        description:
          'Writing and maintaining tests to validate application behavior, prevent regressions, and improve code reliability. Applying testing practices and coverage goals to build maintainable and dependable solutions.',
      },
      performance: {
        title: 'Performance & Optimization',
        description:
          'Improving application performance through efficient rendering, optimized data handling, and performance analysis to create faster and smoother user experiences.',
      },
      fullStack: {
        title: 'Full-Stack Development',
        description:
          'Expanding my knowledge beyond frontend development, exploring backend technologies, APIs, and databases to build a more complete understanding of full-stack applications.',
      },
    },
    tools: {
      heading: 'Development Tools & Practices',
      description:
        'Tools and practices that support a structured and efficient software development workflow.',
    },
  },
  about: {
    heading: 'About Me',
    body: "I'm someone who enjoys learning, solving problems, and taking on new challenges. Over the years, frontend development has become a big part of who I am as a developer, and I genuinely enjoy creating web experiences and finding better ways to solve problems.\n\nI want to keep growing in frontend while exploring new areas of software development, especially backend technologies and full-stack engineering. I'm curious about how things work beyond the user interface, and I enjoy learning new technologies that help me see the bigger picture of building a product.\n\nI consider myself a dedicated, persistent, and adaptable person. I don't give up easily when facing a challenge, and I believe there's always something new to learn. I also really enjoy working with others, learning from their experiences, and sharing what I know whenever I can.\n\nFor me, being a developer is not just about writing code. It's also about staying curious, working together, and finding ways to keep getting better, both professionally and personally.",
    photoAlt: 'Photograph of Waldir.',
  },
  experience: {
    heading: 'Professional Experience',
    employers: {
      globant: {
        title: 'Senior Web UI Developer',
        description:
          "Worked as a Senior Web UI Developer on projects for international clients across different industries, including entertainment, tourism, aviation, and sports. Contributed to the development and evolution of web applications, collaborating with distributed and cross-functional teams, including teams where English was the primary language of communication. Adapted to different products, technical requirements, and development environments while contributing to frontend solutions tailored to each client's needs.",
        projects: {
          plutoTv: {
            context:
              'Developed and maintained frontend features for the official Pluto TV application using React and Redux. Migrated the ad-view tracking module from Redux-Saga to Redux-Observable over approximately three months, with no errors reported after deployment to TVs and set-top box devices.',
          },
          aeromexico: {
            context:
              'Developed frontend features for a React 19 SPA focused on managing DRL, DMN, and CSV business rules. Built a custom CSV editor and implemented the DMN editor using `@kie-tools/dmn-editor-standalone`. Contributed to resolving issues in the DRL editor, implemented validations with Zod and React Hook Form, and maintained a test suite with more than 90% coverage. Used Kiro Specs as part of a Spec-Driven Development workflow.',
          },
          royalCaribbean: {
            context:
              'Contributed to the development and maintenance of a web application for managing onboard cruise operations, including activity scheduling and menu configuration. Played an important role in building a notification feature from scratch, integrating notification designs with API data, and contributing to the virtualization of the notification list using TanStack Virtual. Also contributed to improvements, issue resolution, and new features.',
          },
          disneyParks: {
            context:
              'Contributed to two projects using Angular and AngularJS, developing frontend features and integrating applications with ServiceNow APIs. Took responsibility for the frontend development and maintenance of an existing AngularJS application, participating in technical decisions and defining implementation approaches.',
          },
          sportian: {
            context:
              'Developed frontend components and features for a React application that integrated Power BI Embedded dashboards. Participated in technical decisions related to the application and dashboard integration, collaborating with the Power BI specialist to ensure their correct implementation.',
          },
        },
      },
      scotiabankColpatria: {
        title: 'Frontend Developer',
        description:
          'Led the frontend development of the first version of the Pagos PSE Personas application using Angular, from its initial implementation through production release. Developed a reusable validation module using OTP and card PIN verification to confirm transactions, which was later used by other teams.\n\nContributed to the development and maintenance of the Virtual Banking application, built with Angular and based on a microfrontend architecture using Single-SPA. Implemented features such as credit card activation and played an important role in developing the first version of an independent authentication application that supported the platform.\n\nDeveloped and maintained reusable visual components in a shared React repository. Participated in technical decisions, Pull Request reviews, and quality assessments using Lighthouse.',
      },
      domiciliosCom: {
        title: 'Frontend Developer',
        description:
          'Worked on two applications within the Domicilios.com ecosystem. Contributed to the development and maintenance of the internal operations Backoffice using AngularJS, implementing new features, improving existing ones, and fixing issues.\n\nAlso participated in building a new restaurant application with Angular, from its initial development through its first release, allowing restaurants to manage menus, products, and orders.\n\nDeveloped the frontend interface and integrated Socket.IO to implement an internal real-time chat. Participated in technical decisions across the projects.',
      },
      joonik: {
        title: 'Backend Developer',
        description:
          'Worked on internal products and projects for external clients, contributing to both backend and frontend development.\n\nTook responsibility for Elemaint, an internal task management application built with Ruby on Rails, Spine.js, and CoffeeScript. Worked on new features, maintenance, issue resolution, and technical decisions.\n\nContributed to Contratosmart, a contract generation application based on templates and built with Laravel and AngularJS, and occasionally collaborated on Customela, a payroll management application built with Laravel and Backbone.js.\n\nFor external projects, maintained an API built with Node.js and participated in the full-stack development of another project using CakePHP and Knockout.js.',
      },
    },
  },
  ecosystem: {
    heading: 'Wal Ecosystem',
    detailAction: 'Explore project',
    comingSoon: 'Coming soon',
    pendingState: 'Status pending owner approval',
    availability: {
      inDevelopment: 'In development',
      functionalPrototype: 'Functional prototype',
      available: 'Available',
    },
    products: {
      walday: {
        name: 'Walday',
        summary:
          'Walday is a daily planning application that brings tasks, commitments, and available time together in one place, helping you see your day as a whole.',
      },
      walplay: {
        name: 'Walplay',
        summary:
          'Walplay is an entertainment discovery application that brings movies and TV shows together in one place, making it easier to explore what to watch and keep track of it.',
      },
    },
  },
  life: {
    heading: 'Life Outside Code',
    body: "Outside of development, one of the most meaningful parts of my life is Zelda, my first pet since I started living on my own.\n\nI adopted her on September 19, 2026, when she was just three months old. Since then, having her around has brought a new kind of companionship into my daily life, along with the responsibility of caring for another living being.\n\nI've also enjoyed learning about cat behavior and how to give her a comfortable, safe, and happy home. It's been a new experience that has changed my routine in unexpected ways.",
    imageAlt: 'Photograph of Zelda at home.',
  },
  walday: {
    intro: {
      description:
        'Walday is a daily planning application designed to help people organize their tasks, commitments, and available time in one place.\n\nIt brings together daily activities, flexible tasks, scheduled commitments, and contextual information to provide a clearer view of the day.\n\nWalday is designed around a local-first experience, allowing users to organize their day without creating an account.\n\nThe product focuses on making everyday planning more structured, understandable, and manageable.',
      problem:
        'Walday started from a personal need: finding a practical way to organize everyday activities without having to rely on multiple disconnected tools.\n\nTasks, scheduled commitments, and available time are often managed separately, making it difficult to understand how everything fits together.\n\nThe challenge was to bring these elements into a single experience that makes daily planning easier to understand and manage.\n\nRather than creating another generic task manager, the goal was to build a tool that helps users see their day as a whole.',
      audience:
        'Walday is designed for people who want a clearer and more structured way to organize their everyday activities.\n\nIt can be useful for people who:\n\n- Manage several tasks and commitments throughout the day.\n- Need to balance fixed schedules with flexible activities.\n- Want to understand how much time is available between commitments.\n- Prefer having their daily planning information in one place.\n- Want a practical planning tool without needing to create an account.\n\nWalday is intended to support everyday organization rather than impose a rigid productivity methodology.',
    },
    overview: {
      body: 'Walday brings together the main elements of daily planning in one interface.\n\nUsers can organize tasks, manage fixed and flexible commitments, review their agenda, and understand where available time exists throughout the day.\n\nThe application also provides weather information and rule-based suggestions to help users make more informed planning decisions.\n\nIts local-first approach keeps the current experience focused on personal organization without requiring authentication or cloud synchronization.\n\nWalday is an evolving product, and its current capabilities should be distinguished clearly from features planned for future development.',
    },
    capabilities: {
      'task-management': {
        title: 'Task Management',
        description: 'Create, organize, and manage everyday tasks.',
      },
      'commitment-management': {
        title: 'Commitment Management',
        description: 'Manage scheduled activities and fixed commitments.',
      },
      'daily-agenda': {
        title: 'Daily Agenda',
        description: "Visualize the day's activities in chronological order.",
      },
      'available-time': {
        title: 'Available Time',
        description: 'Identify free time between scheduled commitments.',
      },
      'planning-suggestions': {
        title: 'Planning Suggestions',
        description: 'Receive explainable, rule-based suggestions to help organize the day.',
      },
      weather: {
        title: 'Weather Information',
        description:
          "Access weather information through the application's backend integration with Open-Meteo.",
      },
      preferences: {
        title: 'Preferences and Personalization',
        description: 'Configure application preferences and planning behavior.',
      },
      bilingual: {
        title: 'Bilingual Experience',
        description: 'Use the application in English or Spanish.',
      },
      authentication: {
        title: 'Authentication',
        description:
          'Support user authentication, including email authentication and a Google sign-in option.',
      },
      'cloud-pwa': {
        title: 'Cloud Synchronization and PWA Support',
        description:
          'Extend the local-first experience with cloud synchronization and Progressive Web App capabilities, including the planned offline experience.',
      },
    },
    technical: {
      categories: {
        frontend: 'Frontend',
        backend: 'Backend',
      },
      frontend: {
        label:
          'React 19, TypeScript 5.9, Vite 8, React Router 7, Tailwind CSS 4, TanStack Query 5, Zod 4, i18next, Lucide, Inter',
      },
      backend: {
        label: 'Node.js 24, Express 5, Open-Meteo integration, in-process caching',
      },
      architecture: {
        label: 'Architecture',
        body: 'Walday uses a frontend application supported by a lightweight backend API.\n\nThe frontend is responsible for the user interface, local application data, agenda calculations, and planning suggestions.\n\nThe backend provides weather-related functionality and communicates with external Open-Meteo services.\n\nThe architecture follows a local-first approach: user planning data is stored in the browser, while the backend handles external weather and geocoding requests.',
      },
    },
    process: {
      intro:
        'Walday was developed through an iterative process that combined product definition, user experience exploration, technical planning, implementation, and continuous improvement.\n\nThe project used Spec-Driven Development to translate product needs into structured specifications and implementation plans, keeping functional requirements, technical decisions, and development aligned. This approach supported the progressive development of a daily planning application, with particular attention to user experience, the organization of tasks and commitments, and the clarity of the information presented.\n\nThe project was developed independently, integrating product definition, architectural decisions, implementation, testing, and experience refinement within a single development process.',
      discovery: {
        title: 'Discovery & Planning',
        body: "The initial work focused on identifying the everyday planning problem and defining the product's main goals.\n\nRequirements and product decisions were progressively organized to establish a clear scope and guide implementation.",
      },
      design: {
        title: 'Design & Architecture',
        body: 'The application structure, user experience, technical foundations, and data flows were defined and refined throughout development.\n\nThe architecture was designed around a local-first experience supported by a lightweight backend for external weather services.',
      },
      development: {
        title: 'Development',
        body: 'The application was built iteratively, implementing the core planning experience and progressively connecting its main capabilities.\n\nThe process involved frontend and backend development, integration, and refinement of the application structure.',
      },
      testing: {
        title: 'Testing & Refinement',
        body: 'Testing and refinement were part of the development process.\n\nThe project includes automated frontend and backend tests, along with iterative improvements to application behavior and reliability.\n\nThe process remains exploratory and iterative rather than following a rigid, predefined methodology.',
      },
    },
    ecosystem:
      'Walday is part of the Wal ecosystem, a collection of independent projects built to explore product development, technology, and user experiences.\n\nEach project has its own purpose and identity while sharing an interest in building thoughtful digital products.\n\nWalplay is another project within the ecosystem, focused on entertainment discovery and personal organization.\n\nWalfolio brings these projects together through a personal portfolio that presents their purpose, development process, and technical foundations.\n\nExplore more projects from the Wal ecosystem as they become available.',
    architecture: {
      title: 'Architecture Diagram',
      description: 'The four main architectural components and their relationships.',
      nodes: {
        frontend: {
          label: 'React Frontend',
          description:
            'Renders the interface, manages tasks and commitments, shows the daily agenda, calculates available time, generates deterministic suggestions, manages preferences, reads and writes local data, and requests weather and geocoding through the backend.',
        },
        storage: {
          label: 'Local Storage',
          description:
            'Browser-local, versioned persistence for tasks, commitments, preferences, weather snapshots, and suggestion dismissals. It is not a remote database or cloud storage.',
        },
        express: {
          label: 'Express API',
          description:
            'Handles weather forecast and location search requests, validates requests, communicates with the provider, and applies in-process caching, retries, and rate limiting. It does not manage tasks, commitments, agenda, or suggestions.',
        },
        openMeteo: {
          label: 'Open-Meteo',
          description:
            'External provider for weather forecasts and geocoding used by the Express API.',
        },
      },
      edges: {
        frontendStorage: 'Reads and writes local data',
        frontendExpress: 'API requests and responses',
        expressOpenMeteo: 'Weather and geocoding requests and responses',
      },
    },
    gallery: {
      home: {
        alt: "Walday home screen titled Today, with the weather card, smart suggestions, selected-date controls, and the day's schedule and unscheduled tasks.",
        caption: 'Main application view and daily overview',
      },
      tasks: {
        alt: 'Walday Tasks screen with the local-data notice, the add-task form, pending tasks, and completed tasks.',
        caption: 'Task management experience',
      },
      commitments: {
        alt: 'Walday Daily commitments screen with the browser-local notice, viewed-date controls, the new-commitment form, and the empty state for the selected date.',
        caption: 'Commitments and scheduled activities',
      },
      settings: {
        alt: 'Walday Settings screen with language, date and time format, weather units, and weather location preferences.',
        caption: 'Application settings and preferences',
      },
    },
  },
  walplay: {
    intro: {
      description:
        'Meet Walplay\n\nYour personal companion for discovering what to watch.\n\nWalplay is an entertainment discovery application designed to bring movies and TV shows closer together in one place. It helps you explore titles, discover relevant information, find where content is available to stream, and organize what you want to watch.\n\nBuilt around a simple and accessible experience, Walplay brings together entertainment discovery and personal organization, making it easier to explore your next movie or series.',
      problem:
        "Finding something to watch can become a fragmented experience.\n\nMovies and TV shows are spread across multiple streaming platforms, each with its own catalog and discovery experience. Exploring what's available often means switching between services, searching for information in different places, and keeping track of titles through separate lists or notes.\n\nWalplay explores a simpler approach: bringing entertainment discovery, title information, streaming availability, and personal collections together in one place.\n\nThe goal is to make it easier to explore options, decide what to watch, and keep track of interesting titles without adding unnecessary complexity.",
      audience:
        'Walplay is designed for people who enjoy movies and TV shows and use one or more streaming services to find something to watch.\n\nIt is particularly relevant to viewers who:\n\n- Enjoy exploring movies and TV shows across different genres and categories.\n- Use multiple streaming platforms and want a convenient way to check content availability.\n- Like keeping track of titles they plan to watch or want to save as favorites.\n- Prefer a simple, organized experience without unnecessary distractions.\n- Value having entertainment information and personal collections in one place.\n\nWalplay focuses on individual viewers looking for a more organized way to discover and keep track of entertainment.',
    },
    overview: {
      body: 'Walplay brings together the main steps of discovering and organizing entertainment in a single application.\n\nUsers can explore movies and TV shows through curated catalog sections, search for specific titles, and access detailed information to learn more about each one.\n\nWhen deciding what to watch, they can explore streaming availability where supported and save interesting titles to their watchlist or favorites. These personal collections are available to guest users and stored locally in the browser.\n\nThe experience is organized around a responsive interface with English and Spanish language support, making entertainment discovery accessible across desktop and mobile devices.\n\nWalplay is built as an evolving project, with its current experience focused on discovery and personal organization. Account-based features and further personalization remain part of its planned evolution.',
    },
    capabilities: {
      'movie-tv-discovery': {
        title: 'Movie and TV Show Discovery',
        description:
          'Explore movies and TV shows through trending, popular, and top-rated catalog sections.',
      },
      'category-browsing': {
        title: 'Category Browsing',
        description: 'Browse catalog categories and load additional titles.',
      },
      'unified-search': {
        title: 'Unified Search',
        description: 'Search for movies and TV shows through a unified search experience.',
      },
      'detailed-title-information': {
        title: 'Detailed Title Information',
        description:
          'Access descriptions, key facts, cast, crew, seasons, episodes, similar titles, and collections where available.',
      },
      'guest-collections': {
        title: 'Guest Personal Collections',
        description:
          'Maintain separate watchlist and favorites collections without creating an account.',
      },
      'responsive-experience': {
        title: 'Responsive Experience',
        description: 'Use the application across desktop and mobile screen sizes.',
      },
      'bilingual-experience': {
        title: 'Bilingual Experience',
        description: 'Use the application in English or Spanish.',
      },
      'accessibility-foundations': {
        title: 'Accessibility Foundations',
        description: 'Benefit from semantic structure and keyboard interaction foundations.',
      },
      'provider-attribution': {
        title: 'Provider Attribution',
        description:
          'Display relevant provider attribution in accordance with applicable requirements.',
      },
      'streaming-availability': {
        title: 'Streaming Availability',
        description:
          'Explore streaming availability by selected region, where provider data is available.',
      },
      'promotional-trailers': {
        title: 'Promotional Trailers',
        description:
          'Access embedded YouTube promotional previews when available and explicitly activated by the user. These are promotional previews, not in-app movie or TV show playback.',
      },
      'discovery-recommendations': {
        title: 'Discovery Recommendations',
        description:
          'Explore provider-popularity-based title recommendations. These suggestions are not personalized.',
      },
      'user-accounts': {
        title: 'User Accounts and Authentication',
        description:
          'Introduce user accounts and authentication to support an account-based experience.',
      },
      'user-preferences': {
        title: 'User Preferences',
        description:
          'Extend the application with additional user preferences and personalization settings.',
      },
      'live-tv': {
        title: 'Live TV',
        description:
          'Explore the feasibility and suitability of integrating live television functionality. This possibility requires further technical and product validation before it can be considered a committed feature.',
      },
    },
    technical: {
      categories: {
        frontend: 'Frontend',
        backend: 'Backend',
      },
      frontend: {
        label:
          'React 19, React DOM 19, TypeScript 5.9, Vite 7, Tailwind CSS 4, React Router 7, TanStack Query 5, Zod 4, i18next, Feature-Sliced Design, Inter',
      },
      backend: {
        label:
          'Node.js 22 LTS, Express 5, TypeScript 5.9, Zod 4, TMDB provider adapters, In-memory TTL caching',
      },
      architecture: {
        label: 'Architecture',
        body: 'Walplay uses a React frontend application supported by a Node.js and Express backend API.\n\nThe frontend is responsible for the user interface, navigation, catalog exploration, title details, and guest personal collections.\n\nThe backend provides the API boundary for entertainment data and communicates with TMDB through provider adapters. It also handles validation and bounded in-memory caching.\n\nThe current architecture keeps guest personal data in the browser while external entertainment information is retrieved through the backend.\n\nThe application uses versioned localStorage to persist guest-related application data locally.\n\nPersonal collections are managed by the frontend and are not sent to the backend.\n\nThe current implementation does not use a database or server-side persistence for personal collections. It also does not provide authentication, account sessions, or cross-device synchronization.',
      },
    },
    process: {
      intro:
        'Walplay was developed through an iterative process that combined product exploration, technical planning, architecture decisions, implementation, and continuous refinement.\n\nThe project provided an opportunity to apply Spec-Driven Development to a full-stack application, using structured specifications and implementation plans to align product requirements, technical decisions, and code.\n\nThe project was developed independently, with product definition, frontend and backend architecture, implementation, testing, and CI handled as part of the same development process.',
      discovery: {
        title: 'Discovery & Planning',
        body: "The initial work focused on defining the product's purpose, main capabilities, and first-version scope.\n\nProduct requirements and feature boundaries were progressively organized into structured specifications to guide implementation.",
      },
      design: {
        title: 'Design & Architecture',
        body: 'The application structure, user experience, technical foundations, and data flows were defined and refined throughout development.\n\nThe architecture separates browser-local personal data from external entertainment information retrieved through the backend and provider integrations.\n\nThe technical foundation was designed to support the current discovery and personal organization experience without introducing account or server-side personal data requirements.',
      },
      development: {
        title: 'Development',
        body: 'The application was built iteratively, implementing frontend and backend capabilities through structured feature specifications.\n\nThe process involved technical planning, task breakdown, API integrations, reusable application structures, and progressive implementation of the defined features.',
      },
      testing: {
        title: 'Testing & Refinement',
        body: 'Testing and refinement were part of the development process.\n\nThe project includes automated frontend and backend tests, type validation, linting, build verification, and CI checks.\n\nThe application was refined iteratively to improve consistency and reliability across its main capabilities.\n\nThe process remains exploratory and iterative rather than following a rigid, predefined methodology.',
      },
    },
    architecture: {
      title: 'Architecture Diagram',
      description: 'The five main architectural components and their relationships.',
      nodes: {
        frontend: {
          label: 'Frontend — React SPA',
          description:
            'Renders the interface, manages navigation and catalog exploration, provides unified search, displays title details, manages guest collections, language and region, reads and writes local data, and requests entertainment information through the backend. It does not access TMDB with provider credentials.',
        },
        storage: {
          label: 'Local Storage',
          description:
            'Versioned browser-local persistence for watchlist titles, favorites, language preference, and selected region. It is not a remote database or cloud storage, and personal collections remain in the browser.',
        },
        express: {
          label: 'Backend — Express API',
          description:
            'Handles catalog, search, title, related, and availability requests, validates data, communicates with TMDB through provider adapters, and applies bounded in-memory TTL caching. It does not manage guest collections, authentication, or server-side personal data.',
        },
        tmdb: {
          label: 'TMDB',
          description:
            'External entertainment metadata provider reached through the Express API for catalog, search, title, cast, seasons, similar titles, and availability information.',
        },
        youtube: {
          label: 'YouTube promotional video integration',
          description:
            'Privacy-enhanced embed activated explicitly by the user for promotional previews only. It is separate from the TMDB data flow and does not provide in-app playback.',
        },
      },
      edges: {
        frontendStorage: 'Reads and writes local data',
        frontendExpress: 'API requests and responses',
        expressTmdb: 'Metadata requests and responses',
        frontendYoutube: 'Explicit trailer activation',
      },
    },
    ecosystem:
      'Walplay is part of the Wal ecosystem, a collection of independent projects built to explore product development, technology, and user experiences.\n\nEach project has its own purpose and identity while sharing an interest in building thoughtful digital products.\n\nWalday is another project within the ecosystem, focused on everyday planning and personal organization.\n\nWalfolio brings these projects together through a personal portfolio that presents their purpose, development process, and technical foundations.\n\nExplore more projects from the Wal ecosystem as they become available.',
    gallery: {
      home: {
        alt: 'Walplay home screen showing entertainment discovery with catalog sections for movies and TV shows.',
        caption: 'Main application view and entertainment discovery experience',
      },
      browse: {
        alt: 'Walplay browse screen showing movie and TV show catalog exploration.',
        caption: 'Movie and TV show catalog exploration',
      },
      search: {
        alt: 'Walplay search screen showing the unified movie and TV show search experience.',
        caption: 'Unified movie and TV show search experience',
      },
      saved: {
        alt: 'Walplay saved screen showing the guest watchlist and favorites collections.',
        caption: 'Guest watchlist and favorites experience',
      },
      settings: {
        alt: 'Walplay settings screen showing application settings and preferences.',
        caption: 'Application settings and preferences',
      },
      details: {
        alt: 'Walplay title details screen showing detailed information about a selected movie or TV show.',
        caption: 'Detailed information about a selected movie or TV show',
      },
      details_trailer: {
        alt: 'Walplay title details viewport showing the selected title with its promotional trailer.',
        caption: 'Title details with promotional trailer',
      },
    },
  },
  product: {
    backToEcosystem: 'Back to Wal Ecosystem',
    overviewHeading: 'Overview',
    challengeHeading: 'The Challenge',
    audienceHeading: "Who It's For",
    featuresHeading: 'Features & Capabilities',
    technicalHeading: 'Technical Implementation',
    architectureNodesLabel: 'Nodes',
    architectureEdgesLabel: 'Connections',
    architectureConnectionLabel: 'connects to',
    processHeading: 'Design and Development Process',
    processStepLabel: 'Step',
    linksHeading: 'Project Links',
    galleryHeading: 'Product Experience',
    gallerySequenceLabel: 'Related screens',
    galleryPrevious: 'Previous screenshot',
    galleryNext: 'Next screenshot',
    galleryClose: 'Close screenshot viewer',
    galleryViewerLabel: 'Enlarged screenshot',
    galleryPositionLabel: 'Screenshot',
    galleryOpenLabel: 'Enlarge screenshot',
    galleryEnlarge: 'Enlarge image',
    galleryReturnToFit: 'Return to fitted view',
    galleryScrollRegionLabel: 'Scrollable screenshot',
    siblingHeading: 'Explore the Wal Ecosystem',
    siblingExplorePrefix: 'Explore',
    siblingLinkLabel: 'View the other product',
    capabilityStates: {
      implemented: 'Implemented',
      planned: 'Planned',
      exploration: 'Future Exploration',
    },
    technicalKinds: {
      stack: 'Technology',
      architecture: 'Architecture',
      challenge: 'Challenge',
    },
    linkKinds: {
      source: 'Source code',
      demo: 'Live product',
      docs: 'Documentation',
      other: 'Other',
    },
    linkCards: {
      github: {
        label: 'GitHub',
        description: 'Explore the source code and development history.',
      },
      demo: {
        label: 'Live Demo',
        description: 'Explore the deployed application.',
      },
    },
  },
  notFound: {
    heading: 'Page not found',
    description: 'The page you requested does not exist.',
    backToPortfolio: 'Back to the portfolio',
  },
  contact: {
    heading: 'Contact',
    invitation:
      'Have a project in mind, want to discuss an opportunity, or simply want to connect? Feel free to reach out.',
    email: 'Email',
    linkedin: 'LinkedIn',
    github: 'GitHub',
  },
  footer: {
    heading: 'Footer',
    brand: 'Waldir',
    home: 'Home',
    copyright: '© {year} Waldir',
    explore: 'Explore',
    connect: 'Connect',
  },
  meta: {
    title: 'Walfolio',
    home: {
      title: 'Waldir — Frontend Developer | Walfolio',
      description:
        "I'm a frontend developer with over 12 years of experience building web applications and turning ideas into practical digital solutions.",
    },
    walday: {
      title: 'Walday — Daily Planning Application | Walfolio',
      description:
        'Walday is a daily planning application that brings tasks, commitments, and available time together in one place, helping you see your day as a whole.',
    },
    walplay: {
      title: 'Walplay — Entertainment Discovery Application | Walfolio',
      description:
        'Walplay is an entertainment discovery application that brings movies and TV shows together in one place, making it easier to explore what to watch and keep track of it.',
    },
    notFound: {
      title: 'Page not found | Walfolio',
    },
    shareAlt: {
      home: 'Portrait of Waldir, frontend developer.',
      homeEs: 'Retrato de Waldir, desarrollador frontend.',
      walday:
        "Walday daily planning application home screen showing the agenda and the day's tasks.",
      waldayEs: 'Pantalla principal de la aplicación Walday con la agenda y las tareas del día.',
      walplay:
        'Walplay entertainment discovery application home screen showing movies and TV shows.',
      walplayEs: 'Pantalla principal de la aplicación Walplay con películas y series.',
    },
  },
} as const;
