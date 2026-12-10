// Conventional Commits grammar for the local commit-msg hook.
//
// This config must agree with scripts/ci/conventional-commit.sh, which the CI
// validators source. The parity test runs every fixture through both paths.

const scopeFormat = ({ scope }) => {
  if (scope === null || scope === undefined || scope === '') {
    return [true];
  }

  return /^[a-z0-9._/-]+$/.test(scope)
    ? [true]
    : [false, 'scope must use lowercase letters, digits, ".", "_", "/", or "-"'];
};

/**
 * Reject a line-leading BREAKING CHANGE: or BREAKING-CHANGE: token with an empty
 * description. A mid-line prose mention is not a footer and is ignored.
 */
const emptyBreakingFooter = ({ raw }) => {
  const lines = String(raw ?? '').split('\n');

  for (const line of lines) {
    const match = /^(BREAKING[ ]CHANGE|BREAKING-CHANGE):(.*)$/.exec(line);
    if (match === null) {
      continue;
    }

    const description = (match[2] ?? '').trim();
    if (description.length === 0) {
      return [false, 'a breaking-change footer must have a non-empty description'];
    }
  }

  return [true];
};

module.exports = {
  extends: ['@commitlint/config-conventional'],
  plugins: [
    {
      rules: {
        'scope-format': scopeFormat,
        'breaking-change-footer-not-empty': emptyBreakingFooter,
      },
    },
  ],
  rules: {
    'type-enum': [
      2,
      'always',
      ['feat', 'fix', 'refactor', 'test', 'docs', 'style', 'perf', 'build', 'ci', 'chore'],
    ],
    'scope-format': [2, 'always'],
    'breaking-change-footer-not-empty': [2, 'always'],
  },
};
