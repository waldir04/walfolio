/** Resolved content presence for the product hero sequence; never derived from a product id. */
export type ProductHeroPresence = {
  readonly hasDescription: boolean;
  /** True when either the challenge or the audience block has approved content. */
  readonly hasSupporting: boolean;
  readonly hasPortrait: boolean;
};

/**
 * Group indices for the product hero sequence.
 *
 * The back link (actions) and title are always present. Metadata (description plus challenge or
 * audience) and the portrait are indexed only when they have content, so an absent group never
 * leaves an empty stagger step. The maximum index is 3; the maximum group count is 4.
 */
export type ProductHeroIndices = {
  readonly actions: 0;
  readonly title: 1;
  readonly metadata: number | null;
  readonly portrait: number | null;
};

export const productHeroGroupIndices = (presence: ProductHeroPresence): ProductHeroIndices => {
  const metadata = presence.hasDescription || presence.hasSupporting ? 2 : null;
  const portraitIndex = metadata === null ? 2 : 3;
  const portrait = presence.hasPortrait ? portraitIndex : null;

  return { actions: 0, title: 1, metadata, portrait };
};
