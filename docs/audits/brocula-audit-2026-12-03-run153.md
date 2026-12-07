# BroCula Audit — Run 153 (2026-12-03)

**Branch:** `brocula/loop-2026-12-03-run153`
**Base:** `origin/main` at `82dbb8ce` (3 commits past Run 152 audit base `449e6c86` — all docs-only: `43d9d78d` docs(audits) BroCula Run 152 #4114, `4dfcd4d5` docs(bugfixer) fatal-gate cycle 56 #4108, `82dbb8ce` docs(bugfixer) fatal-gate cycle 57 #4115 — app code byte-identical to Run 152)

## Summary

BroCula ULW Loop — LH **97 hunt / 94-97 warm — 100-100-100** ⭐

| Gate | Result |
| --- | --- |
| Console errors | **0** |
| Console warnings | **0** |
| Failed non-API requests | **0** |
| Interactive sweep | **25/25 assertions** |
| Lighthouse hunt | Perf 97 / A11y 100 / BP 100 / SEO 100 |
| Lighthouse warm1 | Perf 94 / A11y 100 / BP 100 / SEO 100 |
| Lighthouse warm2 | Perf 97 / A11y 100 / BP 100 / SEO 100 |
| Typecheck | ✅ |
| Lint (0 errors, 0 warnings) | ✅ |
| Build | ✅ |
| Build:api | ✅ |
| Prettier | ✅ |
| Secrets scan (363 files) | ✅ |
| npm audit (production) | ✅ 0 vulnerabilities |
| validate:wrangler | ✅ |
| validate:models (56 agent files) | ✅ |
| Tests | **3,178 pass** (1,513 web + 558 api + 1,107 shared) |

## Lighthouse Details

### Hunt pass
- Performance: 97
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- FCP/LCP: 0.6s
- TBT: 200ms
- CLS: 0.007
- Byte weight: 279 KiB
- Savings >0 (time) audits: 0
- Main-thread: 2.2s / JS execution: 0.5s
- Network requests: 45
- `unused-javascript` bytes-only flag: 48,866 B total = `vendor-react-dom-CNuhVDjA.js` 25,801 B of 65,716 B (framework-inherent, same chunk as Run 106–152) + `schemas-fy1VVhR7.js` 23,065 B of 25,254 B — packages/shared Zod schema bundle statically imported by `security-*.js`, score-neutral with `total-byte-weight` already 1 — no code-level action per Run 106–152 bytes-only-flag precedent
- `unused-css-rules` bytes-only flag: 11,342 B `index-Bbzi2R2B.css` of 15,192 B transfer — main Tailwind stylesheet shared across landing + wizard routes; unused portion is off-screen wizard-step utilities, score-neutral — no code-level action (byte-identical to Run 151–152)

### Warm pass 1
- Performance: 94
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- FCP/LCP: 0.7s
- TBT: 280ms
- CLS: 0.007
- Byte weight: 278 KiB
- Savings >0 audits: 0
- Main-thread: 2.8s

### Warm pass 2
- Performance: 97
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- FCP/LCP: 0.7s
- TBT: 200ms
- CLS: 0.007
- Byte weight: 279 KiB
- Savings >0 audits: 0
- Main-thread: 2.4s

All three passes 94–97 perf / savings>0 (time) 0 = ARM64 runner CPU variance per Run 67/70/71/73/74/75/76/78/79/80/81/82/90/91/92/93/94/95/96/97/98/99/100/101/102/103/104/105/106/107/108/109/110/111/112/113/114/115/116/117/118/119/120/121/122/123/124/125/126/127/128/129/130/131/132/133/134/135/136/137/138/139/140/141/142/143/144/145/146/147/148/149/150/151/152 precedent (known TBT variance band 100–530ms; this run TBT 200–280ms), not a regression.

### Byte weight (279 KiB hunt / 278–279 KiB warm) — fully accounted, score 1

Byte-identical transfer set to Run 152: `vendor-react-dom-CNuhVDjA.js` 66,071 B, JetBrains Mono woff2 31,369 B (`fonts.gstatic.com`, `display=optional` — timing-dependent load per non-render-blocking design in `apps/web/index.html`; warm1 278 KiB vs hunt/warm2 279 KiB = font-timing variance), `schemas-fy1VVhR7.js` 25,608 B, `es-DNlCgMMb.js` 21,127 B, `index-Bbzi2R2B.css` 15,539 B, `index-CZs0iTFJ.js` 15,434 B, `accessibility-B6rl3sn9.js` 14,552 B, `purify.es-rgX_WSIa.js` 12,384 B, `is-svg-component-CZyqRTUQ.js` 11,611 B, `api-CzKoJIMB.js` 10,600 B — `total-byte-weight` score = 1 (no penalty), no regression vs Run 152.

## Interactive Sweep (25/25)

Landing load/scroll + keyboard nav with Home/End roving tabindex + shortcuts dialog + template select → wizard auto-advance to Review + reload persistence with Generate enabled + generate error path with verified recovery buttons (Back to Review + Try Again → Review recovery) + Ctrl+E editor toggle.

**25/25 assertions on first attempt** with a fresh detached `--strictPort` server after proactively freeing port 4173, no teardown race per Run 90/91/95/96/97/98/99/101/104/107/108/110/111/112/113/115/116/117/118/119/120/121/122/123/124/125/126/127/128/129/130/131/143/146/148/149/150/151/152 precedent.

## Quality Gates

All gates pass. 3 commits between Run 152 validated base `449e6c86` and
Run 153 base `82dbb8ce`: all docs-only (`43d9d78d` Run 152 audit #4114,
`4dfcd4d5` bugfixer cycle 56 #4108, `82dbb8ce` bugfixer cycle 57 #4115) —
app code byte-identical to Run 152.

Browser hunt/sweep/gates validated tree `82dbb8ce` (= `origin/main` at run start).

Playwright Chromium (ARM64, chromium-1255 full + headless shell) freshly
installed on runner (cache empty at run start).

Test count: **3,178** (1,513 web + 558 api + 1,107 shared) — unchanged vs
Run 152, no test-affecting commits between bases.

Secrets scan: **363 files** (unchanged by this report — `.md` files are outside
the scanner's extension set; Run 152 also recorded 363), re-validated on the
final tree before PR.

Retention: 0 reports aged ≥31 days as of 2026-12-03 (20 reports remain,
Runs 133–152 dated 2026-11-19 through 2026-11-30) — no purge this run.

No actionable Lighthouse optimization opportunities — only known bytes-only
flags (unused-javascript 48,866 B, unused-css-rules 11,342 B) with scores
already at/above threshold and savings>0 (time) audits = 0 on all three
passes, same no-action disposition as Run 106–152.

No app code changes required.

🧛‍♂️
