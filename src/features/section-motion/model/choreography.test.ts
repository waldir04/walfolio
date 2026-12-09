import { describe, expect, it } from 'vitest';

import { groupDelay, groupDelaySeconds, groupIndex } from './choreography';
import {
  MOTION_STAGGER_MAX_ITEMS,
  MOTION_STAGGER_MAX_SPREAD_MS,
  MOTION_STAGGER_STEP_MS,
} from './motionConstants';

describe('choreography', () => {
  it('uses a 50 ms step for the four staggered items', () => {
    expect(MOTION_STAGGER_STEP_MS).toBe(50);
    expect(MOTION_STAGGER_MAX_ITEMS).toBe(4);
    expect([0, 1, 2, 3].map(groupDelay)).toEqual([0, 50, 100, 150]);
  });

  it('clamps every extra item to the final batch', () => {
    expect(groupDelay(4)).toBe(150);
    expect(groupDelay(5)).toBe(150);
    expect(groupDelay(50)).toBe(150);
    expect(groupIndex(99)).toBe(MOTION_STAGGER_MAX_ITEMS - 1);
  });

  it('clamps negative and fractional indices safely', () => {
    expect(groupDelay(-4)).toBe(0);
    expect(groupDelay(-0.5)).toBe(0);
    expect(groupDelay(1.9)).toBe(50);
  });

  it('never exceeds the 200 ms spread', () => {
    for (let index = 0; index < 20; index += 1) {
      expect(groupDelay(index)).toBeLessThanOrEqual(MOTION_STAGGER_MAX_SPREAD_MS);
    }
  });

  it('exposes the delay in seconds for Motion transitions', () => {
    expect(groupDelaySeconds(2)).toBe(0.1);
  });
});
