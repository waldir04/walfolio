import { fireEvent, render, screen } from '@testing-library/react';
import type { ReactElement } from 'react';
import { describe, expect, it } from 'vitest';

import { useDisclosure } from './useDisclosure';

const Harness = (): ReactElement => {
  const disclosure = useDisclosure();

  return (
    <div data-testid="wrap" onKeyDown={disclosure.handleKeyDown}>
      <button type="button" ref={disclosure.triggerRef} onClick={disclosure.toggle}>
        Menu
      </button>
      <button type="button" data-testid="close" onClick={() => disclosure.close(false)}>
        Close
      </button>
      <span data-testid="state">{String(disclosure.isOpen)}</span>
    </div>
  );
};

describe('useDisclosure', () => {
  it('starts collapsed and toggles', () => {
    render(<Harness />);

    expect(screen.getByTestId('state')).toHaveTextContent('false');

    fireEvent.click(screen.getByRole('button', { name: 'Menu' }));
    expect(screen.getByTestId('state')).toHaveTextContent('true');

    fireEvent.click(screen.getByRole('button', { name: 'Menu' }));
    expect(screen.getByTestId('state')).toHaveTextContent('false');
  });

  it('closes on Escape and returns focus to the trigger', () => {
    render(<Harness />);

    const trigger = screen.getByRole('button', { name: 'Menu' });
    fireEvent.click(trigger);
    trigger.focus();

    fireEvent.keyDown(screen.getByTestId('wrap'), { key: 'Escape' });

    expect(screen.getByTestId('state')).toHaveTextContent('false');
    expect(trigger).toHaveFocus();
  });

  it('does not move focus when closing without a focus request', () => {
    render(<Harness />);

    const trigger = screen.getByRole('button', { name: 'Menu' });
    fireEvent.click(trigger);
    screen.getByTestId('close').focus();

    fireEvent.click(screen.getByTestId('close'));

    expect(screen.getByTestId('state')).toHaveTextContent('false');
    expect(trigger).not.toHaveFocus();
  });
});
