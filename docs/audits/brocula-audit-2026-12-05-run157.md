# BroCula Audit — Run 157 (2026-12-05)

**Branch:** `brocula/loop-2026-12-05-run157`
**Base:** `origin/main` at `0471a629` (validated tree `0471a629` = `origin/main` at run start, 1 commit past Run 156 base `42744996`: `0471a629` Run 156 audit docs #4124 (docs-only); branch then rebased onto latest `origin/main` before PR if moved — docs-only PR, app code byte-identical)

## Summary

BroCula ULW Loop — LH **99 hunt / 92-98 warm — 100-100-100** ⭐

| Gate | Result |
| --- | --- |
| Console errors | **0** |
| Console warnings | **0** |
| Failed non-API requests | **0** |
| Interactive sweep | **25/25 assertions** |
| Lighthouse hunt | Perf 99 / A11y 100 / BP 100 / SEO 100 |
| Lighthouse warm1 | Perf 92 / A11y 100 / BP 100 / SEO 100 (TBT 350ms, within band) |
| Lighthouse warm2 | Perf 98 / A11y 100 / BP 100 / SEO 100 |
| Typecheck | ✅ |
| Lint (0 errors, 0 warnings) | ✅ |
| Build | ✅ |
| Build:api | ✅ |
| Prettier | ✅ |
| Secrets scan (362 files) | ✅ |
| npm audit (production) | ✅ 0 vulnerabilities |
| validate:wrangler | ✅ |
| validate:models (56 agent files) | ✅ |
| Tests | **3,181 pass** (1,516 web + 558 api + 1,107 shared) |

## Lighthouse Details

### Hunt pass
- Performance: 99
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- FCP/LCP: 0.6s
- TBT: 140ms
- CLS: 0.007
- Byte weight: 279 KiB
- Savings >0 (time) audits: 0
- Main-thread: 1.9s / JS execution: 0.5s
- Interactive: 2.7s / Speed Index: 1.3s
- `unused-javascript` bytes-only flag: 48,866 B total = `vendor-react-dom-CNuhVDjA.js` 25,801 B of 65,716 B (framework-inherent, same chunk as Run 106–156) + `schemas-fy1VVhR7.js` 23,065 B of 25,254 B — packages/shared Zod schema bundle statically imported by `security-*.js`, score-neutral with `total-byte-weight` already 1 — no code-level action per Run 106–156 bytes-only-flag precedent
- `unused-css-rules` bytes-only flag: 11,391 B `index-BwMi0u3Q.css` of 15,254 B transfer — main Tailwind stylesheet shared across landing + wizard routes; unused portion is off-screen wizard-step utilities, score-neutral — no code-level action (byte-identical to Run 156)

### Warm pass 1
- Performance: 92
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- FCP/LCP: 0.6s
- TBT: 350ms
- CLS: 0.007
- Byte weight: 279 KiB
- Savings >0 audits: 0

### Warm pass 2
- Performance: 98
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- FCP/LCP: 0.6s
- TBT: 170ms
- CLS: 0.007
- Byte weight: 279 KiB
- Savings >0 audits: 0

Warm1 TBT 350ms / perf 92 stayed within the known TBT variance band (100–530ms); warm2 recovered to 98 with TBT 170ms and identical FCP/LCP/CLS/byte weight (279 KiB) and savings>0 = 0. No spike above 530ms this run, so no third confirmation pass required. Same no-regression diagnosis as Run 133's warm1 87 / TBT 530ms in-session recovery — transient ARM64 runner CPU contention, not a code regression. Hunt 99 + warm2 98 with savings>0 = 0.

All passes 92–99 perf / savings>0 (time) 0 = ARM64 runner CPU variance per Run 67/70/71/73/74/75/76/78/79/80/81/82/90/91/92/93/94/95/96/97/98/99/100/101/102/103/104/105/106/107/108/109/110/111/112/113/114/115/116/117/118/119/120/121/122/123/124/125/126/127/128/129/130/131/132/133/134/135/136/137/138/139/140/141/142/143/144/145/146/147/148/149/150/151/152/153/154/155/156 precedent (known TBT variance band 100–530ms; this run TBT 140–350ms), not a regression.

### Byte weight (279 KiB all passes) — fully accounted, score 1

Top transfer set (score-neutral, no regression): `vendor-react-dom-CNuhVDjA.js` 65,716 B, JetBrains Mono woff2 31,369 B (`fonts.gstatic.com`, `display=optional` — timing-dependent load per non-render-blocking design in `apps/web/index.html`), `schemas-fy1VVhR7.js` 25,254 B, `es-DNlCgMMb.js` 21,127 B, `index-BwMi0u3Q.css` 15,601 B (byte-identical hash vs Run 156 — no app CSS change), `index-cIVM-256.js` 15,434 B (byte-identical to Run 156 — docs-only base), `accessibility-B6rl3sn9.js` 14,552 B, `purify.es-rgX_WSIa.js` 12,384 B, `is-svg-component-CZyqRTUQ.js` 11,611 B, `api-CzKoJIMB.js` 10,600 B — `total-byte-weight` score = 1 (no penalty).

## Interactive Sweep (25/25)

Landing load/scroll + keyboard nav with Home/End roving tabindex + shortcuts dialog + template select → wizard auto-advance to Review + reload persistence with Generate enabled + generate error path with verified recovery buttons (Back to Review + Try Again → Review recovery) + Ctrl+E editor toggle.

**25/25 assertions on first attempt** with a fresh setsid-detached `--strictPort` server after proactively freeing port 4173, no teardown race per Run 90/91/95/96/97/98/99/101/104/107/108/110/111/112/113/115/116/117/118/119/120/121/122/123/124/125/126/127/128/129/130/131/143/144/146/148/149/150/151/152/153/154/155/156 precedent.

## Quality Gates

All gates pass. 1 commit between Run 156 base `42744996` and Run 157 base `0471a629`: docs-only (`0471a629` Run 156 audit #4124).

Browser hunt/sweep/gates validated tree `0471a629` (= `origin/main` at run start).

Playwright Chromium (ARM64, chromium-1255 full + headless shell) freshly
installed on runner (cache empty at run start).

Test count: **3,181** (1,516 web + 558 api + 1,107 shared) — unchanged vs
Run 156, no test-affecting commits between bases.

Secrets scan: **362 files** on the final tree (Run 156 scanned 363; −1 from
removing temp warm-pass Lighthouse JSON artifacts this run, net −1 after
accounting for this run's docs additions — re-validated green on the final
tree before PR).

Retention: 0 reports aged ≥31 days as of 2026-12-05 (24 reports remain,
Runs 133–156 dated 2026-11-19 through 2026-12-05; youngest 16 days old) —
no purge this run. Run 157 adds 1 report → 25 reports dated 2026-11-19
through 2026-12-05 (Runs 133–157); 0 aged ≥31 days.

No actionable Lighthouse optimization opportunities — only known bytes-only
flags (unused-javascript 48,866 B, unused-css-rules 11,391 B) with scores
already at/above threshold and savings>0 (time) audits = 0 on all three
passes (hunt + 2 warm), same no-action disposition as Run 106–156.

No app code changes required.

🧛‍♂️
