# Contract: GitHub Workflows

**Feature**: `018-release-management-foundation`

All workflows use `ubuntu-latest`, `permissions: contents: read` unless stated, and boolean
expressions (`&&`, `||`) only. No workflow contains `?`, `??`, or `?:`. Untrusted PR/event text is
passed through environment variables or validated step outputs, never interpolated into `run:`.

## `.github/workflows/ci.yml` (modified, additive only)

**Preserved jobs** (name, identifier, and behavior unchanged): `Branch name validation`,
`Commit message validation`, `Detect application`, `Application checks` (FR-007).

**New jobs**:

### `pr-title` — required check name `Validate PR title`

| Aspect | Contract |
| --- | --- |
| Trigger | Every `pull_request` event already configured for `ci.yml`. |
| Env | `PR_TITLE: ${{ github.event.pull_request.title }}`, `BASE_REF: ${{ github.event.pull_request.base.ref }}`. |
| Command | `bash scripts/ci/validate-pr-title.sh`. |
| Exit 0 | Title valid when `BASE_REF == develop`; notice and success for any other base. |
| Exit 1 | Invalid title on `develop`, with allowed types and expected form (FR-003, FR-005). |
| Timeout | 5 minutes. |

### `release-bootstrap` — required check name `Release bootstrap check`

| Aspect | Contract |
| --- | --- |
| Trigger | `pull_request` only; never `push` or `workflow_dispatch` (FR-021). |
| Checkout | `fetch-depth: 0`, tags fetched (`fetch-tags: true`). |
| Command | `bash scripts/ci/check-release-bootstrap.sh`. |
| Exit 0 | No `release-as`, or no `v*` tag exists. |
| Exit 1 | `release-as` present and at least one `v*` tag exists; message names the required cleanup. |
| Timeout | 5 minutes. |

**Required checks after this feature** (owner-configured, P-07): the existing jobs plus
`Validate PR title` and `Release bootstrap check`.

## `.github/workflows/release.yml` (new)

| Aspect | Contract |
| --- | --- |
| Name | `Release` |
| Triggers | `push: branches: [main]`; `workflow_dispatch` with `if: github.ref == 'refs/heads/main'` (FR-015). |
| Permissions | `contents: read`, `pull-requests: read`. App token carries write authority (FR-016). |
| Concurrency | Group `release-please`, `cancel-in-progress: false` (FR-017). |
| Step 1 | `scripts/ci/check-release-bootstrap.sh --tagging` fails safely if `release-as` remains and a tag exists (FR-022). |
| Step 2 | `actions/create-github-app-token` with `RELEASE_PLEASE_APP_ID` / `RELEASE_PLEASE_APP_PRIVATE_KEY`. |
| Step 3 | `googleapis/release-please-action` (pinned) with the App token, `command: manifest` behavior by default. |
| Forbidden | Any deploy, build, Cloudflare, npm publish, or tag/release step other than Release Please (FR-017, FR-050). |

**Outputs observed**: release PR created/updated; after merge on `main`, tag `v1.0.0`, published
non-prerelease GitHub Release, updated `package.json`, `package-lock.json`,
`.release-please-manifest.json`, `CHANGELOG.md` (FR-014).

## `.github/workflows/deploy.yml` (new)

| Aspect | Contract |
| --- | --- |
| Name | `Deploy` |
| Triggers | `release: types: [published]`; `workflow_dispatch` with a required `tag` input (FR-032). |
| Forbidden triggers | `push`, `pull_request`, `tags`, `schedule`, `workflow_run`. |
| Job condition | Exact expression from the spec (FR-033); no ternary. |
| Environment | `production` (FR-039). |
| Permissions | `contents: read` only (FR-050). |
| Concurrency | Group `walfolio-production-deploy`, `cancel-in-progress: false` (FR-040). |
| Checkout | `ref` = resolved release tag, `fetch-depth: 0`, `persist-credentials: false` (FR-034). |
| Preflight | Validate tag shape → fetch `origin/main` → `node scripts/release/verify-release.ts` → Worker existence check (FR-035–FR-041, FR-045). |
| Build | `npm ci` then `npm run build` unchanged (FR-037). |
| Deploy | `cloudflare/wrangler-action@v4.1.3`, `wranglerVersion: 4.172.1`, `command: deploy --tag <tag> --message <message>` (FR-038). |
| Smoke | Optional `PRODUCTION_URL` variable; missing → skipped with notice; failure → step fails after deploy (FR-042). |
| Summary | `$GITHUB_STEP_SUMMARY` with tag, SHA, version, trigger (FR-043). |

**Secrets** (environment-scoped): `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`. Missing secret
fails before any Cloudflare call (FR-056).

## `.github/workflows/pr-source-validation.yml` (modified)

The existing `Validate PR Source Branch` job is extended, not replaced or renamed (FR-007):

| Head | Base | Author/labels | Result |
| --- | --- | --- | --- |
| `develop` | `main` | any | pass |
| `release-please--branches--main` | `main` (same repo) | bot OR `autorelease: pending` | pass (FR-006) |
| `release-please--branches--main--components--walfolio` | `main` (same repo) | bot OR `autorelease: pending` | pass (FR-006) |
| either Release Please head | `main` | human AND no pending label | fail |
| any other | `main` | any | fail |

**Failure behavior**: `::error::` naming the rule; nothing merges.
