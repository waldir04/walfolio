#!/usr/bin/env bash
set -euo pipefail

# Guard the first-release bootstrap.
#
# release-as pins the first release to 1.0.0. Once a v* tag exists the key must be
# removed; otherwise the tagging run could try to publish a duplicate release.
#
# Modes:
#   (default)   Pull Request check (Release bootstrap check job).
#   --tagging   Guard step at the start of the release workflow.
#
# Exit 1 only when release-as is non-empty AND at least one v* tag exists.

mode='pull-request'

if [ "${1:-}" = '--tagging' ]; then
  mode='tagging'
elif [ "$#" -ne 0 ]; then
  echo "::error::Unknown argument '$1'. Use no arguments or --tagging."
  exit 1
fi

repo_root="$(git rev-parse --show-toplevel 2>/dev/null)" || {
  echo "::error::Release bootstrap check must run inside a Git repository."
  exit 1
}

config_file="${repo_root}/release-please-config.json"

if [ ! -f "$config_file" ]; then
  echo "::error::release-please-config.json was not found at the repository root."
  exit 1
fi

release_as=''
if grep -Eq '"release-as"[[:space:]]*:' "$config_file"; then
  release_as="$(
    sed -nE 's/.*"release-as"[[:space:]]*:[[:space:]]*"([^"]*)".*/\1/p' "$config_file" | head -n1
  )"
fi

matching_tags="$(git tag -l 'v*')"

if [ -n "$release_as" ] && [ -n "$matching_tags" ]; then
  echo "::error::release-as is still '$release_as' while a matching release tag exists."
  echo "Matching tags:"
  printf '  %s\n' "$matching_tags"
  echo "Required cleanup: remove the \"release-as\" key from release-please-config.json after the first release."
  echo "Release bootstrap check failed in ${mode} mode."
  exit 1
fi

if [ -n "$release_as" ]; then
  echo "Release bootstrap check passed: release-as is '$release_as' and no v* tag exists."
else
  echo "Release bootstrap check passed: release-as is not set."
fi
