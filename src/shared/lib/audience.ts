/**
 * Who It's For copy is authored as blank-line separated blocks. A block whose every non-empty line
 * starts with a `-` marker is a list; every other block is a paragraph. The parser preserves order,
 * strips markers, trims each segment, and never invents copy.
 */
export type AudienceSegment =
  | { readonly kind: 'paragraph'; readonly text: string }
  | { readonly kind: 'list'; readonly items: readonly string[] };

const LIST_MARKER = /^-\s+/;

const splitBlocks = (value: string): readonly string[] =>
  value
    .split(/\r?\n(?:[ \t]*\r?\n)+/)
    .map((block) => block.trim())
    .filter((block) => block.length > 0);

const parseBlock = (block: string): AudienceSegment => {
  const lines = block
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  if (lines.length > 0 && lines.every((line) => LIST_MARKER.test(line))) {
    return {
      kind: 'list',
      items: lines.map((line) => line.replace(LIST_MARKER, '').trim()),
    };
  }

  return { kind: 'paragraph', text: block };
};

/** Returns the ordered paragraph/list segments, or none for empty or absent copy. */
export const parseAudience = (value: string | null): readonly AudienceSegment[] =>
  value === null || value.trim() === '' ? [] : splitBlocks(value).map(parseBlock);
