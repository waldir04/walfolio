import { createElement } from 'react';
import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { getProduct } from '@/entities/product';
import { ProductPage } from '@/pages/product';
import { productContent } from '@/pages/product/model/content';
import { derivePublication } from '@/pages/product/model/publication';
import { renderWithProviders } from '@/test/render';

const renderWalplay = () =>
  renderWithProviders(createElement(ProductPage, { productId: 'walplay' }), {
    localeProviderProps: { initialLocale: 'en' },
  });

describe('Walplay project links and publication posture', () => {
  it('renders only the approved GitHub card with safe external behavior', () => {
    const { container } = renderWalplay();
    const links = container.querySelector('#links');

    if (links === null) {
      throw new Error('Expected the project links region');
    }

    const scope = within(links as HTMLElement);
    const source = scope.getByRole('link', {
      name: 'GitHub, Walplay, opens in a new tab',
    });

    expect(source).toHaveAttribute('href', 'https://github.com/waldir04/walplay');
    expect(source).toHaveAttribute('target', '_blank');
    expect(source).toHaveAttribute('rel', 'noopener noreferrer');
    expect(source).toHaveAttribute('data-external', 'true');
    expect(source).toHaveAttribute('data-project-link-card');
    expect(scope.getAllByRole('link')).toHaveLength(1);
    expect(links.textContent).toContain('Explore the source code and development history.');
    expect(links.textContent).not.toContain('Source code');
  });

  it('omits the Live Demo row and any placeholder destination', () => {
    const { container } = renderWalplay();
    const text = container.textContent ?? '';

    expect(text).not.toContain('Live product');
    expect(text).not.toContain('Live Demo');
    expect(screen.queryByRole('link', { name: /demo/i })).toBeNull();
    expect(screen.queryByRole('link', { name: /live/i })).toBeNull();
    expect(container.querySelector('#links [data-link-example]')).toBeNull();
  });

  it('renders ecosystem copy with the published Walday sibling link', () => {
    const { container } = renderWalplay();
    const sibling = container.querySelector('#sibling');

    if (sibling === null) {
      throw new Error('Expected the ecosystem region');
    }

    expect(sibling.textContent).toContain('Walplay is part of the Wal ecosystem');
    expect(sibling.textContent).toContain('Walday is another project within the ecosystem');
    expect(sibling.querySelector('a[href*="/products/walday"]')).not.toBeNull();
  });

  it('publishes Walplay as a functional prototype while keeping the readiness aggregate gated', () => {
    const content = productContent.walplay;
    const product = getProduct('walplay');

    expect(product.publication).toBe('published');
    expect(product.approval.status).toBe('approved');
    expect(product.approval.approvalReference).toBe('D-018');
    expect(product.statusKey).toBe('ecosystem.availability.functionalPrototype');
    expect(product.summaryKey).toBe('ecosystem.products.walplay.summary');
    expect(content.metadata.status).toBe('approved');
    expect(content.metadata.approvalReference).toBe('SEO-OD-01');

    const publishable = derivePublication({
      product,
      content,
      evidence: [],
      designApproved: true,
      chromeFinal: true,
      baseUrl: 'https://example.test',
      shareMetadataApproved: true,
      ownerSignOff: true,
    });

    expect(publishable).toBe(false);
  });
});
