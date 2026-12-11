import { describe, expect, it } from 'vitest';

import { getMessage } from '@/shared/i18n/messages';
import { resolveMessages } from '@/shared/i18n/es';

import { parseAudience } from './audience';

const locales = ['en', 'es'] as const;
const products = ['walday', 'walplay'] as const;

describe('parseAudience', () => {
  it('segments paragraphs and a marker list in source order', () => {
    const segments = parseAudience(
      'Lead paragraph.\n\nUseful for people who:\n\n- First item.\n- Second item.\n\nClosing paragraph.',
    );

    expect(segments).toEqual([
      { kind: 'paragraph', text: 'Lead paragraph.' },
      { kind: 'paragraph', text: 'Useful for people who:' },
      {
        kind: 'list',
        items: ['First item.', 'Second item.'],
      },
      { kind: 'paragraph', text: 'Closing paragraph.' },
    ]);
  });

  it('strips markers and trims each list item', () => {
    const segments = parseAudience('  -   First item.  \n\t- Second item.\t');

    expect(segments).toEqual([{ kind: 'list', items: ['First item.', 'Second item.'] }]);
  });

  it('keeps internal single newlines inside a paragraph text', () => {
    expect(parseAudience('First line.\nSecond line.')).toEqual([
      { kind: 'paragraph', text: 'First line.\nSecond line.' },
    ]);
  });

  it('treats a mixed block as a paragraph rather than a partial list', () => {
    expect(parseAudience('- Marker item.\nNot a marker item.')).toEqual([
      { kind: 'paragraph', text: '- Marker item.\nNot a marker item.' },
    ]);
  });

  it('drops empty segments and returns no segments for empty or null input', () => {
    expect(parseAudience('')).toEqual([]);
    expect(parseAudience('   \n\n  \n')).toEqual([]);
    expect(parseAudience(null)).toEqual([]);
  });

  it.each(locales)('parses the published %s copy into one five-item list', (locale) => {
    const messages = resolveMessages(locale);

    for (const product of products) {
      const segments = parseAudience(getMessage(messages, `${product}.intro.audience`));
      const lists = segments.filter((segment) => segment.kind === 'list');

      expect(lists).toHaveLength(1);

      const [list] = lists;

      expect(list?.kind === 'list' ? list.items : []).toHaveLength(5);
      expect(segments[0]?.kind).toBe('paragraph');
      expect(segments[segments.length - 1]?.kind).toBe('paragraph');
      expect(
        segments.every((segment) => segment.kind !== 'paragraph' || !segment.text.startsWith('- ')),
      ).toBe(true);
    }
  });
});
