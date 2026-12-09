import { describe, expect, it } from 'vitest';

import { formatCopyright } from './copyright';

describe('formatCopyright', () => {
  it('substitutes a fixed year into the template', () => {
    expect(formatCopyright('© {year} Waldir', 2026)).toBe('© 2026 Waldir');
  });

  it('updates when the year changes', () => {
    expect(formatCopyright('© {year} Waldir', 2030)).toBe('© 2030 Waldir');
  });

  it('replaces only the placeholder', () => {
    expect(formatCopyright('{year} — Waldir ({year})', 2026)).toBe('2026 — Waldir (2026)');
  });
});
