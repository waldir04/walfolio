import { act, render, waitFor } from '@testing-library/react';
import { StrictMode } from 'react';
import { afterAll, beforeEach, describe, expect, it } from 'vitest';

import {
  installIntersectionObserver,
  intersectionObservers,
  restoreIntersectionObserver,
  triggerIntersection,
} from '@/test/intersectionObserver';

import type { RevealSectionId } from '../model/revealTypes';

import { RevealBoundary } from './RevealBoundary';
import { RevealSystem } from './RevealSystem';

type MediaListener = (event: MediaQueryListEvent) => void;

let reduced = false;
let mediaListeners: MediaListener[] = [];
const originalMatchMedia = window.matchMedia?.bind(window);

const installMatchMedia = (initial: boolean): void => {
  reduced = initial;
  mediaListeners = [];

  Object.defineProperty(window, 'matchMedia', {
    configurable: true,
    writable: true,
    value: (query: string): MediaQueryList =>
      ({
        matches: query === '(prefers-reduced-motion: reduce)' ? reduced : false,
        media: query,
        onchange: null,
        addEventListener: (_type: string, listener: MediaListener) => {
          mediaListeners.push(listener);
        },
        removeEventListener: (_type: string, listener: MediaListener) => {
          mediaListeners = mediaListeners.filter((candidate) => candidate !== listener);
        },
        addListener: () => undefined,
        removeListener: () => undefined,
        dispatchEvent: () => false,
      }) as unknown as MediaQueryList,
  });
};

const emitReducedMotion = (value: boolean): void => {
  reduced = value;
  const event = { matches: value } as MediaQueryListEvent;

  for (const listener of [...mediaListeners]) {
    listener(event);
  }
};

const renderBoundary = (
  sectionId: RevealSectionId = 'skills',
  options: { readonly strict?: boolean } = {},
): ReturnType<typeof render> => {
  const tree = (
    <RevealSystem>
      <RevealBoundary sectionId={sectionId}>
        <p>Section body</p>
      </RevealBoundary>
    </RevealSystem>
  );

  return render(options.strict === true ? <StrictMode>{tree}</StrictMode> : tree);
};

const boundaryElement = (container: HTMLElement): HTMLElement => {
  const element = container.querySelector<HTMLElement>('[data-reveal]');

  if (element === null) {
    throw new Error('Expected a reveal boundary.');
  }

  return element;
};

const styleValue = (element: HTMLElement, property: string): string =>
  element.style.getPropertyValue(property);

installIntersectionObserver();

beforeEach(() => {
  window.history.replaceState(null, '', '/');
  installMatchMedia(false);
});

afterAll(() => {
  restoreIntersectionObserver();

  if (originalMatchMedia === undefined) {
    Reflect.deleteProperty(window, 'matchMedia');
    return;
  }

  Object.defineProperty(window, 'matchMedia', {
    configurable: true,
    writable: true,
    value: originalMatchMedia,
  });
});

describe('RevealBoundary initial arm and reveal', () => {
  it('arms below-fold content at opacity 0 and translateY(24px)', async () => {
    const { container } = renderBoundary();
    const element = boundaryElement(container);

    await waitFor(() => {
      expect(element).toHaveAttribute('data-reveal-state', 'armed');
    });
    await waitFor(() => {
      expect(element.style.opacity).toBe('0');
    });

    expect(element.style.transform).toContain('24px');
    expect(element).toHaveAttribute('data-reveal', 'true');
    expect(element).toHaveAttribute('data-reveal-section', 'skills');
  });

  it('reveals to opacity 1 and translateY(0) on the first intersection', async () => {
    const { container } = renderBoundary();
    const element = boundaryElement(container);

    await waitFor(() => {
      expect(element).toHaveAttribute('data-reveal-state', 'armed');
    });

    act(() => {
      triggerIntersection(true);
    });

    await waitFor(() => {
      expect(element).toHaveAttribute('data-reveal-state', 'visible');
    });
    await waitFor(() => {
      expect(element.style.opacity).toBe('1');
    });

    expect(element.style.transform === 'none' || element.style.transform.includes('0')).toBe(true);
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
      expect(element).toHaveAttribute('data-reveal-state', 'armed');
    });

    act(() => {
      triggerIntersection(true);
    });
    await waitFor(() => {
      expect(element).toHaveAttribute('data-reveal-state', 'visible');
    });

    act(() => {
      triggerIntersection(false);
      triggerIntersection(true);
    });

    expect(element).toHaveAttribute('data-reveal-state', 'visible');
    await waitFor(() => {
      expect(element.style.opacity).toBe('1');
    });
  });

  it('does not create duplicate animations or replays under StrictMode', async () => {
    const observersBefore = intersectionObservers().length;
    const { container } = renderBoundary('about', { strict: true });
    const element = boundaryElement(container);

    await waitFor(() => {
      expect(element).toHaveAttribute('data-reveal-state', 'armed');
    });

    act(() => {
      triggerIntersection(true);
    });
    await waitFor(() => {
      expect(element).toHaveAttribute('data-reveal-state', 'visible');
    });

    expect(intersectionObservers().length - observersBefore).toBeLessThanOrEqual(1);
    expect(element).toHaveAttribute('data-reveal-section', 'about');
  });
});

describe('RevealBoundary reduced motion', () => {
  it('never arms and renders content immediately visible', async () => {
    installMatchMedia(true);
    const { container } = renderBoundary();
    const element = boundaryElement(container);

    await waitFor(() => {
      expect(element).toHaveAttribute('data-reveal-state', 'visible');
    });

    expect(element.tagName).toBe('DIV');
    expect(element.style.opacity).toBe('1');
  });

  it('completes a pending reveal immediately when the preference changes', async () => {
    const { container } = renderBoundary();
    const element = boundaryElement(container);

    await waitFor(() => {
      expect(element).toHaveAttribute('data-reveal-state', 'armed');
    });

    act(() => {
      emitReducedMotion(true);
    });

    await waitFor(() => {
      expect(element).toHaveAttribute('data-reveal-state', 'visible');
    });
    await waitFor(() => {
      expect(element.style.opacity).toBe('1');
    });
    expect(element.tagName).toBe('DIV');
  });
});

describe('RevealBoundary hash destinations', () => {
  it('never arms the active hash destination', async () => {
    window.history.replaceState(null, '', '/#skills');
    const { container } = renderBoundary('skills');
    const element = boundaryElement(container);

    await waitFor(() => {
      expect(element).toHaveAttribute('data-reveal-state', 'visible');
    });

    expect(element.style.opacity === '' || element.style.opacity === '1').toBe(true);
    expect(element.style.transform === '' || element.style.transform === 'none').toBe(true);
  });

  it('still arms non-destination sections on a hash load', async () => {
    window.history.replaceState(null, '', '/#about');
    const { container } = renderBoundary('skills');
    const element = boundaryElement(container);

    await waitFor(() => {
      expect(element).toHaveAttribute('data-reveal-state', 'armed');
    });
  });

  it('makes an in-page hash destination visible without waiting for an intersection', async () => {
    const { container } = renderBoundary('skills');
    const element = boundaryElement(container);

    await waitFor(() => {
      expect(element).toHaveAttribute('data-reveal-state', 'armed');
    });

    act(() => {
      window.history.replaceState(null, '', '/#skills');
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });

    await waitFor(() => {
      expect(element).toHaveAttribute('data-reveal-state', 'visible');
    });
    await waitFor(() => {
      expect(element.style.opacity).toBe('1');
    });
  });
});
