/**
 * Controllable `IntersectionObserver` double for Vitest/jsdom.
 *
 * jsdom does not implement `IntersectionObserver`. Tests install the double, trigger an
 * intersection explicitly, and restore the previous global afterwards so no state leaks between
 * test files.
 */

type ObserverCallback = IntersectionObserverCallback;

const globalWithObserver = globalThis as {
  IntersectionObserver?: typeof IntersectionObserver;
};

const buildEntry = (target: Element, isIntersecting: boolean): IntersectionObserverEntry => {
  const rect = target.getBoundingClientRect();

  return {
    boundingClientRect: rect,
    intersectionRatio: isIntersecting ? 1 : 0,
    intersectionRect: isIntersecting ? rect : new DOMRectReadOnly(),
    isIntersecting,
    rootBounds: null,
    target,
    time: 0,
  };
};

/** Minimal observer that records observed targets and reports visibility on demand. */
export class TestIntersectionObserver implements IntersectionObserver {
  readonly root: Element | Document | null = null;

  readonly rootMargin: string;

  readonly thresholds: readonly number[];

  private readonly callback: ObserverCallback;

  private readonly targets = new Set<Element>();

  private disconnected = false;

  constructor(callback: ObserverCallback, options?: IntersectionObserverInit) {
    this.callback = callback;
    this.rootMargin = options?.rootMargin ?? '0px';
    const threshold = options?.threshold ?? 0;
    this.thresholds = Array.isArray(threshold) ? threshold : [threshold];
    instances.push(this);
  }

  get isDisconnected(): boolean {
    return this.disconnected;
  }

  get observedTargets(): number {
    return this.targets.size;
  }

  observe(target: Element): void {
    this.targets.add(target);
  }

  unobserve(target: Element): void {
    this.targets.delete(target);
  }

  disconnect(): void {
    this.targets.clear();
    this.disconnected = true;
  }

  takeRecords(): IntersectionObserverEntry[] {
    return [];
  }

  emit(isIntersecting: boolean): void {
    if (this.disconnected) {
      return;
    }

    const entries = [...this.targets].map((target) => buildEntry(target, isIntersecting));
    this.callback(entries, this);
  }
}

let instances: TestIntersectionObserver[] = [];
let original: typeof IntersectionObserver | undefined;
let hadOriginal = false;
let installed = false;

/** Installs the controllable observer and starts a fresh instance list. */
export const installIntersectionObserver = (): void => {
  if (!installed) {
    original = globalWithObserver.IntersectionObserver;
    hadOriginal = Object.hasOwn(globalThis, 'IntersectionObserver');
    installed = true;
  }

  instances = [];
  globalWithObserver.IntersectionObserver = TestIntersectionObserver;
};

/** Reports the given intersection state to every installed observer. */
export const triggerIntersection = (isIntersecting = true): void => {
  for (const observer of instances) {
    observer.emit(isIntersecting);
  }
};

/** Restores the global that existed before installation. */
export const restoreIntersectionObserver = (): void => {
  if (!installed) {
    return;
  }

  if (hadOriginal && original !== undefined) {
    globalWithObserver.IntersectionObserver = original;
  } else {
    delete globalWithObserver.IntersectionObserver;
  }

  instances = [];
  installed = false;
};

/** Observers created since installation, for assertions on cleanup and options. */
export const intersectionObservers = (): readonly TestIntersectionObserver[] => instances;
