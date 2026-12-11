import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { scrollToTop } from './scrollToTop';

const scrollToSpy = vi.fn();

const mediaQueryList = (matches: boolean, media: string): MediaQueryList => ({
  matches,
  media,
  onchange: null,
  addListener: vi.fn(),
  removeListener: vi.fn(),
  addEventListener: vi.fn(),
  removeEventListener: vi.fn(),
  dispatchEvent: vi.fn(),
});

const sources = import.meta.glob<string>('./scrollToTop.ts', {
  query: '?raw',
  import: 'default',
  eager: true,
});

beforeEach(() => {
  scrollToSpy.mockReset();
  Object.defineProperty(window, 'scrollTo', { configurable: true, value: scrollToSpy });
});

afterEach(() => {
  Reflect.deleteProperty(window, 'matchMedia');
});

describe('scrollToTop', () => {
  it('scrolls smoothly by default and when matchMedia is unavailable', () => {
    scrollToTop();

    expect(scrollToSpy).toHaveBeenCalledTimes(1);
    expect(scrollToSpy).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' });
  });

  it('jumps immediately when the visitor prefers reduced motion', () => {
    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      value: vi.fn((query: string) => mediaQueryList(true, query)),
    });

    scrollToTop();

    expect(scrollToSpy).toHaveBeenCalledWith({ top: 0, behavior: 'auto' });
  });

  it('re-evaluates the motion preference at activation time', () => {
    let reduced = false;

    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      value: vi.fn((query: string) => mediaQueryList(reduced, query)),
    });

    scrollToTop();
    reduced = true;
    scrollToTop();

    expect(scrollToSpy).toHaveBeenNthCalledWith(1, { top: 0, behavior: 'smooth' });
    expect(scrollToSpy).toHaveBeenNthCalledWith(2, { top: 0, behavior: 'auto' });
  });

  it('falls back to the two-argument form when options are unsupported', () => {
    const fallback = vi.fn((first: ScrollToOptions | number): void => {
      if (typeof first !== 'number') {
        throw new TypeError('option object unsupported');
      }
    });
    Object.defineProperty(window, 'scrollTo', { configurable: true, value: fallback });

    expect(() => scrollToTop()).not.toThrow();

    expect(fallback).toHaveBeenNthCalledWith(1, { top: 0, behavior: 'smooth' });
    expect(fallback).toHaveBeenNthCalledWith(2, 0, 0);
  });

  it('uses no scrolling library or timer', () => {
    const source = Object.values(sources)[0] ?? '';

    expect(source).not.toMatch(/setTimeout|setInterval|requestAnimationFrame|scroll-into-view/i);
    expect(source).not.toMatch(/from ['"][^'"]*(?:scroll|animation)/i);
  });
});
