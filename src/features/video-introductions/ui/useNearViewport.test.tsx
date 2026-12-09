import { act, render, screen } from '@testing-library/react';
import type { ReactElement } from 'react';
import { afterEach, describe, expect, it } from 'vitest';

import {
  installIntersectionObserver,
  intersectionObservers,
  restoreIntersectionObserver,
  triggerIntersection,
} from '@/test/intersectionObserver';

import { useNearViewport } from './useNearViewport';

const Harness = (): ReactElement => {
  const { ref, nearViewport } = useNearViewport();

  return (
    <div ref={ref} data-testid="frame">
      {String(nearViewport)}
    </div>
  );
};

afterEach(() => {
  restoreIntersectionObserver();
});

describe('useNearViewport', () => {
  it('starts false until the observer reports an intersection', () => {
    installIntersectionObserver();
    render(<Harness />);

    expect(screen.getByTestId('frame')).toHaveTextContent('false');

    act(() => {
      triggerIntersection(true);
    });

    expect(screen.getByTestId('frame')).toHaveTextContent('true');
  });

  it('observes with a 200px root margin', () => {
    installIntersectionObserver();
    render(<Harness />);

    expect(intersectionObservers()).toHaveLength(1);
    expect(intersectionObservers()[0]?.rootMargin).toBe('200px');
  });

  it('fails open when IntersectionObserver is unavailable', () => {
    const originalObserver = globalThis.IntersectionObserver;

    Reflect.deleteProperty(globalThis, 'IntersectionObserver');

    try {
      render(<Harness />);

      expect(screen.getByTestId('frame')).toHaveTextContent('true');
    } finally {
      Object.defineProperty(globalThis, 'IntersectionObserver', {
        configurable: true,
        writable: true,
        value: originalObserver,
      });
    }
  });

  it('disconnects the observer on unmount', () => {
    installIntersectionObserver();
    const { unmount } = render(<Harness />);

    const observer = intersectionObservers()[0];
    expect(observer?.isDisconnected).toBe(false);
    expect(observer?.observedTargets).toBe(1);

    unmount();

    expect(observer?.isDisconnected).toBe(true);
    expect(observer?.observedTargets).toBe(0);
  });
});
