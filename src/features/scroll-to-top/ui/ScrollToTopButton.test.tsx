import { fireEvent, screen, waitFor } from '@testing-library/react';
import type { ReactElement } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { useLocale } from '@/shared/i18n/locale';
import { renderWithProviders } from '@/test/render';

import { ScrollToTopButton } from './ScrollToTopButton';

const scrollToSpy = vi.fn();

const setViewport = (offset: number, height: number): void => {
  Object.defineProperty(window, 'scrollY', { configurable: true, value: offset });
  Object.defineProperty(window, 'innerHeight', { configurable: true, value: height });
};

const Page = ({ label }: { readonly label: string }): React.JSX.Element => (
  <main id="main-content">
    <h1>{label} heading</h1>
  </main>
);

beforeEach(() => {
  scrollToSpy.mockReset();
  Object.defineProperty(window, 'scrollTo', { configurable: true, value: scrollToSpy });
  setViewport(0, 600);
});

const control = (container: HTMLElement): HTMLElement => {
  const button = container.querySelector<HTMLElement>('[data-scroll-to-top="true"]');
  expect(button).not.toBeNull();
  return button as HTMLElement;
};

describe('ScrollToTopButton visibility', () => {
  it('keeps the hidden state inert, unexposed, and out of the tab order', () => {
    setViewport(0, 600);
    const { container } = renderWithProviders(
      <>
        <Page label="Home" />
        <ScrollToTopButton />
      </>,
    );
    const button = control(container);

    expect(button).toHaveAttribute('inert');
    expect(button).toHaveAttribute('aria-hidden', 'true');
    expect(button).toHaveAttribute('tabindex', '-1');
    expect(button).toHaveClass('opacity-0', 'pointer-events-none', 'scroll-to-top');
    expect(screen.queryByRole('button', { name: /scroll to top/i })).toBeNull();
  });

  it('exposes and focuses the control only when visible', () => {
    setViewport(600, 600);
    const { container } = renderWithProviders(
      <>
        <Page label="Home" />
        <ScrollToTopButton />
      </>,
    );
    const button = control(container);

    expect(button).not.toHaveAttribute('inert');
    expect(button).not.toHaveAttribute('aria-hidden');
    expect(button).toHaveAttribute('tabindex', '0');
    expect(button).toHaveClass('opacity-100', 'pointer-events-auto');

    button.focus();
    expect(button).toHaveFocus();
    expect(screen.getAllByRole('button', { name: /scroll to top/i })).toHaveLength(1);
  });

  it('updates across each threshold boundary without a reload', () => {
    setViewport(0, 600);
    renderWithProviders(
      <>
        <Page label="Home" />
        <ScrollToTopButton />
      </>,
    );

    expect(screen.queryByRole('button', { name: /scroll to top/i })).toBeNull();

    setViewport(600, 600);
    fireEvent.scroll(window);
    expect(screen.getAllByRole('button', { name: /scroll to top/i })).toHaveLength(1);

    setViewport(599, 600);
    fireEvent.scroll(window);
    expect(screen.queryByRole('button', { name: /scroll to top/i })).toBeNull();
  });
});

describe('ScrollToTopButton keyboard and focus', () => {
  it('has one focusable stop when visible and none when hidden', () => {
    setViewport(600, 600);
    const { container, rerender } = renderWithProviders(
      <>
        <Page label="Home" />
        <ScrollToTopButton />
      </>,
    );
    const visible = control(container);

    expect(container.querySelectorAll('[data-scroll-to-top][tabindex="0"]')).toHaveLength(1);
    visible.focus();
    expect(visible).toHaveFocus();

    setViewport(0, 600);
    rerender(
      <>
        <Page label="Home" />
        <ScrollToTopButton />
      </>,
    );

    const hidden = control(container);
    expect(hidden).toHaveAttribute('tabindex', '-1');
    expect(hidden).toHaveAttribute('aria-hidden', 'true');
    expect(screen.queryByRole('button', { name: /scroll to top/i })).toBeNull();
  });

  it('activates through native Enter and Space button semantics', () => {
    setViewport(600, 600);
    const { container } = renderWithProviders(
      <>
        <Page label="Home" />
        <ScrollToTopButton />
      </>,
    );
    const button = control(container) as HTMLButtonElement;

    expect(button.tagName).toBe('BUTTON');
    expect(button).toHaveAttribute('type', 'button');

    for (const key of ['Enter', ' ']) {
      scrollToSpy.mockClear();
      button.focus();
      fireEvent.keyDown(button, { key });
      fireEvent.keyUp(button, { key });
      fireEvent.click(button);
      expect(scrollToSpy).toHaveBeenCalledTimes(1);
    }
  });

  it('moves focus to the page-start heading with preventScroll after activation', () => {
    setViewport(600, 600);
    const focusSpy = vi.spyOn(HTMLElement.prototype, 'focus');
    const { container } = renderWithProviders(
      <>
        <main id="main-content">
          <h2>Page section</h2>
          <h1>Page heading</h1>
        </main>
        <ScrollToTopButton />
      </>,
    );

    fireEvent.click(control(container));

    const heading = screen.getByRole('heading', { level: 2, name: 'Page section' });
    expect(heading).toHaveFocus();
    expect(heading).toHaveAttribute('tabindex', '-1');
    expect(focusSpy).toHaveBeenCalledWith({ preventScroll: true });
  });

  it('recovers focus to the page start when it hides while focused', async () => {
    setViewport(600, 600);
    renderWithProviders(
      <>
        <Page label="Home" />
        <ScrollToTopButton />
      </>,
    );
    const button = screen.getByRole('button', { name: /scroll to top/i });
    button.focus();
    expect(button).toHaveFocus();

    setViewport(0, 600);
    fireEvent.scroll(window);

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Home heading' })).toHaveFocus();
    });
  });
});

const LocaleToggle = (): ReactElement => {
  const { setLocale } = useLocale();

  return (
    <button type="button" onClick={() => setLocale('es')}>
      Switch to Spanish
    </button>
  );
};

const componentSources = import.meta.glob<string>('./ScrollToTopButton.tsx', {
  query: '?raw',
  import: 'default',
  eager: true,
});

describe('ScrollToTopButton internationalization', () => {
  it('uses the English and Spanish catalogue labels', () => {
    setViewport(600, 600);
    const english = renderWithProviders(
      <>
        <Page label="Home" />
        <ScrollToTopButton />
      </>,
    );
    expect(screen.getByRole('button', { name: 'Scroll to top' })).toBeInTheDocument();
    english.unmount();

    renderWithProviders(
      <>
        <Page label="Home" />
        <ScrollToTopButton />
      </>,
      { localeProviderProps: { initialLocale: 'es' } },
    );
    expect(screen.getByRole('button', { name: 'Volver al inicio' })).toBeInTheDocument();
  });

  it('updates the name on an in-memory locale change without duplicating or hiding it', () => {
    setViewport(600, 600);
    const { container } = renderWithProviders(
      <>
        <Page label="Home" />
        <LocaleToggle />
        <ScrollToTopButton />
      </>,
    );

    expect(screen.getByRole('button', { name: 'Scroll to top' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Switch to Spanish' }));

    const control = screen.getByRole('button', { name: 'Volver al inicio' });
    expect(control).toHaveAttribute('tabindex', '0');
    expect(container.querySelectorAll('[data-scroll-to-top="true"]')).toHaveLength(1);
  });

  it('resolves the label from the catalogue instead of a hardcoded literal', () => {
    const source = Object.values(componentSources)[0] ?? '';

    expect(source).toContain('messages.common.scrollToTop');
    expect(source).not.toContain("'Scroll to top'");
    expect(source).not.toContain('"Scroll to top"');
  });
});

describe('ScrollToTopButton activation', () => {
  it.each(['Home', 'Walday', 'Walplay'])('returns %s to the top in one activation', (label) => {
    setViewport(600, 600);
    renderWithProviders(
      <>
        <Page label={label} />
        <ScrollToTopButton />
      </>,
    );

    const buttons = screen.getAllByRole('button', { name: /scroll to top/i });
    expect(buttons).toHaveLength(1);

    fireEvent.click(buttons[0] as HTMLButtonElement);

    expect(scrollToSpy).toHaveBeenCalledTimes(1);
    expect(scrollToSpy).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' });

    setViewport(0, 600);
    expect(() => {
      fireEvent.scroll(window);
    }).not.toThrow();
  });
});
