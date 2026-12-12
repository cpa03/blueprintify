# BroCula Audit — Run 164 (2026-12-12)

**Branch:** `brocula/loop-2026-12-12-run164`
**Base:** `origin/main` at `4fb01592` (validated tree `4fb01592` = `origin/main` at run start, 6 commits past Run 163 base `a030399f`: `d30e4210` Run 163 audit docs #4155, `8a47aed1` BugFixer Cycle 66 docs #4154, `ddcc3fd1` fix(a11y) prefers-reduced-motion in KeyboardShortcutsModal #4153 [app], `503851d0` flexy Iteration 230 #4157 [app refactor], `a07def24` BugFixer Cycle 67 docs #4156, `4fb01592` Issue Manager cycle findings docs #4158 — 4 docs-only + 2 app-touching commits; branch then rebased onto latest `origin/main` before PR if moved)

## Summary

BroCula ULW Loop — LH **97 hunt / 98-99 warm — 100-100-100** ⭐

| Gate | Result |
| --- | --- |
| Console errors | **0** |
| Console warnings | **0** |
| Failed non-API requests | **0** |
| Interactive sweep | **25/25 assertions** |
| Lighthouse hunt | Perf 97 / A11y 100 / BP 100 / SEO 100 |
| Lighthouse warm1 | Perf 98 / A11y 100 / BP 100 / SEO 100 |
| Lighthouse warm2 | Perf 99 / A11y 100 / BP 100 / SEO 100 |
| Typecheck | ✅ |
| Lint (0 errors, 0 warnings) | ✅ |
| Build | ✅ |
| Build:api | ✅ |
| Prettier | ✅ |
| Secrets scan (363 files) | ✅ |
| npm audit (production) | ✅ 0 vulnerabilities |
| validate:wrangler | ✅ |
| validate:models (56 agent files) | ✅ |
| Tests | **3,229 pass** (1,548 web + 558 api + 1,123 shared) |

## Lighthouse Details

### Hunt pass
- Performance: 97
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- FCP/LCP: 0.6s
- TBT: 190ms
- CLS: 0.007
- Byte weight: 279 KiB
- Savings >0 (time) audits: 0
- Main-thread: 2.0s / JS execution: 0.5s
- Interactive: 2.8s / Speed Index: 1.1s
- Requests: 44
- `unused-javascript` bytes-only flag: 48,866 B total = `vendor-react-dom-CNuhVDjA.js` 25,801 B of 65,716 B (framework-inherent, same chunk as Run 106–163) + `schemas-fy1VVhR7.js` 23,065 B of 25,254 B — packages/shared Zod schema bundle statically imported by `security-*.js`, score-neutral with `total-byte-weight` already 1 — no code-level action per Run 106–163 bytes-only-flag precedent
- `unused-css-rules` bytes-only flag: 11,409 B `index-xrT-tai4.css` of 15,275 B transfer — main Tailwind stylesheet shared across landing + wizard routes; unused portion is off-screen wizard-step utilities, score-neutral — no code-level action (byte delta vs Run 163 `index-BwMi0u3Q.css` 11,391 B of 15,254 B = +18/+21 B from #4153/#4157 app CSS/JS hash change, still score 1)

### Warm pass 1
- Performance: 98
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- FCP/LCP: 0.6s
- TBT: 150ms
- CLS: 0.007
- Byte weight: 279 KiB
- Savings >0 audits: 0

### Warm pass 2
- Performance: 99
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- FCP/LCP: 0.6s
- TBT: 140ms
- CLS: 0.007
- Byte weight: 279 KiB
- Savings >0 audits: 0

All three passes 97–99 perf / savings>0 0 = ARM64 runner CPU variance per Run 67/70/71/73/74/75/76/78/79/80/81/82/90/91/92/93/94/95/96/97/98/99/100/101/102/103/104/105/106/107/108/109/110/111/112/113/114/115/116/117/118/119/120/121/122/123/124/125/126/127/128/129/130/131/132/133/134/135/136/137/138/139/140/141/142/143/144/145/146/147/148/149/150/151/152/153/154/155/156/157/158/159/160/161/162/163 precedent (known TBT variance band 100–530ms; this run TBT 140–190ms), not a regression. No LCP spike, no third confirmation pass required.

### Byte weight (279/279/279 KiB all passes) — fully accounted, score 1

Top transfer set (score-neutral): `vendor-react-dom-CNuhVDjA.js` 66,071 B (byte-identical to Run 163), JetBrains Mono woff2 31,369 B (`fonts.gstatic.com`, `display=optional` — timing-dependent load per non-render-blocking design in `apps/web/index.html`), `schemas-fy1VVhR7.js` 25,608 B (byte-identical to Run 163), `es-DNlCgMMb.js` 21,127 B (byte-identical to Run 163), `index-xrT-tai4.css` 15,622 B (new hash vs Run 163 `index-BwMi0u3Q.css` 15,601 B, +21 B from #4153/#4157), `useReducedMotion-DhgId8_m.js` 15,556 B (new hash vs Run 163 `accessibility-Bsh1lmxi.js` 14,980 B, +576 B from #4153 prefers-reduced-motion), `index-Bhlpssp1.js` 15,408 B (new hash vs Run 163 `index-DGwQ4Cbj.js` 15,453 B, −45 B from #4153/#4157), `purify.es-ClL0jhe1.js` 12,563 B (byte-identical to Run 163), `is-svg-component-CZyqRTUQ.js` 11,611 B, `api-CS-VA54y.js` 10,688 B — `total-byte-weight` score = 1 (no penalty). Requests 44 vs Run 163's 45 (−1, chunk/font timing variance).

## Interactive Sweep (25/25)

Landing load/scroll + keyboard nav with Home/End roving tabindex + shortcuts dialog + template select → wizard auto-advance to Review + reload persistence with Generate enabled + generate error path with verified recovery buttons (Back to Review + Try Again → Review recovery) + Ctrl+E editor toggle.

**25/25 assertions on first attempt** with a fresh setsid-detached `--strictPort` server after proactively freeing port 4173, no teardown race per Run 90/91/95/96/97/98/99/101/104/107/108/110/111/112/113/115/116/117/118/119/120/121/122/123/124/125/126/127/128/129/130/131/143/144/146/148/149/150/151/152/153/154/155/156/157/158/159/160/161/162/163 precedent.

## Quality Gates

All gates pass. 6 commits between Run 163 base `a030399f` and Run 164 base `4fb01592`:

- **App changes (2, covered green by this sweep):** `ddcc3fd1` fix(a11y) respect prefers-reduced-motion in KeyboardShortcutsModal #4153, `503851d0` refactor(flexy) centralize HTML tagName IDL comparison literals Iteration 230 #4157
- **Docs-only (4):** `d30e4210` Run 163 audit #4155, `8a47aed1` BugFixer Cycle 66 #4154, `a07def24` BugFixer Cycle 67 #4156, `4fb01592` Issue Manager cycle findings #4158

Browser hunt/sweep/gates validated tree `4fb01592` (= `origin/main` at run start).

Playwright Chromium (ARM64, chromium-1255 full + headless shell) freshly
installed on runner (cache empty at run start).

Test count: **3,229** (1,548 web + 558 api + 1,123 shared) — +6 vs Run 163's
3,223, fully accounted: `ddcc3fd1` +2 web (KeyboardShortcutsModal.test.tsx
prefers-reduced-motion cases) + `503851d0` +4 shared (config.test.ts
tagName/IDL comparison cases).

Secrets scan: **363 files** on the pre-docs tree; temporary Lighthouse JSON
artifact (`lighthouse-report.json`) removed before the final scan — markdown
audit docs remain outside the scanner's extension set; re-validated green on
the final tree before PR.

Retention: 0 reports aged ≥31 days as of 2026-12-12 (31 reports remain,
Runs 133–163 dated 2026-11-19 through 2026-12-10; youngest 23 days old) —
no purge this run. Run 164 adds 1 report → 32 reports dated 2026-11-19
through 2026-12-12 (Runs 133–164); 0 aged ≥31 days.

No actionable Lighthouse optimization opportunities — only known bytes-only
flags (unused-javascript 48,866 B, unused-css-rules 11,409 B) with scores
already at/above threshold; savings>0 (time) audits = 0 on all three passes,
same no-action disposition as Run 106–163.

No app code changes required.

🧛‍♂️
