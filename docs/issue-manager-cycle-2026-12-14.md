# Issue Manager Cycle — 2026-12-14

> **Status: STEPS 1–3 BLOCKED (issues: write); STEP 4 IMPLEMENTED, PUSH BLOCKED (workflows permission).**
> Token: `github-actions[bot]` GITHUB_TOKEN. Verified 403s this cycle (GraphQL + REST).

## Context

- Phase 0 entry: **0 open PRs, 150 open issues → ISSUE MANAGER MODE** (default branch: `main`).
- Baseline (local, on `origin/main` @ `052fb17b`): typecheck ✅ lint ✅ 0 warnings ✅ build ✅ tests **3,234/3,234** (1,552 web + 558 api + 1,124 shared) ✅.
- Label contract: exactly one category (`bug|enhancement|feature|docs|refactor|chore|test|ci|security`) + exactly one priority (`P0|P1|P2|P3`).

## Permission probe (all mutation classes tested)

| Action | API | Result |
|---|---|---|
| Add/remove issue labels | GraphQL `addLabelsToLabelable` | ❌ 403 Resource not accessible by integration |
| Comment on issue | GraphQL `addComment` | ❌ 403 |
| Edit issue (REST fallback) | `PATCH /repos/.../issues/847` | ❌ 403 |
| Push non-workflow branch | git push | ✅ allowed (probe branch created + deleted) |
| Push branch touching `.github/workflows/*` | git push | ❌ rejected: GitHub App cannot update workflow files without `workflows` permission |

## Step 1 — Label normalization (BLOCKED, plan regenerated)

`node scripts/normalize-issue-labels.mjs` dry-run: **137 of 150 issues need changes**
(71 missing priority; remainder missing category, legacy-synonym cleanup, or multi-label conflicts).

- `--apply` executed: every mutation failed with 403 (see probe). No labels changed.
- The script is deterministic and idempotent — a permission-capable cycle only needs
  `node scripts/normalize-issue-labels.mjs --apply`.
- Notable derived assignments (from dry-run): #847 → security/P1, #849 → ci/P2 (override),
  #905 → security/P1, #935/#936 → test/P1, #3622 → bug/P1, OCR-scan issues → bug by severity
  (0 high→P3, 1→P2, 2+→P1).

## Step 2 — Duplicate detection (BLOCKED, clusters re-verified still open)

Cycle-368 clusters re-checked this cycle — **all canonical and duplicate members still OPEN**
(#1045 closed; its duplicate #1165 remains open and should be re-canonicalized or closed against
whichever issue remains). Execute the cycle-368 table (`docs/issue-manager-plan-cycle-368.md`
Step 2) with a permission-capable token: close non-canonical members with cross-referencing
comments; copy any unique body content into the canonical issue first.

## Step 3 — Consolidation (BLOCKED)

Cycle-368 consolidation table (Step 3, 10 groups) remains valid — no group members were closed
since. Execute alongside Step 2 when `issues: write` is available.

## Step 4 — Repair mode: issue #849 (ci) — IMPLEMENTED LOCALLY, PUSH BLOCKED

**Selection rationale:** the only currently labeled P1 issues (#1014, #1082) are code-resolved on
main (50+ component test files, 19 hook test files exist — their remaining action is closing,
which is permission-blocked). #3622 (idle motion) is partially fixed via merged PRs #4017, #4081,
#4159. **#849 is fully unfixed and highest-impact:** `pr-gatekeeper.yml` runs typecheck/lint/build
but never tests, then engages auto-merge — broken tests can merge.

**Fix (commit `25c43c12` on local branch `agent/fix-849-gatekeeper-tests`, branched from
`origin/main` @ `052fb17b`):**

- Run Health Checks: add `npm run test:all > test.log 2>&1 || echo "Tests Failed" >> test.log`
  (sentinel appended **into** the log so `grep -q "Failed"` detection is deterministic).
- Failure gate: `grep` condition extended with `test.log`.
- Engage Debugger: `validation_errors.log` now includes `test.log`.
- Final Integrity Check: `npm run build && npm run typecheck && npm run test:all` — this is the
  actual merge gate (`Enable Auto-Merge` only runs when it succeeds).

**Verification (all local, on the fix branch):** YAML parse ✅ · typecheck ✅ · lint ✅
0 warnings ✅ · build ✅ · `test:all` ✅ 3,234/3,234 · healthy-path `grep Failed test.log` = 0
matches (no false-positive health failure).

**Block:** `git push` refused —
`refusing to allow a GitHub App to create or update workflow .github/workflows/pr-gatekeeper.yml without workflows permission`.

**Unblock steps:** with a token having `workflows: write` (+ `pull-requests: write`):

```bash
git push -u origin agent/fix-849-gatekeeper-tests
gh pr create --title "fix(ci): run test suite in PR gatekeeper before auto-merge (#849)" \
  --body "Closes #849. Adds test:all to gatekeeper health check and final integrity check before auto-merge."
# merge only when CI green: gh pr merge --admin --squash
```

**Patch (also recoverable from local branch `agent/fix-849-gatekeeper-tests`, commit `25c43c12`;
embedded here because that branch cannot be pushed without `workflows` permission):**

```diff
diff --git a/.github/workflows/pr-gatekeeper.yml b/.github/workflows/pr-gatekeeper.yml
index 3299fce8..f1ab7ee8 100644
--- a/.github/workflows/pr-gatekeeper.yml
+++ b/.github/workflows/pr-gatekeeper.yml
@@ -60,9 +60,10 @@ jobs:
           npm run typecheck > typecheck.log 2>&1 || echo "Typecheck Failed"
           npm run lint > lint.log 2>&1 || echo "Lint Failed"
           npm run build > build.log 2>&1 || echo "Build Failed"
+          npm run test:all > test.log 2>&1 || echo "Tests Failed" >> test.log

           # Check for failures
-          if grep -q "Failed" typecheck.log || grep -q "Failed" lint.log || grep -q "Failed" build.log; then
+          if grep -q "Failed" typecheck.log || grep -q "Failed" lint.log || grep -q "Failed" build.log || grep -q "Failed" test.log; then
              echo "Health check failed. Engaging Debugger."
              echo "status=fail" >> $GITHUB_OUTPUT
              exit 1
@@ -77,7 +78,7 @@ jobs:
         timeout-minutes: 30 # Increased buffer to prevent waste
         run: |
           echo "Health check failed. Asking Debugger to fix..."
-          cat typecheck.log lint.log build.log > validation_errors.log
+          cat typecheck.log lint.log build.log test.log > validation_errors.log

           ./scripts/opencode-run.sh --agent debugger \
              "The active PR failed validation checks. Analyze the logs in validation_errors.log and FIX the code errors to make the build pass. Focus ONLY on fixing errors." \
@@ -126,8 +127,8 @@ jobs:
         id: final_verify
         run: |
           echo "🛡️ Verifying system integrity after agent interventions..."
-          # Fail immediately if build/types are still broken after fixes
-          npm run build && npm run typecheck
+          # Fail immediately if build/types/tests are still broken after fixes
+          npm run build && npm run typecheck && npm run test:all

       - name: Enable Auto-Merge
         if: steps.final_verify.outcome == 'success'
```

Recovery: `git checkout -b agent/fix-849-gatekeeper-tests origin/main && git apply <(sed -n '/^```diff$/,/^```$/p' docs/issue-manager-cycle-2026-12-14.md | sed '1d;$d')` — or cherry-pick `25c43c12` if the local branch survives.

## Skills used

- `.opencode/skill/ci-pipeline-update` — followed: analyzed `.github/workflows/`, identified
  missing test step, drafted YAML change, validated syntax (python `yaml.safe_load`), commit
  prepared; push step blocked by token.
- `.opencode/skill/docs-update` — followed: dev-facing report added under `docs/`, no README
  setup change, links verified against existing docs.

## Subagents

- None spawned this cycle (all work was single-surface: gh CLI probes, one-file workflow fix).
  Prior-cycle duplicate/consolidation analysis (`docs/issue-manager-plan-cycle-368.md`) was
  reused rather than re-derived.

## Action log

| Timestamp (UTC) | Action | Target | Result |
|---|---|---|---|
| 2026-12-14 22:05 | Phase 0: list open PRs | repo | 0 open PRs → Issue Manager Mode |
| 2026-12-14 22:05 | Phase 0: list open issues | repo | 150 open issues |
| 2026-12-14 22:06 | Label dry-run | `scripts/normalize-issue-labels.mjs` | 137/150 need changes |
| 2026-12-14 22:07 | Label apply attempt | all open issues | ❌ 403 (GraphQL) — blocked |
| 2026-12-14 22:08 | Permission probes | comment/REST label/push | ❌/❌/✅ |
| 2026-12-14 22:09 | Workflow-permission probe | empty-commit branch | ✅ push, branch deleted after |
| 2026-12-14 22:10 | Re-verify cycle-368 dup clusters | 20 issue pairs | all still open |
| 2026-12-14 22:11 | Repair selection | #1014/#1082/#3622/#849 | #849 selected (others resolved/partial) |
| 2026-12-14 22:12 | Branch from default | `agent/fix-849-gatekeeper-tests` | ✅ from `origin/main` 052fb17b |
| 2026-12-14 22:13 | Edit + YAML validate | `pr-gatekeeper.yml` | ✅ diff exact, YAML OK |
| 2026-12-14 22:14 | Gates: typecheck/lint/build | repo | ✅ 0 / 0 warnings / 0 |
| 2026-12-14 22:15 | Gates: `test:all` | repo | ✅ 3,234/3,234 passed |
| 2026-12-14 22:15 | Commit (pre-commit: secrets+prettier) | `25c43c12` | ✅ |
| 2026-12-14 22:16 | Push fix branch | origin | ❌ workflows permission |
| 2026-12-14 22:16 | Write cycle report | `docs/issue-manager-cycle-2026-12-14.md` | this document |

(Note: row timestamps are cycle-window estimates for probe steps; the final rows are from the
recorded clock at 2026-12-14 22:16:21 UTC.)

## Final state

**blocked** — Steps 1–3 need `issues: write`; Step 4 needs `workflows: write` to push the
ready, locally-verified fix. No destructive actions taken; the only branch created for probing
was deleted immediately after the test.
