# BroCula Audit — Run 162 (2026-12-08)

**Branch:** `brocula/loop-2026-12-08-run162`
**Base:** `origin/main` at `0b6529f4` (validated tree `0b6529f4` = `origin/main` at run start, 3 commits past Run 161 base `13cdf03b`: `a6fbfbe0` BugFixer Cycle 63 docs #4145, `e71b8305` Run 161 audit docs #4144, `0b6529f4` repokeeper Cycle 60 docs #4141 — all docs-only, app code byte-identical to Run 161; branch then rebased onto latest `origin/main` before PR if moved)

## Summary

BroCula ULW Loop — LH **99 hunt / 97-98 warm — 100-100-100** ⭐

| Gate | Result |
| --- | --- |
| Console errors | **0** |
| Console warnings | **0** |
| Failed non-API requests | **0** |
| Interactive sweep | **25/25 assertions** |
| Lighthouse hunt | Perf 99 / A11y 100 / BP 100 / SEO 100 |
| Lighthouse warm1 | Perf 98 / A11y 100 / BP 100 / SEO 100 |
| Lighthouse warm2 | Perf 97 / A11y 100 / BP 100 / SEO 100 |
| Typecheck | ✅ |
| Lint (0 errors, 0 warnings) | ✅ |
| Build | ✅ |
| Build:api | ✅ |
| Prettier | ✅ |
| Secrets scan (364 files) | ✅ |
| npm audit (production) | ✅ 0 vulnerabilities |
| validate:wrangler | ✅ |
| validate:models (56 agent files) | ✅ |
| Tests | **3,209 pass** (1,544 web + 558 api + 1,107 shared) |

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
- Requests: 45
- `unused-javascript` bytes-only flag: 48,866 B total = `vendor-react-dom-CNuhVDjA.js` 25,801 B of 65,716 B (framework-inherent, same chunk as Run 106–161) + `schemas-fy1VVhR7.js` 23,065 B of 25,254 B — packages/shared Zod schema bundle statically imported by `security-*.js`, score-neutral with `total-byte-weight` already 1 — no code-level action per Run 106–161 bytes-only-flag precedent
- `unused-css-rules` bytes-only flag: 11,391 B `index-BwMi0u3Q.css` of 15,254 B transfer — main Tailwind stylesheet shared across landing + wizard routes; unused portion is off-screen wizard-step utilities, score-neutral — no code-level action (byte-identical CSS to Run 156–161)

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

All three passes 97–99 perf / savings>0 0 = ARM64 runner CPU variance per Run 67/70/71/73/74/75/76/78/79/80/81/82/90/91/92/93/94/95/96/97/98/99/100/101/102/103/104/105/106/107/108/109/110/111/112/113/114/115/116/117/118/119/120/121/122/123/124/125/126/127/128/129/130/131/132/133/134/135/136/137/138/139/140/141/142/143/144/145/146/147/148/149/150/151/152/153/154/155/156/157/158/159/160/161 precedent (known TBT variance band 100–530ms; this run TBT 140–190ms), not a regression. No LCP spike, no third confirmation pass required.

### Byte weight (279 KiB all passes) — fully accounted, score 1

Top transfer set (score-neutral, no regression): `vendor-react-dom-CNuhVDjA.js` 66,071 B (byte-identical to Run 161), JetBrains Mono woff2 31,369 B (`fonts.gstatic.com`, `display=optional` — timing-dependent load per non-render-blocking design in `apps/web/index.html`), `schemas-fy1VVhR7.js` 25,608 B (byte-identical to Run 161), `es-DNlCgMMb.js` 21,127 B (byte-identical to Run 161), `index-BwMi0u3Q.css` 15,601 B (byte-identical hash vs Run 156–161 — no app CSS change), `index-CK3PR20n.js` 15,447 B (byte-identical to Run 161), `accessibility-DIQKA_Kh.js` 14,969 B (byte-identical to Run 161), `purify.es-ClL0jhe1.js` 12,563 B (byte-identical to Run 161) — `total-byte-weight` score = 1 (no penalty).

## Interactive Sweep (25/25)

Landing load/scroll + keyboard nav with Home/End roving tabindex + shortcuts dialog + template select → wizard auto-advance to Review + reload persistence with Generate enabled + generate error path with verified recovery buttons (Back to Review + Try Again → Review recovery) + Ctrl+E editor toggle.

**25/25 assertions on first attempt** with a fresh setsid-detached `--strictPort` server after proactively freeing port 4173, no teardown race per Run 90/91/95/96/97/98/99/101/104/107/108/110/111/112/113/115/116/117/118/119/120/121/122/123/124/125/126/127/128/129/130/131/143/144/146/148/149/150/151/152/153/154/155/156/157/158/159/160/161 precedent.

## Quality Gates

All gates pass. 3 commits between Run 161 base `13cdf03b` and Run 162 base `0b6529f4`:

- **App changes:** none — all three commits docs-only
- **Docs-only:** `a6fbfbe0` BugFixer Cycle 63 #4145, `e71b8305` Run 161 audit #4144, `0b6529f4` repokeeper Cycle 60 #4141

Browser hunt/sweep/gates validated tree `0b6529f4` (= `origin/main` at run start).

Playwright Chromium (ARM64, chromium-1255 full + headless shell) freshly
installed on runner (cache empty at run start).

Test count: **3,209** (1,544 web + 558 api + 1,107 shared) — unchanged vs
Run 161, no test-affecting commits between bases.

Secrets scan: **364 files** on the final tree (Run 161 scanned 362; +2 from
this run's temporary Lighthouse JSON artifacts — removed before the final
scan — markdown audit docs remain outside the scanner's extension set;
re-validated green on the final tree before PR).

Retention: 0 reports aged ≥31 days as of 2026-12-08 (29 reports remain,
Runs 133–161 dated 2026-11-19 through 2026-12-08; youngest 19 days old) —
no purge this run. Run 162 adds 1 report → 30 reports dated 2026-11-19
through 2026-12-08 (Runs 133–162); 0 aged ≥31 days.

No actionable Lighthouse optimization opportunities — only known bytes-only
flags (unused-javascript 48,866 B, unused-css-rules 11,391 B) with scores
already at/above threshold; savings>0 (time) audits = 0 on all three passes,
same no-action disposition as Run 106–161.

No app code changes required.

🧛‍♂️
