# Implementation Plan: Walfolio Release Management Foundation

**Branch**: `feat/018-release-management-foundation` | **Date**: 2026-12-10 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/018-release-management-foundation/spec.md`

## Summary

Add an auditable, owner-authorized release pipeline without touching production. Conventional
Commits gain breaking-change support in one shared grammar used by the local hook, CI, and PR title
validation. Release Please runs in manifest mode on `main` with a GitHub App token, proposes the
first release as `1.0.0` through a configuration-level `release-as` bootstrap, and creates the tag
and GitHub Release only after the owner merges the Release PR. Deployment is a separate workflow
triggered only by `release: published` or a `main`-based manual dispatch; it verifies the release,
tag, commit ancestry, and version before building the exact tagged commit and deploying the
existing assets-only Worker with pinned `cloudflare/wrangler-action` and Wrangler versions.
Documentation, ADR 0005, and generated configuration tests complete the feature. Application code,
Cloudflare settings, tags, releases, and `main` are not modified.

## Technical Context

**Language/Version**: Node.js 26 LTS (`.nvmrc`) for tooling and build; Bash for git-range and
configuration validators; GitHub Actions YAML; React 19 + TypeScript application unchanged.

**Primary Dependencies**: Existing approved stack only. No new npm or application dependencies.
GitHub Actions: `actions/checkout`, `actions/setup-node`, `actions/create-github-app-token`,
`googleapis/release-please-action`, `cloudflare/wrangler-action@v4.1.3` with Wrangler `4.172.1`.
`gh` CLI and `git` are preinstalled on `ubuntu-latest`.

**Storage**: Repository files: `release-please-config.json`,
`.release-please-manifest.json`, root `CHANGELOG.md`, `package.json`, and `package-lock.json`;
GitHub Releases/tags and the GitHub Environment `production` are external records, not repository
storage.

**Testing**: Vitest (existing canonical `npm run test`) with fixture-driven tests under
`src/test/release/`. Shell validators are executed as subprocesses; the release verifier is
imported and exercised through dependency injection. Configuration tests parse `wrangler.jsonc`
with a small in-test JSONC normalizer (no parser dependency).

**Target Platform**: GitHub Actions `ubuntu-latest`; Cloudflare Workers assets-only runtime; local
development on macOS/Linux with Node 26.

**Project Type**: Single root application with infrastructure and tooling additions.

**Performance Goals**: Commit-range validation under a few seconds for a typical PR; deploy workflow
preflight completes before `npm ci`; release workflow single serialized run.

**Constraints**: No production side effects (no merge to `main`, tag, release, deploy, Cloudflare or
DNS change). No application dependency, code, design, content, routing, locale, or build change.
No secrets in logs or diffs. Validators fail closed. GitHub Actions expressions use boolean
operators only, never ternary syntax.

**Scale/Scope**: One repository, one package at the root, one Worker (`walfolio`), one release
channel, one production Environment.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Assessment |
| --- | --- |
| I. Clean Code, Simplicity, and Maintainability | PASS — one shared validation grammar, thin workflow steps, no speculative abstractions. |
| II. Strict TypeScript and Type Safety | PASS — application untouched; the single Node verifier is TypeScript under the existing `scripts` include; shell validators are the established tooling pattern and contain no typed application code. |
| III. Design Fidelity and Token Governance | N/A — no UI, token, or visual change. |
| IV. FSD-Lite Architecture and Module Boundaries | PASS — no `src` application module change; tooling stays under `scripts/` and tests under `src/test/release/`. |
| V. Component Design and Function Syntax | N/A — no component change. |
| VI. Accessibility as a Requirement | N/A — no user-facing UI change. |
| VII. Internationalization Readiness | N/A — no user-facing text change. |
| VIII. Testing, Zero-Warning Policy, and Coverage | PASS — new logic is covered by Vitest fixtures; no unexpected warnings; coverage scope unchanged (`src/**` excludes tooling). |
| IX. Performance and Media Efficiency | N/A — no runtime asset change; CI steps are bounded. |
| X. SEO, Metadata, and Semantic Structure | N/A — no rendered output change. |
| XI. Honest Content and Product-Status Accuracy | PASS — documentation states only real, owner-configured prerequisites and does not claim automation of external settings. |
| XII. Static Architecture, Privacy, and Security | PASS — static assets-only Worker preserved; read-only deploy permissions; secrets scoped to the `production` Environment; no tracking. |
| XIII. Technology Stack and Dependency Governance | CONDITIONAL — hosting/deployment was `Deferred` in the constitution. The spec's approved decisions select GitHub Actions + Cloudflare. ADR 0005 records the decision; the owner must ratify ADR 0005 before the deployment workflow is treated as final. |
| XIV. Automated Quality Gates, Git Workflow, and Commit Convention | PASS — on 2026-12-10 the owner approved the narrow, ADR-recorded exception to "`main` receives Pull Requests only from `develop`". ADR 0005 must record the exact predicate (branch `release-please--branches--main` or its component-suffixed form `release-please--branches--main--components--walfolio`, base `main`, same repository, `autorelease: pending` label or bot author) and the authorization model (the human merge authorizes the tag). No constitution amendment is made. FR-006 may be implemented. Commit grammar, canonical scripts, and the no-automatic-commit rule are preserved. |
| XV. Documentation, Decision Records, and Visual Validation | PASS — ADR 0005, `docs/release-management.md`, `docs/ci.md`, README, AGENTS, and the PR template are updated; no visual change. |

**Gate status**:

1. **P-13 / Principle XIV — RESOLVED (2026-12-10)**: the owner approved the automated Release PR as an
   ADR-recorded exception (option B). ADR 0005 carries the predicate; the constitution is not edited.
2. **Principle XIII / deferred hosting — PENDING**: ADR 0005 must be owner-ratified before the
   deployment workflow is treated as final. This does not block implementation on `develop`.

No other violation exists. Complexity Tracking records both.

## Project Structure

### Documentation (this feature)

```text
specs/018-release-management-foundation/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   ├── workflows.md
│   ├── validators.md
│   └── release-config.md
└── tasks.md             # created by /speckit.tasks
```

### Source Code (repository root)

```text
.github/workflows/
├── ci.yml                       # additive jobs: Validate PR title, Release bootstrap check
├── release.yml                  # new: Release Please on push to main / manual dispatch
└── deploy.yml                   # new: release published / main manual dispatch

.husky/commit-msg                # unchanged or delegating; must share the approved grammar
scripts/
├── ci/
│   ├── conventional-commit.sh   # shared header/footer grammar library
│   ├── validate-commit-messages.sh
│   ├── validate-pr-title.sh
│   └── check-release-bootstrap.sh
└── release/
    └── verify-release.ts        # dependency-free preflight verifier (Node built-ins + gh/git)

release-please-config.json
.release-please-manifest.json
CHANGELOG.md                     # generated by the first real release PR, not by this feature

src/test/release/
├── commit-grammar.test.ts
├── commit-grammar.parity.test.ts
├── pr-title-validation.test.ts
├── release-bootstrap.test.ts
├── release-config.test.ts
├── wrangler-config.test.ts
├── verify-release.test.ts
└── fixtures/

docs/
├── adr/0005-release-management.md
├── release-management.md
└── ci.md                        # corrected and extended

.github/pull_request_template.md
README.md
AGENTS.md
```

**Structure Decision**: Single root application. Infrastructure artifacts live at the repository
root and in `.github/workflows/`; executable tooling lives under `scripts/ci/` and
`scripts/release/`; fixture-driven tests live under `src/test/release/` so the existing Vitest,
ESLint, and typecheck configuration discovers them without new configuration. The application
`src/app`, `src/pages`, `src/features`, and `src/shared` layers are untouched.

## Phase 0: Research

See [research.md](./research.md). All `NEEDS CLARIFICATION` items are resolved there:

- Release Please manifest configuration for a single root `node` package, `release-as`, and
  component-free `v` tags.
- Release Please action authentication with a GitHub App installation token.
- Release event payload and deployment gating in GitHub Actions.
- Worker existence verification before upload.
- Validator grammar parity between the local hook and CI.
- JSONC-tolerant configuration testing without new dependencies.

## Phase 1: Design and Contracts

- [data-model.md](./data-model.md) defines the commit, PR, release, tag, Worker, release PR, and
  deployment run records plus their state transitions.
- [contracts/workflows.md](./contracts/workflows.md) defines triggers, jobs, permissions,
  concurrency, conditions, and required status checks.
- [contracts/validators.md](./contracts/validators.md) defines CLI and environment contracts,
  exit codes, and fixture semantics.
- [contracts/release-config.md](./contracts/release-config.md) defines the Release Please and
  Wrangler configuration invariants.
- [quickstart.md](./quickstart.md) gives runnable, side-effect-free validation scenarios mapped to
  the acceptance criteria.

## Post-Design Constitution Re-check

- The design keeps one grammar implementation for CI/PR title and asserts parity with the local
  commitlint hook (Principle XIV, Principle I).
- No application module, dependency, token, or rendered output changes (Principles II–XI).
- Deployment remains read-only with respect to repository history; write permissions exist only in
  the Release Please job using the App token (Principle XII, FR-050).
- P-13 is resolved by the owner-approved ADR 0005 exception; ADR 0005 ratification of the hosting
  decision (Principle XIII) remains pending and does not block `develop` implementation.

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
| --- | --- | --- |
| Release Please PR to `main` (Principle XIV) | Automation cannot open the authorized release PR without writing to `main`; the exception is limited to the exact branch name, base `main`, same repository, and `autorelease: pending` label or bot author. **Resolved 2026-12-10 by owner as an ADR 0005 exception; no constitution amendment.** | Requiring all PRs to `main` from `develop` would forbid the approved Release Please model; a human-copied release PR would lose deterministic versioning and auditability. |
| Hosting/deployment selection (Principle XIII) | The specification's approved decisions select GitHub Actions and Cloudflare for release deployment; ADR 0005 records it. | Leaving deployment deferred contradicts the approved decisions and the requested release pipeline; a bespoke script would be less auditable than the approved workflow model. |
