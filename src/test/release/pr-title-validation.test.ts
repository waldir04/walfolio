import { spawnSync } from 'node:child_process';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const repoRoot = process.cwd();
const validator = join(repoRoot, 'scripts/ci/validate-pr-title.sh');

type PrTitleEnvironment = {
  PR_TITLE?: string;
  BASE_REF?: string;
};

type PrTitleResult = {
  status: number;
  output: string;
};

const runPrTitle = ({ PR_TITLE, BASE_REF }: PrTitleEnvironment): PrTitleResult => {
  const env: NodeJS.ProcessEnv = { ...process.env };
  delete env.PR_TITLE;
  delete env.BASE_REF;

  if (PR_TITLE !== undefined) {
    env.PR_TITLE = PR_TITLE;
  }
  if (BASE_REF !== undefined) {
    env.BASE_REF = BASE_REF;
  }

  const result = spawnSync('bash', [validator], { cwd: repoRoot, encoding: 'utf8', env });

  return {
    status: result.status ?? 1,
    output: `${result.stdout ?? ''}${result.stderr ?? ''}`,
  };
};

describe('PR title validation', () => {
  it('fails a non-conventional title on develop and lists allowed types', () => {
    const result = runPrTitle({ BASE_REF: 'develop', PR_TITLE: 'add new section' });

    expect(result.status).toBe(1);
    expect(result.output).toContain('header-format');
    expect(result.output).toContain('Allowed types:');
  });

  it('accepts a conventional title on develop', () => {
    const result = runPrTitle({
      BASE_REF: 'develop',
      PR_TITLE: 'feat(017): implement card polish',
    });

    expect(result.status).toBe(0);
    expect(result.output).toContain('PR title validation passed.');
  });

  it('accepts a breaking title on develop', () => {
    const result = runPrTitle({
      BASE_REF: 'develop',
      PR_TITLE: 'feat(api)!: drop legacy endpoint',
    });

    expect(result.status).toBe(0);
  });

  it('reports success with a notice for any base other than develop', () => {
    const result = runPrTitle({ BASE_REF: 'main', PR_TITLE: 'add new section' });

    expect(result.status).toBe(0);
    expect(result.output).toContain('::notice::');
    expect(result.output).toContain("base 'main'");
  });

  it('fails closed when PR_TITLE is missing', () => {
    const result = runPrTitle({ BASE_REF: 'develop' });

    expect(result.status).toBe(1);
    expect(result.output).toContain('PR_TITLE');
  });

  it('fails closed when BASE_REF is missing', () => {
    const result = runPrTitle({ PR_TITLE: 'feat: add thing' });

    expect(result.status).toBe(1);
    expect(result.output).toContain('BASE_REF');
  });
});
