import { describe, expect, it } from 'vitest';

import type { RevealDecisionInput, RevealGeometry } from './motionTypes';
import { decideReveal } from './revealDecision';

const geometry = (overrides: Partial<RevealGeometry> = {}): RevealGeometry => ({
  top: 1200,
  height: 600,
  targetTop: 0,
  viewportHeight: 768,
  ...overrides,
});

const input = (overrides: Partial<RevealDecisionInput> = {}): RevealDecisionInput => ({
  trigger: 'scroll',
  sectionKey: 'skills',
  hash: '',
  prefersReducedMotion: false,
  historyRestore: false,
  alreadyRevealed: false,
  geometry: geometry(),
  ...overrides,
});

describe('decideReveal', () => {
  it('never arms under reduced motion', () => {
    expect(decideReveal(input({ prefersReducedMotion: true }))).toBe('visible');
  });

  it('keeps an already-revealed section visible', () => {
    expect(decideReveal(input({ alreadyRevealed: true }))).toBe('visible');
  });

  it('never arms the active hash destination', () => {
    expect(decideReveal(input({ hash: '#skills' }))).toBe('visible');
    expect(decideReveal(input({ hash: '#about' }))).toBe('armed');
  });

  it('never arms a restored history visit', () => {
    expect(decideReveal(input({ historyRestore: true }))).toBe('visible');
  });

  it('arms the Hero on a mount trigger', () => {
    expect(decideReveal(input({ trigger: 'mount', sectionKey: 'top' }))).toBe('armed');
  });

  it('excludes every non-Hero mount trigger', () => {
    expect(decideReveal(input({ trigger: 'mount', sectionKey: 'skills' }))).toBe('excluded');
    expect(decideReveal(input({ trigger: 'mount', sectionKey: 'overview' }))).toBe('excluded');
  });

  it('applies reduced motion before the mount exception', () => {
    expect(
      decideReveal(input({ trigger: 'mount', sectionKey: 'top', prefersReducedMotion: true })),
    ).toBe('visible');
  });

  it('applies the destination hash before the mount exception', () => {
    expect(decideReveal(input({ trigger: 'mount', sectionKey: 'top', hash: '#top' }))).toBe(
      'visible',
    );
  });

  it('keeps a below-fold section armed on a normal load', () => {
    expect(decideReveal(input())).toBe('armed');
  });

  it('never arms a section already inside the initial viewport', () => {
    expect(decideReveal(input({ geometry: geometry({ top: 100, height: 600 }) }))).toBe('visible');
  });

  it('never arms a section that straddles the top edge of the viewport', () => {
    expect(decideReveal(input({ geometry: geometry({ top: -200, height: 400 }) }))).toBe('visible');
  });

  it('arms a section that starts exactly below the viewport', () => {
    expect(decideReveal(input({ geometry: geometry({ top: 768, height: 600 }) }))).toBe('armed');
  });

  it('arms below a zero-height viewport', () => {
    expect(
      decideReveal(input({ geometry: geometry({ top: 0, height: 600, viewportHeight: 0 }) })),
    ).toBe('armed');
  });

  it('keeps the destination and its neighbours visible after a destination scroll', () => {
    expect(
      decideReveal(
        input({
          hash: '#experience',
          sectionKey: 'ecosystem',
          geometry: geometry({ top: 2200, height: 600, targetTop: 2000 }),
        }),
      ),
    ).toBe('visible');
  });

  it('arms sections above the post-destination viewport window', () => {
    expect(
      decideReveal(
        input({
          sectionKey: 'skills',
          geometry: geometry({ top: 400, height: 600, targetTop: 2000 }),
        }),
      ),
    ).toBe('armed');
  });

  it('arms sections below the post-destination viewport window', () => {
    expect(
      decideReveal(
        input({
          sectionKey: 'contact',
          geometry: geometry({ top: 5000, height: 600, targetTop: 2000 }),
        }),
      ),
    ).toBe('armed');
  });
});
