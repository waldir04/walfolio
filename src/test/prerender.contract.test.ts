import { describe, expect, it } from 'vitest';

import { injectPrerenderedHtml, prerenderPages, publishedTargets } from '../../scripts/prerender';
import { renderPageForPath } from '@/prerender/renderPage';
import type { ResolvedPageSeo } from '@/shared/seo';

const shell = `<!doctype html>
<html lang="en">
  <head>
    <title>Walfolio</title>
    <meta name="robots" content="noindex" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>`;

const origin = 'https://walfolio.example.test';

const seoFixture = (overrides: Partial<ResolvedPageSeo> = {}): ResolvedPageSeo => ({
  lang: 'en',
  title: 'Walfolio',
  description: 'Description',
  robots: 'noindex',
  canonical: null,
  alternates: [],
  openGraph: null,
  structuredData: [],
  ...overrides,
});

describe('prerendered published pages', () => {
  it('renders Spanish home content with the Spanish catalogue', () => {
    const html = renderPageForPath('home', 'es');

    expect(html).toContain('Mi vida fuera del código');
    expect(html).not.toContain('Life Outside Code');
  });

  it('renders English product content and paired language links per URL', () => {
    const english = renderPageForPath('walday', 'en');
    const spanish = renderPageForPath('walday', 'es');

    expect(english).toContain('href="/products/walday"');
    expect(english).toContain('href="/es/products/walday"');
    expect(spanish).toContain('href="/es/products/walday"');
    expect(english).toContain('Walday is a daily planning application');
    expect(spanish).toContain('Walday es una aplicación de planificación diaria');
    expect(english).toContain('/projects/walday/en/home.png');
    expect(spanish).toContain('/projects/walday/es/home.png');
    expect(english).toContain('Cloud Synchronization and PWA Support');
    expect(spanish).toContain('Funciones y capacidades');
    expect(english).toContain('Features &amp; Capabilities');
    expect(spanish).not.toContain('Features &amp; Capabilities');
    expect(english).not.toContain('Content pending owner approval');
    expect(spanish).not.toContain('Content pending owner approval');
    expect(english.match(/data-gallery-image=/g)).toHaveLength(4);
    expect(spanish.match(/data-gallery-image=/g)).toHaveLength(4);
  });

  it('keeps the published target routes and URL pairs unchanged', () => {
    expect(
      publishedTargets.map((target) => `${target.pairId}:${target.locale}:${target.outFile}`),
    ).toEqual([
      'home:en:index.html',
      'home:es:es/index.html',
      'walday:en:products/walday/index.html',
      'walday:es:es/products/walday/index.html',
      'walplay:en:products/walplay/index.html',
      'walplay:es:es/products/walplay/index.html',
    ]);
  });

  it('injects lang, title, robots, description, and markup without duplicate tags', () => {
    const output = injectPrerenderedHtml(
      shell,
      '<h1>Walday</h1>',
      seoFixture({
        lang: 'es',
        title: 'Walday — prueba',
        description: 'Descripción de prueba',
      }),
    );

    expect(output).toContain('<html lang="es">');
    expect(output).toContain('<title>Walday — prueba</title>');
    expect(output).toContain('<div id="root" data-prerendered="true"><h1>Walday</h1></div>');
    expect(output.match(/name="robots"/g)).toHaveLength(1);
    expect(output.match(/name="description"/g)).toHaveLength(1);
  });

  it('injects canonical, alternates and JSON-LD once for an indexable page', () => {
    const output = injectPrerenderedHtml(
      shell,
      '<main>Home</main>',
      seoFixture({
        robots: 'index',
        canonical: `${origin}/`,
        alternates: [
          { hreflang: 'en', href: `${origin}/` },
          { hreflang: 'es', href: `${origin}/es/` },
          { hreflang: 'x-default', href: `${origin}/` },
        ],
        structuredData: [
          {
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: 'Walfolio',
            url: `${origin}/`,
            inLanguage: 'en',
          },
        ],
      }),
    );

    expect(output.match(/name="robots"/g)).toHaveLength(1);
    expect(output).toContain('content="index, follow"');
    expect(output.match(/rel="canonical"/g)).toHaveLength(1);
    expect(output.match(/rel="alternate"/g)).toHaveLength(3);
    expect(output.match(/application\/ld\+json/g)).toHaveLength(1);
  });

  it('preserves pre-existing favicon and theme-color tags without duplicating them', () => {
    const faviconShell = shell.replace(
      '<title>Walfolio</title>',
      [
        '<link rel="icon" href="/logo.svg" type="image/svg+xml" />',
        '<meta name="theme-color" content="#0B1215" />',
        '<title>Walfolio</title>',
      ].join('\n    '),
    );

    const output = injectPrerenderedHtml(faviconShell, '<h1>Walday</h1>', seoFixture());

    expect(output.match(/rel="icon"/g)).toHaveLength(1);
    expect(output).toContain('<link rel="icon" href="/logo.svg" type="image/svg+xml" />');
    expect(output.match(/name="theme-color"/g)).toHaveLength(1);
    expect(output).toContain('<meta name="theme-color" content="#0B1215" />');
  });

  it('writes each published target through the injected shell', async () => {
    const writes: { path: string; contents: string }[] = [];

    const written = await prerenderPages({
      outDir: '/virtual/dist',
      targets: publishedTargets,
      readFileFn: () => Promise.resolve(shell),
      writeFileFn: (path, contents) => {
        writes.push({ path, contents });
        return Promise.resolve();
      },
      render: (target) => Promise.resolve(`<main>${target.pairId}:${target.locale}</main>`),
      metadata: (target) =>
        Promise.resolve(
          seoFixture({
            lang: target.locale,
            title: `Title ${target.pairId}`,
            robots: target.pairId === 'home' ? 'index' : 'noindex',
          }),
        ),
    });

    expect(written).toHaveLength(publishedTargets.length);
    expect(writes).toHaveLength(publishedTargets.length);
    expect(writes[0]?.path.replaceAll('\\', '/')).toContain('/virtual/dist/index.html');
    expect(writes[1]?.contents).toContain('lang="es"');
    expect(writes[1]?.contents).toContain('home:es');
  });
});

describe('prerendered Walplay detail pages', () => {
  it('renders locale-correct Walplay content, sources, and seven gallery images', () => {
    const english = renderPageForPath('walplay', 'en');
    const spanish = renderPageForPath('walplay', 'es');

    expect(english).toContain('Your personal companion for discovering what to watch.');
    expect(spanish).toContain('Tu compañero personal para descubrir qué ver.');
    expect(english).toContain('Features &amp; Capabilities');
    expect(spanish).toContain('Funciones y capacidades');
    expect(english).toContain('/projects/walplay/en/home.png');
    expect(spanish).toContain('/projects/walplay/es/home.png');
    expect(english).not.toContain('/projects/walplay/es/home.png');
    expect(spanish).not.toContain('/projects/walplay/en/home.png');
    expect(english.match(/data-gallery-image=/g)).toHaveLength(7);
    expect(spanish.match(/data-gallery-image=/g)).toHaveLength(7);
  });

  it('keeps the rendered body free of head metadata', () => {
    const english = renderPageForPath('walplay', 'en');
    const spanish = renderPageForPath('walplay', 'es');

    for (const html of [english, spanish]) {
      expect(html).not.toContain('Content pending owner approval');
      expect(html).not.toContain('rel="canonical"');
      expect(html).not.toContain('hreflang');
    }

    expect(english).toContain('href="/products/walday"');
    expect(spanish).toContain('href="/es/products/walday"');
  });
});
