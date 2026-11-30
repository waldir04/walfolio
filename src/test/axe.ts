import * as axe from 'axe-core';

/**
 * Runs axe-core against a rendered container.
 *
 * axe-core requires a layout engine for contrast measurement; jsdom has none, so the
 * `color-contrast` rule is disabled here. Contrast remains a manual verification item.
 *
 * jsdom also does not implement canvas. axe-core probes `getContext` for color math even with the
 * contrast rule disabled, so it is stubbed to return `null` for the duration of the run instead of
 * letting jsdom log an unimplemented error.
 */
export const runAxe = async (container: HTMLElement): Promise<axe.AxeResults> => {
  document.documentElement.lang = 'en';

  const originalDescriptor = Object.getOwnPropertyDescriptor(
    HTMLCanvasElement.prototype,
    'getContext',
  );

  Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', {
    configurable: true,
    value: () => null,
  });

  try {
    return await axe.run(container, {
      rules: {
        'color-contrast': { enabled: false },
      },
    });
  } finally {
    if (originalDescriptor) {
      Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', originalDescriptor);
    } else {
      Reflect.deleteProperty(HTMLCanvasElement.prototype, 'getContext');
    }
  }
};
