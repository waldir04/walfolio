import { act, render, waitFor } from '@testing-library/react';
import { StrictMode } from 'react';
import { afterAll, beforeEach, describe, expect, it, vi } from 'vitest';

import {
  installIntersectionObserver,
  intersectionObservers,
  restoreIntersectionObserver,
  triggerIntersection,
} from '@/test/intersectionObserver';
import { installMatchMedia, restoreMatchMedia, setMediaQueryMatches } from '@/test/matchMedia';

import { MOTION_REVEAL_THRESHOLD } from '../model/motionConstants';
import type { RevealSectionKey } from '../model/motionTypes';
import { revealAmount } from '../model/revealAmount';

import { RevealBoundary } from './RevealBoundary';
import { RevealItem } from './RevealItem';
import { SectionMotionProvider } from './SectionMotionProvider';

const reducedMotionQuery = '(prefers-reduced-motion: reduce)';

const renderBoundary = (
  sectionKey: RevealSectionKey = 'skills',
  options: { readonly strict?: boolean } = {},
): ReturnType<typeof render> => {
  const tree = (
    <SectionMotionProvider>
      <RevealBoundary sectionKey={sectionKey} recipe="section">
        <p>Section body</p>
      </RevealBoundary>
    </SectionMotionProvider>
  );

  return render(options.strict === true ? <StrictMode>{tree}</StrictMode> : tree);
};

const renderStagger = (): ReturnType<typeof render> =>
  render(
    <SectionMotionProvider>
      <RevealBoundary sectionKey="features" recipe="stagger">
        <p>Section body</p>
        <RevealItem index={0} variant="fade-translate">
          First item
        </RevealItem>
        <RevealItem index={1} variant="fade-translate">
          Second item
        </RevealItem>
      </RevealBoundary>
    </SectionMotionProvider>,
  );

const boundaryElement = (container: HTMLElement): HTMLElement => {
  const element = container.querySelector<HTMLElement>('[data-motion]');

  if (element === null) {
    throw new Error('Expected a motion boundary.');
  }

  return element;
};

const styleValue = (element: HTMLElement, property: string): string =>
  element.style.getPropertyValue(property);

installIntersectionObserver();

beforeEach(() => {
  window.history.replaceState(null, '', '/');
  installMatchMedia();
});

afterAll(() => {
  restoreIntersectionObserver();
  restoreMatchMedia();
});

describe('RevealBoundary initial arm and reveal', () => {
  it('arms below-fold content at opacity 0 with the token offset and scale', async () => {
    const { container } = renderBoundary();
    const element = boundaryElement(container);

    await waitFor(() => {
      expect(element).toHaveAttribute('data-motion-state', 'armed');
    });
    await waitFor(() => {
      expect(element.style.opacity).toBe('0');
    });

    expect(element.style.transform).toContain('24px');
    expect(element.style.transform).toContain('0.98');
    expect(element).toHaveAttribute('data-motion', 'true');
    expect(element).toHaveAttribute('data-motion-section', 'skills');
    expect(element).toHaveAttribute('data-motion-recipe', 'section');
  });

  it('reveals to opacity 1 and the normal geometry on the first intersection', async () => {
    const { container } = renderBoundary();
    const element = boundaryElement(container);

    await waitFor(() => {
      expect(element).toHaveAttribute('data-motion-state', 'armed');
    });

    act(() => {
      triggerIntersection(true);
    });

    await waitFor(() => {
      expect(element).toHaveAttribute('data-motion-state', 'visible');
    });
    await waitFor(() => {
      expect(element.style.opacity).toBe('1');
    });

    expect(element.style.transform === 'none' || element.style.transform.includes('0')).toBe(true);
  });

  it('releases the observation after the first reveal', async () => {
    renderBoundary();

    act(() => {
      triggerIntersection(true);
    });

    await waitFor(() => {
      const observed = intersectionObservers().reduce(
        (total, observer) => total + observer.observedTargets,
        0,
      );

      expect(observed).toBe(0);
    });
  });

  it('changes no layout geometry and adds no layout properties', () => {
    const { container } = renderBoundary();
    const element = boundaryElement(container);

    expect(element.tagName).toBe('DIV');
    expect(element.querySelector('p')?.textContent).toBe('Section body');

    for (const property of [
      'margin',
      'padding',
      'width',
      'height',
      'min-height',
      'max-height',
      'position',
      'top',
      'left',
      'display',
    ]) {
      expect(styleValue(element, property), `unexpected ${property}`).toBe('');
    }
  });
});

describe('RevealBoundary once-only behavior', () => {
  it('does not replay when the section leaves and re-enters', async () => {
    const { container } = renderBoundary();
    const element = boundaryElement(container);

    await waitFor(() => {
      expect(element).toHaveAttribute('data-motion-state', 'armed');
    });

    act(() => {
      triggerIntersection(true);
    });
    await waitFor(() => {
      expect(element).toHaveAttribute('data-motion-state', 'visible');
    });

    act(() => {
      triggerIntersection(false);
      triggerIntersection(true);
    });

    expect(element).toHaveAttribute('data-motion-state', 'visible');
    await waitFor(() => {
      expect(element.style.opacity).toBe('1');
    });
  });

  it('does not create duplicate observers or replays under StrictMode', async () => {
    const observersBefore = intersectionObservers().length;
    const { container } = renderBoundary('about', { strict: true });
    const element = boundaryElement(container);

    await waitFor(() => {
      expect(element).toHaveAttribute('data-motion-state', 'armed');
    });

    act(() => {
      triggerIntersection(true);
    });
    await waitFor(() => {
      expect(element).toHaveAttribute('data-motion-state', 'visible');
    });

    expect(intersectionObservers().length - observersBefore).toBeLessThanOrEqual(1);
    expect(element).toHaveAttribute('data-motion-section', 'about');
  });

  it('does not re-arm after a plain rerender', async () => {
    const { container, rerender } = renderBoundary();
    const element = boundaryElement(container);

    await waitFor(() => {
      expect(element).toHaveAttribute('data-motion-state', 'armed');
    });

    act(() => {
      triggerIntersection(true);
    });
    await waitFor(() => {
      expect(element).toHaveAttribute('data-motion-state', 'visible');
    });

    rerender(
      <SectionMotionProvider>
        <RevealBoundary sectionKey="skills" recipe="section">
          <p>Updated body</p>
        </RevealBoundary>
      </SectionMotionProvider>,
    );

    expect(element).toHaveAttribute('data-motion-state', 'visible');
  });
});

describe('RevealBoundary reduced motion', () => {
  it('never arms and renders content immediately visible', async () => {
    installMatchMedia({ [reducedMotionQuery]: true });
    const { container } = renderBoundary();
    const element = boundaryElement(container);

    await waitFor(() => {
      expect(element).toHaveAttribute('data-motion-state', 'visible');
    });

    expect(element.style.opacity).toBe('1');
  });

  it('completes a pending reveal immediately when the preference changes', async () => {
    const { container } = renderBoundary();
    const element = boundaryElement(container);

    await waitFor(() => {
      expect(element).toHaveAttribute('data-motion-state', 'armed');
    });

    act(() => {
      setMediaQueryMatches(reducedMotionQuery, true);
    });

    await waitFor(() => {
      expect(element).toHaveAttribute('data-motion-state', 'visible');
    });
    await waitFor(() => {
      expect(element.style.opacity).toBe('1');
    });
  });
});

describe('RevealBoundary navigation destinations', () => {
  it('never arms the active hash destination', async () => {
    window.history.replaceState(null, '', '/#skills');
    const { container } = renderBoundary('skills');
    const element = boundaryElement(container);

    await waitFor(() => {
      expect(element).toHaveAttribute('data-motion-state', 'visible');
    });

    expect(element.style.opacity === '' || element.style.opacity === '1').toBe(true);
    expect(element.style.transform === '' || element.style.transform === 'none').toBe(true);
  });

  it('still arms non-destination sections on a hash load', async () => {
    window.history.replaceState(null, '', '/#about');
    const { container } = renderBoundary('skills');
    const element = boundaryElement(container);

    await waitFor(() => {
      expect(element).toHaveAttribute('data-motion-state', 'armed');
    });
  });

  it('makes an in-page hash destination visible without waiting for an intersection', async () => {
    const { container } = renderBoundary('skills');
    const element = boundaryElement(container);

    await waitFor(() => {
      expect(element).toHaveAttribute('data-motion-state', 'armed');
    });

    act(() => {
      window.history.replaceState(null, '', '/#skills');
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });

    await waitFor(() => {
      expect(element).toHaveAttribute('data-motion-state', 'visible');
    });
  });

  it('makes content visible on popstate', async () => {
    const { container } = renderBoundary();
    const element = boundaryElement(container);

    await waitFor(() => {
      expect(element).toHaveAttribute('data-motion-state', 'armed');
    });

    act(() => {
      window.history.replaceState(null, '', '/#skills');
      window.dispatchEvent(new PopStateEvent('popstate'));
    });

    await waitFor(() => {
      expect(element).toHaveAttribute('data-motion-state', 'visible');
    });
  });

  it('never changes the URL hash by itself', async () => {
    renderBoundary('skills');

    act(() => {
      triggerIntersection(true);
    });

    await waitFor(() => {
      expect(window.location.hash).toBe('');
    });
  });
});

describe('RevealBoundary accessibility surface', () => {
  it('keeps armed content in the accessibility tree without adding semantics', async () => {
    const { container } = renderBoundary();
    const element = boundaryElement(container);

    await waitFor(() => {
      expect(element).toHaveAttribute('data-motion-state', 'armed');
    });

    expect(element).not.toHaveAttribute('role');
    expect(element).not.toHaveAttribute('tabindex');
    expect(element).not.toHaveAttribute('aria-hidden');
    expect(element.querySelector('p')?.textContent).toBe('Section body');
  });
});

describe('RevealBoundary stagger recipe', () => {
  it('keeps the 015 entrance on the single outer boundary', async () => {
    const { container } = renderStagger();
    const element = boundaryElement(container);

    await waitFor(() => {
      expect(element).toHaveAttribute('data-motion-state', 'armed');
    });
    await waitFor(() => {
      expect(element.style.opacity).toBe('0');
    });

    expect(element).toHaveAttribute('data-motion-recipe', 'stagger');
    expect(element.style.transform).toContain('24px');
    expect(element.style.transform).toContain('0.98');
    expect(container.querySelectorAll('[data-motion="true"]')).toHaveLength(1);
  });

  it('nests exactly one presentation-only variant container', async () => {
    const { container } = renderStagger();
    const element = boundaryElement(container);

    await waitFor(() => {
      expect(element).toHaveAttribute('data-motion-state', 'armed');
    });

    const nested = Array.from(element.children).filter(
      (child): child is HTMLElement => child instanceof HTMLElement,
    );

    expect(nested).toHaveLength(1);

    const wrapper = nested[0];

    expect(wrapper?.tagName).toBe('DIV');
    expect(wrapper).not.toHaveAttribute('data-motion');
    expect(wrapper).not.toHaveAttribute('data-motion-state');
    expect(wrapper).not.toHaveAttribute('role');
    expect(wrapper).not.toHaveAttribute('tabindex');

    for (const property of [
      'margin',
      'padding',
      'width',
      'height',
      'min-height',
      'position',
      'top',
      'left',
      'display',
    ]) {
      expect(wrapper?.style.getPropertyValue(property), `unexpected ${property}`).toBe('');
    }

    expect(wrapper?.querySelectorAll('[data-motion-item="true"]')).toHaveLength(2);
  });

  it('uses one observer for the boundary and none per item', () => {
    renderStagger();

    const observed = intersectionObservers().reduce(
      (total, observer) => total + observer.observedTargets,
      0,
    );

    expect(observed).toBe(1);
  });

  it('reveals the items once with the boundary state', async () => {
    const { container } = renderStagger();
    const element = boundaryElement(container);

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

  it('adds no nested variant container for non-stagger recipes', () => {
    const { container } = renderBoundary();

    expect(boundaryElement(container).querySelector(':scope > div')).toBeNull();
  });
});

describe('RevealBoundary tall-section threshold', () => {
  it('observes a section taller than the viewport at a reachable ratio', async () => {
    const sectionHeight = 5000;
    const rect = new DOMRect(0, 4000, 390, sectionHeight);
    const spy = vi.spyOn(Element.prototype, 'getBoundingClientRect').mockReturnValue(rect);

    try {
      const { container } = renderBoundary();
      const element = boundaryElement(container);

      await waitFor(() => {
        expect(element).toHaveAttribute('data-motion-state', 'armed');
      });

      const expected = revealAmount(sectionHeight, window.innerHeight);

      expect(expected).toBeLessThan(MOTION_REVEAL_THRESHOLD);

      await waitFor(() => {
        const thresholds = intersectionObservers().flatMap((observer) => observer.thresholds);

        expect(thresholds).toContain(expected);
      });

      act(() => {
        triggerIntersection(true);
      });

      await waitFor(() => {
        expect(element).toHaveAttribute('data-motion-state', 'visible');
      });
    } finally {
      spy.mockRestore();
    }
  });
});
