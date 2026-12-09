import { useState, useSyncExternalStore } from 'react';

/** The control is visible once the document has scrolled at least one full viewport. */
export type ScrollVisibility = 'hidden' | 'visible';

export type ScrollVisibilityStore = {
  readonly subscribe: (listener: () => void) => () => void;
  readonly getSnapshot: () => ScrollVisibility;
  readonly getServerSnapshot: () => ScrollVisibility;
};

const hasWindow = (): boolean => typeof window !== 'undefined';

const readVisibility = (): ScrollVisibility => {
  if (!hasWindow()) {
    return 'hidden';
  }

  const offset = window.scrollY ?? window.pageYOffset;
  return offset >= window.innerHeight ? 'visible' : 'hidden';
};

/**
 * Per-mount external store for the one-viewport visibility threshold. It reads only the current
 * vertical offset and viewport height, notifies React only when the derived result changes, and
 * removes every listener when the last subscriber unsubscribes. The server snapshot is always
 * hidden and never touches `window`.
 */
export const createScrollVisibilityStore = (): ScrollVisibilityStore => {
  const listeners = new Set<() => void>();
  let previous = readVisibility();
  let listening = false;

  const handleChange = (): void => {
    const next = readVisibility();

    if (next === previous) {
      return;
    }

    previous = next;

    for (const listener of Array.from(listeners)) {
      listener();
    }
  };

  const subscribe = (listener: () => void): (() => void) => {
    listeners.add(listener);

    if (!listening && hasWindow()) {
      listening = true;
      window.addEventListener('scroll', handleChange, { passive: true });
      window.addEventListener('resize', handleChange);
      window.addEventListener('orientationchange', handleChange);
      window.addEventListener('pageshow', handleChange);
      window.addEventListener('popstate', handleChange);
    }

    return () => {
      listeners.delete(listener);

      if (listening && listeners.size === 0) {
        listening = false;
        window.removeEventListener('scroll', handleChange);
        window.removeEventListener('resize', handleChange);
        window.removeEventListener('orientationchange', handleChange);
        window.removeEventListener('pageshow', handleChange);
        window.removeEventListener('popstate', handleChange);
      }
    };
  };

  const getSnapshot = (): ScrollVisibility => {
    previous = readVisibility();
    return previous;
  };

  const getServerSnapshot = (): ScrollVisibility => 'hidden';

  return { subscribe, getSnapshot, getServerSnapshot };
};

/** Reads the shared visibility threshold for the lifetime of the calling component instance. */
export const useScrollVisibility = (): ScrollVisibility => {
  const [store] = useState(createScrollVisibilityStore);

  return useSyncExternalStore(store.subscribe, store.getSnapshot, store.getServerSnapshot);
};
