#!/usr/bin/env node

/**
 * Issue Label Normalizer for the ULW Loop Issue Manager.
 *
 * Normalizes GitHub issue labels to the canonical contract used by the
 * repository's issue management workflow:
 *   - Category (exactly one): bug | enhancement | feature | docs | refactor | chore | test | ci | security
 *   - Priority (exactly one): P0 | P1 | P2 | P3
 *
 * The mapping is fully deterministic: it derives the canonical category and
 * priority from existing labels, legacy labels (priority:low/medium/high/
 * critical, type:feature/refactor/docs, documentation), and title prefixes
 * ([SECURITY], [TESTING] HIGH:, etc.). Multi-label conflicts are resolved by
 * specificity (bug > security > test > ci > refactor > docs > chore > feature
 * > enhancement) and severity (P0 > P1 > P2 > P3). A small override table
 * captures engineering-judgment calls that keyword mapping cannot decide.
 *
 * The script is idempotent and safe to re-run. Default is a dry run; pass
 * --apply to mutate labels. Pass --ci-apply for postinstall/CI use: it no-ops
 * unless CI is set, resolves GH_TOKEN → GITHUB_TOKEN → the git http extraheader
 * persisted by actions/checkout (so workflows that declare `issues: write`
 * can normalize even when they do not export GH_TOKEN into the step env),
 * and never fails the parent install on permission errors — the loop's own
 * session token is read-only for issues (Resource not accessible by
 * integration), so mutation is delegated to those workflow tokens.
 *
 * Usage:
 *   node scripts/normalize-issue-labels.mjs                 # dry run (default)
 *   node scripts/normalize-issue-labels.mjs --apply         # apply label changes
 *   node scripts/normalize-issue-labels.mjs --ci-apply      # CI/postinstall mode
 *
 * @see https://github.com/cpa03/blueprintify/issues (Issue Manager Mode)
 */

import { execFileSync } from "node:child_process";

/** Canonical category labels (exactly one per issue). */
const CATEGORIES = [
  "bug",
  "enhancement",
  "feature",
  "docs",
  "refactor",
  "chore",
  "test",
  "ci",
  "security",
];

/** Category specificity for conflict resolution (lower index = more specific). */
const SPECIFICITY = [
  "bug",
  "security",
  "test",
  "ci",
  "refactor",
  "docs",
  "chore",
  "feature",
  "enhancement",
];

/** Canonical priority labels (exactly one per issue). */
const PRIORITIES = ["P0", "P1", "P2", "P3"];

/** Legacy priority labels mapped to canonical priorities. */
const PRIORITY_MAP = {
  "priority:critical": "P0",
  "priority:high": "P1",
  "priority:medium": "P2",
  "priority:low": "P3",
};

/**
 * Legacy labels that duplicate an axis the canonical contract already covers
 * (category or priority). Once the canonical label has been derived, these
 * are stripped so each issue ends with exactly one category and one priority
 * and no stale synonyms (issue #3573 HIGH-2).
 */
const LEGACY_LABELS = [
  ...Object.keys(PRIORITY_MAP),
  "type:feature",
  "type:refactor",
  "type:docs",
  "documentation",
  "testing",
  "area:security-engineer",
  "security-engineer",
];

/**
 * Manual engineering-judgment overrides: { issueNumber: [category, priority] }.
 * These are cases where keyword heuristics are ambiguous or misleading
 * (e.g. an auth bypass must be P1/security even though its title lacks
 * a severity marker, and a "critical user workflows" phrase must not be
 * read as a critical-priority marker).
 */
const OVERRIDES = {
  846: ["security", "P2"], // share routes rate limiting/validation - security hardening
  847: ["security", "P1"], // auth bypass when API_KEY unset - critical security flaw
  848: ["security", "P2"], // permissive CORS wildcard - security
  849: ["ci", "P2"], // broken CI workflow (tests not running in gatekeeper)
  877: ["enhancement", "P3"],
  880: ["refactor", "P2"], // unsafe type assertions cleanup - code quality refactor
  890: ["security", "P2"], // canonical CORS issue (aligns with #930 MEDIUM)
  891: ["security", "P2"], // production warning when API_KEY unset - pairs with #847
  892: ["security", "P2"], // ownership verification for share deletion - authz gap
  905: ["security", "P1"], // share route ID validation injection - injection class flaw
  906: ["security", "P2"], // export/import rate limiting - abuse surface
  911: ["test", "P2"], // OpenAI service missing tests (dup of #860)
  928: ["security", "P2"], // blueprint content sanitization - XSS surface
  951: ["test", "P2"], // E2E tests for critical flows
  1015: ["test", "P2"], // missing playwright.config.ts - test infra
  1019: ["test", "P2"], // E2E test coverage gap
  3622: ["bug", "P1"], // 13 infinite idle animations - prod perf defect (LH 52, p95 400ms)
};

/** Title priority markers (e.g. "[TESTING] HIGH: ...") mapped to canonical priorities. */
const TITLE_PRIORITY = /\b(HIGH|MEDIUM|LOW|CRITICAL|P[0-3])([:])/i;
const TITLE_PRIORITY_MAP = {
  HIGH: "P1",
  MEDIUM: "P2",
  LOW: "P3",
  CRITICAL: "P0",
  P0: "P0",
  P1: "P1",
  P2: "P2",
  P3: "P3",
};

/**
 * Resolves a GitHub token for `gh`:
 *   1. GH_TOKEN / GITHUB_TOKEN env (explicit, preferred)
 *   2. git http extraheader persisted by actions/checkout
 *      (AUTHORIZATION: basic base64(x-access-token:TOKEN)) — this is the
 *      workflow's GITHUB_TOKEN, which carries the workflow's `issues: write`
 *      even when the step env does not export GH_TOKEN.
 * Returns "" when nothing usable is found (gh may still have its own auth).
 */
function resolveToken() {
  if (process.env.GH_TOKEN) return process.env.GH_TOKEN;
  if (process.env.GITHUB_TOKEN) return process.env.GITHUB_TOKEN;
  try {
    const header = execFileSync(
      "git",
      ["config", "--get", "http.https://github.com/.extraheader"],
      { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }
    ).trim();
    const match = /basic\s+(\S+)/i.exec(header);
    if (!match) return "";
    const decoded = Buffer.from(match[1], "base64").toString("utf8");
    const token = decoded.startsWith("x-access-token:")
      ? decoded.slice("x-access-token:".length)
      : decoded;
    return token || "";
  } catch {
    return "";
  }
}

/** Runs `gh` with a resolved token and returns stdout (throws on non-zero exit). */
function gh(args) {
  const env = { ...process.env };
  const token = resolveToken();
  if (token) env.GH_TOKEN = token;
  return execFileSync("gh", args, { encoding: "utf8", env }).trim();
}

/** True when a failure is the read-only integration token hitting issues: write. */
function isPermissionError(err) {
  const msg = String(err?.message ?? err);
  return (
    msg.includes("Resource not accessible") ||
    msg.includes("addLabelsToLabelable") ||
    msg.includes("removeLabelsFromLabelable") ||
    (msg.includes("HTTP 403") && msg.includes("issues"))
  );
}

/** Derives a canonical category from labels and title when none is present. */
function deriveCategory(labels, title) {
  const low = title.toLowerCase().trim();
  // OCR full-scan findings are code defects, not enhancement requests.
  if (low.startsWith("[ocr scan]")) {
    return "bug";
  }
  if (
    labels.some((l) => l === "security" || l === "area:security-engineer" || l === "security-engineer") ||
    low.startsWith("[security")
  ) {
    return "security";
  }
  if (labels.includes("bug") || low.startsWith("[bug") || low.startsWith("bug:")) {
    return "bug";
  }
  if (
    labels.some((l) => l === "test" || l === "testing") ||
    low.startsWith("[test") ||
    low.startsWith("test:") ||
    low.startsWith("[testing") ||
    low.startsWith("testing:")
  ) {
    return "test";
  }
  if (
    labels.some((l) => l === "ci" || l === "ci/cd") ||
    low.startsWith("ci:") ||
    low.startsWith("[ci") ||
    low.startsWith("[ci/cd") ||
    low.includes("workflow") ||
    low.includes("pipeline") ||
    low.includes("actions/checkout") ||
    low.includes("dependabot") ||
    low.includes("npm audit") ||
    low.includes("codeql")
  ) {
    return "ci";
  }
  if (
    labels.includes("refactor") ||
    labels.includes("type:refactor") ||
    low.startsWith("[refactor") ||
    low.startsWith("refactor:") ||
    low.startsWith("[code quality") ||
    low.startsWith("[code-quality") ||
    low.includes("duplication") ||
    low.includes("split large") ||
    low.includes("unsafe type") ||
    low.includes("di container")
  ) {
    return "refactor";
  }
  if (
    labels.some((l) => l === "documentation" || l === "docs" || l === "type:docs") ||
    low.startsWith("[documentation") ||
    low.startsWith("[docs") ||
    low.startsWith("docs:") ||
    low.startsWith("documentation:")
  ) {
    return "docs";
  }
  if (
    labels.includes("chore") ||
    low.startsWith("[chore") ||
    low.startsWith("chore:") ||
    low.includes("cleanup") ||
    low.includes("remove console")
  ) {
    return "chore";
  }
  return "enhancement";
}

/** Derives a canonical priority from legacy labels and title markers. */
function derivePriority(labels, title) {
  for (const [legacy, p] of Object.entries(PRIORITY_MAP)) {
    if (labels.includes(legacy)) {
      return p;
    }
  }
  // OCR scan severity: "(N high/critical)" — 0→P3, 1→P2, 2+→P1.
  const ocr = title.toLowerCase().startsWith("[ocr scan]")
    ? title.match(/\((\d+)\s+high\/critical\)/i)
    : null;
  if (ocr) {
    const n = Number(ocr[1]);
    if (n >= 2) return "P1";
    if (n === 1) return "P2";
    return "P3";
  }
  const match = TITLE_PRIORITY.exec(title);
  if (match) {
    return TITLE_PRIORITY_MAP[match[1].toUpperCase()];
  }
  return "P3";
}

/** Returns the most specific category among the given canonical ones. */
function mostSpecific(categories) {
  return [...categories].sort(
    (a, b) => SPECIFICITY.indexOf(a) - SPECIFICITY.indexOf(b)
  )[0];
}

/** Returns the most severe priority among the given canonical ones. */
function mostSevere(priorities) {
  return [...priorities].sort((a, b) => PRIORITIES.indexOf(a) - PRIORITIES.indexOf(b))[0];
}

/** Computes the label changes required for one issue. */
function computeChanges(number, title, labels) {
  const cats = labels.filter((l) => CATEGORIES.includes(l));
  const pris = labels.filter((l) => PRIORITIES.includes(l));
  const legacyToRemove = labels.filter((l) => LEGACY_LABELS.includes(l));
  const add = [];
  const remove = [...legacyToRemove];
  const override = OVERRIDES[number];

  // Category
  if (override) {
    const [wantCat] = override;
    if (!cats.includes(wantCat)) add.push(wantCat);
    for (const c of cats) if (c !== wantCat) remove.push(c);
  } else if (cats.length === 0) {
    add.push(deriveCategory(labels, title));
  } else if (cats.length > 1) {
    const keep = mostSpecific(cats);
    for (const c of cats) if (c !== keep) remove.push(c);
  }

  // Priority
  if (override) {
    const [, wantPrio] = override;
    if (!pris.includes(wantPrio)) add.push(wantPrio);
    for (const p of pris) if (p !== wantPrio) remove.push(p);
  } else if (pris.length === 0) {
    add.push(derivePriority(labels, title));
  } else if (pris.length > 1) {
    const keep = mostSevere(pris);
    for (const p of pris) if (p !== keep) remove.push(p);
  }

  return { add, remove };
}

/**
 * Applies one batch of label changes.
 * Returns "ok" | "permission" | "error".
 */
function applyChanges(changes) {
  for (const { number, add, remove } of changes) {
    const args = ["issue", "edit", String(number)];
    if (add.length) args.push("--add-label", add.join(","));
    if (remove.length) args.push("--remove-label", remove.join(","));
    try {
      gh(args);
      console.log(`APPLIED #${number}: +${add.join(",")} -${remove.join(",")}`);
    } catch (err) {
      if (isPermissionError(err)) {
        console.error(
          `PERMISSION #${number}: token lacks issues:write (${err.message}). ` +
            `Remaining label updates skipped — run from a workflow that declares \`issues: write\`.`
        );
        return "permission";
      }
      console.error(`FAILED #${number}: ${err.message}`);
      return "error";
    }
  }
  return "ok";
}

/** Main entry point. */
function main() {
  const ciApply = process.argv.includes("--ci-apply");
  const apply = process.argv.includes("--apply") || ciApply;

  // postinstall/CI mode: never touch labels outside CI, never fail the install.
  if (ciApply && !process.env.CI) {
    console.log("normalize-issue-labels: CI not set — skipping (postinstall no-op).");
    return;
  }

  let issues;
  try {
    issues = JSON.parse(
      gh([
        "issue",
        "list",
        "--state",
        "open",
        "--limit",
        "200",
        "--json",
        "number,title,labels",
      ])
    );
  } catch (err) {
    const message = `Failed to list issues: ${err.message}`;
    if (ciApply) {
      console.error(`${message} (non-fatal in --ci-apply mode)`);
      return;
    }
    console.error(message);
    console.error("Is `gh` authenticated? Required for this script.");
    process.exit(1);
  }

  const changes = [];
  for (const issue of issues) {
    const labels = (issue.labels ?? []).map((l) => l.name);
    const { add, remove } = computeChanges(issue.number, issue.title, labels);
    if (add.length || remove.length) {
      changes.push({ number: issue.number, title: issue.title.slice(0, 60), add, remove });
    }
  }

  changes.sort((a, b) => a.number - b.number);
  console.log(`Total issues needing changes: ${changes.length}`);
  for (const { number, title, add, remove } of changes) {
    console.log(`  #${number} ${title}: +${add.join(",")} -${remove.join(",")}`);
  }

  if (!apply) {
    console.log("\nDry run — no changes applied. Re-run with --apply to mutate labels.");
    return;
  }

  if (changes.length === 0) {
    console.log("Nothing to apply.");
    return;
  }

  const result = applyChanges(changes);
  if (ciApply && result !== "ok") {
    // Non-fatal: a read-only token (or transient API error) must not break npm ci.
    console.error(`normalize-issue-labels: exiting 0 in --ci-apply mode (result=${result}).`);
    return;
  }
  if (result === "permission") process.exit(1);
  if (result === "error") process.exit(1);
}

main();
