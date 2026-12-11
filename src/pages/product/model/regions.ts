import type { TranslationKey } from '@/shared/i18n/messages';

/** Every ordered row of the product page template, including shared chrome landmarks. */
export type TemplateRegionId =
  | 'header'
  | 'introduction'
  | 'overview'
  | 'gallery'
  | 'features'
  | 'technical'
  | 'process'
  | 'links'
  | 'contact'
  | 'sibling'
  | 'footer';

export type RegionRequirement = 'required' | 'conditional';
export type RegionPresence = 'present' | 'omitted';

export type TemplateRegion = {
  readonly id: TemplateRegionId;
  readonly order: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11;
  readonly headingLevel: 1 | 2 | null;
  readonly headingKey: TranslationKey | null;
  readonly requirement: RegionRequirement;
  readonly presence: RegionPresence;
  readonly blockedBy: readonly string[];
};

/** Approved-content presence for the conditional regions. */
export type RegionPresenceInput = {
  readonly overview: boolean;
  readonly gallery: boolean;
  readonly features: boolean;
  readonly technical: boolean;
  readonly process: boolean;
  readonly links: boolean;
  readonly sibling: boolean;
};

const conditional = (present: boolean): RegionPresence => (present ? 'present' : 'omitted');

/**
 * Derives the eleven-row template. Required landmarks and the introduction are always present;
 * conditional regions appear only with renderable content, so an omitted region leaves no heading,
 * wrapper, or spacing block behind. The gallery region sits immediately after Overview.
 */
export const deriveTemplateRegions = (input: RegionPresenceInput): readonly TemplateRegion[] => [
  {
    id: 'header',
    order: 1,
    headingLevel: null,
    headingKey: null,
    requirement: 'required',
    presence: 'present',
    blockedBy: [],
  },
  {
    id: 'introduction',
    order: 2,
    headingLevel: 1,
    headingKey: null,
    requirement: 'required',
    presence: 'present',
    blockedBy: ['WLD/WLP content', 'OD-04'],
  },
  {
    id: 'overview',
    order: 3,
    headingLevel: 2,
    headingKey: 'product.overviewHeading',
    requirement: 'conditional',
    presence: conditional(input.overview),
    blockedBy: [],
  },
  {
    id: 'gallery',
    order: 4,
    headingLevel: 2,
    headingKey: 'product.galleryHeading',
    requirement: 'conditional',
    presence: conditional(input.gallery),
    blockedBy: ['approved screenshots'],
  },
  {
    id: 'features',
    order: 5,
    headingLevel: 2,
    headingKey: 'product.featuresHeading',
    requirement: 'conditional',
    presence: conditional(input.features),
    blockedBy: ['SHR-01', 'SHR-08'],
  },
  {
    id: 'technical',
    order: 6,
    headingLevel: 2,
    headingKey: 'product.technicalHeading',
    requirement: 'conditional',
    presence: conditional(input.technical),
    blockedBy: [],
  },
  {
    id: 'process',
    order: 7,
    headingLevel: 2,
    headingKey: 'product.processHeading',
    requirement: 'conditional',
    presence: conditional(input.process),
    blockedBy: ['SHR-01', 'SHR-08'],
  },
  {
    id: 'links',
    order: 8,
    headingLevel: 2,
    headingKey: 'product.linksHeading',
    requirement: 'conditional',
    presence: conditional(input.links),
    blockedBy: ['SHR-01', 'SHR-08', 'SHR-06'],
  },
  {
    id: 'contact',
    order: 9,
    headingLevel: null,
    headingKey: null,
    requirement: 'required',
    presence: 'present',
    blockedBy: ['SHR-06'],
  },
  {
    id: 'sibling',
    order: 10,
    headingLevel: 2,
    headingKey: 'product.siblingHeading',
    requirement: 'conditional',
    presence: conditional(input.sibling),
    blockedBy: ['product publication'],
  },
  {
    id: 'footer',
    order: 11,
    headingLevel: null,
    headingKey: null,
    requirement: 'required',
    presence: 'present',
    blockedBy: [],
  },
];

/** The construction-state template: every conditional region is omitted. */
export const templateRegions = deriveTemplateRegions({
  overview: false,
  gallery: false,
  features: false,
  technical: false,
  process: false,
  links: false,
  sibling: false,
});

export const getTemplateRegion = (id: TemplateRegionId): TemplateRegion | undefined =>
  templateRegions.find((region) => region.id === id);
