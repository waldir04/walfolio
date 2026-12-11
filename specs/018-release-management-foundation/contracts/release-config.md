# Contract: Release and Worker Configuration

**Feature**: `018-release-management-foundation`

## `release-please-config.json`

```jsonc
{
  "$schema": "https://raw.githubusercontent.com/googleapis/release-please/main/schemas/config.json",
  "release-type": "node",
  "include-component-in-tag": false,
  "release-as": "1.0.0",
  "draft": false,
  "prerelease": false,
  "packages": {
    ".": {
      "release-type": "node"
    }
  },
  "changelog-sections": [
    { "type": "feat", "section": "Features" },
    { "type": "fix", "section": "Bug Fixes" },
    { "type": "perf", "section": "Performance Improvements" },
    { "type": "docs", "section": "Documentation", "hidden": true },
    { "type": "style", "section": "Styles", "hidden": true },
    { "type": "test", "section": "Tests", "hidden": true },
    { "type": "build", "section": "Build System", "hidden": true },
    { "type": "ci", "section": "Continuous Integration", "hidden": true },
    { "type": "chore", "section": "Chores", "hidden": true },
    { "type": "refactor", "section": "Code Refactoring", "hidden": true }
  ]
}
```

**Invariants** (checked by `release-config.test.ts` and review):

- Exactly one package, key `"."`, `release-type: node` (FR-011).
- `release-as` equals `"1.0.0"` at bootstrap (FR-013); its later removal is the only approved
  change to this key (FR-020).
- `include-component-in-tag: false` (FR-012).
- `draft` and `prerelease` are `false` (FR-012).
- Visible sections are `feat`, `fix`, `perf`; all other approved types are hidden (FR-012).
- No `bump-minor-pre-major`, `separate-pull-requests`, or workspace plugin (single package).

## `.release-please-manifest.json`

```json
{
  ".": "0.0.0"
}
```

**Invariants**: valid JSON, one key `"."`, value `0.0.0` before the first release (FR-013). After
the first release the tooling records `1.0.0`. Manual edits outside a release PR are prohibited.

## `wrangler.jsonc`

```jsonc
{
  "$schema": "node_modules/wrangler/config-schema.json",
  "name": "walfolio",
  "compatibility_date": "2026-12-10",
  "assets": {
    "directory": "./dist",
    "html_handling": "drop-trailing-slash",
    "not_found_handling": "404-page",
  },
  "previews": {},
}
```

**Invariants** (AC-012):

- `name` is exactly `walfolio`; it is the only Worker identity source (FR-030, FR-054).
- `assets.directory` is `./dist`; `html_handling` is `drop-trailing-slash`;
  `not_found_handling` is `404-page`.
- No `main`, `routes`, `bindings`, or `env` (assets-only, FR-031).
- The existing empty `previews` block may remain.
- `compatibility_date` is no later than the implementation date.
- The test parses JSONC with comments and trailing commas without a parser dependency (R-13).

## `.gitignore`

Add:

```text
.wrangler/
.dev.vars*
```

**Rationale**: local Wrangler state and variables must never be committed (FR-030).

## Deployment environment variables

| Name | Source | Scope | Required |
| --- | --- | --- | --- |
| `CLOUDFLARE_API_TOKEN` | GitHub secret | `production` Environment | Deploy only |
| `CLOUDFLARE_ACCOUNT_ID` | GitHub secret | `production` Environment | Deploy only |
| `RELEASE_PLEASE_APP_ID` | GitHub secret | Repository | Release workflow |
| `RELEASE_PLEASE_APP_PRIVATE_KEY` | GitHub secret | Repository | Release workflow |
| `PRODUCTION_URL` | GitHub variable | Repository | Optional smoke check |

No value is printed, committed, or passed through an echoed workflow input (FR-056).
