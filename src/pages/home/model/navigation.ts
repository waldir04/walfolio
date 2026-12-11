import { homeChromeNavigation } from '@/widgets/site-chrome';
import type { NavigationTarget } from '@/widgets/site-chrome';

/**
 * Landing-page navigation: the shared chrome registry plus the home-scoped Hero actions.
 *
 * Global brand/header/footer destinations live in `widgets/site-chrome` so every page resolves
 * them from one source. Only Hero actions remain page-scoped.
 */

const heroPrimaryTarget: NavigationTarget = {
  id: 'hero-primary',
  labelKey: 'hero.primaryAction',
  href: '#ecosystem',
  location: 'hero-primary',
  external: false,
  newContext: false,
  approval: 'approved',
};

const heroGithubTarget: NavigationTarget = {
  id: 'hero-github',
  labelKey: 'hero.githubLabel',
  href: 'https://github.com/waldir04',
  location: 'hero-github',
  external: true,
  newContext: true,
  approval: 'approved',
};

const heroSecondaryTarget: NavigationTarget = {
  id: 'hero-secondary',
  labelKey: 'hero.secondaryAction',
  href: '#experience',
  location: 'hero-secondary',
  external: false,
  newContext: false,
  approval: 'approved',
};

export const navigation = {
  brand: homeChromeNavigation.brand,
  header: homeChromeNavigation.header,
  heroPrimary: heroPrimaryTarget,
  heroSecondary: heroSecondaryTarget,
  heroGithub: heroGithubTarget,
  headerContact: homeChromeNavigation.headerContact,
  footerExplore: homeChromeNavigation.footerExplore,
  contact: homeChromeNavigation.contact,
  footerConnect: homeChromeNavigation.footerConnect,
} as const;

export type NavigationRegistry = typeof navigation;

export { isFragmentHref } from '@/widgets/site-chrome';
export type { LinkLocation, NavigationTarget } from '@/widgets/site-chrome';
