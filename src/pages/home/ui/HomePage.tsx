import type { ReactElement } from 'react';

import { en } from '@/shared/i18n/en';

export const HomePage = (): ReactElement => (
  <main className="flex min-h-dvh items-center justify-center bg-surface-subtle px-6 py-16">
    <h1 className="text-center text-h1-mobile font-semibold text-navy-800 md:text-h1">
      {en.home.title}
    </h1>
  </main>
);
