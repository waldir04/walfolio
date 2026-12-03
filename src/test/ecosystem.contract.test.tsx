import { fireEvent, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { App } from '@/app/App';
import { EcosystemSection } from '@/pages/home/ui/sections/EcosystemSection';
import { previewCatalogues } from '@/preview/i18n';
import { resolvePreviewHome } from '@/preview/model/previewContent';
import { resolveMessages } from '@/shared/i18n/es';
import { getMessage } from '@/shared/i18n/messages';
import { renderWithProviders } from '@/test/render';

const renderHome = (locale: 'en' | 'es' = 'en') =>
  renderWithProviders(<App />, { localeProviderProps: { initialLocale: locale } });

describe('ecosystem contract', () => {
  it('renders exactly two product cards', () => {
    const { container } = renderHome();
    const ecosystem = container.querySelector('#ecosystem');

    expect(ecosystem?.querySelectorAll('article')).toHaveLength(2);
    expect(ecosystem?.querySelectorAll('h3')).toHaveLength(2);
  });

  it('renders no external product application link or dead action', () => {
    const { container } = renderHome();
    const ecosystem = container.querySelector('#ecosystem');

    expect(ecosystem?.querySelectorAll('a')).toHaveLength(0);
    expect(container.querySelector('a[href="#"], a[href=""]')).toBeNull();
    expect(ecosystem?.querySelectorAll('[data-detail-action="pending"]')).toHaveLength(2);
  });

  it('marks the unpublished detail action disabled with no href', () => {
    const { container } = renderHome();

    for (const action of Array.from(
      container.querySelectorAll<HTMLElement>('[data-detail-action="pending"]'),
    )) {
      expect(action).toHaveAttribute('aria-disabled', 'true');
      expect(action).not.toHaveAttribute('href');
      expect(action.textContent).toMatch(/Explore project/);
      expect(action.textContent).toMatch(/Coming soon/);
    }
  });

  it('uses matching English and Spanish availability and action vocabulary', () => {
    const english = resolveMessages('en');
    const spanish = resolveMessages('es');

    expect(getMessage(english, 'ecosystem.availability.inDevelopment')).toBe('In development');
    expect(getMessage(english, 'ecosystem.availability.functionalPrototype')).toBe(
      'Functional prototype',
    );
    expect(getMessage(english, 'ecosystem.availability.available')).toBe('Available');
    expect(getMessage(spanish, 'ecosystem.availability.inDevelopment')).toBe('En desarrollo');
    expect(getMessage(spanish, 'ecosystem.availability.functionalPrototype')).toBe(
      'Prototipo funcional',
    );
    expect(getMessage(spanish, 'ecosystem.availability.available')).toBe('Disponible');
    expect(getMessage(english, 'ecosystem.comingSoon')).toBe('Coming soon');
    expect(getMessage(spanish, 'ecosystem.comingSoon')).toBe('Próximamente');

    const { container } = renderHome();
    expect(container.querySelector('#ecosystem')?.textContent).toMatch(/Coming soon/);

    fireEvent.click(screen.getByRole('button', { name: 'Español' }));

    expect(container.querySelector('#ecosystem')?.textContent).toMatch(/Próximamente/);
    expect(screen.getAllByText(/Explorar proyecto/).length).toBeGreaterThan(0);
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
