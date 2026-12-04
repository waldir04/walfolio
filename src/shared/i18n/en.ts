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
      about: 'About',
      skills: 'Skills',
      experience: 'Experience',
      ecosystem: 'Ecosystem',
      contact: 'Contact',
    },
    contactCta: 'Contact',
    menuLabel: 'Main menu',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
  },
  hero: {
    headline: 'Waldir',
    primaryAction: 'Explore the Wal Ecosystem',
    secondaryAction: 'Professional Experience',
  },
  skills: {
    heading: 'Skills & Capabilities',
  },
  about: {
    heading: 'About Me',
  },
  experience: {
    heading: 'Professional Experience',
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
      walday: { name: 'Walday' },
      walplay: { name: 'Walplay' },
    },
  },
  life: {
    heading: 'Life Outside Code',
    body: "Meet Zelda, my little companion. I adopted her on September 19, when she was just three months old. Since then, she's become part of my everyday life, bringing curiosity, playful moments, and plenty of personality to my days.",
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
    siblingHeading: 'Explore the Wal Ecosystem',
    siblingExplorePrefix: 'Explore',
    siblingLinkLabel: 'View the other product',
    capabilityStates: {
      implemented: 'Implemented',
      'in-progress': 'In Progress',
      planned: 'Planned',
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
  },
  notFound: {
    heading: 'Page not found',
    description: 'The page you requested does not exist.',
    backToPortfolio: 'Back to the portfolio',
  },
  contact: {
    heading: 'Contact',
  },
  footer: {
    heading: 'Footer',
    explore: 'Explore',
    connect: 'Connect',
  },
  meta: {
    title: 'Walfolio',
  },
} as const;
