# Contract: Validators and Verification Scripts

**Feature**: `018-release-management-foundation`

All scripts are dependency-free: POSIX/bash utilities, `git`, `gh`, and Node built-ins only. All
exit non-zero on failure and print an actionable message.

## `scripts/ci/conventional-commit.sh`

Sourceable library; also executable for a single message.

| Contract | Value |
| --- | --- |
| Functions | `validate_header <text>`, `validate_message <file>`, `validate_footer <body-file>` |
| Header regex | `^(feat|fix|refactor|test|docs|style|perf|build|ci|chore)(\([a-z0-9._/-]+\))?!?: .+` |
| Length | Header ≤ 100 characters. |
| Period | Header must not end with `.`. |
| Breaking | `!` in header, or a line starting with `BREAKING CHANGE:` / `BREAKING-CHANGE:` and a non-empty description. |
| Prose mention | A token not at the start of a line is ignored. |
| Empty footer | Any token line with no description fails (FR-003). |
| Output | On failure: rule name, offending text, and the expected form (FR-003). |

## `scripts/ci/validate-commit-messages.sh`

| Aspect | Contract |
| --- | --- |
| Modes | Git-range mode (CI, existing env contract) and `--message-file <path>` (hook/fixtures). |
| Env (range) | `EVENT_NAME`, `BASE_SHA`, `HEAD_SHA`, `BEFORE_SHA`, `AFTER_SHA` (unchanged). |
| Range | PR: `base..head`; push: `before..after` or pushed commit; dispatch: `HEAD`. Merge commits excluded. |
| Failure | Names the commit, offending text, and rule; exits 1. |
| Success | "Commit message validation passed." or "No non-merge commits to validate." |
| Parity | Same grammar as `.husky/commit-msg` (commitlint) for every fixture (FR-008, AC-006). |

## `scripts/ci/validate-pr-title.sh`

| Aspect | Contract |
| --- | --- |
| Env | `PR_TITLE` (required), `BASE_REF` (required). |
| Rule | Apply header grammar including `!`; no footer requirement. |
| Base `develop` | Invalid → exit 1 with allowed types and `type(scope): description`. |
| Other base | Print notice; exit 0 (FR-005). |
| Missing env | Fail closed with a message naming the missing variable. |
| Untrusted input | Read from environment only; never eval or inline. |

## `scripts/ci/check-release-bootstrap.sh`

| Aspect | Contract |
| --- | --- |
| Modes | Default (PR check), `--tagging` (release workflow guard). |
| Inputs | `release-please-config.json` at the repository root; tags via `git tag -l 'v*'`. |
| Fail | Non-empty `release-as` AND at least one `v*` tag exists. |
| Message | Names `release-as` cleanup as the required action (FR-021). |
| Pass | No `release-as`, or no tag. |
| PR-only | The workflow job runs on `pull_request` only (FR-021). |

## `scripts/release/verify-release.ts`

| Aspect | Contract |
| --- | --- |
| Runtime | `node scripts/release/verify-release.ts` (Node 26 native type stripping). |
| Env | `GH_TOKEN` (required), `RELEASE_TAG` or positional tag, `GITHUB_TOKEN` never used. |
| Order | (1) tag regex `^v\d+\.\d+\.\d+$`; (2) release exists; (3) published; (4) not draft; (5) not prerelease; (6) release tag equals requested tag; (7) HEAD equals tag commit; (8) tag commit ancestor of `origin/main`; (9) `v` + `package.json` version equals tag. |
| Assertion failure | Exit non-zero with the assertion name and observed/expected values (FR-036). |
| Missing token | Exit non-zero naming `GH_TOKEN` before any `gh` call. |
| `gh` failure | Exit non-zero; does not assume authorization (Edge Cases). |
| Testability | `runCommand` injection; pure assertion functions exported for fixtures. |
| Side effects | Read-only: no tag, release, deploy, or remote mutation. |

## Test fixture contract (`src/test/release/`)

| Fixture suite | Covers |
| --- | --- |
| `commit-grammar.test.ts` | Valid header, `!`, both footer forms, empty footer, 101-char subject, trailing period, unknown type, uppercase scope, prose mention (FR-009, AC-001, AC-002). |
| `commit-grammar.parity.test.ts` | CI validator vs. commitlint hook result per fixture (FR-008, AC-006). |
| `pr-title-validation.test.ts` | `develop` fail/pass, other base notice, missing env (AC-003). |
| `release-bootstrap.test.ts` | `release-as` + tag fails, cleanup passes, push does not run (AC-011). |
| `release-config.test.ts` | Config parses; one root `node` package; `release-as`; component-free tags; manifest `0.0.0` (AC-008, AC-009 config side). |
| `wrangler-config.test.ts` | JSONC tolerance; `walfolio`, `./dist`, `drop-trailing-slash`, `404-page`; no `main`/`routes`/`bindings`/`env` (AC-012). |
| `verify-release.test.ts` | Each assertion fails for exactly its reason; missing token; `gh` failure (AC-014, AC-015, AC-030). |
