import { fireEvent, screen, within } from '@testing-library/react';
import type { ReactElement } from 'react';
import { describe, expect, it } from 'vitest';

import { ProductPage } from '@/pages/product';
import { productContent } from '@/pages/product/model/content';
import { useLocale } from '@/shared/i18n/locale';
import { renderWithProviders } from '@/test/render';

const galleryImages = (container: HTMLElement): HTMLImageElement[] =>
  Array.from(container.querySelectorAll<HTMLImageElement>('#gallery [data-gallery-image]'));

const captions = (container: HTMLElement): (string | null)[] =>
  Array.from(container.querySelectorAll('#gallery figcaption')).map((node) =>
    node.textContent?.trim(),
  );

const renderWalplay = (locale: 'en' | 'es') =>
  renderWithProviders(<ProductPage productId="walplay" />, {
    localeProviderProps: { initialLocale: locale },
  });

const LocaleHarness = (): ReactElement => {
  const { locale, setLocale } = useLocale();

  return (
    <>
      <button
        type="button"
        onClick={() => setLocale(locale === 'en' ? 'es' : 'en')}
        aria-label="Switch locale"
      >
        Switch locale
      </button>
      <ProductPage productId="walplay" />
    </>
  );
};

describe('Walplay seven-screenshot gallery contract', () => {
  it('keeps the approved width-scroll-zoom presentation', () => {
    expect(productContent.walplay.galleryPresentation).toBe('width-scroll-zoom');
  });

  it('renders seven English captures in the approved order as one asymmetric gallery', () => {
    const { container } = renderWalplay('en');
    const images = galleryImages(container);

    expect(images).toHaveLength(7);
    expect(
      container.querySelector('#gallery [data-gallery-composition="asymmetric"]'),
    ).not.toBeNull();

    const secondaryList = container.querySelector(
      '#gallery [data-gallery-secondary-layout="masonry"]',
    );

    expect(secondaryList).not.toBeNull();
    expect(secondaryList?.querySelectorAll(':scope > li')).toHaveLength(6);
    expect(secondaryList?.className).toContain('sm:columns-2');
    expect(secondaryList?.className).toContain('lg:columns-3');
    expect(images.map((image) => image.getAttribute('src'))).toEqual([
      '/projects/walplay/en/home.png',
      '/projects/walplay/en/browse.png',
      '/projects/walplay/en/search.png',
      '/projects/walplay/en/saved.png',
      '/projects/walplay/en/settings.png',
      '/projects/walplay/en/details.png',
      '/projects/walplay/en/details_trailer.png',
    ]);
  });

  it('marks home primary/eager with high priority and the other six lazy', () => {
    const { container } = renderWalplay('en');
    const images = galleryImages(container);

    expect(images[0]).toHaveAttribute('loading', 'eager');
    expect(images[0]).toHaveAttribute('fetchpriority', 'high');
    expect(images.slice(1).every((image) => image.getAttribute('loading') === 'lazy')).toBe(true);
    expect(images.slice(1).every((image) => !image.hasAttribute('fetchpriority'))).toBe(true);
  });

  it('declares locale-correct dimensions, aspect ratios, captions, and alt text', () => {
    for (const locale of ['en', 'es'] as const) {
      const { container, unmount } = renderWalplay(locale);
      const images = galleryImages(container);

      expect(images).toHaveLength(7);
      expect(images.map((image) => image.getAttribute('src'))).toEqual([
        `/projects/walplay/${locale}/home.png`,
        `/projects/walplay/${locale}/browse.png`,
        `/projects/walplay/${locale}/search.png`,
        `/projects/walplay/${locale}/saved.png`,
        `/projects/walplay/${locale}/settings.png`,
        `/projects/walplay/${locale}/details.png`,
        `/projects/walplay/${locale}/details_trailer.png`,
      ]);

      for (const image of images) {
        expect(image.getAttribute('width')).toBeTruthy();
        expect(image.getAttribute('height')).toBeTruthy();
        expect(image.style.aspectRatio).not.toBe('');
        expect(image.alt.trim()).not.toBe('');
      }

      if (locale === 'en') {
        expect(images[1]).toHaveAttribute('height', '5887');
        expect(images[5]).toHaveAttribute('height', '5610');
        expect(captions(container)[0]).toBe(
          'Main application view and entertainment discovery experience',
        );
      } else {
        expect(images[1]).toHaveAttribute('height', '5935');
        expect(images[5]).toHaveAttribute('height', '5582');
        expect(captions(container)[0]).toBe(
          'Vista principal de la aplicación y experiencia de descubrimiento de entretenimiento',
        );
      }

      unmount();
    }
  });

  it('keeps the open viewer and localizes its source, alt, caption, and controls on locale change', () => {
    const { container } = renderWithProviders(<LocaleHarness />);
    const gallery = container.querySelector('#gallery');

    if (gallery === null) {
      throw new Error('Expected the gallery region');
    }

    fireEvent.click(
      within(gallery as HTMLElement).getAllByRole('button', {
        name: /Enlarge screenshot/,
      })[0] as HTMLElement,
    );

    const englishDialog = screen.getByRole('dialog', { name: 'Enlarged screenshot' });
    const englishAlt = within(englishDialog).getByRole('img').getAttribute('alt') ?? '';

    expect(within(englishDialog).getByRole('img').getAttribute('src')).toBe(
      '/projects/walplay/en/home.png',
    );
    expect(englishAlt.trim()).not.toBe('');
    expect(screen.queryByText(englishAlt)).toBeNull();
    expect(
      within(englishDialog).getByRole('button', { name: 'Enlarge image' }),
    ).toBeInTheDocument();
    expect(within(englishDialog).getAllByText('Screenshot 1 / 7').length).toBeGreaterThanOrEqual(2);
    expect(
      within(englishDialog).getByText(
        'Main application view and entertainment discovery experience',
      ),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Switch locale' }));

    const spanishDialog = screen.getByRole('dialog', { name: 'Captura ampliada' });
    const spanishAlt = within(spanishDialog).getByRole('img').getAttribute('alt') ?? '';

    expect(within(spanishDialog).getByRole('img').getAttribute('src')).toBe(
      '/projects/walplay/es/home.png',
    );
    expect(spanishAlt).toContain('Pantalla de inicio de Walplay');
    expect(screen.queryByText(spanishAlt)).toBeNull();
    expect(within(spanishDialog).getByText(/Vista principal de la aplicación/)).toBeInTheDocument();
    expect(
      within(spanishDialog).getByRole('button', { name: 'Ampliar imagen' }),
    ).toBeInTheDocument();
    expect(within(spanishDialog).getAllByText('Captura 1 / 7').length).toBeGreaterThanOrEqual(2);
    expect(document.body.style.overflow).toBe('hidden');
  });

  it('opens the matching-locale source in the width-scroll-zoom lightbox', () => {
    const { container } = renderWalplay('es');
    const opener = container.querySelector<HTMLButtonElement>(
      '#gallery button[aria-label^="Ampliar captura"]',
    );

    if (opener === null) {
      throw new Error('Expected a gallery opener');
    }

    fireEvent.click(opener);

    const dialog = screen.getByRole('dialog', { name: 'Captura ampliada' });

    expect(dialog).toHaveAttribute('data-lightbox-presentation', 'width-scroll-zoom');
    expect(within(dialog).getByRole('img').getAttribute('src')).toBe(
      '/projects/walplay/es/home.png',
    );
    expect(within(dialog).getAllByText('Captura 1 / 7').length).toBeGreaterThanOrEqual(2);
  });
});
