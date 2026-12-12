# BroCula Audit — Run 161 (2026-12-08)

**Branch:** `brocula/loop-2026-12-08-run161`
**Base:** `origin/main` at `13cdf03b` (validated tree `13cdf03b` = `origin/main` at run start, 2 commits past Run 160 base `9bfc465d`: `d4c84faa` Run 160 audit docs #4143, `13cdf03b` BugFixer Cycle 62 docs #4142 — both docs-only, app code byte-identical to Run 160; branch then rebased onto latest `origin/main` before PR if moved)

## Summary

BroCula ULW Loop — LH **100 hunt / 92-93-100 warm — 100-100-100** ⭐

| Gate | Result |
| --- | --- |
| Console errors | **0** |
| Console warnings | **0** |
| Failed non-API requests | **0** |
| Interactive sweep | **25/25 assertions** |
| Lighthouse hunt | Perf 100 / A11y 100 / BP 100 / SEO 100 |
| Lighthouse warm1 | Perf 93 / A11y 100 / BP 100 / SEO 100 (LCP 3.2s spike) |
| Lighthouse warm2 | Perf 92 / A11y 100 / BP 100 / SEO 100 (LCP 3.2s spike) |
| Lighthouse warm3 | Perf 100 / A11y 100 / BP 100 / SEO 100 (LCP 0.6s recovery) |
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
- Performance: 100
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- FCP/LCP: 0.6s
- TBT: 30ms
- CLS: 0.007
- Byte weight: 279 KiB
- Savings >0 (time) audits: 0
- Main-thread: 1.1s / JS execution: 0.3s
- Interactive: 2.7s / Speed Index: 0.9s
- Requests: 45
- `unused-javascript` bytes-only flag: 48,866 B total = `vendor-react-dom-CNuhVDjA.js` 25,801 B of 65,716 B (framework-inherent, same chunk as Run 106–160) + `schemas-fy1VVhR7.js` 23,065 B of 25,254 B — packages/shared Zod schema bundle statically imported by `security-*.js`, score-neutral with `total-byte-weight` already 1 — no code-level action per Run 106–160 bytes-only-flag precedent
- `unused-css-rules` bytes-only flag: 11,391 B `index-BwMi0u3Q.css` of 15,254 B transfer — main Tailwind stylesheet shared across landing + wizard routes; unused portion is off-screen wizard-step utilities, score-neutral — no code-level action (byte-identical CSS to Run 156–160)

### Warm pass 1
- Performance: 93
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- FCP: 0.6s / LCP: 3.2s (spike)
- TBT: 80ms
- CLS: 0.007
- Byte weight: 279 KiB
- Savings >0 audits: 1 (unused-javascript bytes-only, 48 KiB)

### Warm pass 2
- Performance: 92
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- FCP: 0.6s / LCP: 3.2s (spike, numericValue 3220ms — nearly identical to warm1 3222ms)
- TBT: 100ms
- CLS: 0.007
- Byte weight: 279 KiB
- Savings >0 audits: 1 (unused-javascript bytes-only, 48 KiB)
- LCP element: `main#main-content > div.max-w-7xl > div.text-center > h1.text-4xl` ("From Idea to Blueprint in Seconds") — static critical-hero H1 in `index.html`, LCP breakdown TTFB 4.9ms + elementRenderDelay 192ms (metricSavings LCP 0)

### Warm pass 3 (confirmation)
- Performance: 100
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- FCP/LCP: 0.6s (full recovery)
- TBT: 60ms
- CLS: 0.007
- Byte weight: 279 KiB
- Savings >0 audits: 0

Warm1+warm2 LCP 3.2s spike → warm3 full recovery to 100 with identical FCP 0.6s / CLS 0.007 / byte weight 279 KiB and savings>0 0 = transient ARM64 runner LCP-simulation variance, same class as Run 133 warm1 87/TBT 530ms and Run 156 warm2 80/TBT 830ms in-session recoveries (Run 156 precedent: spike exceeded band once/twice, confirmation pass recovered, not a regression). Hunt pass itself was 100 with LCP 0.6s; app code byte-identical to Run 160. No spike persisted past the confirmation pass, so no fourth pass required.

### Byte weight (279 KiB all passes) — fully accounted, score 1

Top transfer set (score-neutral, no regression): `vendor-react-dom-CNuhVDjA.js` 66,071 B (byte-identical to Run 160), JetBrains Mono woff2 31,369 B (`fonts.gstatic.com`, `display=optional` — timing-dependent load per non-render-blocking design in `apps/web/index.html`), `schemas-fy1VVhR7.js` 25,608 B (byte-identical to Run 160), `es-DNlCgMMb.js` 21,127 B (byte-identical to Run 160), `index-BwMi0u3Q.css` 15,601 B (byte-identical hash vs Run 156–160 — no app CSS change), `index-CK3PR20n.js` 15,447 B (byte-identical to Run 160), `accessibility-DIQKA_Kh.js` 14,969 B (byte-identical to Run 160), `purify.es-ClL0jhe1.js` 12,563 B (byte-identical to Run 160) — `total-byte-weight` score = 1 (no penalty).

## Interactive Sweep (25/25)

Landing load/scroll + keyboard nav with Home/End roving tabindex + shortcuts dialog + template select → wizard auto-advance to Review + reload persistence with Generate enabled + generate error path with verified recovery buttons (Back to Review + Try Again → Review recovery) + Ctrl+E editor toggle.

**25/25 assertions on first attempt** with a fresh setsid-detached `--strictPort` server after proactively freeing port 4173, no teardown race per Run 90/91/95/96/97/98/99/101/104/107/108/110/111/112/113/115/116/117/118/119/120/121/122/123/124/125/126/127/128/129/130/131/143/144/146/148/149/150/151/152/153/154/155/156/157/158/159/160 precedent.

## Quality Gates

All gates pass. 2 commits between Run 160 base `9bfc465d` and Run 161 base `13cdf03b`:

- **App changes:** none — both commits docs-only
- **Docs-only:** `d4c84faa` Run 160 audit #4143, `13cdf03b` BugFixer Cycle 62 #4142

Browser hunt/sweep/gates validated tree `13cdf03b` (= `origin/main` at run start).

Playwright Chromium (ARM64, chromium-1255 full + headless shell) freshly
installed on runner (cache empty at run start).

Test count: **3,209** (1,544 web + 558 api + 1,107 shared) — unchanged vs
Run 160, no test-affecting commits between bases.

Secrets scan: **362 files** on the final tree (Run 160 also scanned 362;
markdown audit docs are outside the scanner's extension set, and this run's
temporary Lighthouse JSON artifacts were removed before the final scan —
re-validated green on the final tree before PR).

Retention: 0 reports aged ≥31 days as of 2026-12-08 (28 reports remain,
Runs 133–160 dated 2026-11-19 through 2026-12-07; youngest 19 days old) —
no purge this run. Run 161 adds 1 report → 29 reports dated 2026-11-19
through 2026-12-08 (Runs 133–161); 0 aged ≥31 days.

No actionable Lighthouse optimization opportunities — only known bytes-only
flags (unused-javascript 48,866 B, unused-css-rules 11,391 B) with scores
already at/above threshold; savings>0 (time) audits = 0 on hunt + warm3,
and warm1/warm2 savings>0 = 1 (same unused-javascript bytes-only flag),
same no-action disposition as Run 106–160.

No app code changes required.

🧛‍♂️
