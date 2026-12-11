import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

/**
 * Post-build verification: published English/Spanish documents are present and prerendered, and no
 * preview document or preview-named asset leaks into `dist/`. Fails clearly when `dist/` is absent.
 */
const dist = join(process.cwd(), 'dist');

if (!existsSync(dist)) {
  throw new Error('Post-build check failed: dist/ does not exist. Run `vite build` first.');
}

const requiredDocuments = [
  'index.html',
  'es/index.html',
  'products/walday/index.html',
  'es/products/walday/index.html',
  'products/walplay/index.html',
  'es/products/walplay/index.html',
  '404.html',
  'es/404.html',
];

const failures = [];

if (!existsSync(join(dist, 'logo.svg'))) {
  failures.push('missing favicon asset dist/logo.svg');
}

for (const siteFile of ['robots.txt', 'sitemap.xml']) {
  if (!existsSync(join(dist, siteFile))) {
    failures.push(`missing generated SEO site file dist/${siteFile}`);
  }
}

const approvedIcon =
  /<link\b(?=[^>]*\brel="icon")(?=[^>]*\bhref="\/logo\.svg")(?=[^>]*\btype="image\/svg\+xml")[^>]*>/i;
const approvedThemeColor =
  /<meta\b(?=[^>]*\bname="theme-color")(?=[^>]*\bcontent="#0B1215")[^>]*>/i;
const unapprovedIcon =
  /apple-touch-icon|rel="mask-icon"|rel="manifest"|type="image\/(?:png|jpe?g|gif|webp|x-icon)"|rel="icon"[^>]*href="[^"]+\.(?:png|jpe?g|gif|ico|webp|avif)"/i;

for (const document of requiredDocuments) {
  const path = join(dist, document);

  if (!existsSync(path)) {
    failures.push(`missing published document dist/${document}`);
    continue;
  }

  const html = readFileSync(path, 'utf8');
  const spanish = document.startsWith('es/');

  if (!html.includes(`<html lang="${spanish ? 'es' : 'en'}">`)) {
    failures.push(`dist/${document} does not declare the expected document language`);
  }

  if (!document.endsWith('404.html') && !html.includes('data-prerendered="true"')) {
    failures.push(`dist/${document} is not prerendered`);
  }

  if ((html.match(/\brel="icon"/g) ?? []).length !== 1 || !approvedIcon.test(html)) {
    failures.push(`dist/${document} must contain exactly one approved /logo.svg icon link`);
  }

  if ((html.match(/\bname="theme-color"/g) ?? []).length !== 1 || !approvedThemeColor.test(html)) {
    failures.push(`dist/${document} must contain exactly one #0B1215 theme-color meta`);
  }

  if (unapprovedIcon.test(html)) {
    failures.push(`dist/${document} contains an unapproved icon variant`);
  }
}

const listFiles = (directory) =>
  readdirSync(directory).flatMap((entry) => {
    const absolute = join(directory, entry);
    return statSync(absolute).isDirectory() ? listFiles(absolute) : [absolute];
  });

const files = listFiles(dist).map((file) => relative(dist, file));

for (const forbidden of ['preview.html', 'es/preview.html']) {
  if (files.includes(forbidden)) {
    failures.push(`preview document dist/${forbidden} must not ship`);
  }
}

for (const file of files) {
  if (/(^|\/)preview[^/]*$/i.test(file)) {
    failures.push(`preview-named file dist/${file} must not ship`);
  }
}

if (failures.length > 0) {
  throw new Error(`Post-build check failed:\n- ${failures.join('\n- ')}`);
}

process.stdout.write(
  `Post-build check passed: ${requiredDocuments.length} published documents, no preview output.\n`,
);
