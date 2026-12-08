import { describe, expect, it } from 'vitest';

import { splitParagraphs } from './paragraphs';

describe('splitParagraphs', () => {
  it('returns one block for a single paragraph', () => {
    expect(splitParagraphs('One paragraph.')).toEqual(['One paragraph.']);
  });

  it('splits on blank lines and preserves order', () => {
    expect(splitParagraphs('First.\n\nSecond.\n\nThird.')).toEqual(['First.', 'Second.', 'Third.']);
  });

  it('treats three or more newlines and whitespace-only blank lines as one separator', () => {
    expect(splitParagraphs('First.\n\n\nSecond.\n  \nThird.')).toEqual([
      'First.',
      'Second.',
      'Third.',
    ]);
  });

  it('trims each block', () => {
    expect(splitParagraphs('  First.  \n\n\tSecond.\t')).toEqual(['First.', 'Second.']);
  });

  it('drops empty blocks and returns an empty list for blank input', () => {
    expect(splitParagraphs('\n\n  \n\n')).toEqual([]);
    expect(splitParagraphs('')).toEqual([]);
  });

  it('handles CRLF blank lines', () => {
    expect(splitParagraphs('First.\r\n\r\nSecond.')).toEqual(['First.', 'Second.']);
  });

  it('keeps single newlines inside a block', () => {
    expect(splitParagraphs('Line one\nLine two')).toEqual(['Line one\nLine two']);
  });
});
