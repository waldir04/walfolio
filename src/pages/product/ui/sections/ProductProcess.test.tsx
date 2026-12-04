import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { getMessage } from '@/shared/i18n/messages';
import { resolveMessages } from '@/shared/i18n/es';
import { renderWithProviders } from '@/test/render';

import { toProcessViews } from '../../model/presenters';

import { ProductProcess } from './ProductProcess';

import { approvedEvidence, waldayContentFixture } from '@/test/fixtures/products';

const messages = resolveMessages('en');

describe('ProductProcess', () => {
  it('renders an H2, H3 process title, body, and an approved artifact link', () => {
    const items = toProcessViews(waldayContentFixture, messages, approvedEvidence);

    renderWithProviders(
      <ProductProcess heading={getMessage(messages, 'product.processHeading')} items={items} />,
    );

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: getMessage(messages, 'product.processHeading'),
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 3,
        name: getMessage(messages, 'product.processHeading'),
      }),
    ).toBeInTheDocument();

    const link = screen.getByRole('link', {
      name: new RegExp(getMessage(messages, 'product.linkKinds.source')),
    });
    expect(link).toHaveAttribute('href', 'https://example.test/walday/source');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    expect(screen.queryByText(/mockup/i)).toBeNull();
  });

  it('renders the real process as an ordered sequence in source order', () => {
    const items = [
      {
        id: 'stage-1',
        title: 'First stage',
        body: 'First body',
        artifact: null,
      },
      {
        id: 'stage-2',
        title: 'Second stage',
        body: 'Second body',
        artifact: null,
      },
    ];
    const { container } = renderWithProviders(
      <ProductProcess heading={getMessage(messages, 'product.processHeading')} items={items} />,
    );

    const list = container.querySelector('ol');
    expect(list).not.toBeNull();
    expect(container.querySelector('ul')).toBeNull();

    const stageTexts = Array.from(container.querySelectorAll('li')).map((item) =>
      item.textContent?.trim(),
    );

    expect(stageTexts[0]).toContain('First stage');
    expect(stageTexts[0]).toContain(`${getMessage(messages, 'product.processStepLabel')} 1`);
    expect(stageTexts[1]).toContain('Second stage');
    expect(stageTexts[1]).toContain(`${getMessage(messages, 'product.processStepLabel')} 2`);
  });

  it('renders nothing when no approved stages exist', () => {
    const { container } = renderWithProviders(
      <ProductProcess heading={getMessage(messages, 'product.processHeading')} items={[]} />,
    );

    expect(container.querySelectorAll('li')).toHaveLength(0);
  });
});
