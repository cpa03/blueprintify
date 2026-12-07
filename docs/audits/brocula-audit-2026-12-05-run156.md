# BroCula Audit — Run 156 (2026-12-05)

**Branch:** `brocula/loop-2026-12-05-run156`
**Base:** `origin/main` at `42744996` (validated tree `ac29962b` = `origin/main` at run start, 3 commits past Run 155 base `359a9140`: `fa2d586a` Run 155 audit docs #4122 (docs-only), `93dfcaad` fix(web) dark-theme caret-color #4121 (app change covered green by this sweep), `ac29962b` fix(deps) clear 6-vuln full-audit drift #4116 (deps + docs); branch then rebased onto `42744996` docs(findings) #4123 before PR — docs-only, app code byte-identical — with prettier + secrets re-validated on the final tree)

## Summary

BroCula ULW Loop — LH **98 hunt / 98-80 warm (+99 recovery) — 100-100-100** ⭐

| Gate | Result |
| --- | --- |
| Console errors | **0** |
| Console warnings | **0** |
| Failed non-API requests | **0** |
| Interactive sweep | **25/25 assertions** |
| Lighthouse hunt | Perf 98 / A11y 100 / BP 100 / SEO 100 |
| Lighthouse warm1 | Perf 98 / A11y 100 / BP 100 / SEO 100 |
| Lighthouse warm2 | Perf 80 / A11y 100 / BP 100 / SEO 100 (TBT spike) |
| Lighthouse warm3 (recovery) | Perf 99 / A11y 100 / BP 100 / SEO 100 |
| Typecheck | ✅ |
| Lint (0 errors, 0 warnings) | ✅ |
| Build | ✅ |
| Build:api | ✅ |
| Prettier | ✅ |
| Secrets scan (363 files) | ✅ |
| npm audit (production) | ✅ 0 vulnerabilities |
| validate:wrangler | ✅ |
| validate:models (56 agent files) | ✅ |
| Tests | **3,181 pass** (1,516 web + 558 api + 1,107 shared) |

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
- Main-thread: 2.0s / JS execution: 0.5s
- Network requests: 45
- Interactive: 2.7s / Speed Index: 1.3s
- `unused-javascript` bytes-only flag: 48,866 B total = `vendor-react-dom-CNuhVDjA.js` 25,801 B of 65,716 B (framework-inherent, same chunk as Run 106–155) + `schemas-fy1VVhR7.js` 23,065 B of 25,254 B — packages/shared Zod schema bundle statically imported by `security-*.js`, score-neutral with `total-byte-weight` already 1 — no code-level action per Run 106–155 bytes-only-flag precedent
- `unused-css-rules` bytes-only flag: 11,391 B `index-BwMi0u3Q.css` of 15,254 B transfer — main Tailwind stylesheet shared across landing + wizard routes; unused portion is off-screen wizard-step utilities, score-neutral — no code-level action (bytes +34 B unused / +41 B total vs Run 155's `index-41iPwdE2.css` 11,357 of 15,213, fully accounted by #4121 caret-color CSS)

### Warm pass 1
- Performance: 98
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- FCP/LCP: 0.6s
- TBT: 170ms
- CLS: 0.007
- Byte weight: 279 KiB
- Savings >0 audits: 0
- Main-thread: 2.1s
- Network requests: 45

### Warm pass 2
- Performance: 80
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- FCP/LCP: 0.7s
- TBT: 830ms
- CLS: 0.007
- Byte weight: 279 KiB
- Savings >0 audits: 0
- Main-thread: 4.2s
- Network requests: 45

### Warm pass 3 (recovery confirmation)
- Performance: 99
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- FCP/LCP: 0.6s
- TBT: 140ms
- CLS: 0.007
- Byte weight: 279 KiB
- Savings >0 audits: 0
- Network requests: 45

Warm2 TBT 830ms / perf 80 exceeded the known TBT variance band (100–530ms) once; a third confirmation pass recovered to 99 with TBT 140ms and identical FCP/LCP/CLS/byte weight (279 KiB) and savings>0 = 0. Same no-regression diagnosis as Run 133's warm1 87 / TBT 530ms in-session recovery — transient ARM64 runner CPU contention (parallel test/build load on the shared runner during warm2), not a code regression. Hunt + warm1 + warm3 all 98–99 with savings>0 = 0.

All non-spike passes 98–99 perf / savings>0 (time) 0 = ARM64 runner CPU variance per Run 67/70/71/73/74/75/76/78/79/80/81/82/90/91/92/93/94/95/96/97/98/99/100/101/102/103/104/105/106/107/108/109/110/111/112/113/114/115/116/117/118/119/120/121/122/123/124/125/126/127/128/129/130/131/132/133/134/135/136/137/138/139/140/141/142/143/144/145/146/147/148/149/150/151/152/153/154/155 precedent (known TBT variance band 100–530ms; this run non-spike TBT 140–170ms, spike 830ms recovered on confirmation), not a regression.

### Byte weight (279 KiB all passes) — fully accounted, score 1

Top transfer set (score-neutral, no regression): `vendor-react-dom-CNuhVDjA.js` 66,071 B, JetBrains Mono woff2 31,369 B (`fonts.gstatic.com`, `display=optional` — timing-dependent load per non-render-blocking design in `apps/web/index.html`), `schemas-fy1VVhR7.js` 25,608 B, `es-DNlCgMMb.js` 21,127 B, `index-BwMi0u3Q.css` 15,601 B (new hash vs Run 155 `index-41iPwdE2.css` 15,560 B, +41 B from #4121 caret-color), `index-cIVM-256.js` 15,434 B (new hash vs Run 155 `index-BsSmf-Gx.js` 15,434 B, byte-identical — hash-only change from #4121), `accessibility-B6rl3sn9.js` 14,552 B, `purify.es-rgX_WSIa.js` 12,384 B, `is-svg-component-CZyqRTUQ.js` 11,611 B, `api-CzKoJIMB.js` 10,600 B — `total-byte-weight` score = 1 (no penalty).

## Interactive Sweep (25/25)

Landing load/scroll + keyboard nav with Home/End roving tabindex + shortcuts dialog + template select → wizard auto-advance to Review + reload persistence with Generate enabled + generate error path with verified recovery buttons (Back to Review + Try Again → Review recovery) + Ctrl+E editor toggle.

**25/25 assertions on first attempt** with a fresh setsid-detached `--strictPort` server after proactively freeing port 4173, no teardown race per Run 90/91/95/96/97/98/99/101/104/107/108/110/111/112/113/115/116/117/118/119/120/121/122/123/124/125/126/127/128/129/130/131/143/144/146/148/149/150/151/152/153/154/155 precedent.

## Quality Gates

All gates pass. 3 commits between Run 155 base `359a9140` and
Run 156 base `ac29962b`: 1 docs-only (`fa2d586a` Run 155 audit #4122) +
1 deps (`ac29962b` #4116) + 1 app change covered green by this sweep
(`93dfcaad` dark-theme caret-color #4121).

Browser hunt/sweep/gates validated tree `ac29962b` (= `origin/main` at run start).
Branch then rebased onto `origin/main` at `42744996` (#4123 docs(findings) issue-manager
cycle — docs-only, app code byte-identical) before PR; prettier + secrets re-validated
on the final tree.

Playwright Chromium (ARM64, chromium-1255 full + headless shell) freshly
installed on runner (cache empty at run start).

Test count: **3,181** (1,516 web + 558 api + 1,107 shared) — web +1 vs
Run 155's 1,515, fully accounted by #4121 `index.css.caret.test.ts`
(+1 `it()` case for dark-theme caret-color). Total 3,180 → 3,181.

Secrets scan: **363 files** on the final tree (362 on validated tree `ac29962b`,
+1 scannable `.json` from #4123 `docs/findings/2026-12-05-label-normalization-plan.json`;
the sibling `.md` findings file is outside the scanner's extension set) —
re-validated green on the final tree before PR.

Retention: 0 reports aged ≥31 days as of 2026-12-05 (23 reports remain,
Runs 133–155 dated 2026-11-19 through 2026-12-04; youngest 16 days old) —
no purge this run. Run 156 adds 1 report → 24 reports dated 2026-11-19
through 2026-12-05 (Runs 133–156); 0 aged ≥31 days.

No actionable Lighthouse optimization opportunities — only known bytes-only
flags (unused-javascript 48,866 B, unused-css-rules 11,391 B) with scores
already at/above threshold and savings>0 (time) audits = 0 on all four
passes (hunt + 3 warm), same no-action disposition as Run 106–155.

No app code changes required.

🧛‍♂️
