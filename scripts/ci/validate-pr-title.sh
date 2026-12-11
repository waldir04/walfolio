#!/usr/bin/env bash
set -euo pipefail

# Validate a Pull Request title with the shared Conventional Commits grammar.
#
# PR_TITLE and BASE_REF are read from the environment only. The title is enforced
# when the base branch is develop; any other base reports success with a notice so
# the required check stays green (release and other PRs are not blocked here).

script_dir="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
# shellcheck source=scripts/ci/conventional-commit.sh
. "${script_dir}/conventional-commit.sh"

if [ -z "${PR_TITLE:-}" ]; then
  echo "::error::PR_TITLE is required in the environment."
  exit 1
fi

if [ -z "${BASE_REF:-}" ]; then
  echo "::error::BASE_REF is required in the environment."
  exit 1
fi

if [ "$BASE_REF" != "develop" ]; then
  echo "::notice::PR title validation applies only to develop; base '$BASE_REF' is not enforced."
  exit 0
fi

if validate_header "$PR_TITLE"; then
  echo "PR title validation passed."
  exit 0
fi

echo "Allowed types: ${CONVENTIONAL_ALLOWED_TYPES}."
echo "Expected form: ${CONVENTIONAL_EXPECTED_FORM}"
exit 1
