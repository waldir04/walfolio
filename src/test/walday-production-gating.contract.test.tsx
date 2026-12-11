import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { ProductPage } from '@/pages/product';
import { productContent, productEvidence } from '@/pages/product/model/content';
import { derivePublication } from '@/pages/product/model/publication';
import { getProduct } from '@/entities/product';
import { resolveMessages } from '@/shared/i18n/es';
import { renderWithProviders } from '@/test/render';

const publication = derivePublication({
  product: getProduct('walday'),
  content: productContent.walday,
  evidence: productEvidence,
  designApproved: true,
  chromeFinal: true,
  baseUrl: 'https://example.test',
  shareMetadataApproved: true,
  ownerSignOff: true,
});

describe('Walday production gating', () => {
  it('is not publishable while the owner and metadata gates remain open', () => {
    expect(publication).toBe(false);
  });

  it('presents planned authentication and cloud work as planned only', () => {
    const { container } = renderWithProviders(<ProductPage productId="walday" />);
    const planned = container.querySelector('[aria-labelledby="features-planned-label"]');
    const plannedText = planned?.textContent ?? '';

    expect(plannedText).toContain('Authentication');
    expect(plannedText).toContain('Cloud Synchronization and PWA Support');
    expect(plannedText).toContain('Planned');
    expect(plannedText).not.toContain('Implemented');
    expect(plannedText).not.toContain('User Authentication');
    expect(plannedText).not.toMatch(/\bAvailable\b/);
    expect(plannedText).not.toMatch(/\bLive\b/);
  });

  it('does not render a demo link, availability badge, or fabricated proof', () => {
    renderWithProviders(<ProductPage productId="walday" />);

    expect(screen.queryByText('Live product')).toBeNull();
    expect(screen.queryByText('Available')).toBeNull();
    expect(screen.queryByRole('link', { name: /demo/i })).toBeNull();
    expect(screen.queryByText(/testimonial/i)).toBeNull();
    expect(screen.queryByText(/trusted by/i)).toBeNull();
    expect(screen.queryByText(/%/)).toBeNull();
    expect(
      screen.getByRole('link', { name: 'GitHub, Walday, opens in a new tab' }),
    ).toHaveAttribute('href', 'https://github.com/waldir04/walday');
    expect(screen.getByRole('link', { name: /GitHub/ })).toHaveAttribute('data-project-link-card');
  });

  it('does not render English fallback copy inside the Spanish production view', () => {
    const spanish = resolveMessages('es');
    const { container } = renderWithProviders(<ProductPage productId="walday" />, {
      localeProviderProps: { initialLocale: 'es' },
    });

    expect(container.textContent).toContain(spanish.product.featuresHeading);
    expect(container.textContent).toContain('Gestión de tareas');
    expect(container.textContent).not.toContain('Features & Capabilities');
    expect(container.textContent).not.toContain('Back to Wal Ecosystem');
  });
});
