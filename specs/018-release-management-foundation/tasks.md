---

description: "Task list for Walfolio Release Management Foundation"
---

# Tasks: Walfolio Release Management Foundation

**Input**: Design documents from `/specs/018-release-management-foundation/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md

**Tests**: REQUIRED. The specification mandates automated validator, configuration, and verification coverage (FR-009, AC-007, AC-012, AC-014, AC-015). Test tasks are included and MUST fail before their implementation task is completed.

**Organization**: Tasks are grouped by user story so each story can be implemented and validated independently. Application code, `src/app`, `src/pages`, `src/features`, `src/shared`, design tokens, content, routing, localization, and dependencies are NOT modified (FR-071, FR-073).

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependency on an incomplete task)
- **[Story]**: US1–US6 as defined in spec.md
- Every task names exact file paths

## Path Conventions

Single root application (per plan.md). Infrastructure at repository root and `.github/workflows/`; tooling under `scripts/ci/` and `scripts/release/`; tests under `src/test/release/` so the existing Vitest/ESLint/typecheck configuration discovers them.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Repository hygiene and fixture scaffolding used across stories.

- [x] T001 Add `.wrangler/` and `.dev.vars*` entries to `.gitignore` (FR-030, AC-012)
- [x] T002 [P] Create commit-grammar fixtures under `src/test/release/fixtures/`: valid headers, `!` header, `BREAKING CHANGE:` footer, `BREAKING-CHANGE:` footer, empty footer, 101-character subject, trailing period, unknown type, uppercase scope, and mid-line prose `BREAKING CHANGE:` mention (FR-009, AC-001, AC-002)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: The single shared grammar that the local hook, CI commit validator, and PR title validator must all agree on (FR-008).

**⚠️ CRITICAL**: US1 cannot complete until this phase is done.

- [x] T003 Create `scripts/ci/conventional-commit.sh` as a sourceable, dependency-free bash library exposing `validate_header <text>`, `validate_message <file>`, and `validate_footer <body-file>`. Header regex `^(feat|fix|refactor|test|docs|style|perf|build|ci|chore)(\([a-z0-9._/-]+\))?!?: .+`; reject headers longer than 100 characters and headers ending with `.`; accept `BREAKING CHANGE:` or `BREAKING-CHANGE:` only as a line-leading footer with a non-empty description; ignore mid-line prose mentions. Fail with rule name, offending text, and expected form (FR-001, FR-002, FR-003, FR-008)

**Checkpoint**: Shared grammar exists; user story implementation can begin.

---

## Phase 3: User Story 1 - Release-ready history (Priority: P1) 🎯 MVP

**Goal**: One documented Conventional Commits grammar with breaking-change support, enforced by the local hook, CI commit validation, and a required PR title check for `develop`, while the automated Release PR passes branch and source checks.

**Independent Test**: `BASE_REF=develop PR_TITLE='add new section'` fails with allowed types; `feat(017): …`, `fix(scope): …`, and `feat(api)!: …` pass; `BASE_REF=main` reports success with a notice; a `BREAKING CHANGE:` footer with no text fails; a simulated Release PR passes only with the exact branch, base, and bot-or-pending-label predicate.

### Tests for User Story 1

- [x] T004 [P] [US1] Write `src/test/release/commit-grammar.test.ts` executing `scripts/ci/validate-commit-messages.sh --message-file` against every fixture and asserting the documented pass/fail per AC-001 and AC-002 (FR-009)
- [x] T005 [P] [US1] Write `src/test/release/commit-grammar.parity.test.ts` running each fixture through both the shell validator and the commitlint hook grammar, asserting identical results (FR-008, AC-006)
- [x] T006 [P] [US1] Write `src/test/release/pr-title-validation.test.ts` covering `BASE_REF=develop` fail/pass, `BASE_REF=main` notice with exit 0, and missing `PR_TITLE`/`BASE_REF` fail-closed (FR-004, FR-005, AC-003)

### Implementation for User Story 1

- [x] T007 [US1] Upgrade `scripts/ci/validate-commit-messages.sh` to source `scripts/ci/conventional-commit.sh`, add `--message-file <path>` mode, and enforce `!`, both footer forms, empty-footer rejection, uppercase-scope rejection, 100-character limit, and trailing-period rejection while preserving the existing `EVENT_NAME`/`BASE_SHA`/`HEAD_SHA`/`BEFORE_SHA`/`AFTER_SHA` range contract and merge-commit exclusion (FR-003, FR-008)
- [x] T008 [P] [US1] Create `scripts/ci/validate-pr-title.sh` reading `PR_TITLE` and `BASE_REF` only from the environment; validate on `develop`, print a notice and exit 0 on any other base, and fail closed naming a missing variable (FR-004, FR-005)
- [x] T009 [P] [US1] Reconcile `commitlint.config.cjs` rules so the hook accepts both `BREAKING CHANGE:` and `BREAKING-CHANGE:` footers, rejects an empty footer, and matches the shell validator header rules, keeping the approved type list (FR-008)
- [x] T010 [US1] Add the `Validate PR title` job to `.github/workflows/ci.yml` for every `pull_request`, passing `PR_TITLE` and `BASE_REF` via `env` (never interpolated into `run:`), 5-minute timeout, reporting success for non-`develop` bases (FR-005)
- [x] T011 [US1] Update the existing `Branch name validation` job in `.github/workflows/ci.yml` to also accept exactly `release-please--branches--main` when the base is `main`, the head repository matches, and the PR is bot-authored or carries `autorelease: pending`; keep all other rules and the job name unchanged (FR-006, FR-007)
- [x] T012 [P] [US1] Update `.github/workflows/pr-source-validation.yml` `Validate PR Source Branch` job (do not rename) to allow the exact Release Please head/base with the bot-or-pending-label predicate, while rejecting a human-authored `release-please--branches--main` without the label and every other branch to `main` (FR-006, AC-004)

**Checkpoint**: US1 validators, PR title check, and Release PR allowlist work independently.

---

## Phase 4: User Story 2 - One authorized, correctly versioned release (Priority: P1)

**Goal**: Release Please in manifest mode proposes the first release `1.0.0` (`v1.0.0`) through a configuration-level `release-as` bootstrap, creates artifacts only after a human merges the Release PR, and fails safely if the bootstrap cleanup is forgotten.

**Independent Test**: The approved dry run reports version `1.0.0`, tag `v1.0.0`, and title `chore(develop): release 1.0.0` with no branch, PR, tag, or release created; the bootstrap check fails when `release-as` and a `v*` tag coexist and passes once cleanup removes `release-as`.

### Tests for User Story 2

- [x] T013 [P] [US2] Write `src/test/release/release-config.test.ts` asserting the config parses, contains exactly one root package `"."` with `release-type: node`, `release-as: "1.0.0"`, `include-component-in-tag: false`, `draft: false`, `prerelease: false`, the visible `feat`/`fix`/`perf` sections, hidden other types, and a manifest of `{ ".": "0.0.0" }` (FR-011, FR-012, FR-013, AC-008)
- [x] T014 [P] [US2] Write `src/test/release/release-bootstrap.test.ts` asserting `scripts/ci/check-release-bootstrap.sh` fails with `release-as` present and at least one `v*` tag, passes after `release-as` removal, and is not wired to `push` (FR-021, FR-022, AC-011)

### Implementation for User Story 2

- [x] T015 [P] [US2] Create `release-please-config.json` per `contracts/release-config.md` (root `node` package, component-free `v` tags, `release-as: 1.0.0`, `draft: false`, `prerelease: false`, explicit `changelog-sections`) (FR-011, FR-012, FR-013)
- [x] T016 [P] [US2] Create `.release-please-manifest.json` containing `{ ".": "0.0.0" }` (FR-013)
- [x] T017 [US2] Create `scripts/ci/check-release-bootstrap.sh` with default PR mode and `--tagging` mode; fail when `release-please-config.json` has a non-empty `release-as` and `git tag -l 'v*'` returns at least one tag; message names the required cleanup (FR-021, FR-022)
- [x] T018 [US2] Add the `Release bootstrap check` job to `.github/workflows/ci.yml` on `pull_request` only, with `fetch-depth: 0` and `fetch-tags: true`, invoking the script, 5-minute timeout (FR-021)
- [x] T019 [US2] Create `.github/workflows/release.yml`: `push` to `main` and `workflow_dispatch` guarded by `if: github.ref == 'refs/heads/main'`; `contents: read` and `pull-requests: read`; non-cancelling concurrency `release-please`; a `--tagging` bootstrap guard step; `actions/create-github-app-token` from `RELEASE_PLEASE_APP_ID`/`RELEASE_PLEASE_APP_PRIVATE_KEY`; pinned `googleapis/release-please-action`; no deploy, build, Cloudflare, npm publish, tag, or release step (FR-015, FR-016, FR-017, FR-022, FR-050)

**Checkpoint**: Release configuration, bootstrap guard, and release workflow exist and are independently testable.

---

## Phase 5: User Story 3 - Deploy only an authorized release, from its exact source (Priority: P1)

**Goal**: Production deployment starts only from a published, non-prerelease GitHub Release (or a `main`-based manual dispatch), verifies the release/tag/commit/version before building, builds the exact tagged commit, and deploys the existing assets-only Worker with pinned action and Wrangler versions.

**Independent Test**: Manual dispatch with an unknown tag, prerelease tag, off-`main` commit, or mismatched `package.json` version fails during preflight before `npm ci`, build, or any Cloudflare call; a published, non-prerelease release on `main` passes preflight.

### Tests for User Story 3

- [x] T020 [P] [US3] Write `src/test/release/verify-release.test.ts` with one failing fixture per assertion (missing release, draft, prerelease, tag mismatch, SHA mismatch, not an ancestor of `origin/main`, `v` + `package.json` mismatch), plus a missing `GH_TOKEN` failure and a simulated `gh` failure, using the injected command runner (FR-035, FR-036, FR-045, AC-014, AC-015, AC-030)
- [x] T021 [P] [US3] Write `src/test/release/wrangler-config.test.ts` parsing `wrangler.jsonc` with a small in-test JSONC normalizer (comments and trailing commas, no parser dependency) and asserting `name: walfolio`, `assets.directory: ./dist`, `html_handling: drop-trailing-slash`, `not_found_handling: 404-page`, `compatibility_date` no later than 2026-12-10, and absence of `main`, `routes`, `bindings`, and `env` (FR-030, FR-031, AC-012)

### Implementation for User Story 3

- [x] T022 [US3] Create `scripts/release/verify-release.ts` (Node built-ins only) exporting pure assertion functions plus a CLI that runs in order: tag matches `^v\d+\.\d+\.\d+$`; release exists; published; not draft; not prerelease; release tag equals requested tag; `HEAD` equals tag commit; tag commit is an ancestor of `origin/main`; `v` + root `package.json` version equals the tag. Send `GH_TOKEN` explicitly to `gh`, fail closed with the assertion name on missing token/`gh` failure/false assertion, and inject `runCommand` for tests (FR-035, FR-036, FR-045)
- [x] T023 [US3] Confirm and preserve `wrangler.jsonc` (`name: walfolio`, `./dist`, `drop-trailing-slash`, `404-page`, no `main`/`routes`/`bindings`/`env`; existing empty `previews` may remain); adjust only `compatibility_date` if later than 2026-12-10 (FR-030, FR-031)
- [x] T024 [US3] Create `.github/workflows/deploy.yml` with only `release: types: [published]` and `workflow_dispatch` (required `tag` input), the exact boolean job condition from spec.md (no `?`/`??`/`?:`), `environment: production`, `permissions: contents: read`, and one concurrency group `walfolio-production-deploy` with `cancel-in-progress: false` (FR-032, FR-033, FR-039, FR-040, FR-057)
- [x] T025 [US3] In `deploy.yml`, resolve the tag into a validated step output (`^v\d+\.\d+\.\d+$`) before any shell/action use, check out that tag with `fetch-depth: 0` and `persist-credentials: false`, fetch `origin/main`, and run `node scripts/release/verify-release.ts` before `npm ci` (FR-034, FR-035, FR-045)
- [x] T026 [US3] In `deploy.yml`, add a Worker existence preflight that calls `GET /client/v4/accounts/{account_id}/workers/scripts/{name}` with `name` read from `wrangler.jsonc`, aborting before upload on 404 or any API error and naming the configured Worker (FR-041, AC-018)
- [x] T027 [US3] In `deploy.yml`, add `npm ci` then the unchanged `npm run build`, with no skipped, replaced, or reordered canonical step (FR-037, AC-029)
- [x] T028 [US3] In `deploy.yml`, deploy with `cloudflare/wrangler-action@v4.1.3` and `wranglerVersion: 4.172.1`, command `deploy --tag <tag> --message <message>`, reading `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` from the `production` Environment and failing closed when absent (FR-038, FR-039, FR-056)
- [x] T029 [US3] In `deploy.yml`, add the optional smoke step against the `PRODUCTION_URL` variable: skip with a notice when unset, fail the step when set and the request fails after deploy (FR-042, AC-019)

**Checkpoint**: Deploy workflow preflight, build, and deploy are complete and independently testable.

---

## Phase 6: User Story 4 - Recover without rewriting history (Priority: P2)

**Goal**: A documented, auditable way to redeploy a previous published release or roll back the Worker without deleting tags or rewriting history.

**Independent Test**: Following `docs/release-management.md`, dispatch the deploy workflow with an older published non-prerelease tag from `main` and confirm the same preflight deploys that exact source; follow the Worker rollback procedure and confirm the previous Worker version serves with no tag/release/history change.

- [x] T030 [US4] Create `docs/release-management.md` with the recovery section: redeploy an older published non-prerelease tag via `main`-based manual dispatch (same preflight) and roll back the Worker version without altering tags, releases, or history; state that a failed deployment leaves the previous Worker version active (FR-044, AC-020)
- [x] T031 [US4] Confirm in `.github/workflows/deploy.yml` that any published non-prerelease tag reuses the full preflight, that re-running the same tag is idempotent (no second tag/release, single deploy path), and that failure before upload aborts without changing the active Worker version (FR-044, FR-051, FR-052)

**Checkpoint**: US4 redeploy and rollback procedures exist and are auditable.

---

## Phase 7: User Story 5 - Audit what was released and deployed (Priority: P2)

**Goal**: Every deployment is traceable to a release, tag, commit, application version, and Worker version from the workflow summary.

**Independent Test**: After a deployment, the workflow summary, GitHub Environment record, Cloudflare Worker version tag/message, and GitHub Release all reference the same version, tag, and commit.

- [x] T032 [US5] Add a `$GITHUB_STEP_SUMMARY` step in `.github/workflows/deploy.yml` writing release tag, commit SHA, application version, and trigger (FR-043, AC-020)
- [x] T033 [US5] Append a "Verify a deployment" traceability checklist to `docs/release-management.md` covering run summary → GitHub Release → `git` tag/commit → `package.json` version → Worker version tag, and the Release PR `autorelease: pending` → `autorelease: tagged` transition (FR-043, US5 acceptance scenarios)

**Checkpoint**: Every deployment exposes a complete audit trail.

---

## Phase 8: User Story 6 - Operate from one authoritative document (Priority: P3)

**Goal**: `docs/release-management.md` plus ADR 0005 let a maintainer enumerate external prerequisites, cut a release, verify it, and roll back without reading workflow files.

**Independent Test**: Using only `docs/release-management.md` and ADR 0005, a maintainer lists every external prerequisite (P-01–P-13), explains the merge-commit vs. squash policy, cuts a release, verifies it, and rolls back.

- [x] T034 [P] [US6] Create `docs/adr/0005-release-management.md` recording: merge commits for `develop → main`, squash merges for topic branches, manifest-mode Release Please, `vMAJOR.MINOR.PATCH` tags, first-release bootstrap and cleanup, GitHub App authorization, the human-merge authorization model, `release: published` deployment, assets-only Worker, `drop-trailing-slash`, the `production` Environment, optional back-merge, and the owner-approved narrow Principle XIV exception predicate; note Principle XIII hosting ratification status (FR-060, AC-025)
- [x] T035 [US6] Extend `docs/release-management.md` (beyond the US4/US5 sections) with Conventional Commits, PR title rules, squash requirements, SemVer behaviour, Release PR lifecycle and authorization, bootstrap and its required removal after the first release, the dry-run procedure, the first-release checklist (including `package-lock.json` inspection and Workers Builds disconnected as a blocking gate), deployment, optional `main → develop` synchronization, troubleshooting, and a section separating repository changes from GitHub settings, Cloudflare settings, and owner-only secrets P-01–P-13 (FR-061, FR-064, AC-026, AC-031)
- [x] T036 [P] [US6] Correct and extend `docs/ci.md`: remove stale statements that `main` does not exist and that no release workflow exists, document `Validate PR title`, `Release bootstrap check`, `release.yml`, and `deploy.yml`, describe the Release PR allowlist, and state that CI still uses the shell commit validator (FR-062, AC-025)
- [x] T037 [P] [US6] Update `README.md` to state the PR title convention, release and deployment authorization rules, and the prohibition on automatic commits, tags, and deployments (FR-063)
- [x] T038 [P] [US6] Update `AGENTS.md` to state the PR title convention, merge/squash policy, release/deploy authorization, and the prohibition on automatic commits, tags, and deployments (FR-063)
- [x] T039 [P] [US6] Update `.github/pull_request_template.md` to add the PR title convention checklist item and the release/deployment authorization notes (FR-063)

**Checkpoint**: The pipeline is operable from documentation and ADR 0005 alone.

---

## Phase 9: Polish & Cross-Cutting Concerns

**Purpose**: Canonical quality gates, side-effect-free validation, and contract review.

- [x] T040 [P] Run `npm run lint` over `scripts/ci/`, `scripts/release/`, `src/test/release/`, and `.github/workflows/` and resolve any new findings without disabling rules or warnings
- [x] T041 [P] Run `npm run format:check` and apply formatting only to touched files under `scripts/`, `src/test/release/`, `.github/`, `docs/`, `README.md`, `AGENTS.md`, `release-please-config.json`, and `.release-please-manifest.json`
- [x] T042 [P] Run `npm run typecheck` and resolve `scripts/release/verify-release.ts` and `src/test/release/*.test.ts` typing errors
- [x] T043 Run `npm run test` and confirm the new `src/test/release/` suites pass with coverage thresholds unchanged (AC-007, SC-010)
- [x] T044 [P] Run `npm run build` and confirm the application build from `src/` into `dist/` is unchanged (FR-031, SC-010)
- [x] T045 Run `quickstart.md` scenarios 2–7 (commit fixtures, PR title, bootstrap check, verification unit scenarios, configuration invariants) against `scripts/ci/`, `scripts/release/`, and `src/test/release/` and record real results
- [ ] T046 Execute the Release Please dry run per `docs/release-management.md`: confirm `release-please-config.json` proposes version `1.0.0`, tag `v1.0.0`, and title `chore(develop): release 1.0.0`, and that no branch, PR, tag, or release was created (FR-019, AC-009)
- [ ] T047 Perform the side-effect audit for `wrangler.jsonc`, `.github/workflows/`, `scripts/`, `src/`, and `package.json`: `origin/main`, `git tag`, `gh release list`, Worker deployment history, DNS, and Cloudflare settings unchanged; diff contains no application code, content, design, routing, locale, dependency, branch-strategy, or branch-protection change (FR-055, FR-070–FR-074, AC-022, AC-032)
- [x] T048 Review `.github/workflows/ci.yml`, `release.yml`, `deploy.yml`, and `pr-source-validation.yml` against `contracts/workflows.md`: no `?`/`??`/`?:`, boolean-only expressions, pinned action and Wrangler versions, `contents: read` deploy permissions, `production` Environment, single non-cancelling concurrency, and no tag/release step outside Release Please (AC-010, AC-013, AC-016, AC-017, AC-021, AC-024)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — start immediately.
- **Foundational (Phase 2)**: Depends on Setup; blocks US1.
- **US1 (Phase 3)**: Depends on Foundational.
- **US2 (Phase 4)**: Depends on Setup; can run alongside US1 (different files) except `.github/workflows/ci.yml`.
- **US3 (Phase 5)**: Depends on Setup; independent of US1/US2.
- **US4 (Phase 6)**: Depends on US3 (deploy workflow).
- **US5 (Phase 7)**: Depends on US3 and US4 (same `deploy.yml` and `docs/release-management.md`).
- **US6 (Phase 8)**: Depends on US4 and US5 for the existing `docs/release-management.md` sections.
- **Polish (Phase 9)**: Depends on all desired stories.

### Shared-File Coordination

- `.github/workflows/ci.yml`: US1 (T010, T011) and US2 (T018). Run US1 then US2 sequentially when both are in progress.
- `.github/workflows/deploy.yml`: US3 (T024–T029), US4 (T031), US5 (T032). Execute US3 → US4 → US5 in order.
- `docs/release-management.md`: US4 (T030), US5 (T033), US6 (T035). Execute US4 → US5 → US6 in order.

### Within Each User Story

- Tests are written first and must fail for the expected reason.
- Models/configuration before services; services before workflow wiring.
- Story complete and independently validated before the next priority unless parallel staffing is explicit.

### Parallel Opportunities

- T002 with T001; T004/T005/T006 together; T008/T009 together (distinct files); T013/T014 together; T015/T016 together; T020/T021 together; T034/T036/T037/T038/T039 together; T040/T041/T042/T044 together.

---

## Parallel Example: User Story 1

```bash
# Launch the three independent test suites first:
Task: "Write src/test/release/commit-grammar.test.ts"
Task: "Write src/test/release/commit-grammar.parity.test.ts"
Task: "Write src/test/release/pr-title-validation.test.ts"

# Then independent implementation files in parallel:
Task: "Create scripts/ci/validate-pr-title.sh"
Task: "Reconcile commitlint.config.cjs rules"
Task: "Update .github/workflows/pr-source-validation.yml"
```

## Parallel Example: User Story 2

```bash
Task: "Write src/test/release/release-config.test.ts"
Task: "Write src/test/release/release-bootstrap.test.ts"
Task: "Create release-please-config.json"
Task: "Create .release-please-manifest.json"
```

## Parallel Example: User Story 3

```bash
Task: "Write src/test/release/verify-release.test.ts"
Task: "Write src/test/release/wrangler-config.test.ts"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1 (Setup) and Phase 2 (Foundational).
2. Complete Phase 3 (US1).
3. STOP and VALIDATE: run the US1 fixtures, parity suite, PR title scenarios, and confirm the Release PR allowlist predicate.
4. This is the MVP: reliable, validated history on `develop`.

### Incremental Delivery

1. Setup + Foundational → shared grammar ready.
2. US1 → validated history (MVP) → validate independently.
3. US2 → authorized Release PR and bootstrap guard → validate with the dry run.
4. US3 → release-gated deployment in preflight-only mode → validate every rejection path.
5. US4 + US5 → recovery and audit trail.
6. US6 → authoritative documentation and ADR 0005.
7. Polish → canonical gates and side-effect audit.

### Side-Effect Discipline

Implementation and validation MUST stay on `develop`: no `develop → main` merge, no tag, no GitHub Release, no deployment, and no Cloudflare/DNS/domain change (FR-055, FR-070–FR-074). The first release, tag, and deploy remain owner actions.
