# BroCula Audit — Run 166 (2026-12-14)

**Branch:** `brocula/loop-2026-12-14-run166`
**Base:** `origin/main` at `c3e90768` (browser hunt/sweep/gates validated tree `c3e90768` = `origin/main` at run start, 3 commits past Run 165 PR base `67446803`: `9f071148` fix(a11y) describe shortcuts search input WCAG 1.3.1 #4166 [app], `dfd616e9` Run 165 audit docs #4170 [docs-only], `c3e90768` BugFixer Cycle 70 docs #4169 [docs-only] — 1 app-touching + 2 docs-only; `origin/main` re-fetched before PR and still at `c3e90768`, branch in sync)

## Summary

BroCula ULW Loop — LH **100 hunt / 100-93-99 warm — 100-100-100** ⭐

| Gate | Result |
| --- | --- |
| Console errors | **0** |
| Console warnings | **0** |
| Failed non-API requests | **0** |
| Interactive sweep | **25/25 assertions** |
| Lighthouse hunt | Perf 100 / A11y 100 / BP 100 / SEO 100 |
| Lighthouse warm1 | Perf 100 / A11y 100 / BP 100 / SEO 100 |
| Lighthouse warm2 | Perf 93 / A11y 100 / BP 100 / SEO 100 (LCP 3.2s spike) |
| Lighthouse warm3 (recovery) | Perf 99 / A11y 100 / BP 100 / SEO 100 |
| Typecheck | ✅ |
| Lint (0 errors, 0 warnings) | ✅ |
| Build | ✅ |
| Build:api | ✅ |
| Prettier | ✅ |
| Secrets scan (362 files) | ✅ |
| npm audit (production) | ✅ 0 vulnerabilities |
| validate:wrangler | ✅ |
| validate:models (56 agent files) | ✅ |
| Tests | **3,231 pass** (1,549 web + 558 api + 1,124 shared) |

## Lighthouse Details

### Hunt pass
- Performance: 100
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- FCP/LCP: 0.6s
- TBT: 60ms
- CLS: 0.007
- Byte weight: 279 KiB
- Savings >0 (time) audits: 0
- Main-thread: 1.1s / JS execution: 0.3s
- Interactive: 2.6s / Speed Index: 1.0s
- Requests: 44
- `unused-javascript` bytes-only flag: 48,866 B total = `vendor-react-dom-CNuhVDjA.js` 25,801 B of 65,716 B (framework-inherent, same chunk as Run 106–165) + `schemas-fy1VVhR7.js` 23,065 B of 25,254 B — packages/shared Zod schema bundle statically imported by `security-*.js`, score-neutral with `total-byte-weight` already 1 — no code-level action per Run 106–165 bytes-only-flag precedent
- `unused-css-rules` bytes-only flag: 11,409 B `index-xrT-tai4.css` of 15,275 B transfer — main Tailwind stylesheet shared across landing + wizard routes; unused portion is off-screen wizard-step utilities, score-neutral — no code-level action (byte-identical to Run 164–165)

### Warm pass 1
- Performance: 100
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- FCP/LCP: 0.6s
- TBT: 10ms
- CLS: 0.007
- Byte weight: 279 KiB
- Savings >0 audits: 0

### Warm pass 2
- Performance: 93
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- FCP: 0.6s / LCP: 3.2s (spike)
- TBT: 60ms
- CLS: 0.007
- Byte weight: 279 KiB
- Savings >0 audits: 1 (unused JavaScript, 48 KiB — bytes-level flag surfacing with the LCP spike)

### Warm pass 3 (confirmation / recovery)
- Performance: 99
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- FCP/LCP: 0.6s
- TBT: 140ms
- CLS: 0.007
- Byte weight: 279 KiB
- Savings >0 audits: 0
- `unused-javascript` 48,866 B / `unused-css-rules` 11,409 B bytes-only flags unchanged

Warm2 LCP 3.2s spike (after clean hunt 100 + warm1 100 with LCP 0.6s) recovered on warm3 to 99 with identical FCP/CLS/byte weight and savings>0 0 = transient ARM64 runner LCP-simulation variance same class as Run 133 warm1 87/TBT 530ms and Run 156 warm2 80/TBT 830ms in-session recoveries, and matching Run 161's warm1+warm2 LCP 3.2s → warm3 full-recovery precedent (Run 156/161 confirmation-pass), not a regression. Hunt itself 100 with LCP 0.6s; non-spike passes 99–100 perf / savings>0 0 = ARM64 runner CPU variance per Run 67/70/71/73/74/75/76/78/79/80/81/82/90/91/92/93/94/95/96/97/98/99/100/101/102/103/104/105/106/107/108/109/110/111/112/113/114/115/116/117/118/119/120/121/122/123/124/125/126/127/128/129/130/131/132/133/134/135/136/137/138/139/140/141/142/143/144/145/146/147/148/149/150/151/152/153/154/155/156/157/158/159/160/161/162/163/164/165 precedent (known TBT variance band 10–530ms; this run non-spike TBT 10–140ms, spike pass TBT 60ms with LCP-only anomaly), not a regression.

### Byte weight (279/279/279/279 KiB all passes) — fully accounted, score 1

Top transfer set (score-neutral): `vendor-react-dom-CNuhVDjA.js` 66,071 B (byte-identical to Run 163–165), JetBrains Mono woff2 31,369 B (`fonts.gstatic.com`, `display=optional` — timing-dependent load per non-render-blocking design in `apps/web/index.html`), `schemas-fy1VVhR7.js` 25,608 B (byte-identical to Run 163–165), `es-DNlCgMMb.js` 21,127 B (byte-identical to Run 163–165), `index-xrT-tai4.css` 15,622 B (byte-identical to Run 164–165), `useReducedMotion-DXnDEZbK.js` 15,573 B (byte-identical to Run 164–165), `index-By8eOfVh.js` 15,410 B (new hash vs Run 165 `index-9u8g8VOB.js` 15,409 B, +1 B from #4166 a11y live-region text), `purify.es-ClL0jhe1.js` 12,563 B (byte-identical to Run 164–165), `is-svg-component-CZyqRTUQ.js` 11,611 B, `api-C0lDJ-8q.js` 10,688 B — `total-byte-weight` score = 1 (no penalty). Requests 44 vs Run 165's 44 (unchanged).

## Interactive Sweep (25/25)

Landing load/scroll + keyboard nav with Home/End roving tabindex + shortcuts dialog + template select → wizard auto-advance to Review + reload persistence with Generate enabled + generate error path with verified recovery buttons (Back to Review + Try Again → Review recovery) + Ctrl+E editor toggle.

**25/25 assertions on first attempt** with a detached `--strictPort` server on port 4173, no teardown race per Run 90/91/95/96/97/98/99/101/104/107/108/110/111/112/113/115/116/117/118/119/120/121/122/123/124/125/126/127/128/129/130/131/143/144/146/148/149/150/151/152/153/154/155/156/157/158/159/160/161/162/163/164/165 precedent.

## Quality Gates

All gates pass. 3 commits between Run 165 PR base `67446803` and validated tree `c3e90768` (= `origin/main` at run start):

- **App changes (1, covered green by this sweep):** `9f071148` fix(a11y) describe shortcuts search input with live result-count tip (WCAG 1.3.1) #4166
- **Docs-only (2):** `dfd616e9` Run 165 audit #4170, `c3e90768` BugFixer Cycle 70 #4169

Browser hunt/sweep/gates validated tree `c3e90768` (= `origin/main` at run start). `origin/main` re-fetched before PR and still at `c3e90768` (no mid-run commits); branch in sync, no rebase required.

Playwright Chromium (ARM64, chromium-1255 full + headless shell) freshly
installed on runner (cache empty at run start).

Test count: **3,231** (1,549 web + 558 api + 1,124 shared) — +1 vs Run 165's
3,230, fully accounted: `9f071148` #4166 a11y live-region tip (+1 web);
api/shared unchanged.

Secrets scan: **362 files** on the final tree before PR (temporary Lighthouse
JSON artifacts `lighthouse-report.json` / `lighthouse-report-warm.json` removed
after warm passes; markdown audit docs remain outside the scanner's extension
set); re-validated green on the final tree.

Retention: 0 reports aged ≥31 days as of 2026-12-14 (33 reports remain,
Runs 133–165 dated 2026-11-19 through 2026-12-13; youngest 25 days old) —
no purge this run. Run 166 adds 1 report → 34 reports dated 2026-11-19
through 2026-12-14 (Runs 133–166); 0 aged ≥31 days.

No actionable Lighthouse optimization opportunities — only known bytes-only
flags (unused-javascript 48,866 B, unused-css-rules 11,409 B) with scores
already at/above threshold; savings>0 (time) audits = 0 on hunt/warm1/warm3
(warm2's single savings>0 entry co-occurred with the recovered LCP spike);
same no-action disposition as Run 106–165.

No app code changes required.

🧛‍♂️
