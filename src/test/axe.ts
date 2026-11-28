import * as axe from 'axe-core';

/**
 * Runs axe-core against a rendered container.
 *
 * axe-core requires a layout engine for contrast measurement; jsdom has none, so the
 * `color-contrast` rule is disabled here. Contrast remains a manual verification item.
 */
export const runAxe = async (container: HTMLElement): Promise<axe.AxeResults> => {
  document.documentElement.lang = 'en';

  return axe.run(container, {
    rules: {
      'color-contrast': { enabled: false },
    },
  });
};
