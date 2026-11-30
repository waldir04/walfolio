import { render, type RenderResult } from '@testing-library/react';
import type { ReactElement, ReactNode } from 'react';

import { LocaleProvider, type LocaleProviderProps } from '@/shared/i18n/locale';

export type RenderWithProvidersOptions = {
  /** The active page's metadata, exercised through the same provider path as production. */
  readonly localeProviderProps?: Omit<LocaleProviderProps, 'children'>;
};

/** Renders a component inside the in-memory locale provider used by the application. */
export const renderWithProviders = (
  ui: ReactElement,
  options: RenderWithProvidersOptions = {},
): RenderResult => {
  const providerProps = options.localeProviderProps ?? {};

  const element = (node: ReactNode): ReactElement => (
    <LocaleProvider {...providerProps}>{node}</LocaleProvider>
  );

  const result = render(element(ui));

  return {
    ...result,
    rerender: (next: ReactNode) => {
      result.rerender(element(next));
    },
  };
};
