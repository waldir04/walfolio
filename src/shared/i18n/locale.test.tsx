import { fireEvent, render, screen } from '@testing-library/react';
import type { ReactElement } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { pageMetadata, type ApprovedPageMetadata } from '@/shared/config/site';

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

const approvedMetadata: ApprovedPageMetadata = {
  titleKey: 'meta.title',
  descriptionKey: 'product.overviewHeading',
  share: {
    titleKey: 'meta.title',
    descriptionKey: 'product.overviewHeading',
    image: null,
  },
  status: 'approved',
  approvalReference: 'OQ-15',
  path: '/products/walday',
  robots: 'index',
};

const approvedBaseUrl = 'https://walfolio.example.test';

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

  it('applies the supplied pending page metadata without canonical or alternate links', () => {
    render(
      <LocaleProvider metadata={pageMetadata.walday}>
        <Consumer />
      </LocaleProvider>,
    );

    expect(document.title).toBe(englishMessages.meta.title);
    expect(document.head.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe(
      'noindex',
    );
    expect(document.head.querySelector('link[rel="canonical"]')).toBeNull();
    expect(document.head.querySelector('link[rel="alternate"][hreflang]')).toBeNull();
  });

  it('applies approved metadata with one page-specific canonical and no /es alternate', () => {
    render(
      <LocaleProvider metadata={approvedMetadata} baseUrl={approvedBaseUrl}>
        <Consumer />
      </LocaleProvider>,
    );

    expect(document.head.querySelectorAll('meta[name="description"]')).toHaveLength(1);
    expect(document.head.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
      `${approvedBaseUrl}/products/walday`,
    );
    expect(document.head.querySelector('link[rel="alternate"][hreflang]')).toBeNull();
    expect(document.head.innerHTML).not.toContain('/es');
  });

  it('re-applies the page metadata on a locale change without duplicating head tags', () => {
    render(
      <LocaleProvider metadata={approvedMetadata} baseUrl={approvedBaseUrl}>
        <Consumer />
      </LocaleProvider>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Spanish' }));

    expect(document.documentElement.lang).toBe('es');
    expect(document.head.querySelectorAll('meta[name="description"]')).toHaveLength(1);
    expect(document.head.querySelectorAll('link[rel="canonical"]')).toHaveLength(1);
    expect(document.head.querySelector('link[rel="alternate"][hreflang]')).toBeNull();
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
