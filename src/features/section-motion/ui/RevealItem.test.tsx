import { render, waitFor } from '@testing-library/react';
import type { ReactNode } from 'react';
import { afterAll, beforeEach, describe, expect, it } from 'vitest';

import {
  installIntersectionObserver,
  restoreIntersectionObserver,
} from '@/test/intersectionObserver';
import { installMatchMedia, restoreMatchMedia } from '@/test/matchMedia';

import { RevealGroup } from './RevealGroup';
import { RevealItem } from './RevealItem';
import { SectionMotionProvider } from './SectionMotionProvider';

const renderInGroup = (children: ReactNode): ReturnType<typeof render> =>
  render(
    <SectionMotionProvider>
      <RevealGroup sectionKey="skills" recipe="stagger">
        {children}
      </RevealGroup>
    </SectionMotionProvider>,
  );

const itemElement = (container: HTMLElement): HTMLElement => {
  const element = container.querySelector<HTMLElement>('[data-motion-item="true"]');

  if (element === null) {
    throw new Error('Expected a motion item.');
  }

  return element;
};

installIntersectionObserver();

beforeEach(() => {
  window.history.replaceState(null, '', '/');
  installMatchMedia();
});

afterAll(() => {
  restoreIntersectionObserver();
  restoreMatchMedia();
});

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

describe('RevealItem fade-translate', () => {
  it('hides with opacity 0 and a 24 px translate but no scale', async () => {
    const { container } = renderInGroup(
      <RevealItem index={1} variant="fade-translate">
        <p>Card</p>
      </RevealItem>,
    );
    const item = itemElement(container);

    await waitFor(() => {
      expect(item.style.opacity).toBe('0');
    });

    expect(item.style.transform).toContain('24px');
    expect(item.style.transform).not.toContain('0.98');
    expect(item).toHaveAttribute('data-motion-item-variant', 'fade-translate');
  });

  it('renders as a div by default and as a list item on request', () => {
    const divRender = render(
      <RevealItem variant="fade-translate">
        <span>Div item</span>
      </RevealItem>,
    );

    expect(itemElement(divRender.container).tagName).toBe('DIV');
    divRender.unmount();

    const liRender = render(
      <ul>
        <RevealItem as="li" variant="fade-translate">
          List item
        </RevealItem>
      </ul>,
    );
    const li = itemElement(liRender.container);

    expect(li.tagName).toBe('LI');
    expect(li.textContent).toBe('List item');
  });

  it('applies a supplied class name without adding semantics', () => {
    const { container } = render(
      <RevealItem className="custom-item" variant="fade-translate">
        <span>Classed</span>
      </RevealItem>,
    );
    const item = itemElement(container);

    expect(item.className).toContain('custom-item');
    expect(item).not.toHaveAttribute('role');
    expect(item).not.toHaveAttribute('tabindex');
  });

  it('adds the hover-lift class and data attribute only when requested', () => {
    const lifted = render(
      <RevealItem hoverLift variant="fade-translate">
        <span>Lifted</span>
      </RevealItem>,
    );
    const liftedItem = itemElement(lifted.container);

    expect(liftedItem).toHaveAttribute('data-hover-lift', 'true');
    expect(liftedItem.className).toContain('motion-hover-lift');
    lifted.unmount();

    const plain = render(
      <RevealItem variant="fade-translate">
        <span>Plain</span>
      </RevealItem>,
    );

    expect(itemElement(plain.container)).not.toHaveAttribute('data-hover-lift');
    expect(itemElement(plain.container).className).not.toContain('motion-hover-lift');
  });

  it('skips the delay and duration immediately under reduced motion', async () => {
    installMatchMedia({ '(prefers-reduced-motion: reduce)': true });
    const { container } = renderInGroup(
      <RevealItem index={3} variant="fade-translate">
        <p>Instant item</p>
      </RevealItem>,
    );
    const item = itemElement(container);

    await waitFor(() => {
      expect(item.style.opacity === '' || item.style.opacity === '1').toBe(true);
    });

    expect(item.style.transitionDelay === '' || item.style.transitionDelay === '0s').toBe(true);
    expect(item.style.transitionDuration === '' || item.style.transitionDuration === '0s').toBe(
      true,
    );
  });
});
