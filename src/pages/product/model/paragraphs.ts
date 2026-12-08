/**
 * Splits resolved editorial copy into paragraph blocks. Blocks are separated by two or more
 * newlines (optionally with intervening whitespace); each block is trimmed and empty blocks are
 * dropped so rendering never emits an empty paragraph.
 */
export const splitParagraphs = (value: string): readonly string[] =>
  value
    .split(/\r?\n(?:[ \t]*\r?\n)+/)
    .map((block) => block.trim())
    .filter((block) => block.length > 0);
