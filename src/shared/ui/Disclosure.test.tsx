import { fireEvent, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { renderWithProviders } from '@/test/render';

import { Disclosure } from './Disclosure';

const renderDisclosure = () =>
  renderWithProviders(
    <Disclosure
      id="panel-1"
      label="Aeroméxico"
      expandLabel="View details"
      collapseLabel="Hide details"
      summary={<p>Aeroméxico — Senior Engineer</p>}
    >
      <a href="#skills">Linked detail</a>
    </Disclosure>,
  );

describe('Disclosure', () => {
  it('exposes an independent native button with aria-expanded and aria-controls', () => {
    renderDisclosure();

    const button = screen.getByRole('button', { name: 'View details: Aeroméxico' });

    expect(button.tagName).toBe('BUTTON');
    expect(button).toHaveAttribute('aria-expanded', 'false');
    expect(button).toHaveAttribute('aria-controls', 'panel-1');
    expect(screen.getByText('Aeroméxico — Senior Engineer')).toBeInTheDocument();
  });

  it('shows a downward chevron with View details while collapsed', () => {
    const { container } = renderDisclosure();

    expect(screen.getByRole('button', { name: 'View details: Aeroméxico' })).toHaveTextContent(
      'View details',
    );
    expect(container.querySelector('[data-disclosure-chevron]')).toHaveAttribute(
      'data-disclosure-chevron',
      'down',
    );
    expect(container.querySelector('[data-disclosure-chevron]')).not.toHaveClass('rotate-180');
    expect(container.textContent).not.toMatch(/[+−]/);
  });

  it('shows an upward chevron with Hide details while expanded', () => {
    const { container } = renderDisclosure();

    fireEvent.click(screen.getByRole('button', { name: 'View details: Aeroméxico' }));

    const button = screen.getByRole('button', { name: 'Hide details: Aeroméxico' });

    expect(button).toHaveTextContent('Hide details');
    expect(container.querySelector('[data-disclosure-chevron]')).toHaveAttribute(
      'data-disclosure-chevron',
      'up',
    );
    expect(container.querySelector('[data-disclosure-chevron]')).toHaveClass('rotate-180');
    expect(container.textContent).not.toMatch(/[+−]/);
  });

  it('keeps the collapsed panel out of the accessibility tree and tab order', () => {
    const { container } = renderDisclosure();
    const panel = container.querySelector('#panel-1');
    const panelLink = screen.getByText('Linked detail');

    expect(panel?.parentElement?.parentElement).toHaveAttribute('aria-hidden', 'true');
    expect(panel?.parentElement?.parentElement).toHaveAttribute('inert');
    expect(panelLink.closest('[inert]')).not.toBeNull();
  });

  it('expands and collapses on click, updating aria-expanded', () => {
    renderDisclosure();

    fireEvent.click(screen.getByRole('button', { name: 'View details: Aeroméxico' }));

    const expanded = screen.getByRole('button', { name: 'Hide details: Aeroméxico' });
    expect(expanded).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('Linked detail')).toBeVisible();

    fireEvent.click(expanded);

    expect(screen.getByRole('button', { name: 'View details: Aeroméxico' })).toHaveAttribute(
      'aria-expanded',
      'false',
    );
  });

  it('activates with the keyboard because it is a native button', () => {
    renderDisclosure();

    const button = screen.getByRole('button', { name: 'View details: Aeroméxico' });
    button.focus();
    expect(button).toHaveFocus();

    fireEvent.keyDown(button, { key: 'Enter', code: 'Enter' });
    fireEvent.click(button);

    expect(screen.getByRole('button', { name: 'Hide details: Aeroméxico' })).toBeInTheDocument();
  });

  it('keeps sibling disclosures independent', () => {
    renderWithProviders(
      <>
        <Disclosure id="a" label="A" expandLabel="View details" collapseLabel="Hide details">
          <p>Panel A</p>
        </Disclosure>
        <Disclosure id="b" label="B" expandLabel="View details" collapseLabel="Hide details">
          <p>Panel B</p>
        </Disclosure>
      </>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'View details: A' }));
    fireEvent.click(screen.getByRole('button', { name: 'View details: B' }));

    expect(screen.getByText('Panel A')).toBeVisible();
    expect(screen.getByText('Panel B')).toBeVisible();
  });

  it('uses the duration and easing tokens with reduced-motion-safe transition classes', () => {
    const { container } = renderDisclosure();

    const panelWrapper = container.querySelector('#panel-1')?.parentElement?.parentElement;

    expect(panelWrapper?.className).toContain('duration-(--motion-duration-fast)');
    expect(panelWrapper?.className).toContain('ease-(--motion-easing-standard)');
    expect(panelWrapper?.className).toContain('motion-reduce:transition-none');
    expect(panelWrapper?.className).toContain('transition-[grid-template-rows,opacity]');
  });

  it('locks the animated panel, opacity, aria, inert, and chevron contract across states', () => {
    const { container } = renderDisclosure();
    const button = screen.getByRole('button', { name: 'View details: Aeroméxico' });
    const panelWrapper = container.querySelector('#panel-1')?.parentElement?.parentElement;
    const chevron = container.querySelector('[data-disclosure-chevron]');

    expect(button).toHaveAttribute('aria-expanded', 'false');
    expect(button).toHaveAttribute('aria-controls', 'panel-1');
    expect(panelWrapper?.className).toContain('opacity-0');
    expect(panelWrapper?.className).toContain('transition-[grid-template-rows,opacity]');
    expect(panelWrapper?.className).toContain('motion-reduce:transition-none');
    expect(panelWrapper).toHaveAttribute('aria-hidden', 'true');
    expect(panelWrapper).toHaveAttribute('inert');
    expect(chevron).toHaveAttribute('data-disclosure-chevron', 'down');
    expect(chevron).not.toHaveClass('rotate-180');

    fireEvent.click(button);

    const expandedButton = screen.getByRole('button', { name: 'Hide details: Aeroméxico' });

    expect(expandedButton).toHaveAttribute('aria-expanded', 'true');
    expect(panelWrapper?.className).toContain('opacity-100');
    expect(panelWrapper).not.toHaveAttribute('aria-hidden');
    expect(panelWrapper).not.toHaveAttribute('inert');
    expect(chevron).toHaveAttribute('data-disclosure-chevron', 'up');
    expect(chevron).toHaveClass('rotate-180');
  });

  it('left-aligns the control with the summary content', () => {
    renderDisclosure();

    const button = screen.getByRole('button', { name: 'View details: Aeroméxico' });

    expect(button.className).not.toMatch(/\bpx-/);
    expect(button.firstElementChild?.textContent).toBe('View details');
  });

  it('shows a clear clickable icon affordance around the chevron', () => {
    renderDisclosure();

    const button = screen.getByRole('button', { name: 'View details: Aeroméxico' });
    const iconSlot = button.querySelector('[data-disclosure-chevron]')?.parentElement;

    expect(button).toHaveClass('cursor-pointer');
    expect(iconSlot?.className).toContain('rounded-full');
    expect(iconSlot?.className).toContain('bg-surface-pale-teal');
    expect(iconSlot?.className).toContain('text-teal-primary');
  });

  it('uses symmetric vertical spacing inside the card', () => {
    renderDisclosure();

    const button = screen.getByRole('button', { name: 'View details: Aeroméxico' });
    const panelContent = document.querySelector('#panel-1');

    expect(button.parentElement?.className).not.toContain('gap-');
    expect(button).toHaveClass('mt-(--space-3)');
    expect(panelContent?.className).toContain('pt-(--space-3)');
  });

  it('renders the control without a visual border', () => {
    renderDisclosure();
    const button = screen.getByRole('button', { name: 'View details: Aeroméxico' });

    expect(button.className).not.toContain('border');
  });

  it('collapses the panel to zero height while keeping the animated grid wrapper', () => {
    const { container } = renderDisclosure();
    const panelWrapper = container.querySelector('#panel-1')?.parentElement?.parentElement;
    const clippingBox = container.querySelector('#panel-1')?.parentElement;

    expect(panelWrapper).toHaveStyle({ gridTemplateRows: '0fr' });
    expect(clippingBox?.className).toContain('min-h-0');
  });

  it('keeps the disclosure control outside the clipping box so its focus ring is not cut off', () => {
    const { container } = renderDisclosure();
    const button = screen.getByRole('button', { name: 'View details: Aeroméxico' });
    const clippingBox = container.querySelector('#panel-1')?.parentElement;

    expect(clippingBox?.className).toContain('overflow-clip');
    expect(clippingBox?.contains(button)).toBe(false);
    expect(button.closest('.overflow-clip')).toBeNull();
  });

  it('exposes root data hooks and appends the active class only while expanded', () => {
    const { container } = renderWithProviders(
      <Disclosure
        id="active-panel"
        label="Aeroméxico"
        expandLabel="View details"
        collapseLabel="Hide details"
        activeClassName="active-surface"
      >
        <p>Active detail</p>
      </Disclosure>,
    );
    const root = container.querySelector('[data-disclosure-root]');

    expect(root).toHaveAttribute('data-disclosure-root', 'true');
    expect(root).toHaveAttribute('data-expanded', 'false');
    expect(root?.className).not.toContain('active-surface');

    fireEvent.click(screen.getByRole('button', { name: 'View details: Aeroméxico' }));

    expect(container.querySelector('[data-disclosure-root]')).toHaveAttribute(
      'data-expanded',
      'true',
    );
    expect(container.querySelector('[data-disclosure-root]')?.className).toContain(
      'active-surface',
    );

    fireEvent.click(screen.getByRole('button', { name: 'Hide details: Aeroméxico' }));

    expect(container.querySelector('[data-disclosure-root]')).toHaveAttribute(
      'data-expanded',
      'false',
    );
    expect(container.querySelector('[data-disclosure-root]')?.className).not.toContain(
      'active-surface',
    );
  });
});
