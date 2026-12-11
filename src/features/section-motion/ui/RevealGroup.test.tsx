import { act, render, waitFor } from '@testing-library/react';
import { afterAll, beforeEach, describe, expect, it } from 'vitest';

import {
  installIntersectionObserver,
  intersectionObservers,
  restoreIntersectionObserver,
  triggerIntersection,
} from '@/test/intersectionObserver';
import { installMatchMedia, restoreMatchMedia } from '@/test/matchMedia';

import { RevealGroup } from './RevealGroup';
import { RevealItem } from './RevealItem';
import { SectionMotionProvider } from './SectionMotionProvider';

const renderGroup = (): ReturnType<typeof render> =>
  render(
    <SectionMotionProvider>
      <RevealGroup sectionKey="skills" recipe="stagger">
        <p>Group body</p>
        <RevealItem index={0}>First item</RevealItem>
        <RevealItem index={4}>Final batch item</RevealItem>
      </RevealGroup>
    </SectionMotionProvider>,
  );

const groupElement = (container: HTMLElement): HTMLElement => {
  const element = container.querySelector<HTMLElement>('[data-motion="true"]');

  if (element === null) {
    throw new Error('Expected a motion group.');
  }

  return element;
};

installIntersectionObserver();

beforeEach(() => {
  window.history.replaceState(null, '', '/');
  installMatchMedia();
});

afterAll(() => {
  restoreIntersectionObserver();
  restoreMatchMedia();
});

describe('RevealGroup', () => {
  it('renders one section boundary with the recipe attributes', async () => {
    const { container } = renderGroup();
    const element = groupElement(container);

    expect(element).toHaveAttribute('data-motion-section', 'skills');
    expect(element).toHaveAttribute('data-motion-recipe', 'stagger');

    await waitFor(() => {
      expect(element).toHaveAttribute('data-motion-state', 'armed');
    });
  });

  it('uses a single observer for the whole group, not one per item', () => {
    renderGroup();

    const observed = intersectionObservers().reduce(
      (total, observer) => total + observer.observedTargets,
      0,
    );

    expect(observed).toBe(1);
  });

  it('reveals the group and its items once on the first intersection', async () => {
    const { container } = renderGroup();
    const element = groupElement(container);

    await waitFor(() => {
      expect(element).toHaveAttribute('data-motion-state', 'armed');
    });

    act(() => {
      triggerIntersection(true);
    });

    await waitFor(() => {
      expect(element).toHaveAttribute('data-motion-state', 'visible');
    });

    expect(container.querySelectorAll('[data-motion-item="true"]')).toHaveLength(2);
  });

  it('adds no role, landmark, or focusable wrapper for the items', async () => {
    const { container } = renderGroup();

    await waitFor(() => {
      expect(groupElement(container)).toHaveAttribute('data-motion-state', 'armed');
    });

    for (const item of container.querySelectorAll('[data-motion-item="true"]')) {
      expect(item).not.toHaveAttribute('role');
      expect(item).not.toHaveAttribute('tabindex');
      expect(item.querySelector('a, button')).toBeNull();
    }
  });
});
