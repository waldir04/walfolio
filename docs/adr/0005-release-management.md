# ADR 0005: Release Management and Production Deployment

- **Status**: Accepted (owner-approved 2026-12-10). Hosting ratification under Principle XIII is
  pending owner sign-off; see Consequences.
- **Date**: 2026-12-10
- **Deciders**: Owner
- **Related**: Spec 018, Constitution Principles XII, XIII, XIV, XV, FR-006, P-13

## Context

Walfolio needs an auditable way to turn reviewed history on `develop` into a versioned GitHub
Release and to deploy that exact release to the existing assets-only Cloudflare Worker. The
constitution previously deferred hosting and received Pull Requests on `main` only from `develop`.
Two decisions therefore need an explicit record:

1. How the automated Release Please Pull Request is allowed to target `main`.
2. Which release, tag, and deployment model is authorized.

The owner approved the narrow Release Please exception on 2026-12-10 (P-13 resolved as an
ADR-recorded exception to Principle XIV). The constitution is not amended.

## Decision

### Branch and merge model

- Topic branches merge into `develop` with **Squash and Merge**; the Pull Request title becomes the
  commit subject.
- `develop` merges into `main` with a **Merge Commit**. `main` must allow merge commits and must not
  require linear history.
- Back-merging `main` into `develop` is optional and is never a release requirement.

### Release Please exception predicate

Principle XIV permits `main` to receive Pull Requests only from `develop`. The single recorded
exception is the Release Please Pull Request, and only when **all** of the following hold:

- head branch is exactly `release-please--branches--main`, or the component-suffixed form
  `release-please--branches--main--components--walfolio` that Release Please v4 generates for the
  root package;
- base branch is `main`;
- the head repository is the same repository as the base;
- the author is a bot, or the Pull Request carries the `autorelease: pending` label.

Any other Pull Request to `main` remains rejected. The predicate is implemented by
`Branch name validation`, `Validate PR Source Branch`, and `Validate PR title` reports success with
a notice for non-`develop` bases. A human-authored branch with either accepted Release Please name
and no label does not pass.

### Release model

- Release Please runs in **manifest mode** on `main` through
  `.release-please-config.json` and `.release-please-manifest.json`. The workflow sets
  `target-branch: main` explicitly because the repository default branch is `develop`; without it
  Release Please would open the Release PR against `develop`.
- The repository root is the only package, using the `node` release type.
- Tags are `vMAJOR.MINOR.PATCH` with no component prefix (`include-component-in-tag: false`).
- GitHub Releases are published, not drafts and not prereleases.
- The changelog shows `feat`, `fix`, and `perf`; every other approved type is hidden.
- The first release is pinned to `1.0.0` with the configuration-level `release-as` bootstrap while
  the manifest records `0.0.0`. After the first release, `release-as` **must** be removed by a
  reviewed change. `Release bootstrap check` fails a Pull Request when `release-as` and a `v*` tag
  coexist, and `release.yml` fails safely in `--tagging` mode if the cleanup is forgotten.
- Versioning follows Semantic Versioning: `feat` is a minor release, `fix` and `perf` are patch
  releases, and a breaking change (`!` or a `BREAKING CHANGE:` / `BREAKING-CHANGE:` footer) is a
  major release.

### Authorization

- `release.yml` authenticates with a GitHub App installation token minted by
  `actions/create-github-app-token` from `RELEASE_PLEASE_APP_ID` and
  `RELEASE_PLEASE_APP_PRIVATE_KEY`. It does not use `GITHUB_TOKEN` for Pull Request, tag, or
  release creation.
- The App holds Contents, Pull requests, and Issues write permission. The workflow itself has
  `contents: read` and `pull-requests: read`.
- **The human merge of the Release PR authorizes the tag and GitHub Release.** No auto-merge is
  configured. The bot cannot approve its own Pull Request.
- Only the Release Please workflow may create a tag or publish a release.

### Deployment model

- `deploy.yml` triggers only on `release: published` and `workflow_dispatch` from `main`.
- The job uses the GitHub Environment `production`, `permissions: contents: read`, and one
  non-cancelling concurrency group, `walfolio-production-deploy`.
- The workflow resolves and validates the tag, checks out that exact tag, fetches `origin/main`,
  and runs `scripts/release/verify-release.ts` before `npm ci`. Verification requires a published,
  non-draft, non-prerelease release whose commit is the checked-out commit, is an ancestor of
  `origin/main`, and whose tag equals `v` plus the root `package.json` version.
- Deployment uses `cloudflare/wrangler-action@v4.1.3` with Wrangler `4.172.1`. The Worker is
  assets-only, named `walfolio` from `wrangler.jsonc`, serves `./dist`, and uses
  `drop-trailing-slash` HTML handling and the `404-page` fallback.
- A Worker existence preflight aborts before upload when the configured Worker is missing.
- `npm ci` and the unchanged `npm run build` run before deployment. A failure before upload leaves
  the previous Worker version serving.
- The optional `PRODUCTION_URL` variable enables a post-deploy smoke request.

## Consequences

- Release history is deterministic and auditable: commit → Release PR → human merge → tag →
  published release → verified deploy → Worker version.
- The deployment workflow is not treated as final until the owner ratifies the hosting decision
  under Principle XIII. This does not block implementing and validating on `develop`.
- Branch protection must require the existing checks plus `Validate PR title` and
  `Release bootstrap check` (P-07). A tag ruleset must restrict `v*` updates and deletions (P-08).
- Cloudflare Workers Builds must be disconnected before the first release (P-03); this is a
  release blocker.
- Repository changes never configure external settings. GitHub settings, Cloudflare settings, and
  secrets P-01–P-13 remain owner actions.
