import { describe, expect, it } from 'vitest';

import {
  MENU_COMPLETION_BUDGET_MS,
  buildMenuLayerVariants,
  menuEntranceDelayMs,
  menuExitDelayMs,
} from './menuMotion';

describe('menu entrance schedule', () => {
  it('delays the backdrop, panel, destinations, and contact action in order', () => {
    expect(menuEntranceDelayMs('backdrop')).toBe(0);
    expect(menuEntranceDelayMs('panel')).toBe(50);
    expect(menuEntranceDelayMs('destination', 0)).toBe(50);
    expect(menuEntranceDelayMs('destination', 1)).toBe(100);
    expect(menuEntranceDelayMs('destination', 2)).toBe(150);
    expect(menuEntranceDelayMs('destination', 3)).toBe(200);
    expect(menuEntranceDelayMs('contact')).toBe(250);
  });

  it('clamps every destination beyond the approved group count to the last group', () => {
    expect(menuEntranceDelayMs('destination', 3)).toBe(200);
    expect(menuEntranceDelayMs('destination', 4)).toBe(200);
    expect(menuEntranceDelayMs('destination', 9)).toBe(200);
  });
});

describe('menu exit schedule', () => {
  it('reverses the entrance order', () => {
    expect(menuExitDelayMs('contact')).toBe(0);
    expect(menuExitDelayMs('backdrop')).toBe(200);
    expect(menuExitDelayMs('panel')).toBe(50);

    const destinationExitDelays = [0, 1, 2, 3].map((index) =>
      menuExitDelayMs('destination', index),
    );

    expect(destinationExitDelays).toEqual([200, 150, 100, 50]);
    expect(destinationExitDelays).toEqual(
      [...destinationExitDelays].sort((left, right) => right - left),
    );
  });
});

describe('menu completion budget', () => {
  it('derives the 750 ms bound from the approved motion values', () => {
    expect(MENU_COMPLETION_BUDGET_MS).toBe(750);
  });

  it('covers the last entrance and exit layer', () => {
    const lastEntranceDelay = menuEntranceDelayMs('contact');
    const lastExitDelay = menuExitDelayMs('backdrop');

    expect(lastEntranceDelay + 500).toBeLessThanOrEqual(MENU_COMPLETION_BUDGET_MS);
    expect(lastExitDelay + 500).toBeLessThanOrEqual(MENU_COMPLETION_BUDGET_MS);
  });
});

describe('menu layer variants', () => {
  it('animates only opacity and transform values', () => {
    const variants = buildMenuLayerVariants('panel');

    expect(Object.keys(variants.hidden).sort()).toEqual(['opacity', 'scale', 'transition', 'y']);
    expect(variants.visible).toMatchObject({ opacity: 1, y: 0, scale: 1 });
    expect(variants.visible.transition).toMatchObject({ duration: 0.5, delay: 0.05 });
  });

  it('uses the approved entrance and exit delays', () => {
    const destination = buildMenuLayerVariants('destination', { index: 2 });

    expect(destination.visible.transition.delay).toBe(0.15);
    expect(destination.exit.transition.delay).toBe(0.1);
  });

  it('zeroes every duration and delay under reduced motion', () => {
    for (const layer of ['backdrop', 'panel', 'destination', 'contact'] as const) {
      const variants = buildMenuLayerVariants(layer, { reducedMotion: true, index: 3 });

      expect(variants.visible.transition).toMatchObject({ duration: 0, delay: 0 });
      expect(variants.exit.transition).toMatchObject({ duration: 0, delay: 0 });
      expect(variants.hidden.transition).toMatchObject({ duration: 0 });
    }
  });
});
