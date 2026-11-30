import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { App } from './App';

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

    expect(document.title).toBe('Walfolio');
    expect(document.head.querySelector('link[rel="canonical"]')).toBeNull();
  });
});
