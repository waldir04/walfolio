import { fireEvent, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { renderWithProviders } from '@/test/render';

import { LanguageSwitcher } from './LanguageSwitcher';

describe('LanguageSwitcher', () => {
  it('is labelled and exposes both official flag-plus-code options', () => {
    const { container } = renderWithProviders(<LanguageSwitcher />);

    expect(screen.getByRole('group', { name: 'Language' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /English/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Español/ })).toBeInTheDocument();

    const us = container.querySelector('[data-flag="us"]');
    const spain = container.querySelector('[data-flag="es"]');

    expect(us).toHaveAttribute('data-variant', 'national');
    expect(us).toHaveAttribute('aria-hidden', 'true');
    expect(spain).toHaveAttribute('data-variant', 'civil');
    expect(spain).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByText('EN')).toBeInTheDocument();
    expect(screen.getByText('ES')).toBeInTheDocument();
  });

  it('renders each flag in the 32x16 slot without relying on imagery alone', () => {
    renderWithProviders(<LanguageSwitcher />);

    const slots = document.querySelectorAll('[data-flag-slot="true"]');

    expect(slots).toHaveLength(2);

    for (const slot of slots) {
      expect(slot).toHaveClass('h-(--space-4)');
      expect(slot).toHaveClass('w-(--space-6)');
    }

    for (const name of [/English/, /Español/]) {
      const button = screen.getByRole('button', { name });
      expect(button.textContent).toMatch(/EN|ES/);
      expect(button.querySelector('.text-xs')).not.toBeNull();
    }
  });

  it('marks exactly one active language programmatically', () => {
    renderWithProviders(<LanguageSwitcher />);

    const english = screen.getByRole('button', { name: /English/ });
    const spanish = screen.getByRole('button', { name: /Español/ });

    expect(english).toHaveAttribute('aria-pressed', 'true');
    expect(spanish).toHaveAttribute('aria-pressed', 'false');
  });

  it('reserves the active-language label for the selected language only', () => {
    renderWithProviders(<LanguageSwitcher />);

    expect(screen.getByRole('button', { name: /English/ })).toHaveAccessibleName(/Active language/);
    expect(screen.getByRole('button', { name: 'Español' })).not.toHaveAccessibleName(
      /Active language/,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Español' }));

    expect(screen.getByRole('button', { name: /Español/ })).toHaveAccessibleName(/Active language/);
    expect(screen.getByRole('button', { name: 'English' })).not.toHaveAccessibleName(
      /Active language/,
    );
  });

  it('toggles without a reload, changes lang, and leaves the URL unchanged', () => {
    const urlBefore = window.location.href;
    renderWithProviders(<LanguageSwitcher />);

    fireEvent.click(screen.getByRole('button', { name: 'Español' }));

    expect(screen.getByRole('button', { name: /Español/ })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: /English/ })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
    expect(document.documentElement.lang).toBe('es');
    expect(window.location.href).toBe(urlBefore);
  });

  it('meets the token-based 44px target and is never hidden', () => {
    renderWithProviders(<LanguageSwitcher />);

    for (const button of screen.getAllByRole('button')) {
      expect(button).toHaveClass('min-h-(--layout-target-min)');
      expect(button).toHaveClass('min-w-(--layout-target-min)');
      expect(button).not.toHaveClass('hidden');
    }
  });
});
