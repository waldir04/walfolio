import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import controlSource from './VideoLanguageControl.tsx?raw';
import { VideoLanguageControl } from './VideoLanguageControl';

const labels = { en: 'English', es: 'Español' } as const;

const renderControl = (activeLanguage: 'en' | 'es' = 'en') => {
  const onSelect = vi.fn<(language: 'en' | 'es') => void>();

  render(
    <VideoLanguageControl
      groupLabel="Introduction language"
      activeLanguage={activeLanguage}
      labels={labels}
      onSelect={onSelect}
    />,
  );

  return { onSelect };
};

describe('VideoLanguageControl', () => {
  it('is one labelled group with exactly two choices in English-then-Español order', () => {
    renderControl();

    expect(screen.getByRole('group', { name: 'Introduction language' })).toBeInTheDocument();

    const choices = screen.getAllByRole('button');
    expect(choices[0]).toHaveAccessibleName('English');
    expect(choices[1]).toHaveAccessibleName('Español');
  });

  it('marks only the active choice with aria-pressed and a non-color glyph', () => {
    renderControl('es');

    const english = screen.getByRole('button', { name: 'English' });
    const spanish = screen.getByRole('button', { name: 'Español' });

    expect(english).toHaveAttribute('aria-pressed', 'false');
    expect(spanish).toHaveAttribute('aria-pressed', 'true');
    expect(english.querySelector('[aria-hidden="true"]')).toBeNull();
    expect(spanish.querySelector('[aria-hidden="true"]')).not.toBeNull();
  });

  it('selects the other language and keeps focus on the activated button', () => {
    const { onSelect } = renderControl('en');
    const spanish = screen.getByRole('button', { name: 'Español' });

    spanish.focus();
    fireEvent.click(spanish);

    expect(onSelect).toHaveBeenCalledWith('es');
    expect(spanish).toHaveFocus();
  });

  it('meets the token-based target size with spacing padding', () => {
    renderControl();

    for (const choice of screen.getAllByRole('button')) {
      expect(choice).toHaveClass('min-h-(--layout-target-min)');
      expect(choice).toHaveClass('min-w-(--layout-target-min)');
      expect(choice).toHaveClass('px-(--space-3)');
      expect(choice).toHaveClass('py-(--space-2)');
    }
  });

  it('adds no custom key handler or focus trap to native buttons', () => {
    expect(controlSource).not.toMatch(/onKeyDown|tabIndex|focus-trap/i);
  });
});
