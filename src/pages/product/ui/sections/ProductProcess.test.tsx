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

  it('renders the introduction as paragraph blocks before the ordered stages', () => {
    const items = [{ id: 'stage-1', title: 'First stage', body: 'First body', artifact: null }];
    const intro = 'First intro block.\n\nSecond intro block.\n\nThird intro block.';
    const { container } = renderWithProviders(
      <ProductProcess
        heading={getMessage(messages, 'product.processHeading')}
        intro={intro}
        items={items}
      />,
    );

    const wrapper = container.querySelector('[data-process-intro="true"]');
    const list = container.querySelector('ol');

    expect(wrapper).not.toBeNull();
    expect(wrapper?.querySelectorAll('p')).toHaveLength(3);
    expect(wrapper?.textContent).toContain('First intro block.');
    expect(wrapper?.textContent).toContain('Third intro block.');
    expect(wrapper?.tagName).toBe('DIV');
    expect(
      (wrapper as Element).compareDocumentPosition(list as Node) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(wrapper?.className).toContain('text-md');
    expect(wrapper?.className).toContain('text-text-muted');
  });

  it('omits the introduction wrapper when the intro is null', () => {
    const { container } = renderWithProviders(
      <ProductProcess
        heading={getMessage(messages, 'product.processHeading')}
        intro={null}
        items={[{ id: 'stage-1', title: 'First stage', body: 'First body', artifact: null }]}
      />,
    );

    expect(container.querySelector('[data-process-intro="true"]')).toBeNull();
  });
});

describe('ProductProcess motion items', () => {
  it('wraps each step content in a running fade-translate item and leaves the intro outside', () => {
    const items = [
      { id: 'stage-1', title: 'First stage', body: 'First body', artifact: null },
      { id: 'stage-2', title: 'Second stage', body: 'Second body', artifact: null },
    ];
    const { container } = renderWithProviders(
      <ProductProcess
        heading={getMessage(messages, 'product.processHeading')}
        intro={'First intro block.\n\nSecond intro block.'}
        items={items}
      />,
    );
    const boundary = container.querySelector('[data-motion-section="process"]');
    const motionItems = Array.from(container.querySelectorAll('[data-motion-item="true"]'));
    const listItems = Array.from(container.querySelectorAll('ol > li'));

    expect(boundary).toHaveAttribute('data-motion-recipe', 'stagger');
    expect(motionItems).toHaveLength(2);
    expect(motionItems.map((item) => item.getAttribute('data-motion-item-index'))).toEqual([
      '0',
      '1',
    ]);
    expect(
      motionItems.every(
        (item) => item.getAttribute('data-motion-item-variant') === 'fade-translate',
      ),
    ).toBe(true);

    expect(
      container.querySelector('[data-process-intro="true"]')?.querySelector('[data-motion-item]'),
    ).toBeNull();
    expect(listItems).toHaveLength(2);

    for (const listItem of listItems) {
      expect(listItem.querySelector(':scope > [data-motion-item="true"]')).not.toBeNull();
    }
  });

  it('group-lifts the inner content while keeping the left rule on the list item', () => {
    const items = [
      { id: 'stage-1', title: 'First stage', body: 'First body', artifact: null },
      { id: 'stage-2', title: 'Second stage', body: 'Second body', artifact: null },
    ];
    const { container } = renderWithProviders(
      <ProductProcess heading={getMessage(messages, 'product.processHeading')} items={items} />,
    );
    const listItems = Array.from(container.querySelectorAll('ol > li'));

    expect(listItems).toHaveLength(2);

    for (const listItem of listItems) {
      expect(listItem).toHaveAttribute('data-hover-lift-group', 'true');
      expect(listItem.className).toContain('border-l-2');
      expect(listItem.className).toContain('border-solid');
      expect(listItem.className).toContain('border-teal-primary');

      const target = listItem.querySelector(':scope > [data-motion-item="true"]');

      expect(target).not.toBeNull();
      expect(target?.className).toContain('motion-hover-lift-target');
    }
  });
});
