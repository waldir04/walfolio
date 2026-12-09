import { act, fireEvent, screen, waitFor } from '@testing-library/react';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';

import { resolveMessages } from '@/shared/i18n/es';
import {
  installIntersectionObserver,
  restoreIntersectionObserver,
  triggerIntersection,
} from '@/test/intersectionObserver';
import { renderWithProviders } from '@/test/render';

import { HomePage } from './HomePage';

const boundarySections = (container: HTMLElement): readonly (string | null)[] =>
  Array.from(container.querySelectorAll('[data-motion="true"]')).map((boundary) =>
    boundary.getAttribute('data-motion-section'),
  );

const boundaryStates = (container: HTMLElement): readonly (string | null)[] =>
  Array.from(container.querySelectorAll('[data-motion="true"]')).map((boundary) =>
    boundary.getAttribute('data-motion-state'),
  );

beforeAll(() => {
  installIntersectionObserver();
});

afterAll(() => {
  restoreIntersectionObserver();
});

beforeEach(() => {
  window.history.replaceState(null, '', '/');
});

describe('HomePage motion locale behavior', () => {
  it('keeps revealed boundaries visible when the locale changes in place', async () => {
    const { container } = renderWithProviders(<HomePage />);

    act(() => {
      triggerIntersection(true);
    });

    await waitFor(() => {
      expect(boundaryStates(container)).toEqual(Array<string | null>(7).fill('visible'));
    });

    const main = document.getElementById('main-content');

    fireEvent.click(screen.getByRole('button', { name: 'Español' }));

    expect(document.documentElement.lang).toBe('es');
    expect(document.getElementById('main-content')).toBe(main);
    expect(boundaryStates(container)).toEqual(Array<string | null>(7).fill('visible'));
  });

  it('uses the same eligibility and order in English and Spanish', () => {
    const english = renderWithProviders(<HomePage />);
    const englishSections = boundarySections(english.container);
    const englishStates = boundaryStates(english.container);
    english.unmount();

    const spanish = renderWithProviders(<HomePage />, {
      localeProviderProps: { initialLocale: 'es' },
    });

    expect(document.documentElement.lang).toBe('es');
    expect(boundarySections(spanish.container)).toEqual(englishSections);
    expect(boundaryStates(spanish.container)).toEqual(englishStates);
  });

  it('does not branch reveal timing or eligibility on the active language', () => {
    const headingEn = resolveMessages('en').skills.heading;
    const headingEs = resolveMessages('es').skills.heading;

    expect(headingEn).not.toBe(headingEs);

    const english = renderWithProviders(<HomePage />);
    const englishCount = english.container.querySelectorAll('[data-motion="true"]').length;
    english.unmount();

    const spanish = renderWithProviders(<HomePage />, {
      localeProviderProps: { initialLocale: 'es' },
    });

    expect(spanish.container.querySelectorAll('[data-motion="true"]').length).toBe(englishCount);
    expect(spanish.container.querySelectorAll('[data-motion-section="skills"]')).toHaveLength(1);
  });
});
