# Phase 1 Data Model: Release Management Foundation

**Feature**: `018-release-management-foundation` | **Date**: 2026-12-10

This feature has no application data store. The "model" is the set of repository records, Git
objects, release metadata, and workflow states the pipeline validates. Field names below are
contractual where they appear in configuration or workflow outputs.

## Entity: Commit Message

| Field | Type | Rules |
| --- | --- | --- |
| `type` | enum | One of `feat`, `fix`, `refactor`, `test`, `docs`, `style`, `perf`, `build`, `ci`, `chore` (FR-001). |
| `scope` | string, optional | Lowercase letters, digits, `.`, `_`, `/`, `-` (FR-001). |
| `breaking` | boolean | True when `!` follows the type or scope, or a valid breaking footer exists (FR-002). |
| `description` | string | Non-empty; header length ≤ 100 characters; no trailing period (FR-001, FR-003). |
| `body` | string, optional | May contain a footer line starting with `BREAKING CHANGE:` or `BREAKING-CHANGE:`. |
| `breakingFooters` | string[] | Every token line must have a non-empty description; a mid-line prose mention is not a footer (Edge Cases). |

**Validation rule**: `^(feat|fix|refactor|test|docs|style|perf|build|ci|chore)(\([a-z0-9._/-]+\))?!?: .+`
plus the length/period/footer rules. The same rule is applied by the local hook, CI, and the PR
title validator (FR-008, AC-006).

**Derived history fields** (used by Release Please, not stored by this feature): the squashed PR
title becomes the commit subject on `develop`; merge commits on `main` are excluded from commit
validation.

## Entity: Pull Request

| Field | Type | Rules |
| --- | --- | --- |
| `title` | string | Conventional header when `base = develop`; unconstrained when `base = main` (FR-005). |
| `baseRef` | enum | `develop`, `main`, or another branch. |
| `headRef` | string | Exact branch name. |
| `headRepo` | string | Must equal the base repository for `main` (FR-006). |
| `authorType` | enum | `bot` or `human`. |
| `labels` | string[] | `autorelease: pending`, `autorelease: tagged`, or none. |

**Release PR predicate** (FR-006, AC-004): `headRef` is exactly
`release-please--branches--main` or `release-please--branches--main--components--walfolio` AND
`baseRef == "main"` AND same repository AND (`authorType == bot` OR labels contain
`autorelease: pending`). All other PRs to `main` must come from `develop`.

**Title validation transition**:
- `base = develop` → validate; failure blocks the PR.
- `base ≠ develop` → report success with a notice (required check remains green, FR-005).

## Entity: Release Please Configuration

| Field | Type | Factory value | Rules |
| --- | --- | --- | --- |
| `packages` | object | `{ ".": { "release-type": "node" } }` | Exactly one root package (FR-011). |
| `release-as` | string | `"1.0.0"` | Bootstrap only; removed after the first release (FR-013, FR-020). |
| `include-component-in-tag` | boolean | `false` | Produces `vX.Y.Z` (FR-012). |
| `draft` | boolean | `false` | GitHub Releases are published (FR-012). |
| `prerelease` | boolean | `false` | No prereleases (FR-012). |
| `changelog-sections` | array | `feat`, `fix`, `perf` visible; `docs`, `style`, `test`, `build`, `ci`, `chore`, `refactor` hidden | Matches FR-012. |

Manifest file `.release-please-manifest.json`: `{ ".": "0.0.0" }` before the first release
(FR-013). After the first release, `{ ".": "1.0.0" }`.

## Entity: Release

| Field | Type | Rules |
| --- | --- | --- |
| `tag` | string | `^v\d+\.\d+\.\d+$` (FR-045, AC-030). |
| `name` | string | Derived from the tag by the release tooling. |
| `isDraft` | boolean | Must be `false` to deploy (FR-033). |
| `isPrerelease` | boolean | Must be `false` to deploy (FR-033). |
| `publishedAt` | timestamp | Non-null for a published release (FR-035). |
| `tagCommit` | SHA | Resolved from the tag. |
| `applicationVersion` | string | Root `package.json` version on the tagged commit. |
| `notes` | markdown | Generated CHANGELOG content. |

**Version invariant**: `tag == "v" + applicationVersion` (FR-035). First release: `v1.0.0` ↔
`1.0.0`.

**Release state transitions**:
1. `absent` → proposed: the Release PR exists, no tag or release.
2. `proposed` → tagged: the Release PR is merged on `main`; the workflow creates the tag and
   published, non-prerelease release.
3. `tagged` → deployed: the deploy workflow succeeds.
4. `tagged` → deployable: a manual redeploy of the same release is always possible.

## Entity: Git Tag

| Field | Type | Rules |
| --- | --- | --- |
| `name` | string | `vMAJOR.MINOR.PATCH`; immutable. |
| `commit` | SHA | Must be an ancestor of `origin/main` (FR-035). |
| `creator` | identity | Only the Release Please App may create tags (FR-050). |

**Safeguards**: no deletion, no re-pointing, no arbitrary pushed tags reachable for deployment
(FR-051). Tag ruleset P-08 enforces this outside the repository.

## Entity: Worker

| Field | Type | Source of truth | Rules |
| --- | --- | --- | --- |
| `name` | string | `wrangler.jsonc` | Exactly `walfolio` (FR-030, FR-054). |
| `assets.directory` | path | `wrangler.jsonc` | `./dist`. |
| `assets.html_handling` | enum | `wrangler.jsonc` | `drop-trailing-slash`. |
| `assets.not_found_handling` | enum | `wrangler.jsonc` | `404-page`. |
| `script` | absent | `wrangler.jsonc` | No `main`, no entry script (FR-031). |
| `routes`, `bindings`, `env` | absent | `wrangler.jsonc` | Assets-only (FR-031). |
| `versionId` | string | Cloudflare | Changes only on a deployment. |
| `versionTag` | string | Cloudflare | Carries the release tag or message (FR-038). |

**Preflight invariant**: the Worker must already exist in the configured account before upload
(FR-041); a missing Worker aborts without creating one.

## Entity: Deployment Run

| Field | Type | Rules |
| --- | --- | --- |
| `trigger` | enum | `release_published` or `manual_dispatch`. |
| `releaseTag` | string | Resolved and validated before use (FR-045). |
| `commitSha` | SHA | Checked-out tag commit. |
| `applicationVersion` | string | Root `package.json` version. |
| `environment` | string | `production` (FR-039). |
| `outcome` | enum | `success`, `failed`, `skipped`. |
| `summary` | markdown | Tag, SHA, version, trigger (FR-043). |

**State machine**:
- `queued` → `preflight` → (`rejected` | `building`) → `uploading` → `smoke` → `success`.
- Any failure before upload → `rejected`; build failure → `failed` with the previous Worker version
  still active (AC-020, SC-006).
- A second request while one is active → `queued` (concurrency, no cancellation) (FR-040).

## Entity: Release Pull Request

| Field | Type | Lifecycle |
| --- | --- | --- |
| `headRef` | string | `release-please--branches--main--components--walfolio` (the form Release Please v4 generates; `release-please--branches--main` is the component-free equivalent). |
| `baseRef` | string | `main`. |
| `title` | string | `chore(main): release 1.0.0` for the live first Release PR; the pre-merge dry run on `develop` reports `chore(develop): release 1.0.0` (FR-019). |
| `labels` | string[] | `autorelease: pending` while open; `autorelease: tagged` after tagging. |
| `author` | bot | The GitHub App installation. |
| `approval` | human | Exactly one human approval; no auto-merge (FR-018). |

**Transition**: `opened` → `checks pass` → `human approval` → `merged` → `tag + release created` →
`labels updated`.

## Relationships

- One **Repository** contains one **Release Please Configuration**, one **Worker**, and many
  **Releases**/**Tags**.
- A **Release PR** proposes exactly one **Release**; merging it creates one **Tag** and one
  **Release**.
- One **Release** may produce many **Deployment Runs** over time (redeploys), but exactly one
  automatic run at publication (FR-052).
- A **Deployment Run** references one **Release**, one **Tag**, one **Commit**, and one **Worker
  version**.
- A **Commit Message** becomes a **PR title** on squash merge and feeds the next **Release**.
