import { fireEvent, screen, within } from '@testing-library/react';
import type { ReactElement } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { ProductPage } from '@/pages/product';
import { useLocale } from '@/shared/i18n/locale';
import { renderWithProviders } from '@/test/render';

const scrollToSpy = vi.fn();

beforeEach(() => {
  scrollToSpy.mockReset();
  Object.defineProperty(window, 'scrollY', { configurable: true, value: 240 });
  Object.defineProperty(window, 'scrollTo', { configurable: true, value: scrollToSpy });
});

const Harness = (): ReactElement => {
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
      <ProductPage productId="walday" />
    </>
  );
};

const galleryImages = (container: HTMLElement): HTMLImageElement[] =>
  Array.from(container.querySelectorAll<HTMLImageElement>('#gallery [data-gallery-image]'));

describe('Walday production gallery contract', () => {
  it('renders one primary and three secondary English captures in source order', () => {
    const { container } = renderWithProviders(<Harness />);
    const images = galleryImages(container);
    const captions = Array.from(container.querySelectorAll('#gallery figcaption')).map((node) =>
      node.textContent?.trim(),
    );

    expect(images).toHaveLength(4);
    expect(container.querySelector('[data-gallery-composition="asymmetric"]')).not.toBeNull();
    expect(images.map((image) => image.getAttribute('src'))).toEqual([
      '/projects/walday/en/home.png',
      '/projects/walday/en/tasks.png',
      '/projects/walday/en/commitments.png',
      '/projects/walday/en/settings.png',
    ]);
    expect(images[0]).toHaveAttribute('loading', 'eager');
    expect(images[0]).toHaveAttribute('fetchpriority', 'high');
    expect(images.slice(1).every((image) => image.getAttribute('loading') === 'lazy')).toBe(true);
    expect(images[0]).toHaveAttribute('width', '1425');
    expect(images[0]).toHaveAttribute('height', '1495');
    expect(images[1]).toHaveAttribute('height', '1265');
    expect(images[2]).toHaveAttribute('height', '1157');
    expect(images[3]).toHaveAttribute('height', '1441');
    expect(images[0]?.style.aspectRatio).toBe('1425 / 1495');
    expect(new Set(images.map((image) => image.alt)).size).toBe(4);
    expect(captions).toHaveLength(4);
    expect(new Set(captions).size).toBe(4);
    expect(captions[0]).toBe('Main application view and daily overview');
    expect(captions[2]).toBe('Commitments and scheduled activities');
  });

  it('switches every source, dimension, alt, and caption with the active locale', () => {
    const { container } = renderWithProviders(<Harness />);

    fireEvent.click(screen.getByRole('button', { name: 'Switch locale' }));

    const images = galleryImages(container);
    const captions = Array.from(container.querySelectorAll('#gallery figcaption')).map((node) =>
      node.textContent?.trim(),
    );

    expect(images).toHaveLength(4);
    expect(images.map((image) => image.getAttribute('src'))).toEqual([
      '/projects/walday/es/home.png',
      '/projects/walday/es/tasks.png',
      '/projects/walday/es/commitments.png',
      '/projects/walday/es/settings.png',
    ]);
    expect(images[0]).toHaveAttribute('height', '1527');
    expect(images[2]).toHaveAttribute('height', '1177');
    expect(images[3]).toHaveAttribute('height', '1521');
    expect(images[0]?.alt).toContain('Pantalla de inicio');
    expect(captions[0]).toBe('Vista principal de la aplicación y resumen del día');
    expect(captions[3]).toBe('Configuración y preferencias de la aplicación');
  });

  it('keeps the open viewer in sync when the locale changes', () => {
    const { container } = renderWithProviders(<Harness />);
    const gallery = container.querySelector('#gallery');

    if (gallery === null) {
      throw new Error('Expected the gallery region');
    }

    const openers = within(gallery as HTMLElement).getAllByRole('button', {
      name: /Enlarge screenshot/,
    });

    fireEvent.click(openers[3] as HTMLElement);

    const dialog = screen.getByRole('dialog', { name: 'Enlarged screenshot' });
    const firstImage = within(dialog).getByRole('img');
    const englishAlt = firstImage.getAttribute('alt') ?? '';

    expect(firstImage.getAttribute('src')).toBe('/projects/walday/en/settings.png');
    expect(englishAlt.trim()).not.toBe('');
    expect(screen.queryByText(englishAlt)).toBeNull();
    expect(dialog).toHaveAttribute('data-lightbox-presentation', 'width-scroll-zoom');
    expect(within(dialog).getAllByText('Screenshot 4 / 4').length).toBeGreaterThanOrEqual(2);
    expect(document.body.style.overflow).toBe('hidden');

    fireEvent.click(screen.getByRole('button', { name: 'Switch locale' }));

    const spanishDialog = screen.getByRole('dialog', { name: 'Captura ampliada' });
    const spanish = within(spanishDialog).getByRole('img');
    const spanishAlt = spanish.getAttribute('alt') ?? '';

    expect(spanish.getAttribute('src')).toBe('/projects/walday/es/settings.png');
    expect(spanishAlt).toContain('Pantalla de configuración');
    expect(screen.queryByText(spanishAlt)).toBeNull();
    expect(within(spanishDialog).getAllByText('Captura 4 / 4').length).toBeGreaterThanOrEqual(2);
    expect(document.body.style.overflow).toBe('hidden');

    Object.defineProperty(window, 'scrollY', { configurable: true, value: 640 });

    fireEvent.keyDown(screen.getByRole('dialog', { name: 'Captura ampliada' }), {
      key: 'Escape',
    });

    expect(document.body.style.overflow).toBe('');
    expect(scrollToSpy).toHaveBeenCalledWith(0, 240);
  });

  it('opens every capture in the shared width-scroll-zoom viewer with zoom controls', () => {
    const { container } = renderWithProviders(<Harness />);
    const openers = within(container.querySelector('#gallery') as HTMLElement).getAllByRole(
      'button',
      { name: /Enlarge screenshot/ },
    );

    expect(openers).toHaveLength(4);

    openers.forEach((opener) => {
      fireEvent.click(opener);

      const dialog = screen.getByRole('dialog', { name: 'Enlarged screenshot' });

      expect(dialog).toHaveAttribute('data-lightbox-presentation', 'width-scroll-zoom');
      expect(
        within(dialog).getByRole('region', { name: 'Scrollable screenshot' }),
      ).toBeInTheDocument();
      expect(within(dialog).getByRole('button', { name: 'Enlarge image' })).toBeEnabled();
      expect(
        within(dialog).getByRole('button', { name: 'Return to fitted view' }),
      ).toBeInTheDocument();
      expect(document.body.style.overflow).toBe('hidden');

      fireEvent.click(within(dialog).getByRole('button', { name: 'Close screenshot viewer' }));

      expect(document.body.style.overflow).toBe('');
      expect(opener).toHaveFocus();
    });
  });

  it('cycles 100/200/300% zoom, disables at 300%, and resets on image change and reopen', () => {
    const { container } = renderWithProviders(<Harness />);
    const openers = within(container.querySelector('#gallery') as HTMLElement).getAllByRole(
      'button',
      { name: /Enlarge screenshot/ },
    );

    fireEvent.click(openers[0] as HTMLElement);

    let dialog = screen.getByRole('dialog', { name: 'Enlarged screenshot' });
    const scrollRegion = () => dialog.querySelector('[data-lightbox-scroll="true"]');
    const enlarge = () => within(dialog).getByRole('button', { name: 'Enlarge image' });

    expect(scrollRegion()).toHaveAttribute('data-lightbox-zoom', '1');

    fireEvent.click(enlarge());
    expect(scrollRegion()).toHaveAttribute('data-lightbox-zoom', '2');

    fireEvent.click(enlarge());
    expect(scrollRegion()).toHaveAttribute('data-lightbox-zoom', '3');
    expect(enlarge()).toBeDisabled();

    fireEvent.click(within(dialog).getByRole('button', { name: 'Next screenshot' }));
    expect(scrollRegion()).toHaveAttribute('data-lightbox-zoom', '1');
    expect(enlarge()).toBeEnabled();

    fireEvent.click(enlarge());
    expect(scrollRegion()).toHaveAttribute('data-lightbox-zoom', '2');
    fireEvent.click(within(dialog).getByRole('button', { name: 'Return to fitted view' }));
    expect(scrollRegion()).toHaveAttribute('data-lightbox-zoom', '1');

    fireEvent.click(within(dialog).getByRole('button', { name: 'Close screenshot viewer' }));
    fireEvent.click(openers[0] as HTMLElement);

    dialog = screen.getByRole('dialog', { name: 'Enlarged screenshot' });
    expect(dialog.querySelector('[data-lightbox-scroll="true"]')).toHaveAttribute(
      'data-lightbox-zoom',
      '1',
    );
  });

  it('restores focus and background scroll on Escape after zooming', () => {
    const { container } = renderWithProviders(<Harness />);
    const openers = within(container.querySelector('#gallery') as HTMLElement).getAllByRole(
      'button',
      { name: /Enlarge screenshot/ },
    );

    fireEvent.click(openers[1] as HTMLElement);

    const dialog = screen.getByRole('dialog', { name: 'Enlarged screenshot' });

    fireEvent.click(within(dialog).getByRole('button', { name: 'Enlarge image' }));
    expect(document.body.style.overflow).toBe('hidden');

    Object.defineProperty(window, 'scrollY', { configurable: true, value: 640 });

    fireEvent.keyDown(dialog, { key: 'Escape' });

    expect(document.body.style.overflow).toBe('');
    expect(scrollToSpy).toHaveBeenCalledWith(0, 240);
    expect(openers[1]).toHaveFocus();
  });
});
