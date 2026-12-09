/**
 * Controllable `matchMedia` double for Vitest/jsdom.
 *
 * jsdom does not implement `matchMedia`. Tests install the double with an initial query map,
 * toggle a query's `matches` value, and every installed change listener receives the event. The
 * original global is restored afterwards so no state leaks between test files.
 */

type MediaListener = (event: MediaQueryListEvent) => void;

const listeners = new Map<string, Set<MediaListener>>();
const matchesByQuery = new Map<string, boolean>();

let original: typeof window.matchMedia | undefined;
let hadOriginal = false;
let installed = false;

const listenersFor = (query: string): Set<MediaListener> => {
  const existing = listeners.get(query);

  if (existing !== undefined) {
    return existing;
  }

  const created = new Set<MediaListener>();
  listeners.set(query, created);

  return created;
};

const buildMediaQueryList = (query: string): MediaQueryList => {
  const list = {
    get matches(): boolean {
      return matchesByQuery.get(query) ?? false;
    },
    media: query,
    onchange: null,
    addEventListener: (_type: string, listener: MediaListener): void => {
      listenersFor(query).add(listener);
    },
    removeEventListener: (_type: string, listener: MediaListener): void => {
      listenersFor(query).delete(listener);
    },
    addListener: (listener: MediaListener): void => {
      listenersFor(query).add(listener);
    },
    removeListener: (listener: MediaListener): void => {
      listenersFor(query).delete(listener);
    },
    dispatchEvent: (): boolean => true,
  };

  return list as unknown as MediaQueryList;
};

/** Installs the controllable double and applies the initial query matches. */
export const installMatchMedia = (initial: Record<string, boolean> = {}): void => {
  if (!installed) {
    original = window.matchMedia?.bind(window);
    hadOriginal = Object.hasOwn(window, 'matchMedia');
    installed = true;
  }

  listeners.clear();
  matchesByQuery.clear();

  for (const [query, value] of Object.entries(initial)) {
    matchesByQuery.set(query, value);
  }

  Object.defineProperty(window, 'matchMedia', {
    configurable: true,
    writable: true,
    value: (query: string): MediaQueryList => buildMediaQueryList(query),
  });
};

/** Sets a query's matches and notifies every listener for that query. */
export const setMediaQueryMatches = (query: string, value: boolean): void => {
  matchesByQuery.set(query, value);

  const event = { matches: value, media: query } as MediaQueryListEvent;

  for (const listener of [...listenersFor(query)]) {
    listener(event);
  }
};

/** Number of change listeners currently attached to a query. */
export const mediaQueryListenerCount = (query: string): number => listenersFor(query).size;

/** Restores the global that existed before installation. */
export const restoreMatchMedia = (): void => {
  if (!installed) {
    return;
  }

  if (hadOriginal && original !== undefined) {
    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      writable: true,
      value: original,
    });
  } else {
    Reflect.deleteProperty(window, 'matchMedia');
  }

  listeners.clear();
  matchesByQuery.clear();
  installed = false;
};
