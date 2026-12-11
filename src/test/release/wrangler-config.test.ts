import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const repoRoot = process.cwd();
const wranglerPath = join(repoRoot, 'wrangler.jsonc');

type WranglerConfig = {
  name?: string;
  compatibility_date?: string;
  assets?: {
    directory?: string;
    html_handling?: string;
    not_found_handling?: string;
  };
  main?: unknown;
  routes?: unknown;
  bindings?: unknown;
  env?: unknown;
};

const stripComments = (source: string): string => {
  let result = '';
  let index = 0;
  let inString = false;
  let inLineComment = false;
  let inBlockComment = false;

  while (index < source.length) {
    const character = source[index] ?? '';
    const next = source[index + 1] ?? '';

    if (inLineComment) {
      if (character === '\n') {
        inLineComment = false;
        result += character;
      }
      index += 1;
      continue;
    }

    if (inBlockComment) {
      if (character === '*' && next === '/') {
        inBlockComment = false;
        index += 2;
      } else {
        index += 1;
      }
      continue;
    }

    if (inString) {
      result += character;
      if (character === '\\') {
        result += next;
        index += 2;
        continue;
      }
      if (character === '"') {
        inString = false;
      }
      index += 1;
      continue;
    }

    if (character === '"') {
      inString = true;
      result += character;
      index += 1;
      continue;
    }

    if (character === '/' && next === '/') {
      inLineComment = true;
      index += 2;
      continue;
    }

    if (character === '/' && next === '*') {
      inBlockComment = true;
      index += 2;
      continue;
    }

    result += character;
    index += 1;
  }

  return result;
};

const stripTrailingCommas = (source: string): string => {
  let result = '';
  let index = 0;
  let inString = false;

  while (index < source.length) {
    const character = source[index] ?? '';

    if (inString) {
      result += character;
      if (character === '\\') {
        result += source[index + 1] ?? '';
        index += 2;
        continue;
      }
      if (character === '"') {
        inString = false;
      }
      index += 1;
      continue;
    }

    if (character === '"') {
      inString = true;
      result += character;
      index += 1;
      continue;
    }

    if (character === ',') {
      let lookahead = index + 1;
      while (lookahead < source.length && /\s/.test(source[lookahead] ?? '')) {
        lookahead += 1;
      }

      const nextCharacter = source[lookahead];
      if (nextCharacter === '}' || nextCharacter === ']') {
        index += 1;
        continue;
      }
    }

    result += character;
    index += 1;
  }

  return result;
};

const parseJsonc = (source: string): unknown =>
  JSON.parse(stripTrailingCommas(stripComments(source))) as unknown;

const readWranglerConfig = (): WranglerConfig =>
  parseJsonc(readFileSync(wranglerPath, 'utf8')) as WranglerConfig;

describe('Wrangler configuration', () => {
  it('parses JSONC with comments and trailing commas', () => {
    const sample = '{ // line comment\n "a": 1, /* block */ "b": [1, 2,], }';

    expect(parseJsonc(sample)).toEqual({ a: 1, b: [1, 2] });
  });

  it('names the single assets-only Worker walfolio', () => {
    const config = readWranglerConfig();

    expect(config.name).toBe('walfolio');
    expect(config.assets).toBeDefined();
  });

  it('serves ./dist with drop-trailing-slash and the 404 page', () => {
    const assets = readWranglerConfig().assets ?? {};

    expect(assets.directory).toBe('./dist');
    expect(assets.html_handling).toBe('drop-trailing-slash');
    expect(assets.not_found_handling).toBe('404-page');
  });

  it('declares a compatibility date no later than the implementation date', () => {
    const compatibilityDate = readWranglerConfig().compatibility_date ?? '';

    expect(compatibilityDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(compatibilityDate <= '2026-12-10').toBe(true);
  });

  it('remains assets-only with no entry script, routes, bindings, or environment', () => {
    const config = readWranglerConfig();

    expect(config.main).toBeUndefined();
    expect(config.routes).toBeUndefined();
    expect(config.bindings).toBeUndefined();
    expect(config.env).toBeUndefined();
  });
});
