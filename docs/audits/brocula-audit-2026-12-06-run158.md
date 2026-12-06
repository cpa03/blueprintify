# BroCula Audit — Run 158 (2026-12-06)

**Branch:** `brocula/loop-2026-12-06-run158`
**Base:** `origin/main` at `6fd27971` (validated tree `6fd27971` = `origin/main` at run start, 5 commits past Run 157 base `0471a629`: `3a3766e6` flexy Iteration 226 #4128, `cb843796` feat(web) aria-disable StepStack Continue #4127, `a85004d8` fix(deps) minimatch 11.0.10 #4126, `74c8041a` Run 157 audit docs #4125, `6fd27971` flexy Iteration 227 #4129 — 3 app changes covered green by this sweep, 1 deps, 1 docs-only; branch then rebased onto latest `origin/main` before PR if moved)

## Summary

BroCula ULW Loop — LH **98 hunt / 97-99 warm — 100-100-100** ⭐

| Gate | Result |
| --- | --- |
| Console errors | **0** |
| Console warnings | **0** |
| Failed non-API requests | **0** |
| Interactive sweep | **25/25 assertions** |
| Lighthouse hunt | Perf 98 / A11y 100 / BP 100 / SEO 100 |
| Lighthouse warm1 | Perf 99 / A11y 100 / BP 100 / SEO 100 (TBT 140ms, within band) |
| Lighthouse warm2 | Perf 97 / A11y 100 / BP 100 / SEO 100 (TBT 210ms, within band) |
| Typecheck | ✅ |
| Lint (0 errors, 0 warnings) | ✅ |
| Build | ✅ |
| Build:api | ✅ |
| Prettier | ✅ |
| Secrets scan (362 files) | ✅ |
| npm audit (production) | ✅ 0 vulnerabilities |
| validate:wrangler | ✅ |
| validate:models (56 agent files) | ✅ |
| Tests | **3,203 pass** (1,538 web + 558 api + 1,107 shared) |

## Lighthouse Details

### Hunt pass
- Performance: 98
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- FCP/LCP: 0.6s
- TBT: 170ms
- CLS: 0.007
- Byte weight: 279 KiB
- Savings >0 (time) audits: 0
- Main-thread: 2.0s / JS execution: 0.5s
- Interactive: 2.8s / Speed Index: 1.4s
- Requests: 45
- `unused-javascript` bytes-only flag: 48,866 B total = `vendor-react-dom-CNuhVDjA.js` 25,801 B of 66,071 B (framework-inherent, same chunk as Run 106–157) + `schemas-fy1VVhR7.js` 23,065 B of 25,608 B — packages/shared Zod schema bundle statically imported by `security-*.js`, score-neutral with `total-byte-weight` already 1 — no code-level action per Run 106–157 bytes-only-flag precedent
- `unused-css-rules` bytes-only flag: 11,391 B `index-BwMi0u3Q.css` of 15,601 B transfer — main Tailwind stylesheet shared across landing + wizard routes; unused portion is off-screen wizard-step utilities, score-neutral — no code-level action (byte-identical CSS to Run 156–157)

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
- Performance: 97
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- FCP/LCP: 0.6s
- TBT: 210ms
- CLS: 0.007
- Byte weight: 279 KiB
- Savings >0 audits: 0

All three passes 97–99 perf / savings>0 (time) 0 = ARM64 runner CPU variance per Run 67/70/71/73/74/75/76/78/79/80/81/82/90/91/92/93/94/95/96/97/98/99/100/101/102/103/104/105/106/107/108/109/110/111/112/113/114/115/116/117/118/119/120/121/122/123/124/125/126/127/128/129/130/131/132/133/134/135/136/137/138/139/140/141/142/143/144/145/146/147/148/149/150/151/152/153/154/155/156/157 precedent (known TBT variance band 100–530ms; this run TBT 140–210ms), not a regression. No spike above 530ms, so no third confirmation pass required.

### Byte weight (279 KiB all passes) — fully accounted, score 1

Top transfer set (score-neutral, no regression): `vendor-react-dom-CNuhVDjA.js` 66,071 B, JetBrains Mono woff2 31,369 B (`fonts.gstatic.com`, `display=optional` — timing-dependent load per non-render-blocking design in `apps/web/index.html`), `schemas-fy1VVhR7.js` 25,608 B, `es-DNlCgMMb.js` 21,127 B, `index-BwMi0u3Q.css` 15,601 B (byte-identical hash vs Run 156–157 — no app CSS change), `index-CSlc1xT6.js` 15,438 B (+4 B vs Run 157 `index-cIVM-256.js` 15,434 B, hash+size from #4127/#4128/#4129), `accessibility-BG0xhMn7.js` 14,925 B (+373 B vs Run 157 `accessibility-B6rl3sn9.js` 14,552 B, flexy Iteration 226/227 + aria-disable StepStack), `purify.es-rgX_WSIa.js` 12,384 B, `is-svg-component-CZyqRTUQ.js` 11,611 B, `api-CzKoJIMB.js` 10,600 B — `total-byte-weight` score = 1 (no penalty).

## Interactive Sweep (25/25)

Landing load/scroll + keyboard nav with Home/End roving tabindex + shortcuts dialog + template select → wizard auto-advance to Review + reload persistence with Generate enabled + generate error path with verified recovery buttons (Back to Review + Try Again → Review recovery) + Ctrl+E editor toggle.

**25/25 assertions on first attempt** with a fresh setsid-detached `--strictPort` server after proactively freeing port 4173, no teardown race per Run 90/91/95/96/97/98/99/101/104/107/108/110/111/112/113/115/116/117/118/119/120/121/122/123/124/125/126/127/128/129/130/131/143/144/146/148/149/150/151/152/153/154/155/156/157 precedent.

## Quality Gates

All gates pass. 5 commits between Run 157 base `0471a629` and Run 158 base `6fd27971`: 3 app changes covered green by this sweep (`3a3766e6` flexy Iteration 226 #4128, `cb843796` aria-disable StepStack Continue #4127, `6fd27971` flexy Iteration 227 #4129), 1 deps (`a85004d8` minimatch 11.0.10 #4126), 1 docs-only (`74c8041a` Run 157 audit #4125).

Browser hunt/sweep/gates validated tree `6fd27971` (= `origin/main` at run start).

Playwright Chromium (ARM64, chromium-1255 full + headless shell) freshly
installed on runner (cache empty at run start).

Test count: **3,203** (1,538 web + 558 api + 1,107 shared) — web +22 vs
Run 157's 1,516, fully accounted by test additions in #4127
(`StepStack.test.tsx` aria-disable cases) and #4128/#4129
(`accessibility.test.ts` constants cases); api/shared unchanged.

Secrets scan: **362 files** on the final tree (Run 157 also scanned 362;
markdown audit docs are outside the scanner's extension set, and this run's
temporary Lighthouse JSON artifacts were removed before the final scan —
re-validated green on the final tree before PR).

Retention: 0 reports aged ≥31 days as of 2026-12-06 (25 reports remain,
Runs 133–157 dated 2026-11-19 through 2026-12-05; youngest 17 days old) —
no purge this run. Run 158 adds 1 report → 26 reports dated 2026-11-19
through 2026-12-06 (Runs 133–158); 0 aged ≥31 days.

No actionable Lighthouse optimization opportunities — only known bytes-only
flags (unused-javascript 48,866 B, unused-css-rules 11,391 B) with scores
already at/above threshold and savings>0 (time) audits = 0 on all three
passes (hunt + 2 warm), same no-action disposition as Run 106–157.

No app code changes required.

🧛‍♂️
