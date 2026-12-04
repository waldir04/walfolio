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
