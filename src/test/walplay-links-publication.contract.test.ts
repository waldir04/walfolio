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
  it('renders the approved GitHub and Live Demo cards in order with safe external behavior', () => {
    const { container } = renderWalplay();
    const links = container.querySelector('#links');

    if (links === null) {
      throw new Error('Expected the project links region');
    }

    const scope = within(links as HTMLElement);
    const cards = links.querySelectorAll<HTMLAnchorElement>('[data-project-link-card="true"]');

    expect(cards).toHaveLength(2);
    expect(scope.getAllByRole('link')).toHaveLength(2);

    const source = scope.getByRole('link', {
      name: 'GitHub, Walplay, opens in a new tab',
    });
    const demo = scope.getByRole('link', {
      name: 'Live Demo, Walplay, opens in a new tab',
    });

    expect(cards[0]).toBe(source);
    expect(cards[1]).toBe(demo);

    expect(source).toHaveAttribute('href', 'https://github.com/waldir04/walplay');
    expect(source).toHaveAttribute('target', '_blank');
    expect(source).toHaveAttribute('rel', 'noopener noreferrer');
    expect(source).toHaveAttribute('data-external', 'true');

    expect(demo).toHaveAttribute('href', 'https://walplay.waldir04.workers.dev/');
    expect(demo).toHaveAttribute('target', '_blank');
    expect(demo).toHaveAttribute('rel', 'noopener noreferrer');
    expect(demo).toHaveAttribute('data-external', 'true');

    expect(links.textContent).toContain('Explore the source code and development history.');
    expect(links.textContent).toContain('Explore the deployed application.');
    expect(links.textContent).not.toContain('Source code');
    expect(links.textContent).not.toContain('Live product');
  });

  it('approves the Live Demo record without any placeholder destination', () => {
    const content = productContent.walplay;
    const demo = content.links.find((link) => link.kind === 'demo');

    expect(demo?.id).toBe('walplay-link-demo');
    expect(demo?.href).toBe('https://walplay.waldir04.workers.dev/');
    expect(demo?.lastVerified).toBe('2026-12-15');
    expect(demo?.external).toBe(true);
    expect(demo?.newContext).toBe(true);
    expect(demo?.approval).toEqual({
      status: 'approved',
      approvalReference: 'D-025',
      notes: null,
    });

    const { container } = renderWalplay();

    expect(container.querySelector('#links [data-link-example]')).toBeNull();
    expect(screen.queryByText(/Coming soon/i)).toBeNull();
    expect(screen.queryByText(/Placeholder/i)).toBeNull();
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

  it('publishes Walplay as Available while keeping the readiness aggregate gated', () => {
    const content = productContent.walplay;
    const product = getProduct('walplay');

    expect(product.publication).toBe('published');
    expect(product.approval.status).toBe('approved');
    expect(product.approval.approvalReference).toBe('D-025');
    expect(product.statusKey).toBe('ecosystem.availability.available');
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
