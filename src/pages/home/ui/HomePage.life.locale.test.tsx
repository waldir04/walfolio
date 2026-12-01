import { fireEvent, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { resolveMessages } from '@/shared/i18n/es';

import { renderWithProviders } from '@/test/render';

import { HomePage } from './HomePage';

const spanish = resolveMessages('es').life;

describe('HomePage life section locales', () => {
  it('renders the approved Spanish heading and body with the document language set', () => {
    renderWithProviders(<HomePage />, { localeProviderProps: { initialLocale: 'es' } });

    expect(document.documentElement.lang).toBe('es');
    expect(screen.getByRole('heading', { level: 2, name: spanish.heading })).toBeInTheDocument();
    expect(screen.getByText(spanish.body).tagName).toBe('P');
  });

  it('switches the section copy in place without remounting the page', () => {
    renderWithProviders(<HomePage />);

    const main = document.getElementById('main-content');
    const english = resolveMessages('en').life;

    expect(screen.getByRole('heading', { level: 2, name: english.heading })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Español/ }));

    expect(document.documentElement.lang).toBe('es');
    expect(document.getElementById('main-content')).toBe(main);
    expect(screen.getByRole('heading', { level: 2, name: spanish.heading })).toBeInTheDocument();
    expect(screen.getByText(spanish.body)).toBeInTheDocument();
    expect(screen.queryByText(english.body)).toBeNull();
  });
});
