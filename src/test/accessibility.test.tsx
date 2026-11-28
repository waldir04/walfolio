import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { App } from '@/app/App';
import { en } from '@/shared/i18n/en';
import { runAxe } from '@/test/axe';

describe('shell accessibility', () => {
  it('has no axe violations and exposes no focus stops', async () => {
    const { container } = render(<App />);

    const results = await runAxe(container);

    expect(results.violations).toEqual([]);
    expect(screen.getAllByRole('main')).toHaveLength(1);
    expect(screen.getByRole('heading', { level: 1, name: en.home.title })).toBeInTheDocument();
    expect(
      document.querySelectorAll('a, button, input, select, textarea, [tabindex]'),
    ).toHaveLength(0);
  });
});
