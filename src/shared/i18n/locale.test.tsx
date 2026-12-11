import { fireEvent, render, screen } from '@testing-library/react';
import type { ReactElement } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { pageMetadata, siteConfig } from '@/shared/config/site';

import { englishMessages, es } from './es';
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

beforeEach(() => {
  document.head.innerHTML = '';
});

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
    expect(screen.getByTestId('headline')).toHaveTextContent(es.hero?.headline ?? '');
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

  it('applies a pending record as noindex without description, canonical or alternates', () => {
    render(
      <LocaleProvider metadata={pageMetadata.notFound}>
        <Consumer />
      </LocaleProvider>,
    );

    expect(document.title).toBe(englishMessages.meta.notFound.title);
    expect(document.head.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe(
      'noindex',
    );
    expect(document.head.querySelector('meta[name="description"]')).toBeNull();
    expect(document.head.querySelector('link[rel="canonical"]')).toBeNull();
    expect(document.head.querySelector('link[rel="alternate"][hreflang]')).toBeNull();
    expect(document.head.querySelector('meta[property^="og:"]')).toBeNull();
    expect(document.head.querySelector('script[type="application/ld+json"]')).toBeNull();
  });

  it('applies approved home metadata with canonical, alternates and Open Graph', () => {
    render(
      <LocaleProvider metadata={pageMetadata.home}>
        <Consumer />
      </LocaleProvider>,
    );

    expect(document.head.querySelectorAll('meta[name="description"]')).toHaveLength(1);
    expect(document.head.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe(
      'index, follow',
    );
    expect(document.head.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
      `${siteConfig.baseUrl}/`,
    );
    expect(document.head.querySelectorAll('link[rel="alternate"][hreflang]')).toHaveLength(3);
    expect(document.head.querySelectorAll('meta[property^="og:"]')).toHaveLength(10);
    expect(
      document.head.querySelector('meta[property="og:image:alt"]')?.getAttribute('content'),
    ).toBe('Waldir, frontend developer.');
  });

  it('re-applies the head on a locale change without duplicating managed tags', () => {
    render(
      <LocaleProvider metadata={pageMetadata.home}>
        <Consumer />
      </LocaleProvider>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Spanish' }));

    expect(document.documentElement.lang).toBe('es');
    expect(document.head.querySelectorAll('meta[name="description"]')).toHaveLength(1);
    expect(document.head.querySelectorAll('link[rel="canonical"]')).toHaveLength(1);
    expect(document.head.querySelectorAll('link[rel="alternate"][hreflang]')).toHaveLength(3);
    expect(document.head.querySelectorAll('script[type="application/ld+json"]')).toHaveLength(2);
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
