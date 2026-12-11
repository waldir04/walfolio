import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';

import { App } from '@/app/App';
import { LanguageSwitcher } from '@/features/language-switcher';
import { LocaleProvider } from '@/shared/i18n/locale';
import { resolveMessages } from '@/shared/i18n/es';
import {
  getUrlPair,
  languageLinksFor,
  localeFromPath,
  pageMetadata,
  pathForLocale,
  siteOrigin,
} from '@/shared/config/site';
import { applyDocumentHead, resolvePageSeo } from '@/shared/seo';

beforeEach(() => {
  document.head.innerHTML = '';
  window.history.replaceState(null, '', '/');
  window.location.hash = '';
});

describe('bilingual URL pairs', () => {
  it('pairs English root paths with Spanish /es/ paths', () => {
    expect(pathForLocale(getUrlPair('home'), 'en')).toBe('/');
    expect(pathForLocale(getUrlPair('home'), 'es')).toBe('/es/');
    expect(pathForLocale(getUrlPair('walday'), 'en')).toBe('/products/walday');
    expect(pathForLocale(getUrlPair('walday'), 'es')).toBe('/es/products/walday');
    expect(pathForLocale(getUrlPair('walplay'), 'es')).toBe('/es/products/walplay');
    expect(pathForLocale(getUrlPair('previewWalday'), 'es')).toBe('/es/preview/products/walday/');
    expect(pathForLocale(getUrlPair('previewWalplay'), 'en')).toBe('/preview/products/walplay/');
    expect(pathForLocale(getUrlPair('previewWalplay'), 'es')).toBe('/es/preview/products/walplay/');
  });

  it('derives the locale from the URL only', () => {
    expect(localeFromPath('/')).toBe('en');
    expect(localeFromPath('/products/walday')).toBe('en');
    expect(localeFromPath('/es/')).toBe('es');
    expect(localeFromPath('/es/products/walday')).toBe('es');
  });
});

describe('language selector as a link', () => {
  it('links to the paired URL and marks the active locale', () => {
    render(
      <LocaleProvider initialLocale="es" languageLinks={languageLinksFor(getUrlPair('walday'))}>
        <LanguageSwitcher links={languageLinksFor(getUrlPair('walday'))} />
      </LocaleProvider>,
    );

    const english = screen.getByRole('link', { name: /Inglés/ });
    const spanish = screen.getByRole('link', { name: /Español/ });

    expect(english).toHaveAttribute('href', '/products/walday');
    expect(english).not.toHaveAttribute('aria-current');
    expect(spanish).toHaveAttribute('href', '/es/products/walday');
    expect(spanish).toHaveAttribute('aria-current', 'page');
  });

  it('preserves the in-page fragment', () => {
    window.location.hash = '#ecosystem';

    render(
      <LocaleProvider initialLocale="en" languageLinks={languageLinksFor(getUrlPair('home'))}>
        <LanguageSwitcher links={languageLinksFor(getUrlPair('home'))} />
      </LocaleProvider>,
    );

    expect(screen.getByRole('link', { name: /English/ })).toHaveAttribute('href', '/#ecosystem');
    expect(screen.getByRole('link', { name: 'Español' })).toHaveAttribute('href', '/es/#ecosystem');
  });

  it('does not let a stored preference override the URL locale or redirect', () => {
    try {
      window.localStorage.setItem('walfolio-locale', 'es');
    } catch {
      // Some CI browsers expose an opaque origin without localStorage; the assertion below still
      // proves the provider never redirects or changes the locale on its own.
    }

    const hrefBefore = window.location.href;

    render(
      <LocaleProvider initialLocale="en" languageLinks={languageLinksFor(getUrlPair('home'))}>
        <LanguageSwitcher links={languageLinksFor(getUrlPair('home'))} />
      </LocaleProvider>,
    );

    expect(screen.getByRole('link', { name: /English/ })).toHaveAttribute('aria-current', 'page');
    expect(window.location.href).toBe(hrefBefore);
    expect(document.documentElement.lang).toBe('en');
  });
});

describe('locale metadata follows the URL', () => {
  it('sets the Spanish language and pending not-found metadata', () => {
    applyDocumentHead(
      resolvePageSeo({
        record: pageMetadata.notFoundEs,
        locale: 'es',
        messages: resolveMessages('es'),
        origin: siteOrigin.baseUrl,
      }),
    );

    expect(document.documentElement.lang).toBe('es');
    expect(document.head.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe(
      'noindex',
    );
    expect(document.head.querySelector('link[rel="canonical"]')).toBeNull();
    expect(document.head.querySelector('link[rel="alternate"][hreflang]')).toBeNull();
  });

  it('renders the Spanish URL with Spanish content and paired links', () => {
    render(
      <App
        metadata={pageMetadata.homeEs}
        initialLocale="es"
        languageLinks={languageLinksFor(getUrlPair('home'))}
      />,
    );

    expect(document.documentElement.lang).toBe('es');
    expect(screen.getByText('Mi vida fuera del código')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Inglés/ })).toHaveAttribute('href', '/');
  });
});
