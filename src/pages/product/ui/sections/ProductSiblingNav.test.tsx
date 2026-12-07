import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { resolveMessages } from '@/shared/i18n/es';
import { getMessage } from '@/shared/i18n/messages';
import { previewCatalogues } from '@/preview/i18n';
import { renderWithProviders } from '@/test/render';

import { ProductSiblingNav } from './ProductSiblingNav';

const english = resolveMessages('en');
const spanish = resolveMessages('es', previewCatalogues.es);

describe('ProductSiblingNav', () => {
  it('labels the action as Explore plus the sibling product name', () => {
    renderWithProviders(
      <ProductSiblingNav
        heading={getMessage(english, 'product.siblingHeading')}
        ecosystem={null}
        link={{
          id: 'sibling',
          label: `${getMessage(english, 'product.siblingExplorePrefix')} Walplay`,
          href: '/products/walplay',
          external: false,
          newContext: false,
        }}
      />,
    );

    const link = screen.getByRole('link', { name: 'Explore Walplay' });

    expect(link).toHaveAttribute('href', '/products/walplay');
    expect(link.className).toContain('min-h-(--layout-target-min)');
  });

  it('uses a natural Spanish equivalent through the preview catalogue', () => {
    renderWithProviders(
      <ProductSiblingNav
        heading={getMessage(spanish, 'product.siblingHeading')}
        ecosystem={null}
        link={{
          id: 'sibling',
          label: `${getMessage(spanish, 'product.siblingExplorePrefix')} Walday`,
          href: '/es/products/walday',
          external: false,
          newContext: false,
        }}
      />,
    );

    expect(screen.getByRole('link', { name: 'Explorar Walday' })).toHaveAttribute(
      'href',
      '/es/products/walday',
    );
  });

  it('is keyboard operable as a native link and can receive focus', () => {
    renderWithProviders(
      <ProductSiblingNav
        heading={getMessage(english, 'product.siblingHeading')}
        ecosystem={null}
        link={{
          id: 'sibling',
          label: 'Explore Walday',
          href: '/products/walday',
          external: false,
          newContext: false,
        }}
      />,
    );

    const link = screen.getByRole('link', { name: 'Explore Walday' });
    link.focus();

    expect(link).toHaveFocus();
    expect(link.tagName).toBe('A');
  });
});
