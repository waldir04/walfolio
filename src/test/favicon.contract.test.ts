import { describe, expect, it } from 'vitest';

import es404Html from '../../es/404.html?raw';
import esIndexHtml from '../../es/index.html?raw';
import esWaldayHtml from '../../es/products/walday/index.html?raw';
import esWalplayHtml from '../../es/products/walplay/index.html?raw';
import notFoundHtml from '../../404.html?raw';
import indexHtml from '../../index.html?raw';
import waldayHtml from '../../products/walday/index.html?raw';
import walplayHtml from '../../products/walplay/index.html?raw';
import logo from '../../public/logo.svg?raw';

const APPROVED_ICON = '<link rel="icon" href="/logo.svg" type="image/svg+xml" />';
const APPROVED_THEME_COLOR = '<meta name="theme-color" content="#0B1215" />';

const documents = [
  { name: 'index.html', html: indexHtml, notFound: false },
  { name: 'es/index.html', html: esIndexHtml, notFound: false },
  { name: 'products/walday/index.html', html: waldayHtml, notFound: false },
  { name: 'es/products/walday/index.html', html: esWaldayHtml, notFound: false },
  { name: 'products/walplay/index.html', html: walplayHtml, notFound: false },
  { name: 'es/products/walplay/index.html', html: esWalplayHtml, notFound: false },
  { name: '404.html', html: notFoundHtml, notFound: true },
  { name: 'es/404.html', html: es404Html, notFound: true },
] as const;

describe('favicon asset identity', () => {
  it('matches the owner-supplied 32 × 32 Wal mark', () => {
    expect(logo).toContain('width="32"');
    expect(logo).toContain('height="32"');
    expect(logo).toContain('viewBox="0 0 32 32"');
    expect(logo).toContain('aria-label="Walfolio"');
    expect(logo).toContain('fill="#0B1215"');
    expect(logo).toContain('stroke="#34D399"');
  });
});

describe('published document head contract', () => {
  it.each(documents)('$name exposes exactly one approved icon and theme color', ({ html }) => {
    expect((html.match(/\brel="icon"/g) ?? []).length).toBe(1);
    expect(html).toContain(APPROVED_ICON);
    expect((html.match(/\bname="theme-color"/g) ?? []).length).toBe(1);
    expect(html).toContain(APPROVED_THEME_COLOR);
  });

  it.each(documents.filter((document) => document.notFound))(
    '$name remains noindex with the approved identity',
    ({ html }) => {
      expect(html).toContain('<meta name="robots" content="noindex" />');
      expect(html).toContain(APPROVED_ICON);
      expect(html).toContain(APPROVED_THEME_COLOR);
    },
  );

  it.each(documents)('$name adds no unapproved icon variant or asset', ({ html }) => {
    expect(html).not.toMatch(/apple-touch-icon/i);
    expect(html).not.toMatch(/rel="mask-icon"/i);
    expect(html).not.toMatch(/rel="manifest"/i);
    expect(html).not.toMatch(/type="image\/(?:png|jpe?g|gif|webp|x-icon)"/i);
    expect(html).not.toMatch(/href="[^"]+\.(?:png|jpe?g|gif|ico|webp|avif)"/i);
  });
});
