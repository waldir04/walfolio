import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { usePrefersReducedMotion } from './usePrefersReducedMotion';

type Listener = (event: MediaQueryListEvent) => void;

let reduced = false;
let listeners: Listener[] = [];
let originalMatchMedia: typeof window.matchMedia | undefined;

beforeEach(() => {
  originalMatchMedia = window.matchMedia?.bind(window);
  reduced = false;
  listeners = [];

  Object.defineProperty(window, 'matchMedia', {
    configurable: true,
    writable: true,
    value: (query: string): MediaQueryList =>
      ({
        matches: query === '(prefers-reduced-motion: reduce)' ? reduced : false,
        media: query,
        onchange: null,
        addEventListener: (_type: string, listener: Listener) => {
          listeners.push(listener);
        },
        removeEventListener: (_type: string, listener: Listener) => {
          listeners = listeners.filter((candidate) => candidate !== listener);
        },
        addListener: () => undefined,
        removeListener: () => undefined,
        dispatchEvent: () => false,
      }) as unknown as MediaQueryList,
  });
});

afterEach(() => {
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

const setReduced = (value: boolean): void => {
  reduced = value;
  const event = { matches: value } as MediaQueryListEvent;

  for (const listener of [...listeners]) {
    listener(event);
  }
};

describe('usePrefersReducedMotion', () => {
  it('reads the initial preference from matchMedia', () => {
    reduced = true;

    const { result } = renderHook(() => usePrefersReducedMotion());

    expect(result.current).toBe(true);
  });

  it('defaults to false when matchMedia reports no preference', () => {
    const { result } = renderHook(() => usePrefersReducedMotion());

    expect(result.current).toBe(false);
  });

  it('reacts to preference changes after mount', () => {
    const { result } = renderHook(() => usePrefersReducedMotion());

    expect(result.current).toBe(false);

    act(() => setReduced(true));

    expect(result.current).toBe(true);

    act(() => setReduced(false));

    expect(result.current).toBe(false);
  });

  it('unsubscribes from the change event on unmount', () => {
    const { unmount } = renderHook(() => usePrefersReducedMotion());

    expect(listeners).toHaveLength(1);

    unmount();

    expect(listeners).toHaveLength(0);
  });

  it('falls back to false when matchMedia is unavailable', () => {
    Reflect.deleteProperty(window, 'matchMedia');

    const { result } = renderHook(() => usePrefersReducedMotion());

    expect(result.current).toBe(false);
  });
});
