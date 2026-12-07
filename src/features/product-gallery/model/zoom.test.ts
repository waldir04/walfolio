import { describe, expect, it } from 'vitest';

import { isMaxZoom, nextZoom, ZOOM_LEVELS } from './zoom';

describe('zoom model', () => {
  it('exposes the three approved zoom levels', () => {
    expect(ZOOM_LEVELS).toEqual([1, 2, 3]);
  });

  it('advances one level and clamps at 300%', () => {
    expect(nextZoom(1)).toBe(2);
    expect(nextZoom(2)).toBe(3);
    expect(nextZoom(3)).toBe(3);
  });

  it('reports the maximum zoom so the enlarge control can disable', () => {
    expect(isMaxZoom(1)).toBe(false);
    expect(isMaxZoom(2)).toBe(false);
    expect(isMaxZoom(3)).toBe(true);
  });
});
