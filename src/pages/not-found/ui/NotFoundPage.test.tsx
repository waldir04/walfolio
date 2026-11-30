import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { getMessage } from '@/shared/i18n/messages';
import { resolveMessages } from '@/shared/i18n/es';
import { renderWithProviders } from '@/test/render';

import { NotFoundPage } from './NotFoundPage';

const messages = resolveMessages('en');

describe('NotFoundPage', () => {
  it('renders one H1, shared chrome, and a link back to the portfolio', () => {
    renderWithProviders(<NotFoundPage />);

    expect(screen.getAllByRole('banner')).toHaveLength(1);
    expect(screen.getAllByRole('main')).toHaveLength(1);
    expect(screen.getAllByRole('contentinfo')).toHaveLength(1);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: getMessage(messages, 'notFound.heading'),
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: getMessage(messages, 'notFound.backToPortfolio') }),
    ).toHaveAttribute('href', '/');
  });

  it('is not a product shell', () => {
    const { container } = renderWithProviders(<NotFoundPage />);

    expect(container.querySelector('#introduction')).toBeNull();
    expect(container.querySelector('#overview')).toBeNull();
    expect(container.querySelector('#sibling')).toBeNull();
  });
});
