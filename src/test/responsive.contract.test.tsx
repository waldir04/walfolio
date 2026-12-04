import { describe, expect, it } from 'vitest';

import { ProductPage } from '@/pages/product';
import { resolveProductionPageView } from '@/pages/product/model/pageView';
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
