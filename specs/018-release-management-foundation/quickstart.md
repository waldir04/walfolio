# Quickstart: Validate the Release Management Foundation

**Feature**: `018-release-management-foundation`

Every scenario is side-effect-free: no branch, PR, tag, release, deployment, or Cloudflare change.
Run from the repository root on the feature branch.

## Prerequisites

- Node.js 26 LTS (`node --version` → `v26.x`).
- `npm ci` completed.
- `git`, and `gh` only for the optional read-only release check.
- No production credentials are needed for local validation.

## 1. Canonical quality gates

```bash
npm run lint
npm run format:check
npm run typecheck
npm run test
npm run build
```

Expected: all pass. `npm run test` executes the new `src/test/release/` suites. Report real
results; do not claim a check that was not run (AGENTS.md).

## 2. Commit grammar fixtures (AC-001, AC-002, AC-006)

```bash
bash scripts/ci/validate-commit-messages.sh --message-file src/test/release/fixtures/commit-valid.txt
bash scripts/ci/validate-commit-messages.sh --message-file src/test/release/fixtures/commit-trailing-period.txt   # expect exit 1
bash scripts/ci/validate-commit-messages.sh --message-file src/test/release/fixtures/commit-breaking-footer.txt
```

Expected: valid headers, `!`, and both footer forms pass; invalid fixtures fail naming the rule.
The parity suite compares these results with the local commitlint hook.

## 3. PR title validation (AC-003)

```bash
BASE_REF=develop PR_TITLE='add new section' bash scripts/ci/validate-pr-title.sh   # exit 1
BASE_REF=develop PR_TITLE='feat(017): implement card polish' bash scripts/ci/validate-pr-title.sh   # exit 0
BASE_REF=main PR_TITLE='add new section' bash scripts/ci/validate-pr-title.sh      # exit 0 with notice
```

## 4. Release bootstrap check (AC-011)

```bash
# On the current tree (release-as present, no v* tag): expect success.
bash scripts/ci/check-release-bootstrap.sh

# Simulate the post-release state in a scratch clone only; never create a real tag.
git tag --list 'v*'
```

Expected: the check fails when `release-as` is present and a `v*` tag exists; passes after the
documented cleanup removes `release-as`.

## 5. Release Please dry run (AC-009)

Follow the runbook in `docs/release-management.md` once implemented. Before the first
`develop → main` merge, the dry run must report:

- proposed version `1.0.0`;
- tag `v1.0.0`;
- Release PR title `chore(develop): release 1.0.0`;
- `git tag` and `gh release list` unchanged.

The dry run must not create a branch, PR, tag, or release. Record the command and output in the PR
description.

## 6. Release verification unit scenarios (AC-014, AC-015, AC-030)

```bash
npm run test -- src/test/release/verify-release.test.ts
```

Expected: one failing fixture per assertion (missing release, draft, prerelease, tag mismatch, SHA
mismatch, off-`main`, version mismatch) and a missing-token failure. No network access is required;
the command runner is injected.

## 7. Configuration invariants (AC-008, AC-012)

```bash
npm run test -- src/test/release/release-config.test.ts src/test/release/wrangler-config.test.ts
```

Expected: Release Please config and manifest invariants pass; `wrangler.jsonc` parses with JSONC
tolerance and has exactly one assets-only Worker.

## 8. Workflow contract review (AC-010, AC-013, AC-016, AC-017, AC-021, AC-024)

Review the workflows against `contracts/workflows.md`:

- `release.yml`: only `push` to `main` and `workflow_dispatch`; App token; no deploy step;
  non-cancelling concurrency.
- `deploy.yml`: only `release: published` and manual dispatch; exact boolean condition; tag
  checkout; pinned action/Wrangler; `production` Environment; `contents: read`; one non-cancelling
  concurrency group.
- No workflow contains `?`, `??`, or `?:`.

## 9. Side-effect audit (AC-022, AC-032)

```bash
git status
git log --oneline origin/main -1
git tag --list 'v*'
gh release list --limit 5     # optional, read-only
```

Expected: implementation diff contains no application code, content, design, routing, locale, or
dependency change; `origin/main`, tags, releases, Worker versions, DNS, and Cloudflare settings are
unchanged. The first merge, tag, release, and deploy remain owner actions.

## 10. External prerequisites review (SC-012)

Confirm the implementation documentation lists P-01 through P-13 from the specification, separates
repository changes from GitHub/Cloudflare settings and secrets, and does not claim they are
automated.
