#!/usr/bin/env node
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const distDirectory = join(process.cwd(), 'dist');

if (!existsSync(distDirectory)) {
  console.error('[preview-isolation] dist/ not found. Run `npm run build` first.');
  process.exit(2);
}

const listFiles = (directory) =>
  readdirSync(directory).flatMap((entry) => {
    const absolute = join(directory, entry);
    return statSync(absolute).isDirectory() ? listFiles(absolute) : [absolute];
  });

const textExtensions = new Set(['.css', '.html', '.js', '.json', '.map', '.svg', '.txt']);

const forbiddenFilePatterns = [/preview/i];

const forbiddenContent = [
  'Development preview — provisional',
  'data-preview-banner',
  'preview-en.mp4',
  'preview-es.mp4',
  'English video placeholder',
  'Spanish video placeholder',
  'Contact action placeholder',
  'Video introductions — development preview',
  'Capability placeholder 1',
];

const violations = [];

for (const file of listFiles(distDirectory)) {
  const relativePath = relative(distDirectory, file);

  for (const pattern of forbiddenFilePatterns) {
    if (pattern.test(relativePath)) {
      violations.push(`${relativePath}: forbidden preview file name`);
    }
  }

  const extension = relativePath.slice(relativePath.lastIndexOf('.'));
  if (!textExtensions.has(extension)) {
    continue;
  }

  const content = readFileSync(file, 'utf8');
  for (const marker of forbiddenContent) {
    if (content.includes(marker)) {
      violations.push(`${relativePath}: contains "${marker}"`);
    }
  }
}

if (violations.length > 0) {
  console.error('[preview-isolation] production build contains preview artifacts:');
  for (const violation of violations) {
    console.error(`  - ${violation}`);
  }
  process.exit(1);
}

console.log('[preview-isolation] PASS: no preview artifacts in dist/');
