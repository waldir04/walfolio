# Feature Specification: Walfolio Release Management Foundation

**Feature Branch**: `feat/018-release-management-foundation`

**Created**: 2026-12-10

**Status**: Draft

**Input**: User description: "Establish automated release management and deployment for Walfolio: Conventional Commits with breaking-change support, required PR title validation for `develop`, a narrow Release Please manifest configuration whose first release is `v1.0.0` via a configuration-level `release-as` bootstrap, GitHub App authentication, owner authorization by merging the Release PR, and deployment orchestrated only by GitHub Actions when a published, non-prerelease GitHub Release exists. Deployment targets an assets-only Cloudflare Worker through `cloudflare/wrangler-action` with pinned versions and `drop-trailing-slash` HTML handling. The work must include an explicit Wrangler configuration, a shared release-verification script, a production GitHub Environment, rollback documentation, and the ADR and documentation updates. Specification authoring must not perform the first `develop → main` merge, create a tag or GitHub Release, deploy, or change Cloudflare settings."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Trust that every change integrated into `develop` is release-ready (Priority: P1)

As the maintainer, I want every commit and every squashed Pull Request title to follow one documented grammar, including a safe way to declare a breaking change, so that the generated release notes and version numbers are always accurate.

**Why this priority**: The entire release pipeline depends on readable, validated history. Without it, version bumps and changelogs are unreliable and the first release cannot be guaranteed.

**Independent Test**: Open a Pull Request targeting `develop` with a non-conventional title and confirm CI fails with an actionable message; repeat with `feat:`, `fix(scope):`, and `feat(api)!:` titles and confirm it passes. Submit a commit with a `BREAKING CHANGE:` footer and confirm it passes, and one with an empty footer and confirm it fails.

**Acceptance Scenarios**:

1. **Given** a Pull Request targeting `develop`, **When** its title is `add new section`, **Then** the required PR title check fails and lists the allowed types and the expected `type(scope): description` form.
2. **Given** a Pull Request targeting `develop`, **When** its title is `feat(017): implement card polish`, **Then** the check passes.
3. **Given** a Pull Request targeting `develop`, **When** its title is `feat(api)!: remove legacy route`, **Then** the check passes and the change is treated as breaking.
4. **Given** a commit whose body contains `BREAKING CHANGE: the detail endpoint was removed`, **When** commit validation runs, **Then** the commit passes even without `!` in the header.
5. **Given** a commit whose body contains `BREAKING CHANGE:` with no description, **When** validation runs, **Then** the commit fails with a message that the footer requires a description.
6. **Given** a Pull Request targeting `main` from `develop`, **When** the PR title job runs, **Then** it reports success without requiring a conventional title, because a merge commit preserves the original commits.

---

### User Story 2 - Receive one authorized, correctly versioned release (Priority: P1)

As the owner, I want Release Please to prepare a single versioned Release Pull Request, and I want merging it to be the explicit act that authorizes the tag and GitHub Release, so that no version, tag, or release is ever produced without my approval.

**Why this priority**: It is the core of release management and the only sanctioned source of production versions.

**Independent Test**: Run the approved dry-run procedure against `develop` and confirm it proposes version `1.0.0` and tag `v1.0.0` without creating any branch, Pull Request, tag, or release.

**Acceptance Scenarios**:

1. **Given** the approved configuration is present on the target branch and no release exists, **When** the dry run executes, **Then** the proposed Release PR title is `chore(develop): release 1.0.0` and the debug output reports tag `v1.0.0`.
2. **Given** the Release PR exists, **When** CI runs, **Then** the branch allowlist, commit validation, PR title check, application checks, and bootstrap check all pass without bypassing protection.
3. **Given** the Release PR is merged, **When** Release Please runs on `main`, **Then** it creates tag `v1.0.0` and a published, non-prerelease GitHub Release with generated notes, and updates `package.json`, `package-lock.json`, `.release-please-manifest.json`, and `CHANGELOG.md`.
4. **Given** the first release exists, **When** any further change is proposed without removing the bootstrap `release-as`, **Then** the bootstrap check fails on the Pull Request and explains the required cleanup.
5. **Given** the bootstrap `release-as` is removed, **When** the bootstrap check runs, **Then** it passes and later releases are computed from conventional commits.

---

### User Story 3 - Deploy only an authorized release, from its exact source (Priority: P1)

As the owner, I want production deployment to start only from a published, non-prerelease GitHub Release and to build the exact tagged commit, so that an untagged commit, an arbitrary tag, a draft, or a prerelease can never reach production.

**Why this priority**: It is the central deployment safety property and the approved deployment orchestration model.

**Independent Test**: Dispatch the deployment workflow with an unknown tag, a prerelease tag, a tag whose commit is not on `main`, and a tag whose version differs from `package.json`; confirm each run fails during preflight before building or contacting Cloudflare. Then confirm a published, non-prerelease release on `main` passes preflight.

**Acceptance Scenarios**:

1. **Given** a GitHub Release is published and is not a prerelease, **When** the deploy workflow runs, **Then** it checks out the release tag and deploys only after all preflight checks pass.
2. **Given** a merge into `main`, **When** no GitHub Release is published, **Then** no deployment workflow starts.
3. **Given** a manual dispatch from `main` with a tag that has no published release, **Then** the run fails during preflight and performs no build and no Cloudflare call.
4. **Given** a manual dispatch with a published prerelease tag, **Then** the run fails during preflight.
5. **Given** a published release whose tag commit is not an ancestor of `main`, **Then** the run fails during preflight.
6. **Given** a published release whose tag does not equal `v` plus the checked-out `package.json` version, **Then** the run fails during preflight.
7. **Given** two deployments are requested close together, **Then** they run one at a time and the later one waits rather than being cancelled mid-deploy.

---

### User Story 4 - Recover from a bad release without rewriting history (Priority: P2)

As the owner, I want a documented, auditable way to redeploy a previous release or roll back the Worker, so that an incident is resolved quickly without deleting tags or releases.

**Why this priority**: Recovery is part of operating a release pipeline, but it is not required to establish the pipeline itself.

**Independent Test**: Follow the recovery documentation against a published older release and confirm the process redeploys that exact tag (or rolls back the Worker version) and records the tag, commit, and version in the run summary.

**Acceptance Scenarios**:

1. **Given** an older published, non-prerelease release, **When** the owner dispatches the deploy workflow with that tag from `main`, **Then** the same preflight runs and that exact source is deployed.
2. **Given** the current deployment is faulty and no rebuild is desired, **When** the documented Cloudflare rollback procedure is used, **Then** the Worker returns to a previous Worker version without changing tags, releases, or repository history.
3. **Given** a deployment fails, **When** the run ends, **Then** the previously deployed Worker version remains active and the failure is visible in the workflow log.

---

### User Story 5 - Audit what was released and deployed (Priority: P2)

As the owner, I want every deployment to be traceable to a release, tag, commit, and application version, so that I can answer "what is in production" without inspecting local state.

**Why this priority**: Traceability is required for incident response and for trusting the pipeline over time.

**Independent Test**: After a deployment, confirm that the workflow summary, the GitHub Environment deployment record, the Cloudflare Worker version tag, and the GitHub Release all reference the same version, tag, and commit.

**Acceptance Scenarios**:

1. **Given** a successful deployment, **When** the run summary is opened, **Then** it shows the release tag, commit SHA, and application version.
2. **Given** a successful deployment, **When** the Worker version history is inspected, **Then** the deployed version carries the release tag or message.
3. **Given** a merged Release PR, **When** the Pull Request is inspected after tagging, **Then** it no longer carries the pending label and carries the tagged label.

---

### User Story 6 - Operate the pipeline from one authoritative document (Priority: P3)

As a maintainer, I want a single release-management document plus an architecture decision record, so that I can cut releases, recover from failures, and understand the external prerequisites without reading workflow files.

**Why this priority**: Documentation quality determines whether the pipeline is operable by someone other than its author, but it follows the mechanics.

**Independent Test**: Using only `docs/release-management.md` and ADR 0005, a maintainer can list the required external settings, cut a release, verify a deployment, and perform a rollback.

**Acceptance Scenarios**:

1. **Given** only the documentation, **When** a maintainer lists what must be configured outside the repository, **Then** the list matches the specification's external prerequisites.
2. **Given** only the documentation, **When** a maintainer explains why `main` uses merge commits and `develop` uses squash merges, **Then** the explanation matches ADR 0005.

---

### Edge Cases

- A Pull Request to `develop` has a conventional title but an overlong subject, a trailing period, an uppercase scope, or an unknown type; validation must reject each with a specific message.
- A commit uses both `!` and a `BREAKING CHANGE:` footer; validation must accept it without duplicating the breaking signal.
- A commit uses `BREAKING-CHANGE:` (hyphenated) instead of `BREAKING CHANGE:`; validation must accept the hyphenated form.
- A commit body mentions `BREAKING CHANGE:` in prose rather than at the start of a line; it must not be treated as a footer.
- The Release Please branch reaches CI before the pending label is attached; the allowlist must still accept it when the author is a bot and the branch name and base are exact.
- A human creates a branch named `release-please--branches--main` or `release-please--branches--main--components--walfolio`; the allowlist must reject it when the author is not a bot and the pending label is absent.
- A Pull Request to `main` comes from a branch other than `develop` or the Release Please branch; it must be rejected.
- The Release PR is merged with a squash commit; the resulting commit must remain conventional and must not be double-counted in the next release.
- The Release PR is merged twice or the tagging run fails after merge; re-running must not create a second tag or a duplicate deployment for the same release.
- Two releases are published within minutes; deployments must be serialized, and no run may interrupt another mid-deploy.
- A workflow is dispatched from a branch other than `main`; the manual path must refuse to run.
- `gh` runs without a token or the token lacks release read access; the preflight must fail closed with an actionable message.
- The GitHub API is rate-limited or unavailable; the preflight must fail closed rather than assuming authorization.
- The release tag exists but points at a commit reachable only from a feature branch; preflight must fail.
- The application version in the tagged `package.json` is `0.0.0` while the tag is `v1.0.0`; preflight must fail.
- The target Worker does not exist under the configured name; the deployment must abort before upload to avoid creating a second Worker.
- Cloudflare Workers Builds is reconnected and deploys on a push to `main`; the release documentation must make this a release blocker and describe how to detect it.
- The `release-as` bootstrap is left in place after the first release; the bootstrap check must fail on the next Pull Request, and the tagging run must fail safely without publishing a duplicate release.
- A release contains only documentation or maintenance commits; the pipeline must behave predictably and must not deploy unless the Release PR is merged.
- The production URL is not yet approved; the optional smoke check must be skipped with a notice rather than failing the deployment.
- `/es/` is requested; the Worker must redirect to `/es` while still serving the Spanish home document.

## Requirements *(mandatory)*

### Functional Requirements

#### A. Commit and Pull Request validation

- **FR-001**: Commit validation MUST accept the existing Conventional Commits header `type(scope): description` with the approved type list (`feat`, `fix`, `refactor`, `test`, `docs`, `style`, `perf`, `build`, `ci`, `chore`), a lowercase scope using letters, digits, `.`, `_`, `/`, or `-`, a subject of at most 100 characters, and no trailing period.
- **FR-002**: Commit validation MUST accept a breaking-change marker as either `!` after the type or scope, or a footer line beginning with `BREAKING CHANGE:` or `BREAKING-CHANGE:` followed by a non-empty description.
- **FR-003**: Commit validation MUST reject an empty breaking-change footer, a malformed header, an unknown type, an uppercase scope, a subject over 100 characters, and a trailing period, naming the offending commit and the rule that failed.
- **FR-004**: A dependency-free PR title validator MUST apply the same header rules as commit validation, including `!`, and MUST read the title and base branch from the environment.
- **FR-005**: A required check named `Validate PR title` MUST run for every Pull Request and MUST enforce the rules only when the base branch is `develop`; for any other base it MUST report success with a notice rather than being skipped.
- **FR-006**: The Release Please Pull Request MUST pass `Branch name validation` and the PR source check (`Validate PR Source Branch`) only when its head branch is exactly `release-please--branches--main` or `release-please--branches--main--components--walfolio` (the component-suffixed form Release Please v4 generates for the root package), its base is `main` in the same repository, and it either carries the `autorelease: pending` label or was created by a bot author; every other Pull Request to `main` MUST continue to be rejected.
- **FR-007**: The existing CI jobs and their names (`Branch name validation`, `Commit message validation`, `Detect application`, `Application checks`) MUST be preserved; no existing workflow may be removed, replaced, or renamed. Additive jobs are permitted.
- **FR-008**: The local commit-msg hook and the CI commit validator MUST accept the same grammar, so a commit that passes locally cannot fail in CI because of a rule difference.
- **FR-009**: Validators MUST be covered by automated tests executed by the canonical test script, using fixtures for valid headers, `!`, both breaking-change footer forms, an empty footer, an overlong subject, a trailing period, an unknown type, and an uppercase scope.
- **FR-010**: Validators MUST NOT introduce runtime dependencies; they MUST run with the tooling already approved for the repository.

#### B. Release management

- **FR-011**: The repository MUST contain a manifest-mode Release Please configuration with a single package at the repository root using the `node` release type.
- **FR-012**: The configuration MUST create tags of the form `vMAJOR.MINOR.PATCH` with no component prefix, generate `CHANGELOG.md` at the repository root, publish GitHub Releases (not drafts, not prereleases), and map `feat`, `fix`, and `perf` to visible sections while hiding `docs`, `style`, `test`, `build`, `ci`, `chore`, and `refactor`.
- **FR-013**: The configuration MUST set the first release explicitly to `1.0.0` through the configuration-level `release-as` bootstrap, and the manifest MUST record `0.0.0` as the current version before the first release.
- **FR-014**: The first release MUST update `package.json`, `package-lock.json`, `.release-please-manifest.json`, and `CHANGELOG.md`; the `package-lock.json` update MUST be verified in the first Release PR before it is merged.
- **FR-015**: The release workflow MUST run only on a push to `main` and on manual dispatch, and a manual dispatch MUST be accepted only when the workflow runs from `main`.
- **FR-016**: The release workflow MUST authenticate with a GitHub App installation token and MUST NOT use `GITHUB_TOKEN` for Pull Request, tag, or release creation.
- **FR-017**: The release workflow MUST NOT deploy, build for production, or modify Cloudflare resources, and it MUST serialize runs so two Release Please executions cannot race.
- **FR-018**: The Release PR MUST be validated by all required checks and MUST require a human approval before merge; automatic merging of the Release PR MUST NOT be configured.
- **FR-019**: A documented dry-run procedure MUST verify, before the first `develop → main` merge, that the computed version is `1.0.0`, the tag is `v1.0.0`, the Release PR title is `chore(<target-branch>): release 1.0.0`, and no branch, Pull Request, tag, or release was created.
- **FR-020**: After the first release, the `release-as` bootstrap MUST be removed by a normal reviewed change, and the documentation MUST describe this as a required post-release step.
- **FR-021**: A required check named `Release bootstrap check` MUST fail on a Pull Request when `release-as` is still present and a matching `v*` tag already exists, and MUST pass otherwise; it MUST NOT run on pushes.
- **FR-022**: If the bootstrap cleanup is forgotten, the tagging run MUST fail without publishing a duplicate release, creating a duplicate tag, or triggering a deployment.

#### C. Continuous deployment

- **FR-030**: The existing `wrangler.jsonc` MUST be retained and validated as the single source of truth for the Worker: name `walfolio`, compatibility date no later than the implementation date, assets directory `./dist`, `html_handling` of `drop-trailing-slash`, and `not_found_handling` of `404-page`. The implementation MUST NOT rename the Worker or change these asset semantics without explicit owner approval, and MUST add local Wrangler state (`.wrangler/` and `.dev.vars*`) to `.gitignore`.
- **FR-031**: The Worker MUST be assets-only, as the current configuration already is: no entry script, no bindings, no routes, and no environment sections. The existing empty `previews` block MAY remain. The Vite configuration and the application build MUST remain unchanged.
- **FR-032**: The deploy workflow MUST trigger only on `release` with the `published` type and on manual dispatch; it MUST NOT trigger on pushes, Pull Request events, tags, schedules, or workflows.
- **FR-033**: The deploy job condition MUST be a valid GitHub Actions boolean expression with no ternary operator, evaluated as: release events run only when the release is published, not draft, and not prerelease; manual dispatch runs only when the workflow runs from `main`.
- **FR-034**: The deployment MUST build the exact tagged commit, not the current head of `main`, by checking out the release tag before any build step.
- **FR-035**: A shared, dependency-free release verification script MUST validate, in order: the tag format, the release exists, the release is published, the release is not a draft, the release is not a prerelease, the release tag matches the requested tag, the checked-out commit equals the tag's commit, the tag commit is an ancestor of `origin/main`, and `v` plus the `package.json` version equals the tag.
- **FR-036**: The verification script MUST send an explicit `GH_TOKEN` to the GitHub CLI and MUST fail closed when the token is missing, the API call fails, or any assertion is false, with a message naming the failed assertion.
- **FR-037**: The deployment MUST run `npm ci` and the existing `npm run build` without changes, and MUST NOT weaken, skip, or reorder the canonical build steps.
- **FR-038**: Deployment MUST use `cloudflare/wrangler-action` pinned to `v4.1.3` with Wrangler pinned to `4.172.1`, and MUST deploy with the validated release tag and message so the Worker version is traceable.
- **FR-039**: The deploy job MUST use the GitHub Environment named `production` and MUST read Cloudflare credentials from environment-scoped secrets; the job MUST otherwise run with `contents: read` only.
- **FR-040**: Deployments MUST use a single static concurrency group with cancellation disabled, so production deploys are serialized and never interrupted after they start.
- **FR-041**: Before uploading, the deployment MUST confirm that the Worker named in the Wrangler configuration already exists in the configured account, and MUST abort if it does not, so a naming error cannot create a second Worker.
- **FR-042**: If a production URL is available, the deployment MUST perform a smoke request against it; if no production URL is approved, the step MUST be skipped with a notice and MUST NOT fail the deployment.
- **FR-043**: The deployment MUST write a run summary containing the release tag, commit SHA, application version, and trigger, and MUST leave the previous Worker version serving if any step fails.
- **FR-044**: The documentation MUST define recovery: redeploy a previous published release through manual dispatch, and roll back the Worker version without altering tags, releases, or history.
- **FR-045**: The workflow MUST reject any deployment of a tag that does not match the required `vMAJOR.MINOR.PATCH` shape before using it in a shell command or action input.

#### D. Safeguards

- **FR-050**: No repository file or workflow may be able to create a tag or publish a release except the Release Please workflow using the GitHub App token; the deploy workflow MUST remain read-only.
- **FR-051**: Deployment from arbitrary, manually pushed, deleted, or re-pointed tags MUST be impossible because the preflight requires a published, non-prerelease release and a tag commit reachable from `main`.
- **FR-052**: Duplicate deployments for one release MUST be prevented by having exactly one automatic trigger, no deploy step in the release workflow, and a single non-cancelling concurrency group; re-running a failed deployment for the same tag MUST be idempotent.
- **FR-053**: Cloudflare automatic deployments MUST be prevented by disconnecting Workers Builds for the Worker and by keeping the repository free of a Cloudflare build/deploy integration; the documentation MUST make this a release blocker and describe how to verify it.
- **FR-054**: Accidental creation of a second Worker MUST be prevented by using the single `name` value already recorded in `wrangler.jsonc` as the only source of truth, a preflight existence check, and a test asserting the configuration contains exactly one Worker with no script entry.
- **FR-055**: The specification implementation MUST NOT merge `develop` into `main`, create a tag, publish a release, deploy, or change Cloudflare, DNS, or domain configuration.
- **FR-056**: Secrets MUST NOT be committed, printed, or passed through workflow inputs that are echoed; the deploy workflow MUST fail closed when a required secret is absent.
- **FR-057**: All GitHub Actions expressions MUST use boolean operators rather than ternary syntax, MUST compare against typed values, and MUST NOT interpolate untrusted Pull Request text directly into shell commands.

#### E. Documentation

- **FR-060**: ADR 0005 MUST record the release and deployment decisions: merge commits for `develop → main`, squash merges for topic branches, Release Please in manifest mode, the `v` tag scheme, the first-release bootstrap and cleanup, GitHub App authorization, release-event deployment, assets-only Worker, `drop-trailing-slash`, the production Environment, and optional back-merging.
- **FR-061**: `docs/release-management.md` MUST document Conventional Commits, PR title rules, squash requirements, SemVer behaviour, the Release PR lifecycle and authorization, the bootstrap and its cleanup, the dry-run procedure, the first-release checklist, deployment, recovery and rollback, optional synchronization, and troubleshooting.
- **FR-062**: `docs/ci.md` MUST be corrected and extended: it MUST remove stale statements that `main` does not exist and that no release workflow exists, document the new workflows and checks, describe the release Pull Request allowlist, and state that CI still uses the shell commit validator.
- **FR-063**: `README.md`, `AGENTS.md`, and `.github/pull_request_template.md` MUST be updated to state the PR title convention, the release and deployment authorization rules, the PR title checklist item, and the prohibition on automatic commits, tags, and deployments.
- **FR-064**: Documentation MUST clearly separate repository changes, GitHub settings, Cloudflare settings, and secrets that only the owner can configure, and MUST NOT claim that any of them are automated.

#### F. Scope limits

- **FR-070**: The specification MUST NOT authorize or perform the first `develop → main` merge, the first tag, the first GitHub Release, or a production deployment.
- **FR-071**: The specification MUST NOT change application code, design tokens, content, routing, localization, or the Cloudflare dashboard.
- **FR-072**: The specification MUST NOT change the feature-branch strategy, weaken branch protection, remove required checks, or rename existing CI jobs.
- **FR-073**: The specification MUST NOT add an application runtime dependency; any tooling used by GitHub Actions runs outside the application bundle.
- **FR-074**: Implementation and validation MUST be possible entirely on `develop`, with production releases, tags, and deployments remaining untouched.

### Validation rules and failure behaviour

| Requirement | Validation rule | Failure behaviour |
| --- | --- | --- |
| FR-001–FR-003 | Header regex, type list, scope charset, 100-character limit, trailing-period rule, footer forms | Fail the check with the commit identifier, the offending text, and the allowed form; nothing merges |
| FR-004–FR-005 | Same header regex plus `!`; branch base decides enforcement | Fail the Pull Request check on `develop`; report success with a notice on other bases |
| FR-006 | Exact branch name, base `main`, same repository, pending label or bot author | Reject the Pull Request; the Release PR cannot merge |
| FR-007–FR-010 | Diff review of workflow job identifiers and names; validator fixture suite | CI fails on fixture regression; renamed jobs break required checks and are treated as a defect |
| FR-011–FR-014 | Config and manifest inspection; dry run; first Release PR diff review | Release configuration is rejected in review; dry run must not create artifacts |
| FR-015–FR-018 | Trigger review; token source review; approval setting review | Release workflow does not run outside `main`; missing App token fails closed |
| FR-019 | Dry-run title and tag assertions; remote refs unchanged | Version or tag mismatch blocks the first merge |
| FR-020–FR-022 | Bootstrap check fixture; cleanup review; safe failure inspection | The bootstrap check fails on Pull Requests; the tagging run fails without publishing |
| FR-030–FR-031 | Existing Wrangler file preserved; configuration test asserts one Worker, no script, expected assets fields, `.gitignore` entries | Deployment aborts; configuration drift is rejected in review |
| FR-032–FR-034 | Workflow trigger review; job condition review; checkout ref review | No deployment starts from a push, Pull Request, or non-`main` dispatch |
| FR-035–FR-036 | Verification script fixture tests for every assertion and for a missing or failing token | Run fails before install, build, or Cloudflare access |
| FR-037–FR-039 | Workflow step review; pinned versions; permission review | Run fails on any canonical script failure; over-broad permissions are a review defect |
| FR-040 | Concurrency block review | Concurrent runs queue; no run is cancelled mid-flight |
| FR-041 | Preflight Worker existence request | 404 or API error aborts before upload with the configured Worker name |
| FR-042–FR-045 | Smoke step condition; summary content; recovery documentation review | Smoke failure surfaces after deploy; recovery steps are documented and testable |
| FR-050–FR-057 | Workflow permissions, trigger, and expression review; safeguard tests | The pipeline fails closed; a safeguard regression is a defect |
| FR-060–FR-064 | Document review against this specification and the approved architecture | Missing or contradictory documentation blocks completion |
| FR-070–FR-074 | Repository diff, remote refs, tags, releases, and Cloudflare state inspection | Any production side effect invalidates the implementation |

### Acceptance Criteria

- **AC-001** (FR-001–FR-003): A fixture commit with `feat(scope)!: subject` passes; one with `feat: subject.` fails; one with `Feat: subject` fails; one with `feat(Scope): subject` fails; one with a 101-character subject fails; one with `BREAKING CHANGE:` and no text fails.
- **AC-002** (FR-002): A fixture commit with `BREAKING-CHANGE: description` passes.
- **AC-003** (FR-004–FR-005): With `BASE_REF=develop` and `PR_TITLE=add thing`, the validator exits non-zero; with `BASE_REF=main`, it exits zero and prints a notice; with `PR_TITLE=fix: thing`, it exits zero.
- **AC-004** (FR-006): A simulated Release PR passes only with an accepted exact branch name (`release-please--branches--main` or `release-please--branches--main--components--walfolio`), base `main`, and pending label or bot author; the same branch with a human author and no label fails; `feature/x → main` fails.
- **AC-005** (FR-007): The workflow diff contains no removal or rename of the four existing jobs; `Validate PR title` and `Release bootstrap check` are additive.
- **AC-006** (FR-008): For each fixture, the local hook and the CI validator produce the same pass/fail result.
- **AC-007** (FR-009): `npm run test` executes the validator fixtures and fails if any expected result is wrong.
- **AC-008** (FR-011–FR-013): The configuration parses, contains one root package with the `node` release type, `release-as: 1.0.0`, component-free `v` tags, and the manifest records `0.0.0`.
- **AC-009** (FR-019): The dry run prints `release 1.0.0` and tag `v1.0.0`; `git tag` and the remote release list are unchanged afterwards.
- **AC-010** (FR-015–FR-017): The release workflow has exactly the `push` to `main` and `dispatch` triggers, uses the App token, contains no deploy step, and has a non-cancelling concurrency group.
- **AC-011** (FR-021): The bootstrap check fails with `release-as` present and tag `v1.0.0` existing; it passes when `release-as` is removed; it does not run on push.
- **AC-012** (FR-030–FR-031): A dependency-free configuration test reads `wrangler.jsonc` with JSONC tolerance (comments and trailing commas) and asserts `name: walfolio`, assets directory `./dist`, `drop-trailing-slash`, `404-page`, and the absence of `main`, `routes`, `bindings`, and `env`; it must not introduce a JSONC parser dependency.
- **AC-013** (FR-032–FR-034): The deploy workflow lists only `release: published` and `workflow_dispatch`; the job condition contains `&&` and `||` and no `?`; the checkout ref is the resolved tag.
- **AC-014** (FR-035): Each verification assertion has a fixture that fails for exactly that reason: missing release, draft, prerelease, tag mismatch, SHA mismatch, not on `main`, version mismatch.
- **AC-015** (FR-036): Removing `GH_TOKEN` makes the verification fail with a message about the token; a simulated `gh` failure fails closed.
- **AC-016** (FR-038–FR-039): The deploy steps use `cloudflare/wrangler-action@v4.1.3`, `wranglerVersion: 4.172.1`, `environment: production`, and job permissions of `contents: read`.
- **AC-017** (FR-040): The deploy workflow defines one concurrency group with `cancel-in-progress: false`.
- **AC-018** (FR-041): A simulated missing Worker aborts before the upload step.
- **AC-019** (FR-042): With no production URL, the smoke step is skipped and the job succeeds; with a URL, a failed request fails the step.
- **AC-020** (FR-043–FR-044): The summary contains tag, SHA, version, and trigger; the documentation contains the redeploy and rollback procedures.
- **AC-021** (FR-050–FR-052): The deploy workflow has no write permissions and no tag or release step; only `release: published` triggers automatic deploys.
- **AC-022** (FR-055): At the end of implementation, `origin/main`, the tag list, the release list, the Worker deployment history, and Cloudflare settings are unchanged.
- **AC-023** (FR-056): No secret value appears in the diff or logs; a missing secret makes the job fail before any Cloudflare call.
- **AC-024** (FR-057): No workflow contains a ternary expression; untrusted values reach shell only through validated outputs or environment variables.
- **AC-025** (FR-060–FR-064): ADR 0005 and the documentation exist and agree with the approved decisions; `docs/ci.md` contains no stale `main` or "no release workflow" statements.
- **AC-026** (FR-014): The first real Release PR diff lists `package.json`, `package-lock.json`, `.release-please-manifest.json`, and `CHANGELOG.md`; the runbook requires this inspection before merge, and the fallback `extra-files` updaters are added if the lockfile is absent.
- **AC-027** (FR-018): The Release PR requires a human approval to merge; no auto-merge rule targets the pending label or the release branch; the bot cannot approve its own Pull Request.
- **AC-028** (FR-020, FR-022): A simulated forgotten cleanup causes the tagging run to fail without creating a second tag, a second release, or a deployment; the cleanup change removes `release-as` and passes the bootstrap check.
- **AC-029** (FR-037): The deploy job runs `npm ci` then `npm run build` with no skipped, replaced, or reordered canonical step.
- **AC-030** (FR-045): A dispatch or event tag that does not match `vMAJOR.MINOR.PATCH` is rejected before the value reaches a shell command or action input.
- **AC-031** (FR-053): `docs/release-management.md` and the first-release checklist make "Workers Builds disconnected" a blocking gate and explain how to verify it in the dashboard.
- **AC-032** (FR-010, FR-070–FR-074): The diff adds no application dependency, changes no application code, content, design, routing, or localization, changes no branch-protection strength, and leaves `origin/main`, tags, releases, Worker versions, DNS, and Cloudflare settings untouched.

### Key Entities

- **Commit Message**: A validated unit of history with a type, optional scope, description, and optional breaking-change signal.
- **Pull Request**: A proposed change with a title that becomes the commit subject on squash merge, a base branch, a head branch, labels, and an author type.
- **Release**: An authorized version with a tag, generated notes, a publication state, and a commit.
- **Git Tag**: The immutable pointer `vX.Y.Z` used to select the deployed source.
- **Worker**: The single Cloudflare target identified by name and account, with version history and one active deployment.
- **Deployment Run**: One workflow execution identified by trigger, release tag, commit, version, environment, and outcome.
- **Release Pull Request**: The bot-authored proposal that carries the next version, its label lifecycle, and the owner's authorization point.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of commits and squashed Pull Request subjects integrated into `develop` satisfy the documented grammar; a non-conforming title cannot merge.
- **SC-002**: The dry run proves the first release is `1.0.0` with tag `v1.0.0`, with zero tags, releases, branches, or Pull Requests created by the dry run.
- **SC-003**: Zero deployments occur without a published, non-prerelease GitHub Release; zero deployments are triggered by a push, Pull Request, or tag push.
- **SC-004**: 100% of preflight rejections (missing release, draft, prerelease, wrong tag, wrong SHA, off-`main` commit, version mismatch) stop the run before dependency installation, build, and any Cloudflare request.
- **SC-005**: One release produces exactly one automatic deployment; two simultaneous requests never run concurrently and never cancel an in-flight deploy.
- **SC-006**: A failed deployment leaves the previously deployed Worker version active; recovery is possible for any published release in under 15 minutes using the documentation.
- **SC-007**: Every deployment can be traced from workflow summary to release, tag, commit, application version, and Worker version without inspecting a developer machine.
- **SC-008**: The Release Pull Request passes all required checks without bypassing protection and requires exactly one human approval.
- **SC-009**: No secret is present in the repository or in workflow logs; a missing credential fails the run before any external write.
- **SC-010**: All canonical checks (`lint`, `format:check`, `typecheck`, `test`, `build`) pass, including the new validator and configuration tests.
- **SC-011**: Specification implementation produces zero production side effects: `main`, tags, releases, Worker versions, DNS, and Cloudflare settings are unchanged.
- **SC-012**: A maintainer using only `docs/release-management.md` and ADR 0005 can enumerate every external prerequisite, cut a release, verify it, and roll back.

## Approved Architectural Decisions

These decisions are fixed requirements and MUST NOT be revisited during implementation.

| # | Decision | Captured by |
| --- | --- | --- |
| 1 | Topic branches → `develop` use Squash and Merge; the PR title becomes the commit subject | FR-005, FR-072 |
| 2 | `develop → main` uses a Merge Commit | FR-060, ADR 0005 |
| 3 | Merging the Release PR authorizes the tag and GitHub Release | FR-018, FR-050 |
| 4 | Release automation uses Release Please in manifest mode | FR-011 |
| 5 | The first release is `v1.0.0`, using configuration-level `release-as` | FR-013, FR-019 |
| 6 | Authentication uses a GitHub App installation token | FR-016 |
| 7 | PR title validation is required for Pull Requests targeting `develop` | FR-005 |
| 8 | GitHub Actions orchestrates deployment | FR-032 |
| 9 | The deployment trigger is `release: published` | FR-032 |
| 10 | Manual redeployment requires an existing published, non-prerelease release | FR-035, FR-044 |
| 11 | Cloudflare deployment uses `cloudflare/wrangler-action` with pinned versions | FR-038 |
| 12 | The Cloudflare target is an assets-only Worker | FR-031 |
| 13 | Static asset URL handling is `drop-trailing-slash` | FR-030 |
| 14 | Deployment uses the GitHub Environment named `production` | FR-039 |
| 15 | Back-merging `main → develop` is optional and never a release requirement | FR-061 |

### Required workflow expression correction

The approved architecture report showed a job-level condition using ternary syntax. GitHub Actions expressions do not support the ternary operator. The deploy job MUST use this expression and no other conditional form:

```yaml
if: >-
  (github.event_name == 'release' &&
   github.event.release.draft == false &&
   github.event.release.prerelease == false) ||
  (github.event_name == 'workflow_dispatch' &&
   github.ref == 'refs/heads/main')
```

The release workflow MUST restrict dispatch with `if: github.ref == 'refs/heads/main'`. No workflow in this specification may contain `?`, `??`, or `?:`.

## Governance Consistency

This specification is constrained by the project constitution. Two points require explicit resolution rather than silent reinterpretation:

1. **Principle XIV says `main` MUST receive Pull Requests only from `develop`.** The approved architecture requires the automated Release Please Pull Request from `release-please--branches--main` (or its component-suffixed form `release-please--branches--main--components--walfolio`). FR-006 implements a narrow, exact-name, label-or-bot exception. Because this changes a constitutional rule, it MUST be resolved before implementation through one of:
   - a constitution amendment (PATCH) clarifying that an automated release Pull Request is an authorized exception, or
   - an owner-approved, ADR-recorded exception with the same narrow predicate.
   The specification does not modify the constitution; ADR 0005 records whichever resolution the owner approves.
2. **Principle XIV says no tool may tag or publish without explicit user authorization.** The approved model satisfies this in substance: the only path to a tag or release is a human merge of the Release PR, and the bot acts after that merge. ADR 0005 MUST record this authorization model explicitly. No constitution change is required for this point, but the interpretation MUST be written down rather than assumed.

No other principle conflict is identified. Principle XV (documentation and ADRs) is satisfied by FR-060 through FR-064.

## External Prerequisites (owner-configured, not automatable)

| ID | Prerequisite | Where | Blocks |
| --- | --- | --- | --- |
| P-01 | Confirm the Cloudflare Worker is named `walfolio` as recorded in `wrangler.jsonc`, and supply the account ID | Cloudflare | Preflight and deployment |
| P-02 | Cloudflare API token with Workers Scripts edit (account scope) stored as `CLOUDFLARE_API_TOKEN`; `CLOUDFLARE_ACCOUNT_ID` stored | GitHub secrets / Environment | Deployment |
| P-03 | Workers Builds disconnected for the Worker | Cloudflare | Safe deployment; release blocker |
| P-04 | GitHub App with Contents write, Pull requests write, Issues write, installed on the repository | GitHub | Release Please |
| P-05 | `RELEASE_PLEASE_APP_ID` and `RELEASE_PLEASE_APP_PRIVATE_KEY` stored as secrets | GitHub | Release Please |
| P-06 | `main` allows merge commits and does not require linear history | GitHub | `develop → main` |
| P-07 | Required checks include the existing jobs plus `Validate PR title` and `Release bootstrap check` | GitHub | Merge protection |
| P-08 | Tag ruleset for `v*` permits the Release Please App to create tags and restricts updates/deletion | GitHub | First tag |
| P-09 | Environment `production` exists; secrets may be scoped to it; optional required reviewer | GitHub | Deployment |
| P-10 | Actions policy allows the pinned third-party actions | GitHub | Workflows |
| P-11 | Optional: production URL for the smoke check | GitHub variable | Smoke check only |
| P-12 | Confirm no custom domain, route, or DNS change is required for CI deployments | Cloudflare | First deployment |
| P-13 | Approve the Principle XIV resolution for the automated Release PR (amendment or ADR-recorded exception) | Owner | Implementation of FR-006 |

## Out of Scope

- The first `develop → main` merge, the first tag, the first GitHub Release, and any production deployment.
- Cloudflare dashboard changes, DNS changes, domain changes, and Workers Builds reconnection.
- Application code, content, design tokens, routing, localization, and dependency changes.
- Changes to the feature-branch strategy or to branch protection strength.
- Automatic merging of Pull Requests, including the Release PR.
- Back-merging `main → develop` as a release requirement.
- Prerelease channels, release branches, hotfix branches, and multi-package versioning.

## Assumptions

- `wrangler.jsonc` already exists on `develop` (commit `862de17`, PR #41) with `name: walfolio`, `./dist`, `drop-trailing-slash`, and `404-page`; this specification validates and preserves it rather than creating it.
- The Cloudflare Worker already exists in the connected account under the name `walfolio`; the owner confirms the name and supplies the account ID before the first deployment.
- The `$schema` reference in `wrangler.jsonc` is editor metadata and is not required at deploy time; no Wrangler dependency is added to the application.
- The repository remains a single-package application at the root; no monorepo or workspace configuration is introduced.
- Node.js 26 LTS (`.nvmrc`) remains the build runtime, and the pinned Wrangler version supports it.
- The application build remains a static multi-page build whose output is `./dist`; no Worker script or bindings are needed.
- No production URL is approved yet; the smoke check therefore defaults to skipped.
- `release-as` is a supported Release Please configuration option, and the first Release PR is inspected for the `package-lock.json` update before merge.
- Branch protection, tag rulesets, App installation, and Cloudflare disconnection are owner actions performed outside the repository; the implementation can be completed and validated without them, but the first release cannot.
- The optional back-merge of `main` into `develop` is a maintenance convenience, not a release gate.
