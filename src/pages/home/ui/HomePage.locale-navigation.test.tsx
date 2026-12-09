import { fireEvent, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';

import { resolveMessages } from '@/shared/i18n/es';
import { renderWithProviders } from '@/test/render';

import { HomePage } from './HomePage';

beforeEach(() => {
  window.history.replaceState(null, '', '/');
});

describe('HomePage locale navigation', () => {
  it('preserves the page, hash, and active section when the locale changes', () => {
    renderWithProviders(<HomePage />);

    const main = document.getElementById('main-content');
    const experience = document.getElementById('experience');

    expect(main).not.toBeNull();
    expect(experience).not.toBeNull();

    window.location.hash = '#experience';
    fireEvent(window, new HashChangeEvent('hashchange'));

    const experienceHeading = screen.getByRole('heading', {
      level: 2,
      name: resolveMessages('en').experience.heading,
    });

    expect(experienceHeading).toHaveFocus();

    const urlBefore = window.location.href;
    const hashBefore = window.location.hash;

    fireEvent.click(screen.getByRole('button', { name: 'Español' }));

    expect(document.documentElement.lang).toBe('es');
    expect(window.location.href).toBe(urlBefore);
    expect(window.location.hash).toBe(hashBefore);
    expect(document.getElementById('main-content')).toBe(main);
    expect(document.getElementById('experience')).toBe(experience);
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: resolveMessages('es').experience.heading,
      }),
    ).toBe(experienceHeading);
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: resolveMessages('es').life.heading,
      }),
    ).toBeInTheDocument();
  });
});
