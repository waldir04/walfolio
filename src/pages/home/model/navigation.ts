import type { TranslationKey } from '@/shared/i18n/messages';

import type { ApprovalStatus } from './content';
import type { SectionId } from './sections';

/** Where a registered destination is rendered. */
export type LinkLocation =
  | 'brand'
  | 'header'
  | 'hero-primary'
  | 'hero-secondary'
  | 'contact-primary'
  | 'footer-explore'
  | 'footer-connect';

export type NavigationTarget = {
  readonly id: string;
  readonly labelKey: TranslationKey;
  /** An in-page `#fragment` or an approved absolute/profile destination. */
  readonly href: string;
  readonly location: LinkLocation;
  readonly external: boolean;
  readonly newContext: boolean;
  readonly approval: ApprovalStatus;
};

const fragment = (
  id: string,
  labelKey: TranslationKey,
  href: `#${SectionId}`,
  location: LinkLocation,
): NavigationTarget => ({
  id,
  labelKey,
  href,
  location,
  external: false,
  newContext: false,
  approval: 'approved',
});

/** Brand link: returns to the top of the page (Hero, `#top`). */
export const brandTarget: NavigationTarget = fragment('brand', 'header.brand', '#top', 'brand');

/**
 * Header navigation: exactly the five FR-008 destinations, in the mandated order (About before
 * Skills). This divergence from visual section order is intentional, not an error.
 */
export const headerTargets: readonly NavigationTarget[] = [
  fragment('header-about', 'header.nav.about', '#about', 'header'),
  fragment('header-skills', 'header.nav.skills', '#skills', 'header'),
  fragment('header-experience', 'header.nav.experience', '#experience', 'header'),
  fragment('header-ecosystem', 'header.nav.ecosystem', '#ecosystem', 'header'),
  fragment('header-contact', 'header.nav.contact', '#contact', 'header'),
];

/** Hero primary action targets the Contact section. */
export const heroPrimaryTarget: NavigationTarget = fragment(
  'hero-primary',
  'hero.primaryAction',
  '#contact',
  'hero-primary',
);

/** Hero secondary action targets the Ecosystem section. */
export const heroSecondaryTarget: NavigationTarget = fragment(
  'hero-secondary',
  'hero.secondaryAction',
  '#ecosystem',
  'hero-secondary',
);

/** Header contact CTA; never a dead link. */
export const headerContactTarget: NavigationTarget = fragment(
  'header-contact-cta',
  'header.contactCta',
  '#contact',
  'header',
);

/** Footer Explore group; Contact is reached through Connect or the header CTA. */
export const footerExploreTargets: readonly NavigationTarget[] = [
  {
    id: 'footer-top',
    labelKey: 'header.brand',
    href: '#top',
    location: 'footer-explore',
    external: false,
    newContext: false,
    approval: 'approved',
  },
  fragment('footer-about', 'header.nav.about', '#about', 'footer-explore'),
  fragment('footer-skills', 'header.nav.skills', '#skills', 'footer-explore'),
  fragment('footer-experience', 'header.nav.experience', '#experience', 'footer-explore'),
  fragment('footer-ecosystem', 'header.nav.ecosystem', '#ecosystem', 'footer-explore'),
];

/**
 * Contact destinations and footer Connect links are approval-gated. None is approved yet, so the
 * registry is empty and no external address or profile is invented (OQ-06/OQ-13/OQ-14).
 */
export const contactTargets: readonly NavigationTarget[] = [];
export const footerConnectTargets: readonly NavigationTarget[] = [];

export const navigation = {
  brand: brandTarget,
  header: headerTargets,
  heroPrimary: heroPrimaryTarget,
  heroSecondary: heroSecondaryTarget,
  headerContact: headerContactTarget,
  footerExplore: footerExploreTargets,
  contact: contactTargets,
  footerConnect: footerConnectTargets,
} as const;

export type NavigationRegistry = typeof navigation;

/** True when a destination is an in-page fragment. */
export const isFragmentHref = (href: string): href is `#${string}` => href.startsWith('#');
