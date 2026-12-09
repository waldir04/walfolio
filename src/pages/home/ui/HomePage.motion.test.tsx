import { afterAll, afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import {
  installIntersectionObserver,
  intersectionObservers,
  restoreIntersectionObserver,
} from '@/test/intersectionObserver';
import { installMatchMedia, restoreMatchMedia } from '@/test/matchMedia';
import { renderWithProviders } from '@/test/render';

import { HomePage } from './HomePage';

const boundaryFor = (container: HTMLElement, sectionKey: string): HTMLElement | null =>
  container.querySelector<HTMLElement>(`[data-motion-section="${sectionKey}"]`);

const sectionKeys = (container: HTMLElement): readonly (string | null)[] =>
  Array.from(container.querySelectorAll('[data-motion="true"]')).map((boundary) =>
    boundary.getAttribute('data-motion-section'),
  );

beforeEach(() => {
  window.history.replaceState(null, '', '/');
  installIntersectionObserver();
  installMatchMedia();
  vi.spyOn(performance, 'getEntriesByType').mockReturnValue([]);
});

afterEach(() => {
  vi.restoreAllMocks();
});

afterAll(() => {
  restoreIntersectionObserver();
  restoreMatchMedia();
});

describe('HomePage motion composition', () => {
  it('renders exactly one boundary for the Hero and each rendered content section', () => {
    const { container } = renderWithProviders(<HomePage />);

    expect(sectionKeys(container)).toEqual([
      'top',
      'skills',
      'about',
      'experience',
      'ecosystem',
      'life',
      'contact',
    ]);

    for (const key of ['top', 'skills', 'about', 'experience', 'ecosystem', 'life', 'contact']) {
      expect(container.querySelectorAll(`[data-motion-section="${key}"]`)).toHaveLength(1);
    }
  });

  it('applies the approved recipe per section', () => {
    const { container } = renderWithProviders(<HomePage />);

    expect(boundaryFor(container, 'top')).toHaveAttribute('data-motion-recipe', 'hero');
    expect(boundaryFor(container, 'skills')).toHaveAttribute('data-motion-recipe', 'stagger');
    expect(boundaryFor(container, 'about')).toHaveAttribute('data-motion-recipe', 'pair');
    expect(boundaryFor(container, 'experience')).toHaveAttribute('data-motion-recipe', 'stagger');
    expect(boundaryFor(container, 'ecosystem')).toHaveAttribute('data-motion-recipe', 'stagger');
    expect(boundaryFor(container, 'life')).toHaveAttribute('data-motion-recipe', 'pair');
    expect(boundaryFor(container, 'contact')).toHaveAttribute('data-motion-recipe', 'stagger');
  });

  it('uses the four allowed Hero groups', () => {
    const { container } = renderWithProviders(<HomePage />);
    const hero = boundaryFor(container, 'top');

    expect(hero?.querySelectorAll('[data-hero-group]')).toHaveLength(4);
    expect(
      Array.from(hero?.querySelectorAll('[data-hero-group]') ?? []).map((group) =>
        group.getAttribute('data-hero-group'),
      ),
    ).toEqual(['heading', 'body', 'actions', 'portrait']);
  });

  it('coordinates the two-part About and Life reveals', () => {
    const { container } = renderWithProviders(<HomePage />);

    expect(
      boundaryFor(container, 'about')?.querySelectorAll('[data-motion-item="true"]'),
    ).toHaveLength(2);
    expect(
      boundaryFor(container, 'life')?.querySelectorAll('[data-motion-item="true"]'),
    ).toHaveLength(2);
  });

  it('adds hover lift only on Skills and Ecosystem cards', () => {
    const { container } = renderWithProviders(<HomePage />);
    const skills = boundaryFor(container, 'skills');
    const ecosystem = boundaryFor(container, 'ecosystem');

    expect(skills?.querySelectorAll('[data-hover-lift="true"]').length).toBeGreaterThan(0);
    expect(ecosystem?.querySelectorAll('[data-hover-lift="true"]').length).toBeGreaterThan(0);

    expect(container.querySelectorAll('[data-hover-lift="true"]')).toHaveLength(
      (skills?.querySelectorAll('[data-hover-lift="true"]').length ?? 0) +
        (ecosystem?.querySelectorAll('[data-hover-lift="true"]').length ?? 0),
    );

    for (const key of ['about', 'experience', 'life', 'contact', 'top']) {
      expect(boundaryFor(container, key)?.querySelector('[data-hover-lift="true"]')).toBeNull();
    }
  });

  it('keeps every motion boundary inside main and outside the site chrome', () => {
    const { container } = renderWithProviders(<HomePage />);

    for (const boundary of container.querySelectorAll('[data-motion="true"]')) {
      expect(boundary.closest('main')).not.toBeNull();
      expect(boundary.closest('header')).toBeNull();
      expect(boundary.closest('footer')).toBeNull();
    }
  });

  it('does not render the video boundary while the section is unpublished', () => {
    const { container } = renderWithProviders(<HomePage />);

    expect(boundaryFor(container, 'video')).toBeNull();
  });

  it('creates no more than one observer target per section', () => {
    const { container } = renderWithProviders(<HomePage />);
    const boundaries = container.querySelectorAll('[data-motion="true"]').length;
    const observed = intersectionObservers().reduce(
      (total, observer) => total + observer.observedTargets,
      0,
    );

    expect(observed).toBeLessThanOrEqual(boundaries);
  });
});
