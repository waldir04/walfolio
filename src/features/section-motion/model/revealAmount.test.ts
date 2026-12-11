import { describe, expect, it } from 'vitest';

import { MOTION_REVEAL_THRESHOLD } from './motionConstants';
import { revealAmount } from './revealAmount';

describe('revealAmount', () => {
  it('keeps the approved element ratio for a section that fits the viewport', () => {
    expect(revealAmount(600, 768)).toBe(MOTION_REVEAL_THRESHOLD);
  });

  it('keeps the approved element ratio at exactly one viewport of height', () => {
    expect(revealAmount(768, 768)).toBe(MOTION_REVEAL_THRESHOLD);
  });

  it('uses 20 % of the viewport for a section taller than the viewport', () => {
    expect(revealAmount(5000, 852)).toBeCloseTo((0.2 * 852) / 5000, 10);
  });

  it('keeps a tall section below the element ratio, so the observer can fire', () => {
    expect(revealAmount(5000, 852)).toBeLessThan(MOTION_REVEAL_THRESHOLD);
  });

  it('scales down monotonically as the section grows', () => {
    const first = revealAmount(2000, 800);
    const second = revealAmount(4000, 800);

    expect(second).toBeLessThan(first);
  });

  it('falls back to the approved ratio when geometry is unavailable', () => {
    expect(revealAmount(0, 852)).toBe(MOTION_REVEAL_THRESHOLD);
    expect(revealAmount(5000, 0)).toBe(MOTION_REVEAL_THRESHOLD);
    expect(revealAmount(Number.NaN, 852)).toBe(MOTION_REVEAL_THRESHOLD);
    expect(revealAmount(5000, Number.POSITIVE_INFINITY)).toBe(MOTION_REVEAL_THRESHOLD);
  });
});
