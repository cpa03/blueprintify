# BroCula Audit — Run 151 (2026-11-30)

**Branch:** `brocula/loop-2026-11-30-run151`
**Base:** `origin/main` at `559f811f` (Run 150 audit merge #4107; 1 app commit past Run 150 audit base `1d20d5b3` — `c824c3b6` fix(web) return focus to trigger when keyboard shortcuts modal closes #4104, covered green by this sweep)

## Summary

BroCula ULW Loop — LH **98 hunt / 96-95 warm — 100-100-100** ⭐

| Gate | Result |
| --- | --- |
| Console errors | **0** |
| Console warnings | **0** |
| Failed non-API requests | **0** |
| Interactive sweep | **25/25 assertions** |
| Lighthouse hunt | Perf 98 / A11y 100 / BP 100 / SEO 100 |
| Lighthouse warm1 | Perf 96 / A11y 100 / BP 100 / SEO 100 |
| Lighthouse warm2 | Perf 95 / A11y 100 / BP 100 / SEO 100 |
| Typecheck | ✅ |
| Lint (0 errors, 0 warnings) | ✅ |
| Build | ✅ |
| Build:api | ✅ |
| Prettier | ✅ |
| Secrets scan (363 files) | ✅ |
| npm audit (production) | ✅ 0 vulnerabilities |
| validate:wrangler | ✅ |
| validate:models (56 agent files) | ✅ |
| Tests | **3,177 pass** (1,512 web + 558 api + 1,107 shared) |

## Lighthouse Details

### Hunt pass
- Performance: 98
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- FCP/LCP: 0.7s
- TBT: 160ms
- CLS: 0.007
- Byte weight: 278 KiB
- Savings >0 (time) audits: 0
- Main-thread: 1.9s / JS execution: 0.5s
- Network requests: 45
- `unused-javascript` bytes-only flag: 48,866 B total = `vendor-react-dom-nzDyrI2d.js` 25,801 B of 65,719 B (framework-inherent, same chunk as Run 106–150) + `schemas-fy1VVhR7.js` 23,065 B of 25,254 B — packages/shared Zod schema bundle statically imported by `security-CQIh9tk4.js`, score-neutral with `total-byte-weight` already 1 — no code-level action per Run 106–150 bytes-only-flag precedent
- `unused-css-rules` bytes-only flag: 11,342 B `index-Bbzi2R2B.css` of 15,192 B transfer — main Tailwind stylesheet shared across landing + wizard routes; unused portion is off-screen wizard-step utilities, score-neutral — no code-level action (byte-identical to Run 150)

### Warm pass 1
- Performance: 96
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- FCP/LCP: 0.6s
- TBT: 230ms
- CLS: 0.007
- Byte weight: 278 KiB
- Savings >0 audits: 0
- Main-thread: 2.3s / JS execution: 0.6s

### Warm pass 2
- Performance: 95
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- FCP/LCP: 0.6s
- TBT: 260ms
- CLS: 0.007
- Byte weight: 278 KiB
- Savings >0 audits: 0
- Main-thread: 2.4s / JS execution: 0.6s

All three passes 95–98 perf / savings>0 (time) 0 = ARM64 runner CPU variance per Run 67/70/71/73/74/75/76/78/79/80/81/82/90/91/92/93/94/95/96/97/98/99/100/101/102/103/104/105/106/107/108/109/110/111/112/113/114/115/116/117/118/119/120/121/122/123/124/125/126/127/128/129/130/131/132/133/134/135/136/137/138/139/140/141/142/143/144/145/146/147/148/149/150 precedent (known TBT variance band 100–530ms), not a regression. Hunt TBT 160ms and warm TBT 230–260ms within band.

### Byte weight (278 KiB) — fully accounted, score 1

Top transfer: `vendor-react-dom-nzDyrI2d.js` 66,074 B, JetBrains Mono woff2 31,369 B (`fonts.gstatic.com`, `display=optional` — timing-dependent load per non-render-blocking design in `apps/web/index.html`), `schemas-fy1VVhR7.js` 25,608 B, `es-yNarrea6.js` 21,126 B, `index-Bbzi2R2B.css` 15,539 B, `index-BInqYAuF.js` 15,445 B, `accessibility-DKL7ieN3.js` 14,551 B, `purify.es-DITawkbe.js` 11,798 B — all byte-identical to Run 150 — `total-byte-weight` score = 1 (no penalty), no regression.

## Interactive Sweep (25/25)

Landing load/scroll + keyboard nav with Home/End roving tabindex + shortcuts dialog + template select → wizard auto-advance to Review + reload persistence with Generate enabled + generate error path with verified recovery buttons (Back to Review + Try Again → Review recovery) + Ctrl+E editor toggle.

**25/25 assertions on first attempt** with a fresh tmux-detached `--strictPort` server
after proactively killing any port-4173 orphan before server start (the owned server
outlives the hunt's failed EADDRINUSE child, so no teardown race — same class avoided
by Run 90/91/95/96/97/98/99/101/104/107/108/110/111/112/113/115/116/117/118/119/120/121/122/123/124/125/126/127/128/129/130/131/143/146/148/149/150 precedent).

## Quality Gates

All gates pass. 1 app commit between Run 150 audit base `1d20d5b3` and
Run 151 base `559f811f`: `c824c3b6` fix(web) return focus to trigger when keyboard
shortcuts modal closes #4104 — covered green by this sweep (web test count
1,511 → **1,512** / total 3,176 → **3,177**, +1 web case fully accounted by #4104).
Remaining commits docs-only (`10b54ffb` repokeeper cycle 57, `12aeb13e` bugfixer
cycle 55, `559f811f` Run 150 audit #4107).

Browser hunt/sweep/gates validated tree `559f811f` (= `origin/main` at run
start).

Playwright Chromium (ARM64, chromium-1255 full + headless shell) freshly
installed on runner (cache empty at run start).

Test count: **3,177** (1,512 web + 558 api + 1,107 shared) — +1 web vs Run 150,
fully accounted by #4104 focus-return test.

Secrets scan: **363 files** on the final tree including this audit report
(Run 150 recorded 363; 362 before this file was written, 363 after).

No actionable Lighthouse optimization opportunities — only known bytes-only
flags (unused-javascript 48,866 B, unused-css-rules 11,342 B) with scores
already at/above threshold and savings>0 (time) audits = 0 on all three
passes, same no-action disposition as Run 106–150.

No app code changes required.

🧛‍♂️
