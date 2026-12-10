#!/usr/bin/env bash
set -euo pipefail

# Validate Conventional Commits messages without external dependencies.
#
# Modes:
#   --message-file <path>   Validate a single commit message file (fixtures, hook parity).
#   range mode (default)    Validate non-merge commits for the current CI event using
#                           EVENT_NAME/BASE_SHA/HEAD_SHA/BEFORE_SHA/AFTER_SHA.
#
# The header grammar is shared with the PR title validator through
# scripts/ci/conventional-commit.sh.

script_dir="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
# shellcheck source=scripts/ci/conventional-commit.sh
. "${script_dir}/conventional-commit.sh"

event="${EVENT_NAME:-}"
zero_sha='0000000000000000000000000000000000000000'

collect_commits() {
  case "$event" in
    pull_request)
      : "${BASE_SHA:?BASE_SHA is required for pull_request}"
      : "${HEAD_SHA:?HEAD_SHA is required for pull_request}"
      git rev-list --no-merges "${BASE_SHA}..${HEAD_SHA}"
      ;;
    push)
      local before="${BEFORE_SHA:-}"
      local after="${AFTER_SHA:-}"

      if [ -z "$after" ] || [ "$after" = "$zero_sha" ]; then
        return 0
      fi

      if [ -z "$before" ] || [ "$before" = "$zero_sha" ]; then
        git rev-list --no-merges -n 1 "$after"
      else
        git rev-list --no-merges "${before}..${after}"
      fi
      ;;
    *)
      git rev-list --no-merges -n 1 HEAD
      ;;
  esac
}

if [ "${1:-}" = "--message-file" ]; then
  if [ -z "${2:-}" ]; then
    echo "::error::--message-file requires a path."
    exit 1
  fi

  if [ "$#" -ne 2 ]; then
    echo "::error::--message-file accepts exactly one path."
    exit 1
  fi

  if validate_message "$2"; then
    echo "Commit message validation passed."
    exit 0
  fi

  echo "Allowed types: ${CONVENTIONAL_ALLOWED_TYPES}."
  echo "Expected form: ${CONVENTIONAL_EXPECTED_FORM}"
  exit 1
fi

if [ "$#" -ne 0 ]; then
  echo "::error::Unknown argument '$1'. Use --message-file <path> or no arguments."
  exit 1
fi

commits="$(collect_commits)"
status=0
work_dir="$(mktemp -d)"
trap 'rm -rf "${work_dir}"' EXIT

while IFS= read -r commit; do
  [ -n "$commit" ] || continue

  message_file="${work_dir}/message"
  git log -1 --format=%B "$commit" > "$message_file"

  if ! validate_message "$message_file"; then
    echo "::error::Commit $commit failed Conventional Commits validation."
    status=1
  fi
done <<< "$commits"

if [ "$status" -ne 0 ]; then
  echo "Allowed types: ${CONVENTIONAL_ALLOWED_TYPES}."
  echo "Expected form: ${CONVENTIONAL_EXPECTED_FORM}"
  exit 1
fi

if [ -z "$commits" ]; then
  echo "No non-merge commits to validate."
else
  echo "Commit message validation passed."
fi
