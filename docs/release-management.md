# Release Management

This document is the authoritative runbook for Walfolio releases and production deployment. The
decisions behind it are recorded in [ADR 0005](./adr/0005-release-management.md). Repository
changes implement that model; GitHub settings, Cloudflare settings, and secrets listed here are
owner actions and are **not** automated by the repository.

## Scope

- `develop` is the integration branch; `main` is the production branch.
- Release Please proposes releases from `main`; a human merges the Release PR.
- Merging the Release PR authorizes the tag and GitHub Release.
- A published, non-prerelease GitHub Release deploys the exact tagged commit to the assets-only
  Cloudflare Worker `walfolio`.
- No workflow creates a tag or release except the Release Please workflow. No automatic commit,
  tag, or deployment is configured outside this pipeline.

## External prerequisites (owner only)

None of these are configured by the repository, and the repository does not claim they are.

| ID   | Prerequisite                                                                                  | Where                | Needed for            |
| ---- | --------------------------------------------------------------------------------------------- | -------------------- | --------------------- |
| P-01 | Confirm the Worker is named `walfolio` as in `wrangler.jsonc`; supply the account ID          | Cloudflare           | Preflight, deployment |
| P-02 | `CLOUDFLARE_API_TOKEN` (Workers Scripts edit) and `CLOUDFLARE_ACCOUNT_ID` secrets             | GitHub / Environment | Deployment            |
| P-03 | Workers Builds disconnected for the Worker                                                    | Cloudflare           | Safe deployment       |
| P-04 | GitHub App with Contents, Pull requests, and Issues write access, installed on the repository | GitHub               | Release Please        |
| P-05 | `RELEASE_PLEASE_APP_ID` and `RELEASE_PLEASE_APP_PRIVATE_KEY` secrets                          | GitHub               | Release Please        |
| P-06 | `main` allows merge commits and does not require linear history                               | GitHub               | `develop → main`      |
| P-07 | Required checks: existing jobs plus `Validate PR title` and `Release bootstrap check`         | GitHub               | Merge protection      |
| P-08 | Tag ruleset for `v*` permits the App to create tags and restricts updates and deletion        | GitHub               | First tag             |
| P-09 | Environment `production` exists; secrets may be scoped to it; optional required reviewer      | GitHub               | Deployment            |
| P-10 | Actions policy allows the pinned third-party actions                                          | GitHub               | Workflows             |
| P-11 | Optional production URL stored as the `PRODUCTION_URL` repository variable                    | GitHub               | Smoke check           |
| P-12 | Confirm no custom domain, route, or DNS change is required                                    | Cloudflare           | First deployment      |
| P-13 | Approve the Principle XIV Release PR exception                                                | Owner                | FR-006                |

### Repository changes versus external settings

| Category            | Examples                                                                            |
| ------------------- | ----------------------------------------------------------------------------------- |
| Repository changes  | Workflows, `scripts/`, `release-please-config.json`, manifest, tests, documentation |
| GitHub settings     | App, secrets, Environment, branch protection, required checks, tag ruleset          |
| Cloudflare settings | Worker identity, Workers Builds, API token scope, account ID, optional domain       |
| Owner-only secrets  | `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`, App ID, App private key            |

## Commit and Pull Request rules

### Conventional Commits

The shared grammar is `^(feat|fix|refactor|test|docs|style|perf|build|ci|chore)(\([a-z0-9._/-]+\))?!?: .+`
with these rules:

- scope is optional and lowercase (`a–z`, `0–9`, `.`, `_`, `/`, `-`);
- the header is at most 100 characters and does not end with a period;
- a breaking change is either `!` after the type or scope, or a line-leading
  `BREAKING CHANGE:` / `BREAKING-CHANGE:` footer with a non-empty description;
- a mid-line prose mention is not a footer; an empty footer fails.

The same grammar is used by the local commit-msg hook (commitlint), the CI commit validator, and
the PR title validator. The parity suite in `src/test/release/commit-grammar.parity.test.ts` keeps
them aligned.

### Pull Request titles

`Validate PR title` runs for every Pull Request. It enforces the conventional header when the base
branch is `develop`, and reports success with a notice for any other base. Topic Pull Requests are
squashed into `develop`, so the PR title becomes the commit subject that Release Please reads.

### Merge policy

| Flow              | Merge method | Notes                                     |
| ----------------- | ------------ | ----------------------------------------- |
| Topic → `develop` | Squash       | PR title is the commit subject            |
| `develop → main`  | Merge commit | `main` must allow merge commits           |
| Release PR → main | Merge commit | Human approval authorizes tag and release |

The only Pull Request to `main` that is not from `develop` is the automated Release Please Pull
Request, and only under the exact predicate recorded in ADR 0005: head
`release-please--branches--main` (or its component-suffixed form
`release-please--branches--main--components--walfolio`), base `main`, same repository, and bot
author or `autorelease: pending` label.

## Release Please lifecycle

1. Work lands on `develop` through squashed Pull Requests with conventional titles.
2. `develop` merges into `main` with a merge commit.
3. `release.yml` runs on the push to `main`, mints a GitHub App token, and runs Release Please in
   manifest mode with `target-branch: main`. The explicit target matters because the repository
   default branch is `develop`.
4. Release Please opens or updates a Release Pull Request. The PR is validated by all required
   checks and needs a human approval; no auto-merge is configured.
5. Merging the Release PR creates the tag, a published non-prerelease GitHub Release, and updates
   `package.json`, `package-lock.json`, `.release-please-manifest.json`, and `CHANGELOG.md`.
6. The published release triggers `deploy.yml` (a human merge authorizes this).

Labels move from `autorelease: pending` while the Release PR is open to `autorelease: tagged`
after the tag is created.

### Versioning

Semantic Versioning applies to the root package:

- `feat`: minor bump;
- `fix` and `perf`: patch bump;
- `!` or a breaking-change footer: major bump.

Tags are `vMAJOR.MINOR.PATCH` with no component prefix.

### First-release bootstrap

`release-please-config.json` contains `"release-as": "1.0.0"` and
`.release-please-manifest.json` contains `{ ".": "0.0.0" }`. This makes the first release `1.0.0`
with tag `v1.0.0` regardless of history.

After the first release, **remove the `release-as` key** in a normal reviewed change. This is a
required post-release step. `Release bootstrap check` fails a Pull Request when `release-as` and a
`v*` tag coexist, and `release.yml` fails safely in `--tagging` mode if cleanup is forgotten, so a
duplicate tag or release is not published and no deployment is triggered.

### Dry run before the first release

Run the dry run locally before the first `develop → main` merge. Use a read-only token and the
current branch. The dry run must not create a branch, Pull Request, tag, or release. The target
branch must already contain this configuration, normally after this feature is merged to
`develop`.

```bash
git switch develop
gh release list --limit 5 > /tmp/releases-before.txt
git tag --list 'v*' > /tmp/tags-before.txt

npx --yes release-please release-pr \
  --dry-run \
  --repo-url="$REPO_URL" \
  --token="$GITHUB_TOKEN" \
  --target-branch=develop \
  --config-file=release-please-config.json \
  --manifest-file=.release-please-manifest.json \
  --debug

git tag --list 'v*' > /tmp/tags-after.txt
gh release list --limit 5 > /tmp/releases-after.txt
diff /tmp/tags-before.txt /tmp/tags-after.txt
diff /tmp/releases-before.txt /tmp/releases-after.txt
```

Record the command and its real output in the Pull Request description. The dry run must report:

- proposed version `1.0.0`;
- tag `v1.0.0`;
- Release PR title `chore(develop): release 1.0.0`;
- no new branch, Pull Request, tag, or release.

If the tool cannot be installed or the token cannot read the repository, record the check as not
available. Do not claim a dry run that did not run.

### First-release checklist

Complete every item before merging the first Release PR:

- [ ] P-01 through P-13 are confirmed by the owner.
- [ ] Workers Builds is disconnected (P-03). Verify in the Cloudflare dashboard under the Worker's
      Settings/Builds; this is a blocking gate.
- [ ] The dry run above reported `1.0.0`, `v1.0.0`, and `chore(develop): release 1.0.0` with no
      artifacts.
- [ ] Branch protection requires the existing checks plus `Validate PR title` and
      `Release bootstrap check`.
- [ ] Tag ruleset P-08 is active.
- [ ] The Release PR diff is inspected before merge. It must update `package.json`,
      `package-lock.json`, `.release-please-manifest.json`, and `CHANGELOG.md`. Confirm that
      `package-lock.json` reflects the same version as `package.json`. If the lockfile is absent
      from the diff, stop and add the appropriate `extra-files` updater before merging.
- [ ] The `production` Environment and its secrets exist (P-02, P-09).
- [ ] A human approves the Release PR. No auto-merge is configured.

## Deployment

`deploy.yml` triggers only on `release: published` and on a `workflow_dispatch` that runs from
`main`. Before anything is installed or built, it:

1. resolves and validates the tag as `^vMAJOR.MINOR.PATCH$`;
2. checks out that exact tag with full history;
3. fetches `origin/main`;
4. runs `scripts/release/verify-release.ts`, which checks the release exists, is published, is not
   a draft, is not a prerelease, matches the requested tag, matches the checked-out commit, is an
   ancestor of `origin/main`, and equals `v` plus the root `package.json` version;
5. requires the Cloudflare secrets;
6. confirms the Worker named in `wrangler.jsonc` already exists and aborts on 404 or any API error.

Only then does it run `npm ci`, the unchanged `npm run build`, and
`cloudflare/wrangler-action@v4.1.3` with Wrangler `4.172.1` and a `--tag`/`--message` that carry
the release tag. A failure before upload leaves the previous Worker version serving. A failed
build also leaves the previous version active.

If `PRODUCTION_URL` is set, a smoke request runs after deployment and fails the step on an
unexpected status. When it is unset, the step is skipped with a notice.

## Recovery

### Redeploy a previous published release

1. Choose an older tag that has a **published, non-prerelease** GitHub Release.
2. In GitHub, open **Actions → Deploy → Run workflow**, select `main`, and enter that tag.
3. The run executes the same preflight. Only the exact tagged source is built and deployed.
4. Re-running the same tag is idempotent for the Worker: there is one automatic deploy path, no
   second tag or release is created, and the non-cancelling concurrency group serializes runs.

### Roll back the Worker version

Use the Cloudflare dashboard: **Workers & Pages → walfolio → Deployments**, select the previous
version, and roll back. Alternatively use the Wrangler CLI rollback command for the account and
Worker. A rollback does not delete tags, releases, or history, and it does not change the release
pointer. The repository remains the source of truth for the next release.

A failed deployment (preflight, build, or upload) never replaces the active Worker version.

## Verify a deployment

Use this checklist to trace a deployment end to end:

1. **Workflow run summary** (`Deploy`) lists the release tag, commit SHA, application version, and
   trigger.
2. **GitHub Release** for that tag exists and is published, not a draft, and not a prerelease.
3. **Git tag and commit** resolve to the same SHA shown in the summary.
4. **Root `package.json`** on that commit has the version equal to the tag without the leading `v`.
5. **Cloudflare Worker version tag/message** carries the same release tag.
6. **Release PR labels** moved from `autorelease: pending` to `autorelease: tagged`.

If any item disagrees, stop and investigate before the next release. Do not rewrite tags, releases,
or history.

## Optional synchronization

Back-merging `main` into `develop` is optional. When used, merge `main` into `develop` with a merge
commit and do not rewrite either history. Synchronization is never a release requirement.

## Troubleshooting

| Symptom                                  | Cause and action                                                                                                         |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `Validate PR title` fails                | The title is not a conventional header. Rewrite the PR title; on non-`develop` bases the check only reports a notice.    |
| `Release bootstrap check` fails          | `release-as` still exists and a `v*` tag exists. Remove `release-as` from `release-please-config.json` in a reviewed PR. |
| Release workflow fails at the guard      | The same forgotten cleanup. It fails safely; no tag, release, or deploy is created.                                      |
| Deploy fails at `release-exists`         | The tag has no published GitHub Release, or the token cannot read it. Publish the release or fix token permissions.      |
| Deploy fails at `release-not-prerelease` | A prerelease cannot deploy. Publish a non-prerelease release.                                                            |
| Deploy fails at `tag-ancestor-of-main`   | The tag commit is not on `main`. Do not deploy arbitrary tags.                                                           |
| Deploy fails at `version-matches-tag`    | The tag is not `v` plus the root `package.json` version. Fix the release source.                                         |
| Deploy fails before upload               | The previous Worker version remains active. Fix the preflight failure and re-run the same tag; it is idempotent.         |
| Worker existence check returns 404       | The Worker name or account is wrong. Confirm `wrangler.jsonc` and P-01; do not create a second Worker.                   |
| Smoke check fails after deploy           | The deployment completed but the URL is unhealthy. Investigate, then redeploy or roll back.                              |

## Do not

- Do not create tags, releases, or deployments manually outside this pipeline.
- Do not rewrite or delete tags or releases.
- Do not push directly to `main`.
- Do not auto-merge the Release PR.
- Do not bypass required checks or Git hooks.
- Do not commit secrets or print them in workflow output.
