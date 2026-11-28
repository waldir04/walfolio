import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { en } from '@/shared/i18n/en';

import { HomePage } from './HomePage';

describe('HomePage', () => {
  it('renders exactly one main landmark and one H1 from the English resource', () => {
    render(<HomePage />);

    expect(screen.getAllByRole('main')).toHaveLength(1);
    expect(screen.getByRole('heading', { level: 1, name: en.home.title })).toBeInTheDocument();
  });

  it('renders no extra landmarks or focusable controls', () => {
    render(<HomePage />);

    expect(screen.queryByRole('banner')).not.toBeInTheDocument();
    expect(screen.queryByRole('navigation')).not.toBeInTheDocument();
    expect(screen.queryByRole('contentinfo')).not.toBeInTheDocument();
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument();
    expect(
      document.querySelectorAll('a, button, input, select, textarea, [tabindex]'),
    ).toHaveLength(0);
  });
});
