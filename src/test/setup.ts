import '@testing-library/jest-dom/vitest';

import { cleanup } from '@testing-library/react';
import { afterEach, beforeEach, expect, vi, type MockInstance } from 'vitest';

import { installDialogShim } from './dialog';

installDialogShim();

/**
 * jsdom has no `IntersectionObserver`. Motion's `useInView` constructs one in an effect, so a
 * no-op default keeps unrelated page tests safe. Behavior tests install the controllable double
 * from `./intersectionObserver` before rendering.
 */
class NoopIntersectionObserver implements IntersectionObserver {
  readonly root: Element | Document | null = null;

  readonly rootMargin = '0px';

  readonly thresholds: readonly number[] = [0];

  observe(): void {
    // No-op.
  }

  unobserve(): void {
    // No-op.
  }

  disconnect(): void {
    // No-op.
  }

  takeRecords(): IntersectionObserverEntry[] {
    return [];
  }
}

if (typeof globalThis.IntersectionObserver === 'undefined') {
  Object.defineProperty(globalThis, 'IntersectionObserver', {
    configurable: true,
    writable: true,
    value: NoopIntersectionObserver,
  });
}

const unhandledRejections: unknown[] = [];

const recordUnhandledRejection = (reason: unknown): void => {
  unhandledRejections.push(reason);
};

process.on('unhandledRejection', recordUnhandledRejection);

let warnSpy: MockInstance;
let errorSpy: MockInstance;

beforeEach(() => {
  warnSpy = vi.spyOn(console, 'warn');
  errorSpy = vi.spyOn(console, 'error');
});

afterEach(() => {
  cleanup();

  const warnings = warnSpy.mock.calls.map((call) => call.map(String).join(' '));
  const errors = errorSpy.mock.calls.map((call) => call.map(String).join(' '));

  warnSpy.mockRestore();
  errorSpy.mockRestore();

  expect(warnings, `Unexpected console.warn calls: ${warnings.join(' | ')}`).toHaveLength(0);
  expect(errors, `Unexpected console.error calls: ${errors.join(' | ')}`).toHaveLength(0);
  expect(
    unhandledRejections.splice(0),
    'Unhandled promise rejection detected during the test run',
  ).toHaveLength(0);
});
