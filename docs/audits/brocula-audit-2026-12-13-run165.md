# BroCula Audit — Run 165 (2026-12-13)

**Branch:** `brocula/loop-2026-12-13-run165`
**Base:** `origin/main` at `67446803` (browser hunt/sweep/gates validated tree `fe8a6c19` = `origin/main` at run start, 7 commits past Run 164 base `4fb01592`: `1b55259e` Run 164 audit docs #4163, `d4301254` repokeeper Cycle 63 docs #4162, `7b4a4fe8` flexy Iteration 231 toast ARIA #4160 [app], `3d263f1a` fix(web) one-shot skip-link greetings #4159 [app], `acae1f0b` findings Janitor docs #4165, `fadd91c8` security cycle-19 docs #4164, `fe8a6c19` BugFixer Cycle 69 docs #4168 — 5 docs-only + 2 app-touching commits; then `67446803` repokeeper Cycle 64 docs #4167 landed mid-run [docs-only] and the branch was based on latest `origin/main` before PR with prettier + secrets re-validated)

## Summary

BroCula ULW Loop — LH **98 hunt / 99-99 warm — 100-100-100** ⭐

| Gate | Result |
| --- | --- |
| Console errors | **0** |
| Console warnings | **0** |
| Failed non-API requests | **0** |
| Interactive sweep | **25/25 assertions** |
| Lighthouse hunt | Perf 98 / A11y 100 / BP 100 / SEO 100 |
| Lighthouse warm1 | Perf 99 / A11y 100 / BP 100 / SEO 100 |
| Lighthouse warm2 | Perf 99 / A11y 100 / BP 100 / SEO 100 |
| Typecheck | ✅ |
| Lint (0 errors, 0 warnings) | ✅ |
| Build | ✅ |
| Build:api | ✅ |
| Prettier | ✅ |
| Secrets scan (362 files) | ✅ |
| npm audit (production) | ✅ 0 vulnerabilities |
| validate:wrangler | ✅ |
| validate:models (56 agent files) | ✅ |
| Tests | **3,230 pass** (1,548 web + 558 api + 1,124 shared) |

## Lighthouse Details

### Hunt pass
- Performance: 98
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- FCP/LCP: 0.6s
- TBT: 160ms
- CLS: 0.007
- Byte weight: 279 KiB
- Savings >0 (time) audits: 0
- Main-thread: 1.9s / JS execution: 0.5s
- Interactive: 2.7s / Speed Index: 1.1s
- Requests: 44
- `unused-javascript` bytes-only flag: 48,866 B total = `vendor-react-dom-CNuhVDjA.js` 25,801 B of 65,716 B (framework-inherent, same chunk as Run 106–164) + `schemas-fy1VVhR7.js` 23,065 B of 25,254 B — packages/shared Zod schema bundle statically imported by `security-*.js`, score-neutral with `total-byte-weight` already 1 — no code-level action per Run 106–164 bytes-only-flag precedent
- `unused-css-rules` bytes-only flag: 11,409 B `index-xrT-tai4.css` of 15,275 B transfer — main Tailwind stylesheet shared across landing + wizard routes; unused portion is off-screen wizard-step utilities, score-neutral — no code-level action (byte-identical to Run 164)

### Warm pass 1
- Performance: 99
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- FCP/LCP: 0.6s
- TBT: 140ms
- CLS: 0.007
- Byte weight: 279 KiB
- Savings >0 audits: 0

### Warm pass 2
- Performance: 99
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- FCP/LCP: 0.6s
- TBT: 130ms
- CLS: 0.007
- Byte weight: 279 KiB
- Savings >0 audits: 0

All three passes 98–99 perf / savings>0 0 = ARM64 runner CPU variance per Run 67/70/71/73/74/75/76/78/79/80/81/82/90/91/92/93/94/95/96/97/98/99/100/101/102/103/104/105/106/107/108/109/110/111/112/113/114/115/116/117/118/119/120/121/122/123/124/125/126/127/128/129/130/131/132/133/134/135/136/137/138/139/140/141/142/143/144/145/146/147/148/149/150/151/152/153/154/155/156/157/158/159/160/161/162/163/164 precedent (known TBT variance band 100–530ms; this run TBT 130–160ms), not a regression. No LCP spike, no third confirmation pass required.

### Byte weight (279/279/279 KiB all passes) — fully accounted, score 1

Top transfer set (score-neutral): `vendor-react-dom-CNuhVDjA.js` 66,071 B (byte-identical to Run 163–164), JetBrains Mono woff2 31,369 B (`fonts.gstatic.com`, `display=optional` — timing-dependent load per non-render-blocking design in `apps/web/index.html`), `schemas-fy1VVhR7.js` 25,608 B (byte-identical to Run 163–164), `es-DNlCgMMb.js` 21,127 B (byte-identical to Run 163–164), `index-xrT-tai4.css` 15,622 B (byte-identical to Run 164), `useReducedMotion-DXnDEZbK.js` 15,573 B (byte-identical to Run 164), `index-9u8g8VOB.js` 15,409 B (byte-identical to Run 164), `purify.es-ClL0jhe1.js` 12,563 B (byte-identical to Run 164), `is-svg-component-CZyqRTUQ.js` 11,611 B, `api-C0lDJ-8q.js` 10,688 B — `total-byte-weight` score = 1 (no penalty). Requests 44 vs Run 164's 44 (unchanged).

## Interactive Sweep (25/25)

Landing load/scroll + keyboard nav with Home/End roving tabindex + shortcuts dialog + template select → wizard auto-advance to Review + reload persistence with Generate enabled + generate error path with verified recovery buttons (Back to Review + Try Again → Review recovery) + Ctrl+E editor toggle.

**25/25 assertions on first attempt** with a fresh setsid-detached `--strictPort` server after proactively freeing port 4173, no teardown race per Run 90/91/95/96/97/98/99/101/104/107/108/110/111/112/113/115/116/117/118/119/120/121/122/123/124/125/126/127/128/129/130/131/143/144/146/148/149/150/151/152/153/154/155/156/157/158/159/160/161/162/163/164 precedent.

## Quality Gates

All gates pass. 7 commits between Run 164 base `4fb01592` and validated tree `fe8a6c19` (= `origin/main` at run start):

- **App changes (2, covered green by this sweep):** `3d263f1a` fix(web) one-shot skip-link greeting animations instead of infinite loops #4159, `7b4a4fe8` refactor(flexy) centralize toast ARIA role/live ternaries Iteration 231 #4160
- **Docs-only (5):** `1b55259e` Run 164 audit #4163, `d4301254` repokeeper Cycle 63 #4162, `acae1f0b` findings Janitor #4165, `fadd91c8` security cycle-19 #4164, `fe8a6c19` BugFixer Cycle 69 #4168

Browser hunt/sweep/gates validated tree `fe8a6c19` (= `origin/main` at run start). One additional docs-only commit `67446803` repokeeper Cycle 64 #4167 landed mid-run; the PR branch was based on latest `origin/main` at `67446803` (docs-only, app code byte-identical) with prettier + secrets re-validated on the final tree.

Playwright Chromium (ARM64, chromium-1255 full + headless shell) freshly
installed on runner (cache empty at run start).

Test count: **3,230** (1,548 web + 558 api + 1,124 shared) — +1 vs Run 164's
3,229, fully accounted: `7b4a4fe8` flexy Iteration 231 config.test.ts case
(+1 shared); web/api unchanged (SkipLink.test.tsx edits in `3d263f1a` modified
existing cases, no net new tests).

Secrets scan: **362 files** on the final tree before PR (temporary Lighthouse
JSON artifacts `lighthouse-report.json` / `lighthouse-report-warm.json` removed
after warm passes; markdown audit docs remain outside the scanner's extension
set); re-validated green on the final tree.

Retention: 0 reports aged ≥31 days as of 2026-12-13 (32 reports remain,
Runs 133–164 dated 2026-11-19 through 2026-12-12; youngest 24 days old) —
no purge this run. Run 165 adds 1 report → 33 reports dated 2026-11-19
through 2026-12-13 (Runs 133–165); 0 aged ≥31 days.

No actionable Lighthouse optimization opportunities — only known bytes-only
flags (unused-javascript 48,866 B, unused-css-rules 11,409 B) with scores
already at/above threshold; savings>0 (time) audits = 0 on all three passes,
same no-action disposition as Run 106–164.

No app code changes required.

🧛‍♂️
