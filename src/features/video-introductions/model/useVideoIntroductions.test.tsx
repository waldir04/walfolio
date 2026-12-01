import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { useVideoIntroductions } from './useVideoIntroductions';

const renderIntroductions = (initialLanguage: 'en' | 'es') =>
  renderHook(
    ({ language }: { readonly language: 'en' | 'es' }) =>
      useVideoIntroductions({ initialLanguage: language }),
    { initialProps: { language: initialLanguage } },
  );

describe('useVideoIntroductions', () => {
  it.each(['en', 'es'] as const)('initializes from the %s site locale', (locale) => {
    const { result } = renderIntroductions(locale);

    expect(result.current.language).toBe(locale);
    expect(result.current.playerKey).toBe(`${locale}-0`);
    expect(result.current.showError).toBe(false);
  });

  it('keeps a manual choice after the site locale rerenders', () => {
    const { result, rerender } = renderIntroductions('en');

    act(() => {
      result.current.selectLanguage('es');
    });

    rerender({ language: 'en' });

    expect(result.current.language).toBe('es');
  });

  it('treats reselecting the active language as a no-op', () => {
    const { result } = renderIntroductions('en');
    const playerKey = result.current.playerKey;

    act(() => {
      result.current.selectLanguage('en');
    });

    expect(result.current.language).toBe('en');
    expect(result.current.playerKey).toBe(playerKey);
  });

  it('changes the remount key when the language changes', () => {
    const { result } = renderIntroductions('en');

    act(() => {
      result.current.selectLanguage('es');
    });

    expect(result.current.language).toBe('es');
    expect(result.current.playerKey).toBe('es-0');
  });

  it('isolates a reported error to the affected version', () => {
    const { result } = renderIntroductions('en');

    act(() => {
      result.current.reportError('en');
    });

    expect(result.current.errors).toEqual({ en: true, es: false });
    expect(result.current.showError).toBe(true);

    act(() => {
      result.current.selectLanguage('es');
    });

    expect(result.current.showError).toBe(false);
  });

  it('clears only the retried version and increments the attempt', () => {
    const { result } = renderIntroductions('en');

    act(() => {
      result.current.reportError('en');
      result.current.reportError('es');
    });

    act(() => {
      result.current.retry('en');
    });

    expect(result.current.errors).toEqual({ en: false, es: true });
    expect(result.current.attempt).toBe(1);
    expect(result.current.playerKey).toBe('en-1');
  });
});
