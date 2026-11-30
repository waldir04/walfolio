import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { App } from '@/app/App';
import { navigation, type NavigationTarget } from '@/pages/home/model/navigation';
import { contentSectionIds } from '@/pages/home/model/sections';

const registryTargets: readonly NavigationTarget[] = [
  navigation.brand,
  ...navigation.header,
  navigation.heroPrimary,
  navigation.heroSecondary,
  navigation.headerContact,
  ...navigation.footerExplore,
  ...navigation.contact,
  ...navigation.footerConnect,
];

const registryHrefs = new Set<string>([
  ...registryTargets.map((target) => target.href),
  // Structural skip-link target; not a registry navigation destination.
  '#main-content',
]);

describe('navigation link contract', () => {
  it('sources every rendered internal link from the registry', () => {
    const { container } = render(<App />);
    const anchors = Array.from(container.querySelectorAll<HTMLAnchorElement>('a[href]'));

    expect(anchors.length).toBeGreaterThan(0);

    for (const anchor of anchors) {
      const href = anchor.getAttribute('href') ?? '';
      expect(href, `unregistered link ${href}`).not.toBe('');
      expect(href, 'placeholder link').not.toBe('#');
      expect(registryHrefs.has(href), `unregistered href ${href}`).toBe(true);
    }
  });

  it('presents the exact five header destinations in order after the brand', () => {
    render(<App />);

    const nav = screen.getByRole('navigation', { name: 'Primary' });
    const hrefs = Array.from(nav.querySelectorAll<HTMLAnchorElement>('a[href]')).map((anchor) =>
      anchor.getAttribute('href'),
    );

    expect(hrefs).toEqual([
      '#top',
      '#about',
      '#skills',
      '#experience',
      '#ecosystem',
      '#contact',
      '#contact',
    ]);
  });

  it('resolves every fragment to an existing section and keeps destinations unique', () => {
    const { container } = render(<App />);
    const fragments = Array.from(container.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'))
      .map((anchor) => (anchor.getAttribute('href') ?? '').slice(1))
      .filter((id) => id !== 'main-content');

    for (const id of fragments) {
      expect(document.getElementById(id), `missing #${id}`).not.toBeNull();
    }

    const headerDestinations = new Set(navigation.header.map((target) => target.href));
    expect(headerDestinations.size).toBe(5);
    expect(contentSectionIds).toHaveLength(6);
  });

  it('renders no product detail link while no approved path exists', () => {
    const { container } = render(<App />);

    expect(container.querySelector('a[href="/walday"], a[href="/walplay"]')).toBeNull();
  });

  it('adds rel safety to any new-context external link', () => {
    const { container } = render(<App />);

    for (const anchor of Array.from(container.querySelectorAll<HTMLAnchorElement>('a[target]'))) {
      expect(anchor.getAttribute('rel')).toBe('noopener noreferrer');
    }
  });
});
