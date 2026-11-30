import type { ReactElement } from 'react';

import { HomePage } from '@/pages/home';
import { LocaleProvider } from '@/shared/i18n/locale';

export const App = (): ReactElement => (
  <LocaleProvider>
    <HomePage />
  </LocaleProvider>
);
