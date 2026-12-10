# Phase 0 Research: Release Management Foundation

**Feature**: `018-release-management-foundation` | **Date**: 2026-12-10

All Technical Context unknowns are resolved below. No `NEEDS CLARIFICATION` remains.

## R-01 — Release Please manifest mode for a single root package

**Decision**: Use `release-please-config.json` with one package key `"."`, `release-type: "node"`,
`include-component-in-tag: false`, `release-as: "1.0.0"`, `draft: false`, `prerelease: false`, and
an explicit `changelog-sections` map. Pair it with `.release-please-manifest.json` containing
`{ ".": "0.0.0" }`.

**Rationale**: Manifest mode is the approved model (spec decision 4). `release-as` is a documented
top-level manifest configuration key; it forces the first proposed version to `1.0.0` and, once the
Release PR is merged, subsequent runs continue from the manifest. `include-component-in-tag: false`
is required because the default tag shape includes the component prefix; the approved scheme is
`vMAJOR.MINOR.PATCH`. The `node` release type updates `package.json` and `package-lock.json`, and
writes `CHANGELOG.md` at the root, matching FR-011–FR-014.

**Alternatives considered**:
- Simple `release-please-action` mode with `release-type: node`: rejected because the approved
  model is manifest mode and the manifest gives explicit version state for the bootstrap.
- Manifest with the action `release-as` input: rejected because the spec requires the
  configuration-level bootstrap and a config-level check can detect a forgotten cleanup.
- Component-prefixed tags: rejected by the approved `v` tag scheme and the deploy version check.

**Evidence**: Release Please manifest documentation documents top-level `release-as`,
`include-component-in-tag`, `changelog-sections`, `draft`, and `prerelease`; the bootstrap section
documents setting the manifest version for a package and removing `release-as` after the first
release.

## R-02 — Release PR title and label lifecycle

**Decision**: Keep the Release Please default PR title pattern, which produces
`chore(<target-branch>): release <version>` (for `develop`: `chore(develop): release 1.0.0`) and
apply the `autorelease: pending` label while the PR is open. Do not add an auto-merge rule.
After tagging, Release Please replaces the pending label with `autorelease: tagged`.

**Rationale**: FR-019 asserts the title; FR-006 and AC-004 gate the exception on the exact branch
name plus the pending label or bot author; AC-027 forbids auto-merge. The label transition is
observable in the Release PR after the tag is created.

**Alternatives considered**: Custom `pull-request-title-pattern` with a fixed component: rejected
because it obscures the target branch and adds configuration without benefit.

**Risk**: The exact rendered title is verified by the approved dry run (AC-009) before the first
merge. If the installed action version renders a different punctuation, the dry run surfaces it and
the runbook must not proceed.

## R-03 — GitHub App authentication for Release Please

**Decision**: In `release.yml`, mint an installation token with
`actions/create-github-app-token` from `RELEASE_PLEASE_APP_ID` and
`RELEASE_PLEASE_APP_PRIVATE_KEY`, pass that token to `googleapis/release-please-action`, and grant
the job only `contents: read` plus `pull-requests: read`. The App itself holds the required
repository permissions.

**Rationale**: FR-016 forbids `GITHUB_TOKEN` for PR, tag, or release creation. A bot-authored PR is
required for FR-006 and prevents recursive workflow triggers. App credentials are external secrets
(P-04, P-05) and are never echoed.

**Alternatives considered**: `GITHUB_TOKEN` with `pull-requests: write`: rejected because PRs it
creates do not trigger downstream workflows and because the specification requires the App.
Personal access tokens: rejected as less scoped and less auditable than an installed App.

## R-04 — Release event, tag resolution, and deployment gating

**Decision**: Trigger `deploy.yml` on `release: types: [published]` and `workflow_dispatch` only.
Compute the tag as `github.event.release.tag_name` for release events and `inputs.tag` for manual
dispatch through a step output, then validate it against `^v[0-9]+\.[0-9]+\.[0-9]+$` before any
other use. Use exactly the job condition from the spec:

```yaml
if: >-
  (github.event_name == 'release' &&
   github.event.release.draft == false &&
   github.event.release.prerelease == false) ||
  (github.event_name == 'workflow_dispatch' &&
   github.ref == 'refs/heads/main')
```

**Rationale**: `release: published` fires only for published, non-draft releases; the explicit
condition keeps the manual path restricted to `main` and documents the boolean contract. GitHub
Actions expressions have no ternary operator, so `&&`/`||` are mandatory (FR-057). Resolving the
tag into an output avoids interpolating event payload text into shell.

**Alternatives considered**: Triggering on tag pushes: rejected because a push tag is not an
authorization and would bypass the published-release requirement. Triggering on `workflow_run`:
rejected as indirect and harder to audit.

## R-05 — Building the exact release source

**Decision**: Use `actions/checkout` with `ref: <resolved tag>` and `fetch-depth: 0`, then fetch
`origin/main` explicitly before preflight. Run `scripts/release/verify-release.ts` before `npm ci`.
Assert the checked-out commit equals `git rev-list -n 1 <tag>` and that the tag commit is an
ancestor of `origin/main` with `git merge-base --is-ancestor`.

**Rationale**: FR-034 requires the tagged commit, not the head of `main`. `fetch-depth: 0` makes
ancestry checks possible; checking out the tag prevents a race where `main` advances between
verification and build.

**Alternatives considered**: Checking out `main` and `git checkout <tag>` later: rejected because
the build could start from the wrong tree if ordering slips. Shallow clone: rejected because
ancestry and tag resolution become unreliable.

## R-06 — Release verification contract and fail-closed behavior

**Decision**: Implement `scripts/release/verify-release.ts` as a TypeScript script with Node
built-ins only. Export pure assertion functions for testability and a CLI entry that:
1. validates tag shape;
2. reads the release via `gh release view <tag> --json tagName,isDraft,isPrerelease,publishedAt`;
3. asserts the release exists, is published (`publishedAt` non-null), is not a draft, is not a
   prerelease, and its `tagName` equals the requested tag;
4. compares the checked-out `HEAD` with the tag commit;
5. asserts the tag commit is an ancestor of `origin/main`;
6. asserts `v` plus the root `package.json` version equals the tag.

`GH_TOKEN` is passed explicitly to every `gh` invocation; a missing token, a non-zero `gh` exit, or
any failed assertion exits non-zero with a message naming the assertion. A `runCommand` dependency
injection point lets tests simulate every failure without network access.

**Rationale**: FR-035–FR-036 and AC-014–AC-015 require one assertion-level failure per fixture and a
fail-closed token path. Node avoids brittle JSON parsing in shell and stays dependency-free.

**Alternatives considered**: Shell with `jq`: `jq` is not guaranteed by the project and adds a
second parsing language. Separate checks per workflow step: rejected because the order and
fail-closed contract are harder to test as one unit.

## R-07 — Commit grammar and validator parity

**Decision**: Extract the approved grammar into `scripts/ci/conventional-commit.sh`, sourced by
`validate-commit-messages.sh` and `validate-pr-title.sh`. Grammar:
`^(feat|fix|refactor|test|docs|style|perf|build|ci|chore)(\([a-z0-9._/-]+\))?!?: .+`, header max
100 characters, no trailing period, and a breaking marker of either `!` or a line beginning with
`BREAKING CHANGE:` or `BREAKING-CHANGE:` followed by a non-empty description. A token line with no
description fails; a prose mention that does not start a line is not a footer. Keep the local
`.husky/commit-msg` on commitlint, which the same fixture suite exercises, and assert parity in
`commit-grammar.parity.test.ts`.

**Rationale**: The existing CI uses the shell validator (FR-062) and the local hook uses
commitlint (constitution tooling). The spec explicitly frames this as two validators that must
agree. Fixture parity is the strongest check without replacing approved tooling. Regex + fixed
rules stay dependency-free (FR-010).

**Alternatives considered**: Replacing commitlint with the shell validator: rejected as unnecessary
dependency churn; it would also remove the hook's editor diagnostics. Reimplementing in Node:
rejected because the pre-install commit job has no reason to depend on Node.

## R-08 — PR title validation and untrusted input

**Decision**: Add a `Validate PR title` job in `ci.yml` that passes `PR_TITLE` and `BASE_REF` via
environment variables to `scripts/ci/validate-pr-title.sh`. The script validates the header rules
(including `!`) when `BASE_REF=develop`; otherwise it prints a notice and exits 0. The title is
never interpolated into a `run:` line.

**Rationale**: FR-004–FR-005 and AC-003. Environment indirection prevents shell injection from PR
titles. The job runs for every PR so the check is always present and required, and it reports
success outside `develop` instead of being skipped (which would leave a required check pending).

**Alternatives considered**: A `pull_request_target` workflow: rejected as unnecessary and riskier.
A JavaScript action: rejected as new tooling for a short check.

## R-09 — Release bootstrap check

**Decision**: Add a `Release bootstrap check` job in `ci.yml` on `pull_request` only. It fails when
`release-please-config.json` contains a non-empty `release-as` and any `v*` tag exists on the
fetched refs; it passes otherwise. It never runs on `push` or `workflow_dispatch`.

**Rationale**: FR-021–FR-022 and AC-011. The check is deliberately simple: configuration presence
plus tag existence. Tag creation during the first release is the signal that the bootstrap must be
removed. Running on PRs only keeps it out of post-merge runs.

**Alternatives considered**: Parsing semantic version state from the manifest: rejected because the
tag is the irreversible event and the manifest is updated by the same release. Failing at tag time
only: rejected because FR-022 also requires the tagging run to fail safely if cleanup is forgotten.

## R-10 — Config-level safeguards for the tagging run

**Decision**: Before invoking Release Please, `release.yml` adds a guard step that fails when
`release-as` is present and a matching tag already exists, so a forgotten cleanup cannot publish a
duplicate release. The Release Please action remains the only tag/release creator.

**Rationale**: FR-022 and AC-028. The PR-time check is the primary gate; the run-time guard is the
fail-safe if a merge bypasses it.

**Alternatives considered**: Relying on Release Please idempotency alone: rejected because the spec
requires the run itself to fail rather than silently no-op.

## R-11 — Worker existence check before upload

**Decision**: Before the Wrangler action, call the Cloudflare API
`GET /client/v4/accounts/{account_id}/workers/scripts/{name}` with the environment-scoped token and
the `name` read from `wrangler.jsonc`. A 404 or any error aborts with the configured Worker name.
Use `wrangler-action` with `command: deploy --tag <tag> --message <message>` and
`wranglerVersion: 4.172.1`.

**Rationale**: FR-041 and AC-018. Wrangler deploy can create a missing Worker; the existence check
prevents a naming typo from creating a second Worker. The pinned action and Wrangler versions are
approved decisions 11 and 12.

**Alternatives considered**: `wrangler deployments` before upload: requires installing Wrangler
earlier and duplicates the action's version pin. Creating the Worker intentionally: rejected by
FR-041.

## R-12 — Deployment serialization and recovery

**Decision**: One workflow-level concurrency group `walfolio-production-deploy` with
`cancel-in-progress: false`, a `production` Environment, `contents: read` job permissions, and a
run summary containing tag, SHA, version, and trigger. Recovery is a manual dispatch of an older
published release plus the documented Cloudflare version rollback.

**Rationale**: FR-039–FR-040, FR-043–FR-044, AC-017, AC-020. A static group (not per-ref) is
required because all production deploys share one target; cancelling is forbidden mid-deploy.

**Alternatives considered**: Per-tag concurrency: would allow two different releases to deploy
concurrently. `cancel-in-progress: true`: rejected because it can interrupt an upload.

## R-13 — JSONC configuration testing without a dependency

**Decision**: In `wrangler-config.test.ts`, read `wrangler.jsonc` and apply a minimal normalizer
that removes `//` and `/* */` comments outside strings and trailing commas, then `JSON.parse`.
Assert the approved fields and the absence of `main`, `routes`, `bindings`, and `env`.

**Rationale**: AC-012 explicitly requires JSONC tolerance without a parser dependency. The file is
small and controlled; the normalizer is not a general parser and is scoped to this test.

**Alternatives considered**: Adding `jsonc-parser`: rejected by FR-010 and dependency governance.
`node --experimental-strip-types` on a TS config: rejected because the configuration must remain
Wrangler-native.

## R-14 — Package-lock update on the first release

**Decision**: Rely on the `node` release type to update `package.json` and `package-lock.json`; the
runbook requires inspecting the first Release PR for both files. If the lockfile is absent from the
PR, add `extra-files` updaters before merge.

**Rationale**: FR-014 and AC-026. Release Please's Node strategy updates the lockfile when it can;
the inspection is the verification, and the fallback is documented rather than assumed.

**Alternatives considered**: Pre-updating the lockfile in this feature: rejected because the
version must be produced by the release PR and this feature must not create a release.

## R-15 — No production side effects during implementation

**Decision**: Implementation and validation stay on `develop`. Verification uses fixture tests, a
Release Please dry run with no branch/PR/tag creation, and `workflow_dispatch` review without
executing a deploy. Before and after delivery, compare `origin/main`, `git tag`, `gh release list`,
and Worker history.

**Rationale**: FR-055, FR-070–FR-074, AC-022, AC-032. The specification explicitly forbids the first
merge, tag, release, deploy, and Cloudflare changes.

**Alternatives considered**: Using a temporary test repository: not needed; the dry run and
fixtures cover behavior without remote writes.

## Resolved Unknowns Summary

| Unknown | Resolution |
| --- | --- |
| Does the config support `release-as`? | Yes, documented top-level manifest key (R-01). |
| How are component-free tags produced? | `include-component-in-tag: false` (R-01). |
| How is the App token supplied? | `actions/create-github-app-token` → Release Please (R-03). |
| How is the deploy source pinned? | Checkout the resolved tag, full history (R-05). |
| How is "published" verified? | `release: published` event plus `isDraft`/`isPrerelease`/`publishedAt` assertions (R-04, R-06). |
| How is a missing Worker detected? | Cloudflare API script lookup before upload (R-11). |
| How do validators stay in parity? | Shared shell grammar + commitlint fixture parity (R-07). |
| How is JSONC tested without a dependency? | Scoped normalizer in the test (R-13). |
