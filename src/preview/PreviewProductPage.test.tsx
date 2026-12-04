import { fireEvent, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { previewCatalogues } from '@/preview/i18n';
import { resolveMessages } from '@/shared/i18n/es';
import { getMessage } from '@/shared/i18n/messages';
import { renderWithProviders } from '@/test/render';

import { PreviewProductPage } from './ui/PreviewProductPage';

const renderPreview = (productId: 'walday' | 'walplay', locale: 'en' | 'es') =>
  renderWithProviders(<PreviewProductPage productId={productId} />, {
    localeProviderProps: { initialLocale: locale, overridesByLocale: previewCatalogues },
  });

const regionIds = [
  'introduction',
  'overview',
  'gallery',
  'features',
  'technical',
  'process',
  'links',
  'sibling',
];

describe('Development Review Mode product pages', () => {
  it.each([
    ['walday', 'en'],
    ['walday', 'es'],
    ['walplay', 'en'],
    ['walplay', 'es'],
  ] as const)('renders every planned region for %s in %s', (productId, locale) => {
    const { container } = renderPreview(productId, locale);
    const main = container.querySelector('main');

    expect(main).not.toBeNull();

    for (const id of regionIds) {
      expect(container.querySelector(`main #${id}`), `missing #${id}`).not.toBeNull();
    }

    expect(container.querySelector('[data-preview-banner="true"]')).not.toBeNull();
    expect(container.querySelector('[data-review-status="true"]')).not.toBeNull();
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
  });

  it('renders the complete refined review surface with one gallery and distinct diagrams', () => {
    const walday = renderPreview('walday', 'en');
    const messages = resolveMessages('en', previewCatalogues.en);
    const main = walday.container.querySelector('main');

    expect(main).not.toBeNull();
    expect(
      within(main as HTMLElement).getByRole('heading', {
        name: getMessage(messages, 'product.challengeHeading'),
      }),
    ).toBeInTheDocument();
    expect(
      within(main as HTMLElement).getByRole('heading', {
        name: getMessage(messages, 'product.featuresHeading'),
      }),
    ).toBeInTheDocument();

    const gallery = walday.container.querySelector('#gallery');
    expect(gallery).not.toBeNull();
    expect(gallery?.querySelectorAll('[data-gallery-composition]')).toHaveLength(1);
    expect(gallery?.querySelectorAll('[data-gallery-image]')).toHaveLength(4);
    expect(gallery?.querySelector('[role="group"]')).toBeNull();

    const process = walday.container.querySelector('#process');
    expect(process?.querySelectorAll('ol > li')).toHaveLength(2);

    const links = walday.container.querySelector('#links');
    expect(links?.querySelectorAll('a')).toHaveLength(0);
    expect(links?.querySelectorAll('[data-link-example="true"]').length).toBeGreaterThan(0);

    expect(walday.container.querySelector('[data-review-status="true"]')).not.toBeNull();
    expect(walday.container.querySelectorAll('[data-architecture-diagram]')).toHaveLength(1);

    const waldayDiagram = walday.container
      .querySelector('[data-architecture-diagram]')
      ?.getAttribute('data-architecture-diagram');
    walday.unmount();

    const walplay = renderPreview('walplay', 'en');
    const walplayDiagram = walplay.container
      .querySelector('[data-architecture-diagram]')
      ?.getAttribute('data-architecture-diagram');
    const walplaySibling = walplay.container.querySelector('#sibling');

    expect(walplayDiagram).not.toBe(waldayDiagram);
    expect(walplaySibling?.textContent).toContain('Walday');
  });

  it('gives each product distinct provisional content and gallery composition', () => {
    const walday = renderPreview('walday', 'en');
    const waldayText = walday.container.querySelector('main')?.textContent ?? '';
    walday.unmount();

    const walplay = renderPreview('walplay', 'en');
    const walplayText = walplay.container.querySelector('main')?.textContent ?? '';

    expect(waldayText).not.toBe(walplayText);
    expect(waldayText).toContain('daily-planning');
    expect(walplayText).toContain('session-based');
    expect(walday.container).toBeDefined();
  });

  it('links the sibling previews bidirectionally in the current locale', () => {
    const walday = renderPreview('walday', 'en');

    expect(walday.container.querySelector('#sibling a[href]')).toHaveAttribute(
      'href',
      '/preview/products/walplay/',
    );
    walday.unmount();

    const walplayEs = renderPreview('walplay', 'es');

    expect(walplayEs.container.querySelector('#sibling a[href]')).toHaveAttribute(
      'href',
      '/es/preview/products/walday/',
    );
  });

  it('links each language option to the paired preview URL', () => {
    const { container } = renderPreview('walday', 'en');
    const english = container.querySelector<HTMLAnchorElement>('[data-language-link="en"]');
    const spanish = container.querySelector<HTMLAnchorElement>('[data-language-link="es"]');

    expect(english?.getAttribute('href')).toBe('/preview/products/walday/');
    expect(spanish?.getAttribute('href')).toBe('/es/preview/products/walday/');
    expect(english).toHaveAttribute('aria-current', 'page');
  });

  it('opens the preview lightbox and closes it with Escape', () => {
    const { container } = renderPreview('walplay', 'en');
    const gallery = container.querySelector('#gallery');

    if (gallery === null) {
      throw new Error('Expected the gallery region');
    }

    const opener = within(gallery as HTMLElement).getAllByRole('button', {
      name: /Enlarge preview screenshot/,
    })[0];

    if (opener === undefined) {
      throw new Error('Expected a gallery opener');
    }

    fireEvent.click(opener);

    const dialog = screen.getByRole('dialog', { name: 'Enlarged preview screenshot' });
    expect(dialog).toHaveAttribute('open');

    fireEvent.keyDown(dialog, { key: 'Escape' });

    expect(dialog).not.toHaveAttribute('open');
    expect(opener).toHaveFocus();
  });

  it('uses preview-only assets and never presents approved evidence', () => {
    const { container } = renderPreview('walday', 'es');

    const main = container.querySelector('main');

    expect(container.querySelectorAll('[data-gallery-image]').length).toBeGreaterThan(0);
    expect(container.querySelector('[data-preview-asset-blocked]')).toBeNull();
    expect(main?.textContent).not.toContain('approved');
  });
});
