# Continuous Integration

Walfolio's CI is defined in `.github/workflows/`. It reuses the proven Walplay
architecture, adapted to a single application at the repository root.

## Current state

The application is **scaffolded** at the repository root: `package.json`, `package-lock.json`,
`.nvmrc` (pinning Node.js 26 LTS, `docs/decisions/D-001-nodejs-version.md`), application code, and
the canonical scripts exist.

Therefore:

- Branch-name validation runs and is real.
- Conventional Commits validation runs and is real.
- Application detection reports `present=true` and requires `package.json`, `package-lock.json`,
  and `.nvmrc` together.
- Application checks run `npm ci` followed by lint, format, typecheck, test, and build; they are
  not skipped.
- `axe-core` is a development-only dependency used by the test suite for automated accessibility
  assertions. Its `color-contrast` rule is disabled because jsdom has no layout engine, so contrast
  remains a manual check.

## Workflows

| Workflow | Trigger | Purpose |
| --- | --- | --- |
| `ci.yml` | Push to `develop` or `main`; PRs to those branches; manual dispatch | Branch naming, commit messages, PR title, release bootstrap, application detection, application checks |
| `pr-source-validation.yml` | PRs targeting `main` | Allows `develop` and the approved Release Please PR only |
| `release.yml` | Push to `main`; manual dispatch from `main` | Runs Release Please with a GitHub App token; never deploys |
| `deploy.yml` | Published GitHub Release; manual dispatch from `main` | Verifies the release and deploys the exact tag to Cloudflare |

All workflows declare `permissions: contents: read` unless stated; `release.yml` also has
`pull-requests: read`. `ci.yml` uses concurrency grouped by workflow and Git ref with
`cancel-in-progress: true`. `release.yml` and `deploy.yml` use static, non-cancelling concurrency
groups so a release or production deploy is never interrupted. Checkout uses `persist-credentials:
false` everywhere.

There are no path filters. Every push or pull request to `develop` or `main` runs the workflow,
including documentation-only changes.

## `ci.yml` jobs

### Branch name validation

Runs for every invocation. It uses `github.head_ref` for pull requests and `github.ref_name`
otherwise.

| Kind | Accepted format |
| --- | --- |
| Specification branch | `feat/NNN-slug`, `docs/NNN-slug` |
| Fix branch | `fix/slug`, `fix/NNN-slug` |
| Non-specification branch | `chore/slug`, `refactor/slug` |

When present, `NNN` is exactly three digits. `slug` is lowercase alphanumeric segments separated by
single hyphens. Uppercase letters, underscores, spaces, empty segments, repeated or trailing hyphens,
missing prefixes, and unsupported prefixes fail the job.

`develop` and `main` are exempt from topic-branch naming, both for pushes and for a
`develop` → `main` pull request. This prevents the release PR from failing the branch-name gate.

The automated Release Please Pull Request is also accepted, but only with the exact head branch
`release-please--branches--main` or its component-suffixed form
`release-please--branches--main--components--walfolio`, base `main`, the same head repository, and a
bot author or the `autorelease: pending` label. A human-authored branch with either name and no
label still fails. See ADR 0005.

The job validates format only. It does not verify that `specs/NNN-slug` exists or that the slug
matches a specification folder.

### Commit message validation

Runs for every invocation. It checks the Conventional Commits header of non-merge commits in
the relevant range:

- Pull request: `base.sha..head.sha`.
- Push: `before..after`, or the pushed commit when `before` is all zeros.
- Manual dispatch: the current `HEAD` commit.

The approved form is `type(scope): description`. The allowed types are `feat`, `fix`,
`refactor`, `test`, `docs`, `style`, `perf`, `build`, `ci`, and `chore`. Subjects must not exceed
100 characters or end with a period. Merge commits are ignored.

CI uses `scripts/ci/validate-commit-messages.sh`, a dependency-free validator that sources the
shared `scripts/ci/conventional-commit.sh` grammar. CI deliberately does not run commitlint: the
shell validator is the authoritative CI check, and local commit hooks run commitlint with the same
grammar and type list. Both accept `!` and the `BREAKING CHANGE:` / `BREAKING-CHANGE:` footer forms,
reject an empty footer, and reject uppercase scopes and trailing periods. The parity suite under
`src/test/release/` keeps the two implementations aligned.

### Validate PR title

Runs for every pull request (the job is gated to `pull_request` events). It reads `PR_TITLE` and
`BASE_REF` from the environment and runs `scripts/ci/validate-pr-title.sh`.

- Base `develop`: the title must be a conventional header, including `!` for a breaking change.
  An invalid title fails with the allowed types and the expected form.
- Any other base: the step reports success with a notice so the required check stays green. The
  Release PR and other non-`develop` Pull Requests are not blocked by title style here.

Untrusted title text is passed only through `env`, never interpolated into `run:`.

### Release bootstrap check

Runs for every pull request only. It checks out full history with tags and runs
`scripts/ci/check-release-bootstrap.sh`. The check fails when `release-as` is still present in
`release-please-config.json` **and** at least one `v*` tag exists, and names the required cleanup.
It passes otherwise. The job is gated with `github.event_name == 'pull_request'`, so it never runs
on pushes.

### Detect application

Runs for every invocation and produces `present=true` or `present=false`.

- `present=true` only when the root `package.json` exists.
- When `package.json` exists, `package-lock.json` and `.nvmrc` are required. A missing file fails
  the job.
- If `package.json` is absent, the job also checks the base revision. If `package.json` existed
  there and was removed, the job fails instead of silently skipping checks.
- If the base commit cannot be resolved, the job fails.
- When `package.json` is absent and did not exist at the base revision, the job logs that the
  application is not scaffolded and outputs `present=false`.

### Application checks

Runs only when `needs.detect.outputs.present == 'true'`. When the application is absent, this job
is skipped and does not claim that any check ran.

Steps, in order:

1. `npm ci` from the committed lockfile.
2. `npm run lint`
3. `npm run format:check`
4. `npm run typecheck`
5. `npm run test`
6. `npm run build`

Node.js is read from `.nvmrc`, and the npm cache is keyed to `package-lock.json`. Any failing
step fails the job. The job has a 30-minute timeout.

## `pr-source-validation.yml`

Runs on pull requests targeting `main`. It allows:

- head `develop` in the same repository; or
- head `release-please--branches--main` or
  `release-please--branches--main--components--walfolio` in the same repository when the author is a
  bot or the PR carries the `autorelease: pending` label (the exact predicate in ADR 0005).

Any other source branch, fork, or a human-authored Release Please branch without the label fails.
The job name `Validate PR Source Branch` is unchanged.

## `release.yml`

Runs on a push to `main` and on manual dispatch from `main` only. It has `contents: read` and
`pull-requests: read`; the GitHub App token carries write authority. It runs the
`check-release-bootstrap.sh --tagging` guard, mints an installation token from
`RELEASE_PLEASE_APP_ID` and `RELEASE_PLEASE_APP_PRIVATE_KEY`, and runs Release Please in manifest
mode. It contains no deploy, build, Cloudflare, npm publish, tag, or release step of its own, and
its concurrency group `release-please` never cancels a run.

## `deploy.yml`

Runs only on `release: published` and on manual dispatch from `main`. The job uses the `production`
Environment, `contents: read`, one non-cancelling concurrency group, and the boolean condition that
requires a non-draft, non-prerelease release or a `main` dispatch. It validates the tag, checks out
that exact tag, fetches `origin/main`, runs `scripts/release/verify-release.ts`, confirms the Worker
exists, then runs `npm ci`, the unchanged build, and `cloudflare/wrangler-action@v4.1.3` with
Wrangler `4.172.1`. No workflow expression uses `?`, `??`, or `?:`. See
`docs/release-management.md`.

## Application scaffolding requirements

Scaffolding is complete. These are the recorded requirements the delivered application satisfies.

### Node.js version

Node.js 26 LTS is approved (`docs/decisions/D-001-nodejs-version.md`) and MUST be pinned as `26`
in a root `.nvmrc` when scaffolding begins. Do not assume Walplay's version. The detection job
fails if `package.json` exists without `.nvmrc`.

### Lockfile

`package-lock.json` MUST be committed before `npm ci` can run.

### Scripts

The root `package.json` MUST expose the canonical contract:

```text
lint, format:check, typecheck, test, build
```

It also needs `"prepare": "husky"` for hook installation. `test` MUST run the suite with coverage
once the coverage configuration is in place. Do not create scripts that only echo success.

### Tooling dependencies

The approved tooling requires, at minimum:

- `eslint`, `prettier`, `typescript`
- `vitest`, `@vitest/coverage-v8`, `jsdom`
- `@testing-library/react`, `@testing-library/jest-dom`
- `axe-core` (development-only automated accessibility assertions)
- `husky`, `lint-staged`
- `@commitlint/cli`, `@commitlint/config-conventional`

ESLint and Prettier configuration files exist with the application; the staged lint and format
commands depend on them. Application dependencies are separate. Versions and the lockfile were
selected and committed together on Node.js 26. These dependencies are installed and locked;
`axe-core` remains development-only tooling.

## Local development

The application and its canonical scripts are available locally.

```bash
# Topic branch, for example
git checkout -b chore/ci-infrastructure

# Validate the current commit message shape
EVENT_NAME=workflow_dispatch bash scripts/ci/validate-commit-messages.sh
```

With the application scaffolded and Node.js 26 selected:

```bash
nvm use
npm ci
npm run lint
npm run format:check
npm run typecheck
npm run test
npm run build
```

The same commands are the pre-push gate and the CI application gate.

## Git hooks

Hook files exist under `.husky/`:

| Hook | Action |
| --- | --- |
| `pre-commit` | Runs lint-staged on staged files |
| `commit-msg` | Runs commitlint on the commit message |
| `pre-push` | Runs `lint`, `format:check`, `typecheck`, `test`, `build` |

`lint-staged` is configured in `.lintstagedrc.json`: Prettier formats supported files and ESLint
runs on staged JavaScript/TypeScript files with `--max-warnings 0`.

Commitlint is configured in `commitlint.config.cjs`. It extends
`@commitlint/config-conventional` and overrides `type-enum` to the types approved by the
constitution.

The hooks are inert until the root `package.json`, Husky, and the tooling dependencies are
installed. They must not be bypassed with `--no-verify` unless the user explicitly authorizes it.
If a hook fails, fix the cause and create a new commit.

## Required GitHub repository settings

These settings are **not** applied by this change and cannot be configured from a workflow file.
A repository administrator applies them in GitHub.

Recommended:

1. Enable Actions with read-only default workflow permissions.
2. Protect `develop` and `main` with a pull request requirement.
3. Require the `Branch name validation`, `Commit message validation`, `Validate PR title`, and
   `Release bootstrap check` checks.
4. Require `Application checks` only after the application is scaffolded and `package.json`
   exists. Until then, the job is skipped and must not be treated as proof of quality.
5. Enable “Require branches to be up to date before merging.”
6. Consider blocking administrator bypass.
7. Confirm `main` allows merge commits for `develop` → `main` (P-06) and add a tag ruleset that
   lets the Release Please App create `v*` tags while restricting updates and deletion (P-08).

Do not configure branch protection through external APIs as part of feature work.

## Current branch state

- `develop` exists locally and on `origin`.
- `chore/initial-project-documentation` exists locally and on `origin`.
- Local `develop` and `chore/initial-project-documentation` share the base commit `d2aa921`.
- `origin/develop` contains a merge commit for the initial documentation branch.
- `main` exists on `origin`. `develop` → `main` uses merge commits; see ADR 0005.

## Limitations and external requirements

- Hosting and deployment are selected as GitHub Actions plus Cloudflare in ADR 0005; owner
  ratification under Principle XIII is pending.
- Release and deployment automation depend on external settings and secrets P-01–P-13, which remain
  owner actions and are not configured by a workflow.
- No backend job or backend configuration exists; the MVP has no backend.
- Application checks cover the scaffolded application. They are skipped only when the application
  is genuinely absent.
- Vitest enforces the initial 80% global coverage threshold. The proposed 90% critical-module
  target is not enforced.
- CI commit validation intentionally uses the dependency-free shell validator; local hooks use
  commitlint. The parity suite keeps both grammars aligned.
- Actions are referenced by major version tag (`actions/checkout@v4`,
  `actions/setup-node@v4`, `actions/create-github-app-token@v1`,
  `googleapis/release-please-action@v4`); the Cloudflare deploy action and Wrangler are pinned to
  exact versions. Pin the remaining actions to commit SHAs if the repository requires immutable
  action references.
- Production deployment remains an owner action. The first `develop` → `main` merge, the first tag,
  the first release, and the first deploy are not performed by CI setup.
