import { describe, expect, it } from 'vitest';

import { en } from '@/shared/i18n/en';

import indexHtml from '../../index.html?raw';
import appSource from '../app/App.tsx?raw';
import homePageSource from '../pages/home/ui/HomePage.tsx?raw';

describe('index.html', () => {
  it('declares English as the document language', () => {
    expect(indexHtml).toContain('<html lang="en">');
  });

  it('has exactly one root mount node and the module entry', () => {
    expect(indexHtml.match(/id="root"/g)).toHaveLength(1);
    expect(indexHtml).toContain('type="module"');
    expect(indexHtml).toContain('src="/src/main.tsx"');
  });

  it('uses only the minimal title from the English resource', () => {
    expect(indexHtml.match(/<title>/g)).toHaveLength(1);
    expect(indexHtml).toContain(`<title>${en.home.title}</title>`);
  });

  it('contains no description, canonical, social, structured-data, favicon, or asset reference', () => {
    expect(indexHtml).not.toMatch(/<meta[^>]+name="description"/);
    expect(indexHtml).not.toMatch(/rel="canonical"/);
    expect(indexHtml).not.toMatch(/property="og:/);
    expect(indexHtml).not.toMatch(/name="twitter:/);
    expect(indexHtml).not.toMatch(/application\/ld\+json/);
    expect(indexHtml).not.toMatch(/rel="icon"/);
    expect(indexHtml).not.toMatch(/<img\b/);
    expect(indexHtml).not.toMatch(/\.(png|jpe?g|svg|webp|avif|woff2?)\b/);
  });

  it('keeps rendered copy out of the component sources', () => {
    expect(homePageSource).not.toContain(en.home.title);
    expect(appSource).not.toContain(en.home.title);
  });
});
