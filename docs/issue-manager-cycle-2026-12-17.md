# Issue Manager Cycle — 2026-12-17

> **Status: STEPS 1–3 BLOCKED (issues: write, 403 verified again); STEP 4 IMPLEMENTED LOCALLY, PUSH BLOCKED (workflows permission).**
> Token: `github-actions[bot]` GITHUB_TOKEN. Mutation probes re-verified this cycle (REST 403).

## Context

- Phase 0 entry: **0 open PRs, 150 open issues → ISSUE MANAGER MODE** (default branch: `main`, detected via `origin/HEAD`).
- Baseline (local, on `origin/main` @ `9b4f05fe`): `npm ci` (0 vulnerabilities) → typecheck ✅ lint ✅ 0 warnings (`--max-warnings=0`) ✅ build ✅ tests all suites ✅ (web 1,554 + api 558 + shared 1,155).
- Label contract: exactly one category (`bug|enhancement|feature|docs|refactor|chore|test|ci|security`) + exactly one priority (`P0|P1|P2|P3`).

## Permission probe (re-verified this cycle)

| Action | API | Result |
|---|---|---|
| Read issue | `GET /repos/.../issues/849` | ✅ |
| Edit issue body | `PATCH /repos/.../issues/849` | ❌ 403 Resource not accessible by integration |
| Comment on issue | `POST .../issues/849/comments` | ❌ 403 |
| Add/remove issue labels | `POST/DELETE .../issues/849/labels` | ❌ 403 |
| Push branch touching `.github/workflows/*` | `git push` | ❌ rejected: GitHub App cannot update workflow files without `workflows` permission |

## Step 1 — Label normalization (BLOCKED, plan unchanged)

`node scripts/normalize-issue-labels.mjs` dry-run: **137 of 150 issues need changes** (identical to
cycle 2026-12-14 — no labels have changed since, consistent with the write block).

- `--apply` executed: **0 applied / 137 failed** (all 403). No labels mutated.
- A permission-capable cycle only needs `node scripts/normalize-issue-labels.mjs --apply`
  (deterministic, idempotent, override table already includes #849 → ci/P2 and #3622 → bug/P1).

## Step 2 — Duplicate detection (BLOCKED, clusters re-verified still open)

Cycle-368 table (`docs/issue-manager-plan-cycle-368.md` Step 2) spot-checked this cycle:

| Canonical | Duplicate | States |
|---|---|---|
| #852 | #1053 | OPEN / OPEN |
| #857 | #1082 | OPEN / OPEN |
| #896 | #858 | OPEN / OPEN |
| #1045 | #1165 | CLOSED / OPEN (re-canonicalize #1165 when write is available) |
| #872 | #951 | OPEN / OPEN |
| #1117 | #1142 | OPEN / OPEN |

Execute with a permission-capable token: close non-canonical members with cross-referencing
comments; copy unique body content into the canonical issue first. Do not lose information.

## Step 3 — Consolidation (BLOCKED, groups unchanged)

Cycle-368 10-group consolidation table still valid — no group member closed since. Execute
alongside Step 2 when `issues: write` is available.

## Step 4 — Repair mode: issue #849 (ci/P2) — IMPLEMENTED LOCALLY, PUSH BLOCKED

**Selection rationale:** the only labeled P1 issues (#1014, #1082) are code-resolved on `main`
re-verified this cycle: **19 hook test files** (`apps/web/src/hooks/*.test.ts`) and **44 component
test files** (`apps/web/src/components/*.test.tsx`); their remaining action is closing, which is
permission-blocked. No P0 exists. #3622 (idle motion) remains partially fixed via merged PRs
#4017/#4081/#4159. **#849 is fully unfixed and highest-impact:** `pr-gatekeeper.yml` still ran
typecheck/lint/build but never tests, then engaged auto-merge — broken tests could merge.

**Fix (commit `bde0864e` on local branch `agent/fix-849-gatekeeper-tests`, branched from
`origin/main` @ `9b4f05fe`; blob `f1ab7ee8` identical to the vetted cycle-2026-12-14 patch):**

- Run Health Checks: add `npm run test:all > test.log 2>&1 || echo "Tests Failed" >> test.log`
  (sentinel appended **into** the log so `grep -q "Failed"` detection is deterministic).
- Failure gate: `grep` condition extended with `test.log`.
- Engage Debugger: `validation_errors.log` now includes `test.log`.
- Final Integrity Check: `npm run build && npm run typecheck && npm run test:all` — the actual
  merge gate (`Enable Auto-Merge` only runs when it succeeds).

**Verification (all local, on the fix branch):** YAML parse ✅ · typecheck ✅ · lint ✅
0 warnings ✅ · build ✅ · `test:all` exit 0, all suites passed ✅ · healthy-path
`grep -c "Failed" test.log` = 0 (no false-positive health failure) ✅.

**Block:** `git push` refused —
`refusing to allow a GitHub App to create or update workflow .github/workflows/pr-gatekeeper.yml without workflows permission`.

**Unblock steps:** with a token having `workflows: write` (+ `pull-requests: write`):

```bash
git push -u origin agent/fix-849-gatekeeper-tests
gh pr create --title "fix(ci): run test suite in PR gatekeeper before auto-merge (#849)" \
  --body "Closes #849. Adds test:all to gatekeeper health check and final integrity check before auto-merge."
# merge only when CI green: gh pr merge --admin --squash
```

Recovery: `git cherry-pick bde0864e` onto a branch from `origin/main`, or re-apply the diff
embedded in `docs/issue-manager-cycle-2026-12-14.md`.

## Skills used

- `.opencode/skill/ci-pipeline-update` — followed: analyzed `.github/workflows/pr-gatekeeper.yml`,
  added missing test step to health check/failure gate/debugger log/final integrity check,
  validated YAML (`python3 yaml.safe_load`), ran full local gate suite before commit.
- `.opencode/skill/docs-update` — followed: cycle report added under `docs/`, links checked
  against existing docs (`docs/issue-manager-plan-cycle-368.md`, prior cycle report), no README change.

## Subagents

- None spawned this cycle: work was single-surface (gh permission probes, one-file workflow fix,
  reuse of cycle-368 dedup/consolidation tables). Duplicate/consolidation analysis was
  re-verified by spot-check rather than re-derived, per prior-cycle precedent.

## Action log

| Timestamp (UTC) | Action | Target | Result |
|---|---|---|---|
| 2026-12-17 00:47 | Phase 0: list open PRs | repo | 0 open PRs → Issue Manager Mode |
| 2026-12-17 00:47 | Phase 0: list open issues | repo | 150 open issues |
| 2026-12-17 00:49 | Permission probes (PATCH/comment/labels) | issue #849 | ❌/❌/❌ 403 |
| 2026-12-17 00:50 | Label dry-run | `scripts/normalize-issue-labels.mjs` | 137/150 need changes |
| 2026-12-17 00:51 | Label apply attempt | all open issues | ❌ 0 applied / 137 failed (403) |
| 2026-12-17 00:51 | P1 re-verify (test files) | #1082 / #1014 | code-resolved (19 hook + 44 component test files) |
| 2026-12-17 00:52 | Re-verify dup clusters | cycle-368 Step 2 spot-check | all still open (#1045 closed, #1165 open) |
| 2026-12-17 00:52 | Branch from default | `agent/fix-849-gatekeeper-tests` | ✅ from `origin/main` 9b4f05fe |
| 2026-12-17 00:53 | Edit + YAML validate | `pr-gatekeeper.yml` | ✅ diff matches vetted patch, YAML OK |
| 2026-12-17 00:54 | Gates: typecheck/lint/build | fix branch | ✅ / ✅ 0 warnings / ✅ |
| 2026-12-17 00:55 | Gates: `test:all` + healthy-path grep | fix branch | ✅ all suites pass, 0 "Failed" matches |
| 2026-12-17 00:56 | Commit (pre-commit gates) | `bde0864e` | ✅ |
| 2026-12-17 00:56 | Push fix branch | origin | ❌ workflows permission |
| 2026-12-17 00:57 | Write cycle report | `docs/issue-manager-cycle-2026-12-17.md` | this document |

## Final state

**blocked** — Steps 1–3 need `issues: write` (403 re-verified); Step 4 needs `workflows: write`
to push the ready, locally-verified fix (commit `bde0864e`). No destructive actions taken; no
labels, issues, or PRs were mutated this cycle. Local branch `agent/fix-849-gatekeeper-tests`
retained for the permission-capable follow-up.
