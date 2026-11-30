import { render, type RenderResult } from '@testing-library/react';
import type { ReactElement, ReactNode } from 'react';

import { LocaleProvider } from '@/shared/i18n/locale';

/** Renders a component inside the in-memory locale provider used by the application. */
export const renderWithProviders = (ui: ReactElement): RenderResult => {
  const result = render(<LocaleProvider>{ui}</LocaleProvider>);

  return {
    ...result,
    rerender: (next: ReactNode) => {
      result.rerender(<LocaleProvider>{next}</LocaleProvider>);
    },
  };
};
