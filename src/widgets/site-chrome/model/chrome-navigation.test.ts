import { describe, expect, it } from 'vitest';

import {
  createChromeNavigation,
  homeChromeNavigation,
  productChromeNavigation,
  type NavigationTarget,
} from './chrome-navigation';

const allTargets = (targets: ReturnType<typeof createChromeNavigation>): NavigationTarget[] => [
  targets.brand,
  ...targets.header,
  targets.headerContact,
  ...targets.footerExplore,
  ...targets.contact,
  ...targets.footerConnect,
];

describe('chrome navigation registry', () => {
  it('registers the four header destinations without Contact', () => {
    expect(productChromeNavigation.header.map((target) => target.labelKey)).toEqual([
      'header.nav.about',
      'header.nav.skills',
      'header.nav.experience',
      'header.nav.ecosystem',
    ]);
    expect(productChromeNavigation.headerContact.labelKey).toBe('header.contactCta');
  });

  it('uses in-page fragments on home and cross-page paths elsewhere', () => {
    expect(homeChromeNavigation.brand.href).toBe('#top');
    expect(homeChromeNavigation.header.map((target) => target.href)).toEqual([
      '#about',
      '#skills',
      '#experience',
      '#ecosystem',
    ]);

    expect(productChromeNavigation.brand.href).toBe('/#top');
    expect(productChromeNavigation.header.map((target) => target.href)).toEqual([
      '/#about',
      '/#skills',
      '/#experience',
      '/#ecosystem',
    ]);
    expect(productChromeNavigation.headerContact.href).toBe('/#contact');
  });

  it('keeps the footer Explore groups and makes every product target a /# path', () => {
    expect(homeChromeNavigation.footerExplore.map((target) => target.href)).toEqual([
      '#top',
      '#about',
      '#skills',
      '#experience',
      '#ecosystem',
    ]);
    expect(productChromeNavigation.footerExplore.map((target) => target.href)).toEqual([
      '/#top',
      '/#about',
      '/#skills',
      '/#experience',
      '/#ecosystem',
    ]);

    for (const target of [
      productChromeNavigation.brand,
      ...productChromeNavigation.header,
      productChromeNavigation.headerContact,
      ...productChromeNavigation.footerExplore,
    ]) {
      expect(target.href.startsWith('/#')).toBe(true);
    }
  });

  it('leaves contact and footer Connect registries empty', () => {
    for (const targets of [homeChromeNavigation, productChromeNavigation]) {
      expect(targets.contact).toEqual([]);
      expect(targets.footerConnect).toEqual([]);
    }
  });

  it('has unique ids and no placeholder href', () => {
    for (const targets of [homeChromeNavigation, productChromeNavigation]) {
      const ids = allTargets(targets).map((target) => target.id);
      expect(new Set(ids).size).toBe(ids.length);

      for (const target of allTargets(targets)) {
        expect(target.href).not.toBe('#');
        expect(target.href).not.toContain('undefined');
      }
    }
  });
});
