import { fireEvent, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import type { GalleryItemView, GalleryView } from '@/pages/product/model/pageView';
import { renderWithProviders } from '@/test/render';

import { ProductGallery } from './ProductGallery';

const item = (
  id: string,
  role: 'primary' | 'secondary' = 'secondary',
  loading: 'lazy' | 'eager' = 'lazy',
): GalleryItemView => ({
  id,
  src: `/media/${id}.png`,
  alt: `Fixture ${id}`,
  caption: id.startsWith('secondary') ? null : `Caption ${id}`,
  width: 1200,
  height: 800,
  aspectRatio: '3 / 2',
  loading: role === 'primary' ? 'eager' : loading,
  source: 'approved',
  previewMarker: null,
  srcSet: `/media/${id}-640.png 640w, /media/${id}-1200.png 1200w`,
  sizes: '(min-width: 768px) 50vw, 100vw',
});

const primaryOnly: GalleryView = {
  primary: item('primary', 'primary'),
  secondary: [],
  sequences: [],
  presentation: 'fit',
};

const primaryAndGrid: GalleryView = {
  primary: item('primary', 'primary'),
  secondary: [item('secondary-1'), item('secondary-2')],
  sequences: [],
  presentation: 'fit',
};

const primaryAndThreeSecondary: GalleryView = {
  primary: item('primary', 'primary'),
  secondary: [item('secondary-1'), item('secondary-2'), item('secondary-3')],
  sequences: [],
  presentation: 'fit',
};

const primaryAndSixSecondary: GalleryView = {
  primary: item('primary', 'primary'),
  secondary: Array.from({ length: 6 }, (_value, index) => item(`secondary-${index + 1}`)),
  sequences: [],
  presentation: 'fit',
};

const primaryAndSequence: GalleryView = {
  primary: item('primary', 'primary'),
  secondary: [],
  sequences: [
    {
      id: 'sequence-1',
      label: 'Related screens',
      items: [item('secondary-1'), item('secondary-2')],
      carouselJustified: true,
    },
  ],
  presentation: 'fit',
};

describe('ProductGallery', () => {
  it('renders a primary-only gallery without an empty secondary grid', () => {
    const { container } = renderWithProviders(<ProductGallery view={primaryOnly} />);

    expect(container.querySelector('[data-gallery-shape="primary-only"]')).not.toBeNull();
    expect(container.querySelectorAll('img')).toHaveLength(1);
    expect(container.querySelector('ul')).toBeNull();
    expect(container.querySelector('[role="group"]')).toBeNull();
  });

  it('renders independent secondary screens as a grid, not a forced carousel', () => {
    const { container } = renderWithProviders(<ProductGallery view={primaryAndGrid} />);

    expect(container.querySelector('[data-gallery-shape="grid"]')).not.toBeNull();
    expect(container.querySelectorAll('ul li img')).toHaveLength(2);
    expect(container.querySelector('[role="group"]')).toBeNull();
  });

  it('renders a labeled sequence only when a sequence is justified', () => {
    const { container } = renderWithProviders(<ProductGallery view={primaryAndSequence} />);

    expect(container.querySelector('[data-gallery-shape="sequence"]')).not.toBeNull();

    const group = screen.getByRole('group', { name: 'Related screens' });
    expect(within(group).getByRole('button', { name: 'Previous screenshot' })).toBeDisabled();
    expect(within(group).getByRole('button', { name: 'Next screenshot' })).toBeEnabled();
    expect(within(group).getByText('Screenshot 1 / 2')).toBeInTheDocument();
  });

  it('renders four images as one asymmetric primary-plus-three composition', () => {
    const { container } = renderWithProviders(<ProductGallery view={primaryAndThreeSecondary} />);

    expect(container.querySelector('[data-gallery-composition="asymmetric"]')).not.toBeNull();
    expect(container.querySelector('[data-gallery-secondary-layout="grid"]')).not.toBeNull();
    expect(container.querySelectorAll('img')).toHaveLength(4);
    expect(container.querySelectorAll('[data-gallery-figure]')).toHaveLength(4);
    expect(container.querySelectorAll('[role="group"]')).toHaveLength(0);
  });

  it('classifies two or three images as adaptive and four as asymmetric', () => {
    const two: GalleryView = {
      primary: item('primary', 'primary'),
      secondary: [item('secondary-1')],
      sequences: [],
      presentation: 'fit',
    };
    const twoRender = renderWithProviders(<ProductGallery view={two} />);
    expect(
      twoRender.container.querySelector('[data-gallery-composition="adaptive"]'),
    ).not.toBeNull();
    twoRender.unmount();

    const three = renderWithProviders(<ProductGallery view={primaryAndGrid} />);
    expect(three.container.querySelector('[data-gallery-composition="adaptive"]')).not.toBeNull();
    three.unmount();

    const four = renderWithProviders(<ProductGallery view={primaryAndThreeSecondary} />);
    expect(four.container.querySelector('[data-gallery-composition="asymmetric"]')).not.toBeNull();
  });

  it('prioritizes the eager primary and lazy-loads secondary images', () => {
    const { container } = renderWithProviders(<ProductGallery view={primaryAndThreeSecondary} />);
    const images = Array.from(container.querySelectorAll('img'));

    expect(images[0]).toHaveAttribute('loading', 'eager');
    expect(images[0]).toHaveAttribute('fetchpriority', 'high');
    expect(images.slice(1).every((image) => image.getAttribute('loading') === 'lazy')).toBe(true);
    expect(images.slice(1).every((image) => !image.hasAttribute('fetchpriority'))).toBe(true);
  });

  it('declares dimensions, aspect ratio, loading, and responsive sources', () => {
    const { container } = renderWithProviders(<ProductGallery view={primaryAndGrid} />);
    const images = Array.from(container.querySelectorAll('img'));

    expect(images[0]).toHaveAttribute('loading', 'eager');
    expect(images[0]).toHaveAttribute('width', '1200');
    expect(images[0]).toHaveAttribute('height', '800');
    expect(images[0]).toHaveAttribute('srcset');
    expect(images[0]).toHaveAttribute('sizes');
    expect(images[0]?.style.aspectRatio).toBe('3 / 2');
    expect(images[1]).toHaveAttribute('loading', 'lazy');
  });

  it('renders nothing when no screenshot is renderable', () => {
    const { container } = renderWithProviders(
      <ProductGallery
        view={{ primary: null, secondary: [], sequences: [], presentation: 'fit' }}
      />,
    );

    expect(container.querySelector('img')).toBeNull();
    expect(container.querySelector('[data-gallery-shape="empty"]')).not.toBeNull();
  });

  it('preserves the aspect-ratio frame on a failed load with no substitute image', () => {
    const withSingleImage: GalleryView = {
      primary: item('primary', 'primary'),
      secondary: [],
      sequences: [],
      presentation: 'fit',
    };
    const { container } = renderWithProviders(<ProductGallery view={withSingleImage} />);
    const image = container.querySelector('img');

    if (image === null) {
      throw new Error('Expected the primary image');
    }

    fireEvent.error(image);

    expect(container.querySelector('img')).toBeNull();
    expect(container.querySelector('[data-gallery-frame-preserved="primary"]')).not.toBeNull();
  });

  it('passes the fit presentation to the lightbox without zoom controls', () => {
    const { container } = renderWithProviders(<ProductGallery view={primaryAndGrid} />);
    const opener = container.querySelector<HTMLButtonElement>(
      'button[aria-label^="Enlarge screenshot"]',
    );

    if (opener === null) {
      throw new Error('Expected a gallery opener');
    }

    fireEvent.click(opener);

    const dialog = screen.getByRole('dialog', { name: 'Enlarged screenshot' });

    expect(dialog).toHaveAttribute('data-lightbox-presentation', 'fit');
    expect(screen.queryByRole('button', { name: 'Enlarge image' })).toBeNull();
  });

  it('passes the width-scroll-zoom presentation to the lightbox', () => {
    const view: GalleryView = { ...primaryAndGrid, presentation: 'width-scroll-zoom' };
    const { container } = renderWithProviders(<ProductGallery view={view} />);
    const opener = container.querySelector<HTMLButtonElement>(
      'button[aria-label^="Enlarge screenshot"]',
    );

    if (opener === null) {
      throw new Error('Expected a gallery opener');
    }

    fireEvent.click(opener);

    const dialog = screen.getByRole('dialog', { name: 'Enlarged screenshot' });

    expect(dialog).toHaveAttribute('data-lightbox-presentation', 'width-scroll-zoom');
    expect(screen.getByRole('button', { name: 'Enlarge image' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Return to fitted view' })).toBeInTheDocument();
    expect(screen.getByRole('region', { name: 'Scrollable screenshot' })).toBeInTheDocument();
  });

  it('keeps a non-empty figcaption on every rendered figure', () => {
    const captioned: GalleryView = {
      primary: item('primary', 'primary'),
      secondary: [item('secondary-1'), item('secondary-2')].map((image) => ({
        ...image,
        caption: `Caption ${image.id}`,
      })),
      sequences: [],
      presentation: 'fit',
    };
    const { container } = renderWithProviders(<ProductGallery view={captioned} />);
    const figures = Array.from(container.querySelectorAll('[data-gallery-figure]'));

    expect(figures).toHaveLength(3);

    for (const figure of figures) {
      const caption = figure.querySelector('figcaption');

      expect(caption).not.toBeNull();
      expect(caption?.textContent?.trim()).not.toBe('');
    }
  });

  it('arranges six supporting screenshots in a responsive masonry composition in order', () => {
    const { container } = renderWithProviders(<ProductGallery view={primaryAndSixSecondary} />);
    const list = container.querySelector('ul');

    expect(container.querySelector('[data-gallery-secondary-layout="masonry"]')).not.toBeNull();
    expect(list?.className).toContain('columns-1');
    expect(list?.className).toContain('sm:columns-2');
    expect(list?.className).toContain('lg:columns-3');
    expect(list?.className).not.toContain('grid-cols');

    const items = Array.from(list?.querySelectorAll(':scope > li') ?? []);

    expect(items).toHaveLength(6);

    for (const item of items) {
      expect(item.className).toContain('break-inside-avoid');
      expect(item.className).toContain('mb-(--layout-grid-gap-md)');
    }

    expect(
      Array.from(container.querySelectorAll('img')).map((image) => image.getAttribute('src')),
    ).toEqual([
      '/media/primary.png',
      '/media/secondary-1.png',
      '/media/secondary-2.png',
      '/media/secondary-3.png',
      '/media/secondary-4.png',
      '/media/secondary-5.png',
      '/media/secondary-6.png',
    ]);
  });

  it('keeps fewer than four supporting screenshots on the existing grid', () => {
    const { container } = renderWithProviders(<ProductGallery view={primaryAndThreeSecondary} />);

    expect(container.querySelector('[data-gallery-secondary-layout="grid"]')).not.toBeNull();
    expect(container.querySelector('ul')?.className).not.toContain('columns-');
  });
});

describe('ProductGallery motion items', () => {
  it('wraps primary and secondary figures in running fade-translate items', () => {
    const { container } = renderWithProviders(<ProductGallery view={primaryAndThreeSecondary} />);
    const items = Array.from(container.querySelectorAll('[data-motion-item="true"]'));

    expect(items).toHaveLength(4);
    expect(items.map((item) => item.getAttribute('data-motion-item-variant'))).toEqual([
      'fade-translate',
      'fade-translate',
      'fade-translate',
      'fade-translate',
    ]);
    expect(items.map((item) => item.getAttribute('data-motion-item-index'))).toEqual([
      '0',
      '1',
      '2',
      '3',
    ]);
    expect(items.map((item) => item.getAttribute('data-hover-lift'))).toEqual([
      'true',
      'true',
      'true',
      'true',
    ]);

    for (const figure of container.querySelectorAll('[data-gallery-figure]')) {
      expect(figure.parentElement).toHaveAttribute('data-motion-item', 'true');
    }
  });

  it('keeps one list item per secondary figure with unchanged sibling counts', () => {
    const { container } = renderWithProviders(<ProductGallery view={primaryAndSixSecondary} />);

    expect(container.querySelectorAll('ul > li')).toHaveLength(6);
    expect(container.querySelectorAll('ul > li > [data-motion-item="true"]')).toHaveLength(6);
    expect(container.querySelectorAll('[data-hover-lift="true"]')).toHaveLength(7);
  });
});
