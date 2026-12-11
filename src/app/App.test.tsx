import { fireEvent, render, screen } from '@testing-library/react';
import type { ReactElement } from 'react';
import { afterEach, describe, expect, it } from 'vitest';

import { NotFoundPage } from '@/pages/not-found';
import { ProductPage } from '@/pages/product';

import { App } from './App';

afterEach(() => {
  Object.defineProperty(window, 'scrollY', { configurable: true, value: 0 });
  Object.defineProperty(window, 'innerHeight', { configurable: true, value: 768 });
});

describe('App', () => {
  it('mounts the landing page inside the locale provider', () => {
    render(<App />);

    expect(screen.getAllByRole('main')).toHaveLength(1);
    expect(screen.getAllByRole('banner')).toHaveLength(1);
    expect(screen.getAllByRole('contentinfo')).toHaveLength(1);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
  });

  it('applies the supplied page metadata through the single provider', () => {
    render(<App />);

    expect(document.title).toBe('Waldir — Frontend Developer | Walfolio');
    expect(document.head.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
      'https://walfolio.waldir04.workers.dev/',
    );
  });

  it.each<readonly [string, () => ReactElement]>([
    ['the default Home page', () => <App />],
    ['a supplied product page', () => <App page={<ProductPage productId="walday" />} />],
    ['a supplied arbitrary page', () => <App page={<div>Arbitrary page</div>} />],
    ['the not-found page', () => <App page={<NotFoundPage />} />],
  ])('renders exactly one shared control for %s', (_name, renderApp) => {
    const { container } = render(renderApp());

    expect(container.querySelectorAll('[data-scroll-to-top="true"]')).toHaveLength(1);
  });

  it('keeps one control that follows page, locale, and viewport changes', () => {
    const { container, rerender } = render(<App />);

    expect(container.querySelectorAll('[data-scroll-to-top="true"]')).toHaveLength(1);

    rerender(<App page={<NotFoundPage />} initialLocale="es" />);
    expect(container.querySelectorAll('[data-scroll-to-top="true"]')).toHaveLength(1);

    Object.defineProperty(window, 'innerHeight', { configurable: true, value: 600 });
    Object.defineProperty(window, 'scrollY', { configurable: true, value: 600 });
    fireEvent.scroll(window);
    fireEvent.resize(window);

    expect(container.querySelectorAll('[data-scroll-to-top="true"]')).toHaveLength(1);
    expect(container.querySelector('[data-scroll-to-top="true"]')).toHaveAttribute('tabindex', '0');

    rerender(<App page={<ProductPage productId="walday" />} initialLocale="es" />);

    const control = container.querySelector('[data-scroll-to-top="true"]');
    expect(container.querySelectorAll('[data-scroll-to-top="true"]')).toHaveLength(1);
    expect(control).toHaveAttribute('tabindex', '0');
    expect(control).not.toHaveAttribute('aria-hidden');
  });
});
