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
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
  },
  hero: {
    headline: 'Waldir',
    primaryAction: 'Contact',
    secondaryAction: 'Ecosystem',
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
    featuresHeading: 'Features',
    technicalHeading: 'Technical Implementation',
    processHeading: 'Design and Development Process',
    linksHeading: 'Project Links',
    siblingHeading: 'Explore the Wal Ecosystem',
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
