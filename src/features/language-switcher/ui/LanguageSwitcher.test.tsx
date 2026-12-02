import { fireEvent, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { renderWithProviders } from '@/test/render';

import { LanguageSwitcher } from './LanguageSwitcher';

describe('LanguageSwitcher', () => {
  it('is labelled and exposes both language options', () => {
    renderWithProviders(<LanguageSwitcher />);

    expect(screen.getByRole('group', { name: 'Language' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /English/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Español/ })).toBeInTheDocument();
  });

  it('marks the active language programmatically', () => {
    renderWithProviders(<LanguageSwitcher />);

    expect(screen.getByRole('button', { name: /English/ })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: /Español/ })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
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

    fireEvent.click(screen.getByRole('button', { name: /Español/ }));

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
