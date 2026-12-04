# BroCula Audit — Run 154 (2026-12-04)

**Branch:** `brocula/loop-2026-12-04-run154`
**Base:** `origin/main` at `8a8b0ec0` (1 commit past Run 153 base `82dbb8ce` — docs-only: `8a8b0ec0` docs(audits) BroCula Run 153 #4118 — app code byte-identical to Run 153)

## Summary

BroCula ULW Loop — LH **99 hunt / 98-99 warm — 100-100-100** ⭐

| Gate | Result |
| --- | --- |
| Console errors | **0** |
| Console warnings | **0** |
| Failed non-API requests | **0** |
| Interactive sweep | **25/25 assertions** |
| Lighthouse hunt | Perf 99 / A11y 100 / BP 100 / SEO 100 |
| Lighthouse warm1 | Perf 99 / A11y 100 / BP 100 / SEO 100 |
| Lighthouse warm2 | Perf 98 / A11y 100 / BP 100 / SEO 100 |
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
- Performance: 99
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- FCP/LCP: 0.6s
- TBT: 130ms
- CLS: 0.007
- Byte weight: 279 KiB
- Savings >0 (time) audits: 0
- Main-thread: 1.8s / JS execution: 0.5s
- Network requests: 45
- `unused-javascript` bytes-only flag: 48,866 B total = `vendor-react-dom-CNuhVDjA.js` 25,801 B of 65,716 B (framework-inherent, same chunk as Run 106–153) + `schemas-fy1VVhR7.js` 23,065 B of 25,254 B — packages/shared Zod schema bundle statically imported by `security-*.js`, score-neutral with `total-byte-weight` already 1 — no code-level action per Run 106–153 bytes-only-flag precedent
- `unused-css-rules` bytes-only flag: 11,342 B `index-Bbzi2R2B.css` of 15,192 B transfer — main Tailwind stylesheet shared across landing + wizard routes; unused portion is off-screen wizard-step utilities, score-neutral — no code-level action (byte-identical to Run 151–153)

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
- Main-thread: 1.8s
- Network requests: 45

### Warm pass 2
- Performance: 98
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- FCP/LCP: 0.6s
- TBT: 150ms
- CLS: 0.007
- Byte weight: 279 KiB
- Savings >0 audits: 0
- Main-thread: 1.8s
- Network requests: 45

All three passes 98–99 perf / savings>0 (time) 0 = ARM64 runner CPU variance per Run 67/70/71/73/74/75/76/78/79/80/81/82/90/91/92/93/94/95/96/97/98/99/100/101/102/103/104/105/106/107/108/109/110/111/112/113/114/115/116/117/118/119/120/121/122/123/124/125/126/127/128/129/130/131/132/133/134/135/136/137/138/139/140/141/142/143/144/145/146/147/148/149/150/151/152/153 precedent (known TBT variance band 100–530ms; this run TBT 130–150ms), not a regression.

### Byte weight (279 KiB all three passes) — fully accounted, score 1

Byte-identical transfer set to Run 153: `vendor-react-dom-CNuhVDjA.js` 66,071 B, JetBrains Mono woff2 31,369 B (`fonts.gstatic.com`, `display=optional` — timing-dependent load per non-render-blocking design in `apps/web/index.html`), `schemas-fy1VVhR7.js` 25,608 B, `es-DNlCgMMb.js` 21,127 B, `index-Bbzi2R2B.css` 15,539 B, `index-CZs0iTFJ.js` 15,434 B, `accessibility-B6rl3sn9.js` 14,552 B, `purify.es-rgX_WSIa.js` 12,384 B, `is-svg-component-CZyqRTUQ.js` 11,611 B, `api-CzKoJIMB.js` 10,600 B — `total-byte-weight` score = 1 (no penalty), no regression vs Run 153.

## Interactive Sweep (25/25)

Landing load/scroll + keyboard nav with Home/End roving tabindex + shortcuts dialog + template select → wizard auto-advance to Review + reload persistence with Generate enabled + generate error path with verified recovery buttons (Back to Review + Try Again → Review recovery) + Ctrl+E editor toggle.

**25/25 assertions on first attempt** with a fresh detached `--strictPort` server after proactively freeing port 4173, no teardown race per Run 90/91/95/96/97/98/99/101/104/107/108/110/111/112/113/115/116/117/118/119/120/121/122/123/124/125/126/127/128/129/130/131/143/146/148/149/150/151/152/153 precedent.

## Quality Gates

All gates pass. 1 commit between Run 153 validated base `82dbb8ce` and
Run 154 base `8a8b0ec0`: docs-only (`8a8b0ec0` Run 153 audit #4118) —
app code byte-identical to Run 153.

Browser hunt/sweep/gates validated tree `8a8b0ec0` (= `origin/main` at run start).

Playwright Chromium (ARM64, chromium-1255 full + headless shell) freshly
installed on runner (cache empty at run start).

Test count: **3,178** (1,513 web + 558 api + 1,107 shared) — unchanged vs
Run 153, no test-affecting commits between bases.

Secrets scan: **363 files** (unchanged by this report — `.md` files are outside
the scanner's extension set; Run 153 also recorded 363), re-validated on the
final tree before PR.

Retention: 0 reports aged ≥31 days as of 2026-12-04 (21 reports remain,
Runs 133–153 dated 2026-11-19 through 2026-12-03) — no purge this run.

No actionable Lighthouse optimization opportunities — only known bytes-only
flags (unused-javascript 48,866 B, unused-css-rules 11,342 B) with scores
already at/above threshold and savings>0 (time) audits = 0 on all three
passes, same no-action disposition as Run 106–153.

No app code changes required.

🧛‍♂️
