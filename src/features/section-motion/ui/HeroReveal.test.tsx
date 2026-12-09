import { render, waitFor } from '@testing-library/react';
import { afterAll, afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { installMatchMedia, restoreMatchMedia } from '@/test/matchMedia';

import { HeroReveal } from './HeroReveal';
import { SectionMotionProvider } from './SectionMotionProvider';

const renderHero = (options: { readonly withBody?: boolean } = {}): ReturnType<typeof render> => {
  const withBody = options.withBody !== false;

  return render(
    <SectionMotionProvider>
      <HeroReveal
        heading={<h1>Hero heading</h1>}
        {...(withBody ? { body: <p>Hero body</p> } : {})}
        actions={
          <a href="#main-content" data-hero-action="true">
            Action
          </a>
        }
        portrait={<div data-hero-portrait="true">Portrait</div>}
      />
    </SectionMotionProvider>,
  );
};

const root = (container: HTMLElement): HTMLElement => {
  const element = container.querySelector<HTMLElement>('[data-motion-section="top"]');

  if (element === null) {
    throw new Error('Expected the Hero motion group.');
  }

  return element;
};

beforeEach(() => {
  window.history.replaceState(null, '', '/');
  installMatchMedia();
  vi.spyOn(performance, 'getEntriesByType').mockReturnValue([]);
});

afterEach(() => {
  vi.restoreAllMocks();
});

afterAll(() => {
  restoreMatchMedia();
});

describe('HeroReveal', () => {
  it('exposes the Hero mount contract attributes', async () => {
    const { container } = renderHero();
    const element = root(container);

    expect(element).toHaveAttribute('data-motion', 'true');
    expect(element).toHaveAttribute('data-motion-section', 'top');
    expect(element).toHaveAttribute('data-motion-recipe', 'hero');

    await waitFor(() => {
      expect(element).toHaveAttribute('data-motion-state', 'visible');
    });
  });

  it('renders at most four groups with no empty stagger step', () => {
    const { container } = renderHero();
    const groups = Array.from(container.querySelectorAll('[data-hero-group]')).map((group) =>
      group.getAttribute('data-hero-group'),
    );

    expect(groups).toEqual(['heading', 'body', 'actions', 'portrait']);
  });

  it('omits the body group when there is no body content', () => {
    const { container } = renderHero({ withBody: false });
    const groups = Array.from(container.querySelectorAll('[data-hero-group]')).map((group) =>
      group.getAttribute('data-hero-group'),
    );

    expect(groups).toEqual(['heading', 'actions', 'portrait']);
  });

  it('keeps the portrait free of vertical translation', () => {
    const { container } = renderHero();
    const portrait = container.querySelector<HTMLElement>('[data-hero-group="portrait"]');

    expect(portrait).not.toBeNull();
    expect(portrait?.style.transform ?? '').not.toContain('24px');
  });

  it('does not re-arm or replay when rerendered', async () => {
    const { container, rerender } = renderHero();
    const element = root(container);

    await waitFor(() => {
      expect(element).toHaveAttribute('data-motion-state', 'visible');
    });

    rerender(
      <SectionMotionProvider>
        <HeroReveal
          heading={<h1>Updated heading</h1>}
          actions={<a href="#main-content">Action</a>}
          portrait={<div>Portrait</div>}
        />
      </SectionMotionProvider>,
    );

    expect(root(container)).toHaveAttribute('data-motion-state', 'visible');
    expect(container.querySelectorAll('[data-motion-section="top"]')).toHaveLength(1);
  });
});
