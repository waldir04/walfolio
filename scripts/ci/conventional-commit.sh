#!/usr/bin/env bash
# Shared Conventional Commits grammar.
#
# Source this file from CI validators so the commit range check and the PR title
# check accept the exact same header shape. The local commit-msg hook uses
# commitlint (see commitlint.config.cjs); commit-grammar.parity.test.ts keeps the
# two implementations in agreement.
#
# This library is dependency-free and does not change the caller's shell options.

CONVENTIONAL_TYPES='feat|fix|refactor|test|docs|style|perf|build|ci|chore'
CONVENTIONAL_HEADER_PATTERN="^(${CONVENTIONAL_TYPES})(\([a-z0-9._/-]+\))?!?: .+"
CONVENTIONAL_MAX_HEADER_LENGTH=100
CONVENTIONAL_EXPECTED_FORM='type(scope): description'
CONVENTIONAL_ALLOWED_TYPES='feat, fix, refactor, test, docs, style, perf, build, ci, chore'

conventional_fail() {
  printf 'conventional-commit: %s\n' "$*" >&2
}

# validate_header <text>
# Exit 0 when the text is a valid Conventional Commits header, 1 otherwise.
validate_header() {
  local text="${1-}"
  local status=0

  if [ -z "$text" ]; then
    conventional_fail \
      "rule=header-empty: header is empty. Expected ${CONVENTIONAL_EXPECTED_FORM}."
    return 1
  fi

  if [ "${#text}" -gt "$CONVENTIONAL_MAX_HEADER_LENGTH" ]; then
    conventional_fail \
      "rule=header-max-length: '${text}' is ${#text} characters. Expected at most ${CONVENTIONAL_MAX_HEADER_LENGTH}."
    status=1
  fi

  if [[ "$text" == *"." ]]; then
    conventional_fail \
      "rule=header-trailing-period: '${text}' ends with a period. Expected no trailing period."
    status=1
  fi

  if [[ ! "$text" =~ $CONVENTIONAL_HEADER_PATTERN ]]; then
    conventional_fail \
      "rule=header-format: '${text}' is not '${CONVENTIONAL_EXPECTED_FORM}'. Allowed types: ${CONVENTIONAL_ALLOWED_TYPES}."
    status=1
  fi

  return "$status"
}

# validate_footer <body-file>
# Reject a line-leading BREAKING CHANGE: or BREAKING-CHANGE: token with no
# description. Mid-line prose mentions are ignored.
validate_footer() {
  local body_file="${1-}"
  local status=0
  local line description

  if [ ! -f "$body_file" ]; then
    conventional_fail "rule=footer-file: '${body_file}' does not exist."
    return 1
  fi

  while IFS= read -r line || [ -n "$line" ]; do
    if [[ "$line" =~ ^(BREAKING[[:space:]]CHANGE|BREAKING-CHANGE):(.*)$ ]]; then
      description="${BASH_REMATCH[2]}"
      if [ -z "${description//[[:space:]]/}" ]; then
        conventional_fail \
          "rule=breaking-footer-empty: '${line}' has no description. Expected 'BREAKING CHANGE: description'."
        status=1
      fi
    fi
  done < "$body_file"

  return "$status"
}

# validate_message <file>
# Validate the first line as a header and any breaking-change footer in the file.
validate_message() {
  local message_file="${1-}"
  local header=''
  local status=0

  if [ ! -f "$message_file" ]; then
    conventional_fail "rule=message-file: '${message_file}' does not exist."
    return 1
  fi

  IFS= read -r header < "$message_file" || header=''

  validate_header "$header" || status=1
  validate_footer "$message_file" || status=1

  return "$status"
}

conventional_main() {
  case "${1-}" in
    --message)
      if [ -z "${2-}" ]; then
        conventional_fail 'usage: conventional-commit.sh --message <file>'
        return 2
      fi
      validate_message "$2"
      ;;
    --header)
      if [ -z "${2-}" ]; then
        conventional_fail 'usage: conventional-commit.sh --header <text>'
        return 2
      fi
      validate_header "$2"
      ;;
    *)
      conventional_fail 'usage: conventional-commit.sh --message <file> | --header <text>'
      return 2
      ;;
  esac
}

if [[ "${BASH_SOURCE[0]}" == "${0}" ]]; then
  conventional_main "$@"
fi
