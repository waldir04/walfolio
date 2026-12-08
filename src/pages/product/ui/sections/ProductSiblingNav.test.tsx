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

  it('renders approved ecosystem copy as paragraph blocks with no link', () => {
    const ecosystem = 'First paragraph.\n\nSecond paragraph.\n\nThird paragraph.';
    const { container } = renderWithProviders(
      <ProductSiblingNav
        heading={getMessage(english, 'product.siblingHeading')}
        ecosystem={ecosystem}
        link={null}
      />,
    );

    expect(
      screen.getByRole('heading', { level: 2, name: 'Explore the Wal Ecosystem' }),
    ).toBeInTheDocument();
    expect(container.querySelectorAll('#sibling p')).toHaveLength(3);
    expect(container.textContent).toContain('First paragraph.');
    expect(container.textContent).toContain('Third paragraph.');
    expect(screen.queryByRole('link')).toBeNull();
  });

  it('omits the sibling link when the sibling is unpublished', () => {
    const { container } = renderWithProviders(
      <ProductSiblingNav
        heading={getMessage(english, 'product.siblingHeading')}
        ecosystem="Copy only."
        link={null}
      />,
    );

    expect(container.querySelector('#sibling')).not.toBeNull();
    expect(container.querySelector('#sibling a')).toBeNull();
    expect(container.textContent).toContain('Copy only.');
  });
});
