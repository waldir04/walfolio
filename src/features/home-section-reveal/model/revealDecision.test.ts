import { describe, expect, it } from 'vitest';

import { decideReveal } from './revealDecision';
import type { RevealDecisionInput, RevealGeometry } from './revealTypes';

const geometry = (overrides: Partial<RevealGeometry> = {}): RevealGeometry => ({
  top: 1200,
  height: 600,
  targetTop: 0,
  viewportHeight: 768,
  ...overrides,
});

const input = (overrides: Partial<RevealDecisionInput> = {}): RevealDecisionInput => ({
  sectionId: 'skills',
  hash: '',
  prefersReducedMotion: false,
  geometry: geometry(),
  ...overrides,
});

describe('decideReveal', () => {
  it('never arms under reduced motion', () => {
    expect(decideReveal(input({ prefersReducedMotion: true }))).toBe('idle');
  });

  it('never arms the active hash destination', () => {
    expect(decideReveal(input({ hash: '#skills' }))).toBe('idle');
    expect(decideReveal(input({ hash: '#about' }))).toBe('armed');
  });

  it('keeps a below-fold section armed on a normal load', () => {
    expect(decideReveal(input())).toBe('armed');
  });

  it('never arms a section already inside the initial viewport', () => {
    expect(decideReveal(input({ geometry: geometry({ top: 100, height: 600 }) }))).toBe('idle');
  });

  it('never arms a section that straddles the top edge of the viewport', () => {
    expect(decideReveal(input({ geometry: geometry({ top: -200, height: 400 }) }))).toBe('idle');
  });

  it('arms a section that starts exactly below the viewport', () => {
    expect(decideReveal(input({ geometry: geometry({ top: 768, height: 600 }) }))).toBe('armed');
  });

  it('keeps the destination and its neighbours visible after a destination scroll', () => {
    // The destination is 2000 px down the document; after scrolling, a section at 2200 px sits
    // 200 px below the viewport top and must be visible immediately.
    expect(
      decideReveal(
        input({
          hash: '#experience',
          sectionId: 'ecosystem',
          geometry: geometry({ top: 2200, height: 600, targetTop: 2000 }),
        }),
      ),
    ).toBe('idle');
  });

  it('arms sections above the post-destination viewport window', () => {
    expect(
      decideReveal(
        input({
          hash: '#experience',
          sectionId: 'skills',
          geometry: geometry({ top: 400, height: 600, targetTop: 2000 }),
        }),
      ),
    ).toBe('armed');
  });

  it('arms sections below the post-destination viewport window', () => {
    expect(
      decideReveal(
        input({
          hash: '#experience',
          sectionId: 'contact',
          geometry: geometry({ top: 5000, height: 600, targetTop: 2000 }),
        }),
      ),
    ).toBe('armed');
  });
});
