import { spawnSync } from 'node:child_process';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const repoRoot = process.cwd();
const validator = join(repoRoot, 'scripts/ci/validate-commit-messages.sh');
const fixturesDir = join(repoRoot, 'src/test/release/fixtures');

type ValidatorResult = {
  status: number;
  output: string;
};

const runValidator = (fixture: string): ValidatorResult => {
  const result = spawnSync('bash', [validator, '--message-file', join(fixturesDir, fixture)], {
    cwd: repoRoot,
    encoding: 'utf8',
  });

  return {
    status: result.status ?? 1,
    output: `${result.stdout ?? ''}${result.stderr ?? ''}`,
  };
};

describe('Conventional Commits grammar (shell validator)', () => {
  it.each([
    ['a valid header', 'commit-valid.txt'],
    ['a breaking ! marker', 'commit-bang.txt'],
    ['a BREAKING CHANGE footer', 'commit-breaking-footer.txt'],
    ['a BREAKING-CHANGE footer', 'commit-breaking-hyphen-footer.txt'],
    ['a mid-line prose mention', 'commit-prose-mention.txt'],
  ])('accepts %s', (_label, fixture) => {
    const result = runValidator(fixture);

    expect(result.status).toBe(0);
    expect(result.output).toContain('Commit message validation passed.');
  });

  it.each([
    ['an empty breaking footer', 'commit-empty-footer.txt', 'breaking-footer-empty'],
    ['a 101-character subject', 'commit-long-subject.txt', 'header-max-length'],
    ['a trailing period', 'commit-trailing-period.txt', 'header-trailing-period'],
    ['an unknown type', 'commit-unknown-type.txt', 'header-format'],
    ['an uppercase scope', 'commit-uppercase-scope.txt', 'header-format'],
  ])('rejects %s and names the rule', (_label, fixture, ruleName) => {
    const result = runValidator(fixture);

    expect(result.status).toBe(1);
    expect(result.output).toContain(ruleName);
    expect(result.output).toContain('Expected form: type(scope): description');
  });
});
