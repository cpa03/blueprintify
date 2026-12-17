# BroCula Audit — Run 167 (2026-12-17)

**Branch:** `brocula/loop-2026-12-17-run167`
**Base:** `origin/main` at `48645147` (browser hunt/sweep/gates validated tree `48645147` = `origin/main` at run start, 25 commits past Run 166 base `c3e90768`: 12 code-touching — `e33e0a4f` fix(a11y) ShowEditorButton live region #4171 [app], `64f02c23` flexy Iteration 232 SVG gradient IDs #4184 [app], `b394a260` flexy Iteration 233 SVG path d literals #4186 [app], `e0999e5a` fix(build) eliminate build:api wrangler WARNING + lint --max-warnings=0 #4187 [build], `9e8ed347` fix(a11y) keyboard-focus parity for hover delight affordances #4193 [app], `53c78d14` flexy Iteration 234 numeric tabIndex IDL literals #4194 [app] + 6 dep bumps `c3e7951b` hono 5.0.1 #4177, `1823e4e7` cssnano 10.1.1 (dev) #4178, `052fb17b` prod ×2 #4174, `96141b53` dev ×12 #4175, `b3adf520` framer-motion 15.0.2 #4176 — + 13 docs-only `b1717d89` Run 166 audit #4173, `7a0b148d` bugs cycle 71 #4172, `d258c319`/`0c8afddc` findings janitor #4179/#4180, `b74f501b` janitor sweep #4181, `5977b33f`/`427751b3`/`e937d4c7` repokeeper cycles 65/66/67 #4185/#4188/#4189, `8e1962aa`/`0d7ba6dc` bugfixer cycles 73/74 #4190/#4192, `8a3215ba`/`48645147` issue-manager cycles #4182/#4196, `9b4f05fe` findings #4195 — branch created from latest `origin/main` at `48645147`, in sync at run start)

## Summary

BroCula ULW Loop — LH **99 hunt / 100-100 warm — 100-100-100** ⭐

| Gate | Result |
| --- | --- |
| Console errors | **0** |
| Console warnings | **0** |
| Failed non-API requests | **0** |
| Interactive sweep | **25/25 assertions** |
| Lighthouse hunt | Perf 99 / A11y 100 / BP 100 / SEO 100 |
| Lighthouse warm1 | Perf 100 / A11y 100 / BP 100 / SEO 100 |
| Lighthouse warm2 | Perf 100 / A11y 100 / BP 100 / SEO 100 |
| Typecheck | ✅ |
| Lint (0 errors, 0 warnings) | ✅ |
| Build | ✅ |
| Build:api | ✅ |
| Prettier | ✅ |
| Secrets scan (362 files) | ✅ |
| npm audit (production) | ✅ 0 vulnerabilities |
| validate:wrangler | ✅ |
| validate:models (56 agent files) | ✅ |
| Tests | **3,267 pass** (1,554 web + 558 api + 1,155 shared) |

## Lighthouse Details

### Hunt pass
- Performance: 99
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- FCP/LCP: 0.7s
- TBT: 120ms
- CLS: 0.007
- Byte weight: 274 KiB
- Savings >0 (time) audits: 0
- Main-thread: 1.8s / JS execution: 0.3s
- Interactive: 2.7s / Speed Index: 1.4s
- Requests: 41 (vs Run 166's 44)
- `unused-javascript` bytes-only flag: 72,638 B total = `vendor-react-dom-CNuhVDjA.js` 27,759 B of 65,716 B (framework-inherent, same chunk as Run 106–166) + `schemas-fy1VVhR7.js` 23,065 B of 25,254 B (packages/shared Zod schema bundle statically imported by `security-*.js`, unchanged) + `es-DCHA516A.js` 21,814 B of 23,709 B (esbuild vendor chunk, newly flagged this run vs Run 166 — chunk hash/size moved with the Run 166→167 dep bumps #4174/#4176/#4177; score-neutral with `total-byte-weight` already 1 and savings>0 (time) = 0) — no code-level action per Run 106–166 bytes-only-flag precedent
- `unused-css-rules` bytes-only flag: 11,453 B `index-1aJ8Xy9l.css` of 15,232 B transfer — main Tailwind stylesheet shared across landing + wizard routes; unused portion is off-screen wizard-step utilities, score-neutral — no code-level action (byte-identical pattern to Run 164–166)

### Warm pass 1
- Performance: 100
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- FCP/LCP: 0.6s
- TBT: 30ms
- CLS: 0.007
- Byte weight: 274 KiB
- Savings >0 audits: 0

### Warm pass 2
- Performance: 100
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- FCP/LCP: 0.6s
- TBT: 70ms
- CLS: 0.007
- Byte weight: 274 KiB
- Savings >0 audits: 0

No LCP spike on either warm pass — no third confirmation pass required. All three passes 99–100 perf / savings>0 0 = ARM64 runner CPU variance per Run 67/70/71/73/74/75/76/78/79/80/81/82/90/91/92/93/94/95/96/97/98/99/100/101/102/103/104/105/106/107/108/109/110/111/112/113/114/115/116/117/118/119/120/121/122/123/124/125/126/127/128/129/130/131/132/133/134/135/136/137/138/139/140/141/142/143/144/145/146/147/148/149/150/151/152/153/154/155/156/157/158/159/160/161/162/163/164/165/166 precedent (known TBT variance band 10–530ms; this run TBT 30–120ms), not a regression.

### Byte weight (274/274/274 KiB all passes) — fully accounted, score 1

Top transfer set (score-neutral): `vendor-react-dom-CNuhVDjA.js` 66,071 B (byte-identical to Run 163–166), JetBrains Mono woff2 31,369 B (`fonts.gstatic.com`, `display=optional` — timing-dependent load per non-render-blocking design in `apps/web/index.html`), `schemas-fy1VVhR7.js` 25,608 B (byte-identical to Run 163–166), `es-DCHA516A.js` 24,063 B (new hash/size vs Run 166 `es-DNlCgMMb.js` 21,127 B, +2,936 B from dep bumps #4174/#4176/#4177), `useReducedMotion-BW_eOc4E.js` 15,589 B (+16 B vs Run 166), `index-1aJ8Xy9l.css` 15,579 B (−43 B vs Run 166), `index-EvYGWeB1.js` 15,396 B (−14 B vs Run 166), `purify.es-ClL0jhe1.js` 12,563 B (byte-identical to Run 164–166), `api-Dj-AT4LC.js` 11,115 B (+427 B vs Run 166, hono 5 #4177), `is-svg-component-C0sxvmH5.js` 10,943 B (−668 B) — net −5 KiB vs Run 166's 279 KiB, `total-byte-weight` score = 1 (no penalty). Requests 41 vs Run 166's 44 (−3).

## Interactive Sweep (25/25)

Landing load/scroll + keyboard nav with Home/End roving tabindex + shortcuts dialog + template select → wizard auto-advance to Review + reload persistence with Generate enabled + generate error path with verified recovery buttons (Back to Review + Try Again → Review recovery) + Ctrl+E editor toggle.

**25/25 assertions on first attempt** with a fresh setsid-detached `--strictPort` server on port 4173 after proactively freeing the port, no teardown race per Run 90/91/95/96/97/98/99/101/104/107/108/110/111/112/113/115/116/117/118/119/120/121/122/123/124/125/126/127/128/129/130/131/143/144/146/148/149/150/151/152/153/154/155/156/157/158/159/160/161/162/163/164/165/166 precedent.

## Quality Gates

All gates pass. 25 commits between Run 166 base `c3e90768` and validated tree `48645147` (= `origin/main` at run start):

- **App changes (6, covered green by this sweep):** `e33e0a4f` fix(a11y) ShowEditorButton live region #4171, `64f02c23` flexy Iteration 232 #4184, `b394a260` flexy Iteration 233 #4186, `e0999e5a` fix(build) build:api wrangler WARNING #4187, `9e8ed347` fix(a11y) keyboard-focus parity hover delight #4193, `53c78d14` flexy Iteration 234 #4194
- **Dep bumps (6):** `c3e7951b` hono 5.0.1 #4177, `1823e4e7` cssnano 10.1.1 (dev) #4178, `052fb17b` prod ×2 #4174, `96141b53` dev ×12 #4175, `b3adf520` framer-motion 15.0.2 #4176
- **Docs-only (13):** `b1717d89` Run 166 audit #4173, `7a0b148d` bugs cycle 71 #4172, `d258c319`/`0c8afddc` findings janitor #4179/#4180, `b74f501b` janitor sweep #4181, `5977b33f`/`427751b3`/`e937d4c7` repokeeper cycles 65/66/67 #4185/#4188/#4189, `8e1962aa`/`0d7ba6dc` bugfixer cycles 73/74 #4190/#4192, `8a3215ba`/`48645147` issue-manager #4182/#4196, `9b4f05fe` findings #4195

Browser hunt/sweep/gates validated tree `48645147` (= `origin/main` at run start). `origin/main` re-fetched before PR; branch in sync, no rebase required.

Playwright Chromium (ARM64, chromium-1259 full + headless shell) freshly
installed on runner (cache empty at run start).

Test count: **3,267** (1,554 web + 558 api + 1,155 shared) — +36 vs Run 166's
3,231, fully accounted by test edits between bases: `e33e0a4f` #4171
ShowEditorButton.test.tsx cases (+web), `9e8ed347` #4193 + `53c78d14` #4194
accessibility.test.ts cases (+web), `64f02c23` #4184 + `b394a260` #4186
packages/shared config.test.ts cases (+shared); api unchanged.

Secrets scan: **362 files** on the final tree before PR (temporary Lighthouse
JSON artifacts `lighthouse-report.json` / `lighthouse-report-warm.json` removed
after warm passes; markdown audit docs remain outside the scanner's extension
set).

Retention: 0 reports aged ≥31 days as of 2026-12-17 (34 reports remain,
Runs 133–166 dated 2026-11-19 through 2026-12-14; oldest 28 days old) —
no purge this run. Run 167 adds 1 report → 35 reports dated 2026-11-19
through 2026-12-17 (Runs 133–167); 0 aged ≥31 days.

No actionable Lighthouse optimization opportunities — only known bytes-only
flags (unused-javascript 72,638 B incl. newly-flagged `es-DCHA516A.js` chunk
from dep bumps, unused-css-rules 11,453 B) with scores already at/above
threshold; savings>0 (time) audits = 0 on all three passes, same no-action
disposition as Run 106–166.

No app code changes required.

🧛‍♂️
