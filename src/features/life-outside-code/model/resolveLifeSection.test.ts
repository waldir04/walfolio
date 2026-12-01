import { describe, expect, it } from 'vitest';

import { resolveMessages } from '@/shared/i18n/es';
import type { Messages } from '@/shared/i18n/messages';

import {
  approvedLifeContent,
  pendingLifeContent,
  withdrawnLifeContent,
  type FixtureLifeContentRecord,
} from '@/test/fixtures/lifeOutsideCode';

import { resolveLifeSection } from './resolveLifeSection';

const englishMessages = resolveMessages('en');

const blankBodyMessages = {
  ...englishMessages,
  life: { ...englishMessages.life, body: '   ' },
} as Messages;

const contentWith = (overrides: Partial<FixtureLifeContentRecord>): FixtureLifeContentRecord => ({
  ...approvedLifeContent,
  ...overrides,
});

describe('resolveLifeSection', () => {
  it('publishes approved content with resolvable English keys', () => {
    const availability = resolveLifeSection({
      content: approvedLifeContent,
      messages: englishMessages,
    });

    expect(availability.status).toBe('published');

    if (availability.status === 'published') {
      expect(availability.view.heading).toBe(englishMessages.life.heading);
      expect(availability.view.body).toBe(englishMessages.life.body);
    }
  });

  it('omits pending content without resolving copy', () => {
    expect(resolveLifeSection({ content: pendingLifeContent, messages: englishMessages })).toEqual({
      status: 'omitted',
      reason: 'content-pending',
    });
  });

  it('omits withdrawn content without resolving copy', () => {
    expect(
      resolveLifeSection({ content: withdrawnLifeContent, messages: englishMessages }),
    ).toEqual({ status: 'omitted', reason: 'content-withdrawn' });
  });

  it.each([null, '', '   '])(
    'omits approved content with a missing approval reference (%j)',
    (approvalReference) => {
      expect(
        resolveLifeSection({
          content: contentWith({ approvalReference }),
          messages: englishMessages,
        }),
      ).toEqual({ status: 'omitted', reason: 'approval-reference-missing' });
    },
  );

  it('omits content whose key does not resolve and never throws', () => {
    const content = contentWith({ headingKey: 'life.unknown' as 'life.heading' });

    expect(() => resolveLifeSection({ content, messages: englishMessages })).not.toThrow();
    expect(resolveLifeSection({ content, messages: englishMessages })).toEqual({
      status: 'omitted',
      reason: 'copy-key-missing',
    });
  });

  it('omits content whose resolved copy is blank', () => {
    expect(
      resolveLifeSection({
        content: approvedLifeContent,
        messages: blankBodyMessages,
      }),
    ).toEqual({ status: 'omitted', reason: 'copy-blank' });
  });
});
