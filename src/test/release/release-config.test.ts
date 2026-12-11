import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

type ChangelogSection = {
  type?: string;
  section?: string;
  hidden?: boolean;
};

type PackageConfig = {
  'release-type'?: string;
};

type ReleaseConfig = {
  'release-type'?: string;
  'include-component-in-tag'?: boolean;
  'release-as'?: string;
  draft?: boolean;
  prerelease?: boolean;
  packages?: Record<string, PackageConfig>;
  'changelog-sections'?: ChangelogSection[];
  plugins?: unknown[];
  'bump-minor-pre-major'?: boolean;
  'separate-pull-requests'?: boolean;
};

const repoRoot = process.cwd();

const readConfig = (): ReleaseConfig =>
  JSON.parse(readFileSync(join(repoRoot, 'release-please-config.json'), 'utf8')) as ReleaseConfig;

const readManifest = (): Record<string, string> =>
  JSON.parse(readFileSync(join(repoRoot, '.release-please-manifest.json'), 'utf8')) as Record<
    string,
    string
  >;

type PackageJson = {
  version?: string;
};

const readPackageVersion = (): string | undefined => {
  const packageJson = JSON.parse(
    readFileSync(join(repoRoot, 'package.json'), 'utf8'),
  ) as PackageJson;

  return packageJson.version;
};

describe('Release Please configuration', () => {
  it('parses and declares exactly one root node package', () => {
    const config = readConfig();
    const packages = config.packages ?? {};

    expect(Object.keys(packages)).toEqual(['.']);
    expect(packages['.']?.['release-type']).toBe('node');
    expect(config['release-type']).toBe('node');
  });

  it('declares a valid bootstrap override when release-as is present', () => {
    const releaseAs = readConfig()['release-as'];

    if (releaseAs !== undefined) {
      expect(releaseAs).toMatch(/^\d+\.\d+\.\d+$/);
    }
  });

  it('creates component-free v tags and published, non-prerelease releases', () => {
    const config = readConfig();

    expect(config['include-component-in-tag']).toBe(false);
    expect(config.draft).toBe(false);
    expect(config.prerelease).toBe(false);
  });

  it('shows feat, fix, and perf sections and hides every other approved type', () => {
    const sections = readConfig()['changelog-sections'] ?? [];
    const sectionFor = (type: string) => sections.find((section) => section.type === type);

    for (const type of ['feat', 'fix', 'perf']) {
      expect(sectionFor(type)).toBeDefined();
      expect(sectionFor(type)?.hidden).not.toBe(true);
    }

    for (const type of ['docs', 'style', 'test', 'build', 'ci', 'chore', 'refactor']) {
      expect(sectionFor(type)?.hidden).toBe(true);
    }
  });

  it('does not enable single-package-incompatible options', () => {
    const config = readConfig();

    expect(config.plugins).toBeUndefined();
    expect(config['bump-minor-pre-major']).toBeUndefined();
    expect(config['separate-pull-requests']).toBeUndefined();
  });

  it('records one root manifest entry matching the package version', () => {
    const packageVersion = readPackageVersion();

    expect(packageVersion).toMatch(/^\d+\.\d+\.\d+$/);
    expect(readManifest()).toEqual({ '.': packageVersion });
  });
});
