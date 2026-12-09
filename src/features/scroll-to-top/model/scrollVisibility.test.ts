import { fireEvent, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import {
  createScrollVisibilityStore,
  useScrollVisibility,
  type ScrollVisibilityStore,
} from './scrollVisibility';

const setViewport = (offset: number, height: number): void => {
  Object.defineProperty(window, 'scrollY', { configurable: true, value: offset });
  Object.defineProperty(window, 'innerHeight', { configurable: true, value: height });
};

const subscribe = (store: ScrollVisibilityStore): (() => void) => store.subscribe(() => {});

beforeEach(() => {
  setViewport(0, 600);
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('scroll visibility threshold', () => {
  it('is hidden one pixel below one viewport and visible at exactly one viewport', () => {
    setViewport(599, 600);
    const { result } = renderHook(() => useScrollVisibility());
    expect(result.current).toBe('hidden');

    setViewport(600, 600);
    const boundary = renderHook(() => useScrollVisibility());
    expect(boundary.result.current).toBe('visible');
  });

  it('updates in both directions when scroll events cross the threshold', () => {
    setViewport(0, 600);
    const { result } = renderHook(() => useScrollVisibility());
    expect(result.current).toBe('hidden');

    setViewport(700, 600);
    fireEvent.scroll(window);
    expect(result.current).toBe('visible');

    setViewport(320, 600);
    fireEvent.scroll(window);
    expect(result.current).toBe('hidden');
  });

  it('falls back to window.pageYOffset when window.scrollY is unavailable', () => {
    Object.defineProperty(window, 'scrollY', { configurable: true, value: undefined });
    Object.defineProperty(window, 'pageYOffset', { configurable: true, value: 600 });
    Object.defineProperty(window, 'innerHeight', { configurable: true, value: 600 });

    const { result } = renderHook(() => useScrollVisibility());
    expect(result.current).toBe('visible');
  });

  it('never becomes visible on a document that cannot scroll one viewport', () => {
    setViewport(240, 600);
    const { result } = renderHook(() => useScrollVisibility());

    fireEvent.scroll(window);
    fireEvent.resize(window);

    expect(result.current).toBe('hidden');
  });

  it('resolves a direct load below the threshold before the first scroll event', () => {
    setViewport(900, 600);
    const { result } = renderHook(() => useScrollVisibility());

    expect(result.current).toBe('visible');
  });

  it('returns hidden as the server snapshot without exposing the client position', () => {
    setViewport(900, 600);
    const store = createScrollVisibilityStore();

    expect(store.getServerSnapshot()).toBe('hidden');
  });
});

describe('scroll visibility subscriptions', () => {
  it('re-reads the viewport height on resize and orientation change', () => {
    setViewport(600, 600);
    const { result } = renderHook(() => useScrollVisibility());
    expect(result.current).toBe('visible');

    Object.defineProperty(window, 'innerHeight', { configurable: true, value: 800 });
    fireEvent.resize(window);
    expect(result.current).toBe('hidden');

    Object.defineProperty(window, 'innerHeight', { configurable: true, value: 400 });
    fireEvent(window, new Event('orientationchange'));
    expect(result.current).toBe('visible');
  });

  it('does not notify subscribers when the derived result is unchanged', () => {
    const store = createScrollVisibilityStore();
    const listener = vi.fn();
    const unsubscribe = store.subscribe(listener);

    setViewport(200, 600);
    fireEvent.scroll(window);
    expect(listener).not.toHaveBeenCalled();

    setViewport(600, 600);
    fireEvent.scroll(window);
    expect(listener).toHaveBeenCalledTimes(1);

    unsubscribe();
  });

  it('re-derives from pageshow including bfcache restoration without a scroll event', () => {
    setViewport(0, 600);
    const { result } = renderHook(() => useScrollVisibility());
    expect(result.current).toBe('hidden');

    setViewport(900, 600);
    fireEvent(window, new Event('pageshow'));
    expect(result.current).toBe('visible');

    setViewport(100, 600);
    const restored = new Event('pageshow');
    Object.defineProperty(restored, 'persisted', { value: true });
    fireEvent(window, restored);
    expect(result.current).toBe('hidden');
  });

  it('re-derives from popstate at the destination history position', () => {
    setViewport(0, 600);
    const { result } = renderHook(() => useScrollVisibility());

    setViewport(800, 600);
    fireEvent.popState(window);
    expect(result.current).toBe('visible');

    setViewport(80, 600);
    fireEvent.popState(window);
    expect(result.current).toBe('hidden');
  });

  it('keeps separate stores isolated for each mount', () => {
    const first = renderHook(() => useScrollVisibility());
    const second = renderHook(() => useScrollVisibility());

    setViewport(700, 600);
    fireEvent.scroll(window);
    expect(first.result.current).toBe('visible');
    expect(second.result.current).toBe('visible');

    second.unmount();
    setViewport(100, 600);
    fireEvent.scroll(window);
    expect(first.result.current).toBe('hidden');
  });

  it('removes every listener when the store is unsubscribed', () => {
    const addSpy = vi.spyOn(window, 'addEventListener');
    const removeSpy = vi.spyOn(window, 'removeEventListener');
    const store = createScrollVisibilityStore();
    const unsubscribe = subscribe(store);

    expect(addSpy.mock.calls.map(([type]) => type)).toEqual(
      expect.arrayContaining(['scroll', 'resize', 'orientationchange', 'pageshow', 'popstate']),
    );

    unsubscribe();

    expect(removeSpy.mock.calls.map(([type]) => type)).toEqual(
      expect.arrayContaining(['scroll', 'resize', 'orientationchange', 'pageshow', 'popstate']),
    );
  });
});
