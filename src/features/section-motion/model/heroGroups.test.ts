import { describe, expect, it } from 'vitest';

import { productHeroGroupIndices, type ProductHeroPresence } from './heroGroups';

const presence = (overrides: Partial<ProductHeroPresence> = {}): ProductHeroPresence => ({
  hasDescription: false,
  hasSupporting: false,
  hasPortrait: false,
  ...overrides,
});

describe('productHeroGroupIndices', () => {
  it('always assigns the back link group 0 and the title group 1', () => {
    for (const input of [
      presence(),
      presence({ hasDescription: true }),
      presence({ hasSupporting: true }),
      presence({ hasPortrait: true }),
      presence({ hasDescription: true, hasSupporting: true, hasPortrait: true }),
    ]) {
      const indices = productHeroGroupIndices(input);

      expect(indices.actions).toBe(0);
      expect(indices.title).toBe(1);
    }
  });

  it('assigns metadata index 2 only when description or supporting content exists', () => {
    expect(productHeroGroupIndices(presence()).metadata).toBeNull();
    expect(productHeroGroupIndices(presence({ hasDescription: true })).metadata).toBe(2);
    expect(productHeroGroupIndices(presence({ hasSupporting: true })).metadata).toBe(2);
    expect(
      productHeroGroupIndices(presence({ hasDescription: true, hasSupporting: true })).metadata,
    ).toBe(2);
  });

  it('has no metadata group when description, challenge, and audience are all absent', () => {
    const indices = productHeroGroupIndices(
      presence({ hasDescription: false, hasSupporting: false, hasPortrait: true }),
    );

    expect(indices.metadata).toBeNull();
  });

  it('follows the present groups so an absent group leaves no empty step', () => {
    expect(productHeroGroupIndices(presence({ hasPortrait: true })).portrait).toBe(2);
    expect(
      productHeroGroupIndices(presence({ hasDescription: true, hasPortrait: true })).portrait,
    ).toBe(3);
    expect(
      productHeroGroupIndices(presence({ hasSupporting: true, hasPortrait: true })).portrait,
    ).toBe(3);
  });

  it('returns null for absent metadata and portrait groups', () => {
    const indices = productHeroGroupIndices(presence());

    expect(indices.metadata).toBeNull();
    expect(indices.portrait).toBeNull();
  });

  it('never exceeds four groups or index 3 and never repeats an index', () => {
    const indices = productHeroGroupIndices(
      presence({ hasDescription: true, hasSupporting: true, hasPortrait: true }),
    );
    const present = [indices.actions, indices.title, indices.metadata, indices.portrait].filter(
      (value): value is number => value !== null,
    );

    expect(present).toEqual([0, 1, 2, 3]);
    expect(Math.max(...present)).toBe(3);
    expect(new Set(present).size).toBe(present.length);
  });
});
