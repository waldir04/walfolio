import { spawnSync } from 'node:child_process';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const repoRoot = process.cwd();
const validator = join(repoRoot, 'scripts/ci/validate-commit-messages.sh');
const commitlintCli = join(repoRoot, 'node_modules/@commitlint/cli/cli.js');
const fixturesDir = join(repoRoot, 'src/test/release/fixtures');

const runValidator = (fixture: string): number => {
  const result = spawnSync('bash', [validator, '--message-file', join(fixturesDir, fixture)], {
    cwd: repoRoot,
    encoding: 'utf8',
  });

  return result.status ?? 1;
};

const runCommitlint = (fixture: string): number => {
  const result = spawnSync(
    process.execPath,
    [commitlintCli, '--edit', join(fixturesDir, fixture)],
    {
      cwd: repoRoot,
      encoding: 'utf8',
    },
  );

  return result.status ?? 1;
};

describe('Commit grammar parity', () => {
  it.each([
    'commit-valid.txt',
    'commit-bang.txt',
    'commit-breaking-footer.txt',
    'commit-breaking-hyphen-footer.txt',
    'commit-empty-footer.txt',
    'commit-long-subject.txt',
    'commit-trailing-period.txt',
    'commit-unknown-type.txt',
    'commit-uppercase-scope.txt',
    'commit-prose-mention.txt',
  ])('agrees on %s between the CI validator and the commitlint hook', (fixture) => {
    const validatorPassed = runValidator(fixture) === 0;
    const commitlintPassed = runCommitlint(fixture) === 0;

    expect(commitlintPassed).toBe(validatorPassed);
  });
});
