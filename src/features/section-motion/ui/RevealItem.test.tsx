import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { RevealItem } from './RevealItem';

describe('RevealItem', () => {
  it('is a presentation-only wrapper with no semantics or layout styles', () => {
    const { container } = render(
      <RevealItem index={2}>
        <p>Item body</p>
      </RevealItem>,
    );

    const item = container.querySelector<HTMLElement>('[data-motion-item="true"]');

    expect(item).not.toBeNull();
    expect(item?.tagName).toBe('DIV');
    expect(item).not.toHaveAttribute('role');
    expect(item).not.toHaveAttribute('tabindex');
    expect(item?.querySelector('p')?.textContent).toBe('Item body');

    for (const property of ['margin', 'padding', 'height', 'width', 'position', 'display']) {
      expect(item?.style.getPropertyValue(property)).toBe('');
    }
  });

  it('accepts both entrance and fade-scale variants without adding semantics', () => {
    const { container } = render(
      <RevealItem index={0} variant="fade-scale">
        <span>Photo</span>
      </RevealItem>,
    );

    const item = container.querySelector<HTMLElement>('[data-motion-item="true"]');

    expect(item).not.toBeNull();
    expect(item).not.toHaveAttribute('role');
    expect(item?.querySelector('span')?.textContent).toBe('Photo');
  });
});
