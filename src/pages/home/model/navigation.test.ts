import { describe, expect, it } from 'vitest';

import { isFragmentHref, navigation, type NavigationTarget } from './navigation';
import { contentSectionIds } from './sections';

const allTargets: readonly NavigationTarget[] = [
  navigation.brand,
  ...navigation.header,
  navigation.heroPrimary,
  navigation.heroSecondary,
  navigation.headerContact,
  ...navigation.footerExplore,
  ...navigation.contact,
  ...navigation.footerConnect,
];

describe('navigation registry', () => {
  it('registers the four header destinations without Contact', () => {
    expect(navigation.header.map((target) => target.href)).toEqual([
      '#about',
      '#skills',
      '#experience',
      '#ecosystem',
    ]);
    expect(navigation.header.map((target) => target.href)).not.toContain('#contact');
  });

  it('points the brand at the Hero top fragment and the Hero actions at Ecosystem/Experience', () => {
    expect(navigation.brand.href).toBe('#top');
    expect(navigation.heroPrimary.href).toBe('#ecosystem');
    expect(navigation.heroSecondary.href).toBe('#experience');
  });

  it('resolves every fragment href to a real content section', () => {
    for (const target of allTargets) {
      if (isFragmentHref(target.href)) {
        expect(contentSectionIds, `${target.id} targets a missing section`).toContain(
          target.href.slice(1),
        );
      }
    }
  });

  it('has no duplicate registry id', () => {
    const ids = allTargets.map((target) => target.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('registers no placeholder, empty, relative, or speculative href', () => {
    for (const target of allTargets) {
      expect(target.href, `${target.id} is a placeholder`).not.toBe('#');
      expect(target.href.trim(), `${target.id} is empty`).not.toBe('');
      expect(target.href, `${target.id} is relative`).not.toMatch(/^[a-z]+\./i);
      expect(target.href, `${target.id} is not a known fragment`).not.toContain('undefined');
    }
  });

  it('lists the five footer Explore destinations without Contact', () => {
    expect(navigation.footerExplore.map((target) => target.href)).toEqual([
      '#top',
      '#about',
      '#skills',
      '#experience',
      '#ecosystem',
    ]);
  });

  it('registers the three approved contact and Connect destinations', () => {
    const hrefs = [
      'mailto:waldir04@gmail.com',
      'https://www.linkedin.com/in/waldirmartinez',
      'https://github.com/waldir04',
    ];

    expect(navigation.contact.map((target) => target.href)).toEqual(hrefs);
    expect(navigation.footerConnect.map((target) => target.href)).toEqual(hrefs);
  });

  it('registers the Hero GitHub social destination outside the header navigation', () => {
    expect(navigation.heroGithub.href).toBe('https://github.com/waldir04');
    expect(navigation.header.map((target) => target.href)).not.toContain(
      'https://github.com/waldir04',
    );
  });

  it('distinguishes fragment hrefs from external destinations', () => {
    expect(isFragmentHref('#about')).toBe(true);
    expect(isFragmentHref('https://example.test')).toBe(false);
  });
});
