import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { App } from '@/app/App';
import { ProductPage } from '@/pages/product';
import { resolveProductionPageView } from '@/pages/product/model/pageView';
import { navigation, type NavigationTarget } from '@/pages/home/model/navigation';
import { contentSectionIds } from '@/pages/home/model/sections';
import { previewCatalogues } from '@/preview/i18n';
import { resolvePreviewProductPage } from '@/preview/model/previewProductPage';
import { getUrlPair, languageLinksFor, pageMetadata } from '@/shared/config/site';
import { resolveMessages } from '@/shared/i18n/es';

import {
  approvedEvidence,
  publishedCatalog,
  waldayContentFixture,
  waldayProductFixture,
} from '@/test/fixtures/products';
import { renderWithProviders } from '@/test/render';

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
  // Approved Home product detail destinations resolved from the shared catalog.
  '/products/walplay',
  '/products/walday',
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

  it('keeps the approved pointer-only lift on desktop navigation links', () => {
    const { container } = render(<App />);
    const desktopNav = container.querySelector('[data-desktop-nav="true"]');
    const anchors = Array.from(desktopNav?.querySelectorAll<HTMLAnchorElement>('a') ?? []);

    expect(anchors.map((anchor) => anchor.getAttribute('href'))).toEqual([
      '#about',
      '#skills',
      '#experience',
      '#ecosystem',
    ]);

    for (const anchor of anchors) {
      expect(anchor).toHaveClass('motion-hover-lift');
    }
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

  it('renders the two published product detail links from the shared catalog', () => {
    const { container } = render(<App />);

    expect(container.querySelector('a[href="/products/walplay"]')).not.toBeNull();
    expect(container.querySelector('a[href="/products/walday"]')).not.toBeNull();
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
    const unpublished = renderProduct(
      publishedCatalog.map((product) =>
        product.id === 'walplay' ? { ...product, publication: 'unpublished' as const } : product,
      ),
    );

    expect(unpublished.container.querySelector('#sibling a[href]')).toBeNull();
    unpublished.unmount();

    const published = renderProduct(publishedCatalog);
    const siblingLink = published.container.querySelector('#sibling a[href]');

    expect(siblingLink).toHaveAttribute('href', '/products/walplay');
    expect(siblingLink?.textContent).toBe('Explore Walplay');
  });

  it('renders the ecosystem region copy-only after Project Links and before the footer', () => {
    const { container } = renderWithProviders(<ProductPage productId="walday" />);
    const main = container.querySelector('main');

    if (main === null) {
      throw new Error('Expected a main landmark');
    }

    const sectionIds = Array.from(main.querySelectorAll(':scope > section')).map(
      (section) => section.id,
    );

    expect(sectionIds.indexOf('sibling')).toBe(sectionIds.indexOf('links') + 1);
    expect(sectionIds.at(-1)).toBe('sibling');

    const sibling = container.querySelector('#sibling');

    if (sibling === null) {
      throw new Error('Expected the ecosystem region');
    }

    expect(sibling.querySelector('#sibling-heading')).toHaveTextContent(
      'Explore the Wal Ecosystem',
    );
    expect(sibling.textContent).toContain(
      'Walday is part of the Wal ecosystem, a collection of independent projects',
    );
    expect(sibling.querySelectorAll('p')).toHaveLength(5);
    expect(sibling.querySelector('a[href*="/products/walday"]')).toBeNull();
    expect(sibling.querySelector('a[href*="/products/walplay"]')).not.toBeNull();
  });

  it('adds rel safety to every new-context product link', () => {
    const { container } = renderProduct();

    for (const anchor of Array.from(container.querySelectorAll<HTMLAnchorElement>('a[target]'))) {
      expect(anchor.getAttribute('rel')).toBe('noopener noreferrer');
    }
  });
});

describe('localized product navigation', () => {
  it('uses Spanish back and sibling destinations in production', () => {
    const messages = resolveMessages('es');
    const view = resolveProductionPageView({
      messages,
      locale: 'es',
      productId: 'walday',
      product: waldayProductFixture,
      content: waldayContentFixture,
      evidence: approvedEvidence,
      catalog: publishedCatalog,
    });

    const { container } = renderWithProviders(
      <App
        page={<ProductPage view={view} />}
        metadata={pageMetadata.waldayEs}
        initialLocale="es"
        languageLinks={languageLinksFor(getUrlPair('walday'))}
      />,
    );

    const back = container.querySelector('main a[href]');
    expect(back).toHaveAttribute('href', '/es/#ecosystem');

    const sibling = container.querySelector('#sibling a[href]');
    expect(sibling).toHaveAttribute('href', '/es/products/walplay');
  });

  it('uses preview back and sibling destinations in the current language', () => {
    const english = resolvePreviewProductPage({
      productId: 'walday',
      locale: 'en',
      messages: resolveMessages('en', previewCatalogues.en),
    });
    const rendered = renderWithProviders(<ProductPage view={english} />, {
      localeProviderProps: { overridesByLocale: previewCatalogues },
    });

    expect(rendered.container.querySelector('main a[href]')).toHaveAttribute(
      'href',
      '/preview.html#ecosystem',
    );
    expect(rendered.container.querySelector('#sibling a[href]')).toHaveAttribute(
      'href',
      '/preview/products/walplay/',
    );
    rendered.unmount();

    const spanish = resolvePreviewProductPage({
      productId: 'walday',
      locale: 'es',
      messages: resolveMessages('es', previewCatalogues.es),
    });
    const spanishRendered = renderWithProviders(<ProductPage view={spanish} />, {
      localeProviderProps: { initialLocale: 'es', overridesByLocale: previewCatalogues },
    });

    expect(spanishRendered.container.querySelector('main a[href]')).toHaveAttribute(
      'href',
      '/es/preview.html#ecosystem',
    );
    expect(spanishRendered.container.querySelector('#sibling a[href]')).toHaveAttribute(
      'href',
      '/es/preview/products/walplay/',
    );
  });
});
