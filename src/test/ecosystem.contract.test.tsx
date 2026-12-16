import { fireEvent, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { App } from '@/app/App';
import { EcosystemSection } from '@/pages/home/ui/sections/EcosystemSection';
import { previewCatalogues } from '@/preview/i18n';
import { resolvePreviewHome } from '@/preview/model/previewContent';
import { resolveMessages } from '@/shared/i18n/es';
import { getMessage } from '@/shared/i18n/messages';
import { renderWithProviders } from '@/test/render';

const websiteText = (element: Element | null): string => element?.textContent ?? '';

const renderHome = (locale: 'en' | 'es' = 'en') =>
  renderWithProviders(<App />, { localeProviderProps: { initialLocale: locale } });

describe('ecosystem contract', () => {
  it('renders exactly two cards in the order Walplay, Walday', () => {
    const { container } = renderHome();
    const ecosystem = container.querySelector('#ecosystem');

    expect(ecosystem?.querySelectorAll('article')).toHaveLength(2);
    expect(
      Array.from(ecosystem?.querySelectorAll('h3') ?? []).map((heading) => heading.textContent),
    ).toEqual(['Walplay', 'Walday']);
  });

  it('renders one real screenshot, the summary, the shared status, and a detail link per card', () => {
    const { container } = renderHome();
    const ecosystem = container.querySelector('#ecosystem');

    expect(ecosystem?.querySelectorAll('article img')).toHaveLength(2);
    expect(ecosystem?.textContent).toContain('Available');
    expect(ecosystem?.textContent).not.toContain('Functional prototype');
    expect(ecosystem?.textContent).not.toContain('Prototipo funcional');
    expect(
      ecosystem?.querySelectorAll('a[href="/products/walplay"], a[href="/products/walday"]'),
    ).toHaveLength(2);
    expect(websiteText(ecosystem)).not.toMatch(/Coming soon|In development/);
  });

  it('uses matching English and Spanish status and action vocabulary', () => {
    const english = resolveMessages('en');
    const spanish = resolveMessages('es');

    expect(getMessage(english, 'ecosystem.availability.available')).toBe('Available');
    expect(getMessage(spanish, 'ecosystem.availability.available')).toBe('Disponible');

    const { container } = renderHome();
    expect(container.querySelector('#ecosystem')?.textContent).toMatch(/Available/);
    expect(container.querySelector('#ecosystem')?.textContent).not.toMatch(/Functional prototype/);

    fireEvent.click(screen.getByRole('button', { name: 'Español' }));

    expect(container.querySelector('#ecosystem')?.textContent).toMatch(/Disponible/);
    expect(container.querySelector('#ecosystem')?.textContent).not.toMatch(/Prototipo funcional/);
    expect(container.querySelector('#ecosystem')?.textContent).not.toMatch(/Functional prototype/);
  });

  it('links each card to the detail page in the current language', () => {
    const { container } = renderHome();
    const englishHrefs = Array.from(container.querySelectorAll('#ecosystem article a[href]')).map(
      (anchor) => anchor.getAttribute('href'),
    );

    expect(englishHrefs).toEqual(['/products/walplay', '/products/walday']);

    fireEvent.click(screen.getByRole('button', { name: 'Español' }));

    const spanishHrefs = Array.from(container.querySelectorAll('#ecosystem article a[href]')).map(
      (anchor) => anchor.getAttribute('href'),
    );

    expect(spanishHrefs).toEqual(['/es/products/walplay', '/es/products/walday']);
  });

  it('swaps the locale-specific screenshot when the language changes', () => {
    const { container } = renderHome();
    const englishSources = Array.from(
      container.querySelectorAll<HTMLImageElement>('#ecosystem article img'),
    ).map((image) => image.getAttribute('src'));

    expect(englishSources).toEqual([
      '/projects/walplay/en/home.png',
      '/projects/walday/en/home.png',
    ]);

    fireEvent.click(screen.getByRole('button', { name: 'Español' }));

    const spanishSources = Array.from(
      container.querySelectorAll<HTMLImageElement>('#ecosystem article img'),
    ).map((image) => image.getAttribute('src'));

    expect(spanishSources).toEqual([
      '/projects/walplay/es/home.png',
      '/projects/walday/es/home.png',
    ]);
  });

  it('keeps one interactive navigation control per published card', () => {
    const { container } = renderHome();
    const cards = Array.from(container.querySelectorAll('#ecosystem article'));

    expect(cards).toHaveLength(2);

    for (const card of cards) {
      const links = card.querySelectorAll('a');

      expect(links).toHaveLength(1);
      expect(links[0]).toHaveAttribute('data-ecosystem-explore-link', 'true');
      expect(card.querySelector('[data-ecosystem-explore-arrow]')).not.toBeNull();
      expect(card.querySelector('img')?.closest('a')).toBeNull();
      expect(card.querySelector('h3')?.closest('a')).toBeNull();
      expect(card.querySelector('p')?.closest('a')).toBeNull();
      expect(card.querySelectorAll('button, [tabindex]')).toHaveLength(0);
    }
  });
});

describe('ecosystem navigation in production and preview', () => {
  it('links a published product card through the internal project action', () => {
    const { container } = renderWithProviders(
      <EcosystemSection
        heading="Wal Ecosystem"
        supporting={null}
        products={[
          {
            id: 'walday',
            name: 'Walday',
            description: null,
            availability: null,
            reviewAvailabilityMarker: null,
            detailAction: {
              status: 'published',
              href: '/products/walday',
              label: 'Explore project',
            },
            visual: null,
          },
        ]}
      />,
    );

    const action = container.querySelector('a[href="/products/walday"]');

    expect(action).not.toBeNull();
    expect(action?.hasAttribute('target')).toBe(false);
    expect(action?.textContent).toBe('Explore project');
  });

  it('links preview cards to the current language preview detail pages', () => {
    const english = resolvePreviewHome({
      locale: 'en',
      messages: resolveMessages('en', previewCatalogues.en),
    });
    const spanish = resolvePreviewHome({
      locale: 'es',
      messages: resolveMessages('es', previewCatalogues.es),
    });

    expect(english.ecosystem.products.map((product) => product.detailAction.status)).toEqual([
      'published',
      'published',
    ]);
    expect(
      english.ecosystem.products.map((product) =>
        product.detailAction.status === 'published' ? product.detailAction.href : null,
      ),
    ).toEqual(['/preview/products/walday/', '/preview/products/walplay/']);
    expect(
      spanish.ecosystem.products.map((product) =>
        product.detailAction.status === 'published' ? product.detailAction.href : null,
      ),
    ).toEqual(['/es/preview/products/walday/', '/es/preview/products/walplay/']);
  });
});
