import { act, screen, waitFor } from '@testing-library/react';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';

import { resolveMessages } from '@/shared/i18n/es';
import {
  installIntersectionObserver,
  restoreIntersectionObserver,
} from '@/test/intersectionObserver';
import { renderWithProviders } from '@/test/render';

import { HomePage } from './HomePage';

const boundary = (sectionId: string): HTMLElement => {
  const element = document.querySelector<HTMLElement>(`[data-reveal-section="${sectionId}"]`);

  if (element === null) {
    throw new Error(`Missing reveal boundary for ${sectionId}.`);
  }

  return element;
};

const stateOf = (sectionId: string): string | null =>
  boundary(sectionId).getAttribute('data-reveal-state');

beforeAll(() => {
  installIntersectionObserver();
});

afterAll(() => {
  restoreIntersectionObserver();
});

beforeEach(() => {
  window.history.replaceState(null, '', '/');
});

describe('HomePage reveal navigation', () => {
  it('shows the initial hash destination immediately without an intersection', async () => {
    window.history.replaceState(null, '', '/#skills');

    renderWithProviders(<HomePage />);

    await waitFor(() => {
      expect(stateOf('skills')).not.toBe('armed');
    });
    expect(
      boundary('skills').style.opacity === '' || boundary('skills').style.opacity === '1',
    ).toBe(true);
    expect(stateOf('about')).toBe('armed');
  });

  it('shows a refreshed hash destination immediately', async () => {
    window.history.replaceState(null, '', '/#experience');

    renderWithProviders(<HomePage />);

    await waitFor(() => {
      expect(stateOf('experience')).not.toBe('armed');
    });
  });

  it('reveals an in-page hash destination without waiting for an observer callback', async () => {
    renderWithProviders(<HomePage />);

    await waitFor(() => {
      expect(stateOf('experience')).toBe('armed');
    });

    act(() => {
      window.history.replaceState(null, '', '/#experience');
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });

    await waitFor(() => {
      expect(stateOf('experience')).not.toBe('armed');
    });

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: resolveMessages('en').experience.heading,
      }),
    ).toHaveFocus();
  });

  it('keeps useAnchorFocus the single owner of focus transfer during reveal navigation', () => {
    const { container } = renderWithProviders(<HomePage />);

    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();

    act(() => {
      window.history.replaceState(null, '', '/#contact');
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });

    const contactHeading = container.querySelector<HTMLElement>('#contact-heading');

    expect(contactHeading).not.toBeNull();
    expect(contactHeading).toHaveFocus();
    expect(stateOf('contact')).not.toBe('armed');
  });
});
