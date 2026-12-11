# Issue Manager cycle 2026-12-11 — analysis complete, mutations blocked, P1s verified resolved

## Summary

Scheduled `pull` workflow run entered ISSUE MANAGER MODE (0 open PRs, 150 open issues,
default branch `main`). STEP 1–3 read-only analysis completed and captured below; every
GitHub issue mutation and every workflow-file push remains blocked by token permissions
(re-verified this cycle). STEP 4 (repair) verified that **all currently labeled P1 issues
are already fixed in code** — they await closure only.

## Permission status (re-verified 2026-12-11)

| Action | Result |
| --- | --- |
| `gh issue edit` (add labels) | 403 `Resource not accessible by integration` |
| `gh issue create` | 403 `createIssue` |
| `git push` branch touching `.github/workflows/on-pull.yml` | rejected: GitHub App lacks `workflows` permission |
| `gh workflow run iterate.yml` | 403 |
| Non-workflow push (this PR's branch) | allowed |

Root cause is unchanged and documented in
`docs/findings/2026-12-05-issue-manager-permission-block.md`: `on-pull.yml` is the only
agent workflow without `issues: write`, and GitHub App tokens additionally need the
`workflows` permission to edit `.github/workflows/**` (chicken-and-egg: the fix requires
the permission it would grant). The one-line fix is already specified in the 2026-12-05
finding and must be applied by a permission-capable actor (repo owner or PAT).

## STEP 1 — Normalization plan (computed, not applied)

Deterministic plan produced by `node scripts/normalize-issue-labels.mjs` (dry run),
saved verbatim to `docs/findings/2026-12-11-label-normalization-plan.txt`:

- **137 of 150** open issues need label changes.
- **106** issues missing a category label; **132** missing a priority label.
- Multi-label conflicts to collapse: #1088 (`enhancement`+`security`),
  #1084 (`enhancement`+`security`), #1014 (`enhancement`+`test`), #863 (`P2`+`P3`).

Apply after permissions are restored: `node scripts/normalize-issue-labels.mjs --apply`.

## STEP 2/3 — Duplicate & consolidation clusters (high confidence)

| Cluster | Issues | Canonical / action |
| --- | --- | --- |
| OCR full-scan per-file findings | 49 issues, #3554–#3607 | Consolidate into umbrella issue; per-file detail already lives in issue bodies and `docs/ocr-review-summary-2026-09-26.md` |
| CORS wildcard default | #848, #890, #930 | Canonical **#890** (override table marks it canonical; aligns with #930); close #848, #930 as duplicates |
| E2E / Playwright setup & coverage | #872, #951, #1015, #1019, #877 | Consolidate into **#1019**; `playwright.config.ts` now exists, so #1015 can close |
| Test-coverage gaps (component/hook/store/controller/middleware) | #856, #857, #911, #935, #936, #954, #1014, #1053, #1082, #1141, #1019 | Verify against current tree (see STEP 4 evidence), then close as completed |
| Duplicate tracker IDs | #1143 vs #1116 (both `INNOVATION-001`), #1142 vs #1117 (both `DX-001`) | Keep #1143/#1142 (broader charters), close #1116/#1117 referencing them |
| Dependency vulnerability scanning | #850, #973, #1084 | Keep #973 (concrete ajv finding) + #850 (Dependabot); close #1084 as overlap |

## STEP 4 — Repair selection & verification (P1 issues)

Selection: no P0 exists; two issues carry `P1` — **#1082** and **#1014**. Both verified
against the current tree (commit `a07def24`); both are already satisfied in code:

| Issue | Acceptance criterion | Evidence on current tree |
| --- | --- | --- |
| #1082 No React Hook Tests | useBlueprintStream tested | `apps/web/src/hooks/useBlueprintStream.test.ts` (11 tests) |
| #1082 | useAutoSave / usePersistedStore tested | hooks deleted from tree; persistence covered by `apps/web/src/store/persistence.test.ts` |
| #1082 | hooks have tests | **19/19** `use*.ts` hooks have paired `*.test.ts` files (zero orphans) |
| #1014 Only 4 component tests | component tests for critical UI | **46** `*.test.tsx` files (was 4); `Editor`, `Wizard`, `Header`, `StepIndicator` all tested |
| #1014 | playwright.config.ts | exists at repo root |
| #1014 | ≥50% coverage target | `apps/web/vitest.config.ts` thresholds: statements 75 / branches 60 / functions 75 / lines 75 (2026-08-03 baselines ~78.5%) |
| #1014 | coverage gate in CI | **partially unmet**: thresholds exist but `test:coverage` is not invoked by any workflow — requires `.github/workflows` edit → blocked |
| #1014 | testing docs | `docs/testing-procedures.md` exists |

Related stale-but-fixed issues spot-checked: **#847** (auth bypass) fixed —
`apps/api/src/middleware/auth.ts:137` "SECURITY FIX: Reject requests when API_KEY is not
configured"; **#905** (share ID validation) fixed — `isValidShareId()` enforced at
`share.ts:347,498,634`; **#935** (API controllers zero coverage) fixed — 35 `*.test.ts`
files under `apps/api/src`.

**Conclusion:** the correct resolution for these issues is closure (completed) or, for
#1014 AC3, a workflow edit — both permission-blocked this cycle. No code change was
made: none was needed, and speculative edits would violate the minimal-change rule.

## Next steps for a permission-capable cycle

1. Apply the one-line `issues: write` addition to `.github/workflows/on-pull.yml`
   (exact diff in `docs/findings/2026-12-05-issue-manager-permission-block.md`).
2. Run `node scripts/normalize-issue-labels.mjs --apply` (plan file from this cycle).
3. Close duplicates per STEP 2/3 table with cross-references; close #1082, #1014, #847,
   #905, #935 citing the evidence above (no information lost — evidence recorded here).
4. Wire `npm run test:coverage` into CI to finish #1014 AC3.

## Verification commands used

- `gh issue list --state open --limit 200 --json number,title,labels` (150 issues)
- `node scripts/normalize-issue-labels.mjs` (dry run, 137 changes)
- `find apps/web/src -name "use*.ts" ! -name "*.test.*"` paired-test audit
- `grep` on `auth.ts`, `share.ts`, `vitest.config.ts`, `.github/workflows/*`
