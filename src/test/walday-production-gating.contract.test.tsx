import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { ProductPage } from '@/pages/product';
import { productContent, productEvidence } from '@/pages/product/model/content';
import { derivePublication } from '@/pages/product/model/publication';
import { getProduct } from '@/entities/product';
import { resolveMessages } from '@/shared/i18n/es';
import { renderWithProviders } from '@/test/render';

const publicationInput = {
  product: getProduct('walday'),
  content: productContent.walday,
  evidence: productEvidence,
  designApproved: true,
  chromeFinal: true,
  baseUrl: 'https://example.test',
  shareMetadataApproved: true,
  ownerSignOff: true,
};
const publication = derivePublication(publicationInput);

describe('Walday production gating', () => {
  it('requires every approved record and owner/metadata gate for publication readiness', () => {
    expect(publication).toBe(true);
    expect(derivePublication({ ...publicationInput, ownerSignOff: false })).toBe(false);
    expect(derivePublication({ ...publicationInput, evidence: [] })).toBe(false);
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

  it('renders the Available status and approved Live Demo card without fabricated proof', () => {
    const { container } = renderWithProviders(<ProductPage productId="walday" />);

    expect(screen.queryByText('Live product')).toBeNull();
    expect(screen.getByText('Available')).toBeVisible();
    expect(screen.queryByText('Functional prototype')).toBeNull();
    expect(screen.queryByText(/testimonial/i)).toBeNull();
    expect(screen.queryByText(/trusted by/i)).toBeNull();
    expect(screen.queryByText(/%/)).toBeNull();
    expect(
      screen.getByRole('link', { name: 'GitHub, Walday, opens in a new tab' }),
    ).toHaveAttribute('href', 'https://github.com/waldir04/walday');
    expect(screen.getByRole('link', { name: /GitHub/ })).toHaveAttribute('data-project-link-card');
    const demo = screen.getByRole('link', { name: 'Live Demo, Walday, opens in a new tab' });

    expect(demo).toHaveAttribute('href', 'https://walday.waldir04.workers.dev/');
    expect(demo).toHaveAttribute('data-project-link-card', 'true');
    expect(container.querySelector('#links [data-link-example]')).toBeNull();
    expect(container.textContent).not.toContain('Coming soon');
    expect(container.textContent).not.toContain('Placeholder');
  });

  it('does not render English fallback copy inside the Spanish production view', () => {
    const spanish = resolveMessages('es');
    const { container } = renderWithProviders(<ProductPage productId="walday" />, {
      localeProviderProps: { initialLocale: 'es' },
    });

    expect(container.textContent).toContain(spanish.product.featuresHeading);
    expect(container.textContent).toContain('Gestión de tareas');
    expect(container.textContent).toContain('Disponible');
    expect(container.textContent).toContain('Demo en vivo');
    expect(container.textContent).not.toContain('Features & Capabilities');
    expect(container.textContent).not.toContain('Back to Wal Ecosystem');
  });
});
