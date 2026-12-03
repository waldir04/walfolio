import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { App } from '@/app/App';
import { ProductPage } from '@/pages/product';
import { navigation, type NavigationTarget } from '@/pages/home/model/navigation';
import { contentSectionIds } from '@/pages/home/model/sections';
import { pageMetadata } from '@/shared/config/site';

import {
  approvedEvidence,
  publishedCatalog,
  waldayContentFixture,
  waldayProductFixture,
} from '@/test/fixtures/products';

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

  it('presents the four section destinations and one Contact CTA after the brand', () => {
    render(<App />);

    const nav = screen.getByRole('navigation', { name: 'Primary' });
    const hrefs = Array.from(nav.querySelectorAll<HTMLAnchorElement>('a[href]')).map((anchor) =>
      anchor.getAttribute('href'),
    );

    expect(hrefs).toEqual(['#top', '#about', '#skills', '#experience', '#ecosystem', '#contact']);
    expect(hrefs.filter((href) => href === '#contact')).toHaveLength(1);
    expect(hrefs.indexOf('#contact')).toBe(hrefs.length - 1);
  });

  it('orders the language selector before the hamburger/X trigger with no duplicate selector', () => {
    const { container } = render(<App />);
    const header = screen.getByRole('banner');
    const selector = header.querySelector('[role="group"][aria-label="Language"]');
    const trigger = container.querySelector('[data-menu-trigger="true"]');

    expect(selector).not.toBeNull();
    expect(trigger).not.toBeNull();
    expect(selector?.compareDocumentPosition(trigger as Node)).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
    expect(screen.getAllByRole('group', { name: 'Language' })).toHaveLength(1);
    expect(container.querySelectorAll('[data-menu-trigger="true"]')).toHaveLength(1);
    expect(screen.queryByRole('dialog')).toBeNull();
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
    expect(headerDestinations.size).toBe(4);
    expect(headerDestinations.has('#contact')).toBe(false);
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

describe('product page navigation contract', () => {
  const renderProduct = (catalog?: typeof publishedCatalog) =>
    render(
      <App
        page={
          <ProductPage
            productId="walday"
            product={waldayProductFixture}
            content={waldayContentFixture}
            evidence={approvedEvidence}
            {...(catalog === undefined ? {} : { catalog })}
          />
        }
        metadata={pageMetadata.walday}
      />,
    );

  it('uses /#section chrome hrefs and the landing brand on a product page', () => {
    renderProduct();

    const nav = screen.getByRole('navigation', { name: 'Primary' });
    const hrefs = Array.from(nav.querySelectorAll<HTMLAnchorElement>('a[href]')).map((anchor) =>
      anchor.getAttribute('href'),
    );

    expect(hrefs).toEqual([
      '/#top',
      '/#about',
      '/#skills',
      '/#experience',
      '/#ecosystem',
      '/#contact',
    ]);
  });

  it('resolves every /#section href to an existing landing section', () => {
    const { container } = renderProduct();

    const sectionHrefs = Array.from(container.querySelectorAll<HTMLAnchorElement>('a[href^="/#"]'))
      .map((anchor) => (anchor.getAttribute('href') ?? '').slice(2))
      .filter((id) => id.length > 0);

    expect(sectionHrefs.length).toBeGreaterThan(0);

    for (const id of sectionHrefs) {
      expect(contentSectionIds, `missing landing section #${id}`).toContain(id);
    }
  });

  it('makes the back link the first interactive element inside main', () => {
    renderProduct();

    const main = screen.getByRole('main');
    const firstLink = main.querySelector('a[href]');

    expect(firstLink).toHaveAttribute('href', '/#ecosystem');
    expect(firstLink?.textContent).toBe('Back to Wal Ecosystem');
  });

  it('names the sibling link only when the sibling is published', () => {
    const unpublished = renderProduct();

    expect(unpublished.container.querySelector('#sibling')).toBeNull();
    unpublished.unmount();

    const published = renderProduct(publishedCatalog);
    const siblingLink = published.container.querySelector('#sibling a[href]');

    expect(siblingLink).toHaveAttribute('href', '/products/walplay');
    expect(siblingLink?.textContent).toBe('Walplay');
  });

  it('adds rel safety to every new-context product link', () => {
    const { container } = renderProduct();

    for (const anchor of Array.from(container.querySelectorAll<HTMLAnchorElement>('a[target]'))) {
      expect(anchor.getAttribute('rel')).toBe('noopener noreferrer');
    }
  });
});
