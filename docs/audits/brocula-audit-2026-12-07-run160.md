# BroCula Audit — Run 160 (2026-12-07)

**Branch:** `brocula/loop-2026-12-07-run160`
**Base:** `origin/main` at `9bfc465d` (validated tree `9bfc465d` = `origin/main` at run start, 8 commits past Run 159 base `4bd56c59`: `34472c53` flexy Iteration 228 data-* selectors #4135, `4b185750` Run 159 audit docs #4134, `11f9e544` janitor dead-code scan #4136 (2-line hook cleanup), `1ba658ba` BugFixer Cycle 61 docs #4133, `c048b93d` heading-anchor 24×24 touch target #4132, `56e425bd` dev-deps ×15 #4138, `a6773aed` docs(findings) janitor #4140, `9bfc465d` prod-deps ×3 #4139 — 3 app-touching commits covered green by this sweep, 2 dep bumps, 3 docs-only; branch then rebased onto latest `origin/main` before PR if moved)

## Summary

BroCula ULW Loop — LH **97 hunt / 97-98 warm — 100-100-100** ⭐

| Gate | Result |
| --- | --- |
| Console errors | **0** |
| Console warnings | **0** |
| Failed non-API requests | **0** |
| Interactive sweep | **25/25 assertions** |
| Lighthouse hunt | Perf 97 / A11y 100 / BP 100 / SEO 100 |
| Lighthouse warm1 | Perf 98 / A11y 100 / BP 100 / SEO 100 (TBT 150ms, within band) |
| Lighthouse warm2 | Perf 97 / A11y 100 / BP 100 / SEO 100 (TBT 190ms, within band) |
| Typecheck | ✅ |
| Lint (0 errors, 0 warnings) | ✅ |
| Build | ✅ |
| Build:api | ✅ |
| Prettier | ✅ |
| Secrets scan (362 files) | ✅ |
| npm audit (production) | ✅ 0 vulnerabilities |
| validate:wrangler | ✅ |
| validate:models (56 agent files) | ✅ |
| Tests | **3,209 pass** (1,544 web + 558 api + 1,107 shared) |

## Lighthouse Details

### Hunt pass
- Performance: 97
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- FCP/LCP: 0.6s
- TBT: 210ms
- CLS: 0.007
- Byte weight: 279 KiB
- Savings >0 (time) audits: 0
- Main-thread: 2.3s / JS execution: 0.6s
- Interactive: 2.8s / Speed Index: 1.2s
- Requests: 45
- `unused-javascript` bytes-only flag: 48,866 B total = `vendor-react-dom-CNuhVDjA.js` 25,801 B of 65,716 B (framework-inherent, same chunk as Run 106–159) + `schemas-fy1VVhR7.js` 23,065 B of 25,254 B — packages/shared Zod schema bundle statically imported by `security-*.js`, score-neutral with `total-byte-weight` already 1 — no code-level action per Run 106–159 bytes-only-flag precedent
- `unused-css-rules` bytes-only flag: 11,391 B `index-BwMi0u3Q.css` of 15,254 B transfer — main Tailwind stylesheet shared across landing + wizard routes; unused portion is off-screen wizard-step utilities, score-neutral — no code-level action (byte-identical CSS to Run 156–159)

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
- Performance: 97
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- FCP/LCP: 0.6s
- TBT: 190ms
- CLS: 0.007
- Byte weight: 279 KiB
- Savings >0 audits: 0

All three passes 97–98 perf / savings>0 (time) 0 = ARM64 runner CPU variance per Run 67/70/71/73/74/75/76/78/79/80/81/82/90/91/92/93/94/95/96/97/98/99/100/101/102/103/104/105/106/107/108/109/110/111/112/113/114/115/116/117/118/119/120/121/122/123/124/125/126/127/128/129/130/131/132/133/134/135/136/137/138/139/140/141/142/143/144/145/146/147/148/149/150/151/152/153/154/155/156/157/158/159 precedent (known TBT variance band 100–530ms; this run TBT 150–210ms), not a regression. No spike above 530ms, so no third confirmation pass required.

### Byte weight (279 KiB all passes) — fully accounted, score 1

Top transfer set (score-neutral, no regression): `vendor-react-dom-CNuhVDjA.js` 66,071 B (byte-identical to Run 159), JetBrains Mono woff2 31,369 B (`fonts.gstatic.com`, `display=optional` — timing-dependent load per non-render-blocking design in `apps/web/index.html`), `schemas-fy1VVhR7.js` 25,608 B (byte-identical to Run 159), `es-DNlCgMMb.js` 21,127 B (byte-identical to Run 159), `index-BwMi0u3Q.css` 15,601 B (byte-identical hash vs Run 156–159 — no app CSS change), `index-CK3PR20n.js` 15,447 B (+9 B vs Run 159 `index-CSlc1xT6.js` — #4135/#4136/#4132 code changes), `accessibility-DIQKA_Kh.js` 14,969 B (+44 B vs Run 159 `accessibility-BG0xhMn7.js` — #4135 constants + #4132 heading-anchor), `purify.es-ClL0jhe1.js` 12,563 B (+179 B vs Run 159 `purify.es-rgX_WSIa.js` — dompurify bump in #4139), `is-svg-component-CZyqRTUQ.js` 11,611 B, `api-DzOSb7fm.js` 10,620 B — `total-byte-weight` score = 1 (no penalty).

## Interactive Sweep (25/25)

Landing load/scroll + keyboard nav with Home/End roving tabindex + shortcuts dialog + template select → wizard auto-advance to Review + reload persistence with Generate enabled + generate error path with verified recovery buttons (Back to Review + Try Again → Review recovery) + Ctrl+E editor toggle.

**25/25 assertions on first attempt** with a fresh setsid-detached `--strictPort` server after proactively freeing port 4173, no teardown race per Run 90/91/95/96/97/98/99/101/104/107/108/110/111/112/113/115/116/117/118/119/120/121/122/123/124/125/126/127/128/129/130/131/143/144/146/148/149/150/151/152/153/154/155/156/157/158/159 precedent.

## Quality Gates

All gates pass. 8 commits between Run 159 base `4bd56c59` and Run 160 base `9bfc465d`:

- **App changes covered green by this sweep:** `34472c53` refactor(flexy) Iteration 228 data-autofocus/data-view-mode selectors #4135, `c048b93d` fix(a11y) heading-anchor 24×24 touch target #4132, `11f9e544` chore(janitor) 2-line hook cleanup #4136
- **Dep bumps:** `56e425bd` dev-deps ×15 #4138, `9bfc465d` prod-deps ×3 #4139
- **Docs-only:** `4b185750` Run 159 audit #4134, `1ba658ba` BugFixer Cycle 61 #4133, `a6773aed` docs(findings) janitor #4140

Browser hunt/sweep/gates validated tree `9bfc465d` (= `origin/main` at run start).

Playwright Chromium (ARM64, chromium-1255 full + headless shell) freshly
installed on runner (cache empty at run start).

Test count: **3,209** (1,544 web + 558 api + 1,107 shared) — web +6 vs
Run 159's 3,203 fully accounted by `c048b93d` HeadingAnchor.test.tsx touch-target
cases; api/shared unchanged.

Secrets scan: **362 files** on the final tree (Run 159 also scanned 362;
markdown audit docs are outside the scanner's extension set, and this run's
temporary Lighthouse JSON artifacts were removed before the final scan —
re-validated green on the final tree before PR).

Retention: 0 reports aged ≥31 days as of 2026-12-07 (27 reports remain,
Runs 133–159 dated 2026-11-19 through 2026-12-06; youngest 18 days old) —
no purge this run. Run 160 adds 1 report → 28 reports dated 2026-11-19
through 2026-12-07 (Runs 133–160); 0 aged ≥31 days.

No actionable Lighthouse optimization opportunities — only known bytes-only
flags (unused-javascript 48,866 B, unused-css-rules 11,391 B) with scores
already at/above threshold and savings>0 (time) audits = 0 on all three
passes (hunt + 2 warm), same no-action disposition as Run 106–159.

No app code changes required.

🧛‍♂️
