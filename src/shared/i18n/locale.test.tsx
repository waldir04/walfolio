import { fireEvent, render, screen } from '@testing-library/react';
import type { ReactElement } from 'react';
import { describe, expect, it, vi } from 'vitest';

import { englishMessages } from './es';
import { LocaleProvider, useLocale, useMessages } from './locale';

const Consumer = (): ReactElement => {
  const { locale, setLocale } = useLocale();
  const messages = useMessages();

  return (
    <div>
      <span data-testid="locale">{locale}</span>
      <span data-testid="headline">{messages.hero.headline}</span>
      <button type="button" onClick={() => setLocale('es')}>
        Spanish
      </button>
    </div>
  );
};

const OutsideProvider = (): null => {
  useLocale();
  return null;
};

describe('LocaleProvider', () => {
  it('defaults to English and serves the English catalogue', () => {
    render(
      <LocaleProvider>
        <Consumer />
      </LocaleProvider>,
    );

    expect(screen.getByTestId('locale')).toHaveTextContent('en');
    expect(screen.getByTestId('headline')).toHaveTextContent(englishMessages.hero.headline);
  });

  it('toggles the active locale in memory with English fallback', () => {
    render(
      <LocaleProvider>
        <Consumer />
      </LocaleProvider>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Spanish' }));

    expect(screen.getByTestId('locale')).toHaveTextContent('es');
    expect(screen.getByTestId('headline')).toHaveTextContent(englishMessages.hero.headline);
    expect(document.documentElement.lang).toBe('es');
  });

  it('accepts an initial locale', () => {
    render(
      <LocaleProvider initialLocale="es">
        <Consumer />
      </LocaleProvider>,
    );

    expect(screen.getByTestId('locale')).toHaveTextContent('es');
  });

  it('throws when the hook is used outside the provider', () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => undefined);

    try {
      expect(() => render(<OutsideProvider />)).toThrow(/LocaleProvider/);
    } finally {
      errorSpy.mockRestore();
    }
  });
});
