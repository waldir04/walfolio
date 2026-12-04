import type { TranslationKey } from '@/shared/i18n/messages';

/** Where a registered destination is rendered. */
export type LinkLocation =
  | 'brand'
  | 'header'
  | 'hero-primary'
  | 'hero-secondary'
  | 'contact-primary'
  | 'footer-explore'
  | 'footer-connect'
  | 'back-link'
  | 'sibling';

export type NavigationTarget = {
  readonly id: string;
  readonly labelKey: TranslationKey;
  /** An in-page `#fragment` (home) or a cross-page `/#fragment` (product/not-found). */
  readonly href: string;
  readonly location: LinkLocation;
  readonly external: boolean;
  readonly newContext: boolean;
  readonly approval: 'pending' | 'approved';
};

/** `''` on the landing page, `'/'` on English subpages, `'/es/'` on Spanish subpages. */
export type HomePath = '' | '/' | '/es/';

const fragment = (
  id: string,
  labelKey: TranslationKey,
  section: string,
  location: LinkLocation,
  homePath: HomePath,
): NavigationTarget => ({
  id,
  labelKey,
  href: `${homePath}#${section}`,
  location,
  external: false,
  newContext: false,
  approval: 'approved',
});

/** Footer Connect destinations are approved contact links, never generated fragments. */
export const contactTargets: readonly NavigationTarget[] = [];
export const footerConnectTargets: readonly NavigationTarget[] = [];

export type ChromeNavigation = {
  readonly brand: NavigationTarget;
  readonly header: readonly NavigationTarget[];
  readonly headerContact: NavigationTarget;
  readonly footerExplore: readonly NavigationTarget[];
  readonly contact: readonly NavigationTarget[];
  readonly footerConnect: readonly NavigationTarget[];
};

/**
 * Builds the global chrome registry. Section destinations resolve to `#section` on the landing
 * page and to `/#section` elsewhere, so every link resolves to the real landing section.
 */
export const createChromeNavigation = (homePath: HomePath): ChromeNavigation => ({
  brand: fragment('brand', 'header.brand', 'top', 'brand', homePath),
  header: [
    fragment('header-about', 'header.nav.about', 'about', 'header', homePath),
    fragment('header-skills', 'header.nav.skills', 'skills', 'header', homePath),
    fragment('header-experience', 'header.nav.experience', 'experience', 'header', homePath),
    fragment('header-ecosystem', 'header.nav.ecosystem', 'ecosystem', 'header', homePath),
  ],
  headerContact: fragment('header-contact-cta', 'header.contactCta', 'contact', 'header', homePath),
  footerExplore: [
    fragment('footer-top', 'header.brand', 'top', 'footer-explore', homePath),
    fragment('footer-about', 'header.nav.about', 'about', 'footer-explore', homePath),
    fragment('footer-skills', 'header.nav.skills', 'skills', 'footer-explore', homePath),
    fragment(
      'footer-experience',
      'header.nav.experience',
      'experience',
      'footer-explore',
      homePath,
    ),
    fragment('footer-ecosystem', 'header.nav.ecosystem', 'ecosystem', 'footer-explore', homePath),
  ],
  contact: contactTargets,
  footerConnect: footerConnectTargets,
});

export const homeChromeNavigation = createChromeNavigation('');
export const productChromeNavigation = createChromeNavigation('/');
export const spanishProductChromeNavigation = createChromeNavigation('/es/');

/** True when a destination is an in-page fragment. */
export const isFragmentHref = (href: string): href is `#${string}` => href.startsWith('#');
