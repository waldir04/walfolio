import type { TranslationKey } from '@/shared/i18n/messages';

/** Every ordered region of the landing page, including the header and footer landmarks. */
export type SectionId =
  | 'header'
  | 'top'
  | 'skills'
  | 'about'
  | 'experience'
  | 'ecosystem'
  | 'video'
  | 'life'
  | 'contact'
  | 'footer';

/** Sections that live inside `<main>` and act as fragment destinations. */
export type ContentSectionId = 'top' | 'skills' | 'about' | 'experience' | 'ecosystem' | 'contact';

export type Surface = 'white' | 'light' | 'navy';
export type TopBoundary = 'straight' | 'diagonal';

export type PageSection = {
  readonly id: SectionId;
  readonly order: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;
  readonly headingLevel: 1 | 2 | null;
  readonly headingKey: TranslationKey | null;
  readonly navLabelKey: TranslationKey | null;
  readonly surface: Surface;
  readonly topBoundary: TopBoundary;
  readonly releaseBlockedBy: readonly string[];
};

/**
 * The ten ordered regions in the owner-confirmed order (ADR D-002, D-004, D-008). Only Hero carries
 * the level-1 heading; content sections are level 2; `header`/`footer` are landmarks, never
 * fragment destinations. The conditional `video` region and the conditional `life` region sit
 * between Ecosystem and Contact; neither has a navigation entry or a fragment destination, so
 * omission leaves no anchor. The fragment ids are `top`, `skills`, `about`, `experience`,
 * `ecosystem`, `contact`.
 */
export const pageSections: readonly PageSection[] = [
  {
    id: 'header',
    order: 1,
    headingLevel: null,
    headingKey: 'header.navLabel',
    navLabelKey: null,
    surface: 'white',
    topBoundary: 'straight',
    releaseBlockedBy: [],
  },
  {
    id: 'top',
    order: 2,
    headingLevel: 1,
    headingKey: 'hero.headline',
    navLabelKey: null,
    surface: 'light',
    topBoundary: 'straight',
    releaseBlockedBy: ['OQ-09'],
  },
  {
    id: 'skills',
    order: 3,
    headingLevel: 2,
    headingKey: 'skills.heading',
    navLabelKey: 'header.nav.skills',
    surface: 'light',
    topBoundary: 'straight',
    releaseBlockedBy: ['OQ-03'],
  },
  {
    id: 'about',
    order: 4,
    headingLevel: 2,
    headingKey: 'about.heading',
    navLabelKey: 'header.nav.about',
    surface: 'white',
    topBoundary: 'diagonal',
    releaseBlockedBy: ['OQ-10'],
  },
  {
    id: 'experience',
    order: 5,
    headingLevel: 2,
    headingKey: 'experience.heading',
    navLabelKey: 'header.nav.experience',
    surface: 'light',
    topBoundary: 'straight',
    releaseBlockedBy: ['OQ-11'],
  },
  {
    id: 'ecosystem',
    order: 6,
    headingLevel: 2,
    headingKey: 'ecosystem.heading',
    navLabelKey: 'header.nav.ecosystem',
    surface: 'white',
    topBoundary: 'diagonal',
    releaseBlockedBy: ['OQ-05', 'OQ-12'],
  },
  {
    id: 'video',
    order: 7,
    headingLevel: 2,
    headingKey: null,
    navLabelKey: null,
    surface: 'light',
    topBoundary: 'straight',
    releaseBlockedBy: ['D-003', 'D-006'],
  },
  {
    id: 'life',
    order: 8,
    headingLevel: 2,
    headingKey: 'life.heading',
    navLabelKey: null,
    surface: 'light',
    topBoundary: 'straight',
    releaseBlockedBy: [],
  },
  {
    id: 'contact',
    order: 9,
    headingLevel: 2,
    headingKey: 'contact.heading',
    navLabelKey: 'header.nav.contact',
    surface: 'navy',
    topBoundary: 'diagonal',
    releaseBlockedBy: ['OQ-13'],
  },
  {
    id: 'footer',
    order: 10,
    headingLevel: null,
    headingKey: 'footer.heading',
    navLabelKey: null,
    surface: 'navy',
    topBoundary: 'straight',
    releaseBlockedBy: ['OQ-14'],
  },
];

/** The six content sections inside `<main>`, in order. */
export const contentSectionIds: readonly ContentSectionId[] = [
  'top',
  'skills',
  'about',
  'experience',
  'ecosystem',
  'contact',
];

/** Header navigation order mandated by FR-008 (About before Skills). */
export const headerNavSectionIds: readonly SectionId[] = [
  'about',
  'skills',
  'experience',
  'ecosystem',
  'contact',
];

export const getSection = (id: SectionId): PageSection | undefined =>
  pageSections.find((section) => section.id === id);

export const isFragmentTargetId = (id: string): boolean =>
  contentSectionIds.some((candidate) => candidate === id);

/** Section ids that must exist as fragment targets for the link registry. */
export const fragmentTargetIds: readonly ContentSectionId[] = contentSectionIds;
