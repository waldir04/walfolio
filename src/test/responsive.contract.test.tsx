import { fireEvent, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { ProductPage } from '@/pages/product';
import { resolveProductionPageView } from '@/pages/product/model/pageView';
import { previewCatalogues } from '@/preview/i18n';
import { PreviewProductPage } from '@/preview/ui/PreviewProductPage';
import { resolveMessages } from '@/shared/i18n/es';
import { renderWithProviders } from '@/test/render';

import {
  approvedEvidence,
  walplayContentFixture,
  walplayProductFixture,
} from '@/test/fixtures/products';

const messages = resolveMessages('en');
const view = resolveProductionPageView({
  messages,
  productId: 'walplay',
  product: walplayProductFixture,
  content: walplayContentFixture,
  evidence: approvedEvidence,
});

const widths = [375, 768, 1024, 1280, 1440] as const;

describe('responsive gallery structural contract', () => {
  it.each(widths)('preserves responsive structure at %i px', (width) => {
    Object.defineProperty(window, 'innerWidth', {
      configurable: true,
      writable: true,
      value: width,
    });

    const { container } = renderWithProviders(<ProductPage view={view} />);
    const images = Array.from(container.querySelectorAll<HTMLImageElement>('[data-gallery-image]'));

    expect(images.length).toBeGreaterThan(1);

    for (const image of images) {
      expect(image.getAttribute('width')).not.toBeNull();
      expect(image.getAttribute('height')).not.toBeNull();
      expect(image.style.aspectRatio).not.toBe('');
      expect(image.getAttribute('srcset')).not.toBeNull();
      expect(image.getAttribute('sizes')).not.toBeNull();
    }

    const primary = images[0];
    expect(primary).toHaveAttribute('loading', 'eager');
    expect(images.slice(1).every((image) => image.getAttribute('loading') === 'lazy')).toBe(true);

    const controls = Array.from(
      container.querySelectorAll<HTMLButtonElement>(
        '#gallery button[aria-label="Previous screenshot"], #gallery button[aria-label="Next screenshot"]',
      ),
    );
    expect(controls.length).toBeGreaterThanOrEqual(2);

    for (const control of controls) {
      expect(control.className).toContain('min-h-(--layout-target-min)');
    }

    // jsdom cannot measure horizontal overflow or clipping; this contract records structure only.
    // Manual browser verification at these widths remains required.
    expect(container.querySelector('#gallery')).not.toBeNull();
  });
});

describe('responsive preview refinement structure', () => {
  it.each(widths)('keeps gallery, process, and diagram structure at %i px', (width) => {
    Object.defineProperty(window, 'innerWidth', {
      configurable: true,
      writable: true,
      value: width,
    });

    const { container } = renderWithProviders(<PreviewProductPage productId="walday" />, {
      localeProviderProps: { initialLocale: 'es', overridesByLocale: previewCatalogues },
    });

    expect(
      container.querySelector('#gallery [data-gallery-composition="asymmetric"]'),
    ).not.toBeNull();
    expect(container.querySelectorAll('#gallery [data-gallery-image]')).toHaveLength(4);
    expect(container.querySelector('#process ol')).not.toBeNull();
    expect(container.querySelector('[data-architecture-diagram]')).not.toBeNull();

    const technical = container.querySelector('#technical');
    const columns = Array.from(container.querySelectorAll('[data-technical-column]')).map(
      (column) => column.getAttribute('data-technical-column'),
    );

    expect(technical?.querySelector('[data-technical-layout="two-column"]')).not.toBeNull();
    expect(columns).toEqual(['technology', 'architecture']);

    const nodes = Array.from(container.querySelectorAll('[data-architecture-node]'));

    expect(nodes.length).toBeGreaterThan(0);
    for (const node of nodes) {
      expect(node.className).toContain('break-words');
    }
  });
});

describe('responsive Walday production gallery structure', () => {
  it.each(widths)('preserves the four-capture composition at %i px', (width) => {
    Object.defineProperty(window, 'innerWidth', {
      configurable: true,
      writable: true,
      value: width,
    });

    const { container } = renderWithProviders(<ProductPage productId="walday" />);
    const images = Array.from(container.querySelectorAll<HTMLImageElement>('[data-gallery-image]'));

    expect(
      container.querySelector('#gallery [data-gallery-composition="asymmetric"]'),
    ).not.toBeNull();
    expect(images).toHaveLength(4);

    for (const image of images) {
      expect(image.getAttribute('width')).toBe('1425');
      expect(Number(image.getAttribute('height'))).toBeGreaterThan(0);
      expect(image.style.aspectRatio).not.toBe('');
    }

    expect(images[0]).toHaveAttribute('loading', 'eager');
    expect(images.slice(1).every((image) => image.getAttribute('loading') === 'lazy')).toBe(true);

    const controls = Array.from(
      container.querySelectorAll<HTMLButtonElement>(
        '#gallery button[aria-label^="Enlarge screenshot"]',
      ),
    );
    expect(controls).toHaveLength(4);

    for (const control of controls) {
      expect(control.className).toContain('min-h-(--layout-target-min)');
    }

    const opener = controls[0];

    if (opener === undefined) {
      throw new Error('Expected a gallery opener');
    }

    fireEvent.click(opener);

    const dialog = screen.getByRole('dialog', { name: 'Enlarged screenshot' });
    const altValue = dialog.querySelector('img')?.getAttribute('alt') ?? '';

    expect(dialog).toHaveAttribute('data-lightbox-presentation', 'width-scroll-zoom');
    expect(altValue.trim()).not.toBe('');
    expect(screen.queryByText(altValue)).toBeNull();
    expect(screen.getAllByText('Screenshot 1 / 4').length).toBeGreaterThanOrEqual(1);

    // jsdom cannot measure horizontal overflow or clipping; this contract records structure only.
    // Manual browser verification at these widths remains required.
  });
});

const walplayProductionView = resolveProductionPageView({
  messages,
  productId: 'walplay',
});

describe('responsive Walplay production gallery structure', () => {
  it.each(widths)('renders seven images and the scroll/zoom viewer at %i px', (width) => {
    Object.defineProperty(window, 'innerWidth', {
      configurable: true,
      writable: true,
      value: width,
    });

    const { container, unmount } = renderWithProviders(
      <ProductPage view={walplayProductionView} />,
    );
    const images = Array.from(
      container.querySelectorAll<HTMLImageElement>('#gallery [data-gallery-image]'),
    );

    expect(
      container.querySelector('#gallery [data-gallery-composition="asymmetric"]'),
    ).not.toBeNull();
    expect(
      container.querySelector('#gallery [data-gallery-secondary-layout="masonry"]'),
    ).not.toBeNull();
    expect(images).toHaveLength(7);

    for (const image of images) {
      expect(image.getAttribute('width')).toBeTruthy();
      expect(image.getAttribute('height')).toBeTruthy();
      expect(image.style.aspectRatio).not.toBe('');
    }

    expect(images[0]).toHaveAttribute('loading', 'eager');
    expect(images.slice(1).every((image) => image.getAttribute('loading') === 'lazy')).toBe(true);

    const opener = container.querySelector<HTMLButtonElement>(
      '#gallery button[aria-label^="Enlarge screenshot"]',
    );

    if (opener === null) {
      throw new Error('Expected a gallery opener');
    }

    fireEvent.click(opener);

    const dialog = screen.getByRole('dialog', { name: 'Enlarged screenshot' });
    const altValue = dialog.querySelector('img')?.getAttribute('alt') ?? '';

    expect(dialog).toHaveAttribute('data-lightbox-presentation', 'width-scroll-zoom');
    expect(altValue.trim()).not.toBe('');
    expect(screen.queryByText(altValue)).toBeNull();
    expect(screen.getAllByText('Screenshot 1 / 7').length).toBeGreaterThanOrEqual(1);

    // jsdom cannot measure overflow or viewport fit; real browser validation remains manual.
    unmount();
  });
});
