# BroCula Audit — Run 150 (2026-11-29)

**Branch:** `brocula/loop-2026-11-29-run150`
**Base:** `origin/main` at `1d20d5b3` (3 docs-only commits past Run 149 audit base `fd73fa11` — `c3399d24` Run 149 audit docs #4103, `adb7e092` repokeeper cycle 56 sixth retention purge #4102, `1d20d5b3` bugfixer fatal-gate cycle 54 #4099; app code byte-identical to Run 149)

## Summary

BroCula ULW Loop — LH **98 hunt / 99-98 warm — 100-100-100** ⭐

| Gate | Result |
| --- | --- |
| Console errors | **0** |
| Console warnings | **0** |
| Failed non-API requests | **0** |
| Interactive sweep | **25/25 assertions** |
| Lighthouse hunt | Perf 98 / A11y 100 / BP 100 / SEO 100 |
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
| Tests | **3,176 pass** (1,511 web + 558 api + 1,107 shared) |

## Lighthouse Details

### Hunt pass
- Performance: 98
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- FCP/LCP: 0.6s
- TBT: 160ms
- CLS: 0.007
- Byte weight: 278 KiB
- Savings >0 (time) audits: 0
- Main-thread: 2.0s / JS execution: 0.5s
- Network requests: 45
- `unused-javascript` bytes-only flag: 48,866 B total = `vendor-react-dom-nzDyrI2d.js` 25,801 B of 65,719 B (framework-inherent, same chunk as Run 106–149) + `schemas-fy1VVhR7.js` 23,065 B of 25,254 B — packages/shared Zod schema bundle statically imported by `security-BoG29GI4.js`, score-neutral with `total-byte-weight` already 1 — no code-level action per Run 106–149 bytes-only-flag precedent
- `unused-css-rules` bytes-only flag: 11,342 B `index-Bbzi2R2B.css` of 15,192 B transfer — main Tailwind stylesheet shared across landing + wizard routes; unused portion is off-screen wizard-step utilities, score-neutral — no code-level action (byte-identical to Run 149)

### Warm pass 1
- Performance: 99
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- FCP/LCP: 0.6s
- TBT: 130ms
- CLS: 0.007
- Byte weight: 278 KiB
- Savings >0 audits: 0

### Warm pass 2
- Performance: 98
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- FCP/LCP: 0.7s
- TBT: 160ms
- CLS: 0.007
- Byte weight: 278 KiB
- Savings >0 audits: 0

All three passes 98–99 perf / savings>0 (time) 0 = ARM64 runner CPU variance per Run 67/70/71/73/74/75/76/78/79/80/81/82/90/91/92/93/94/95/96/97/98/99/100/101/102/103/104/105/106/107/108/109/110/111/112/113/114/115/116/117/118/119/120/121/122/123/124/125/126/127/128/129/130/131/132/133/134/135/136/137/138/139/140/141/142/143/144/145/146/147/148/149 precedent (known TBT variance band 100–530ms), not a regression. Hunt TBT 160ms and warm TBT 130–160ms within band.

### Byte weight (278 KiB) — fully accounted, score 1

Top transfer: `vendor-react-dom-nzDyrI2d.js` 66,074 B, JetBrains Mono woff2 31,369 B (`fonts.gstatic.com`, `display=optional` — timing-dependent load per non-render-blocking design in `apps/web/index.html`), `schemas-fy1VVhR7.js` 25,608 B, `es-yNarrea6.js` 21,126 B, `index-Bbzi2R2B.css` 15,539 B, `index-qecaBDVf.js` 15,441 B, `accessibility-DKL7ieN3.js` 14,551 B, `purify.es-DITawkbe.js` 11,798 B — all byte-identical to Run 149 — `total-byte-weight` score = 1 (no penalty), no regression.

## Interactive Sweep (25/25)

Landing load/scroll + keyboard nav with Home/End roving tabindex + shortcuts dialog + template select → wizard auto-advance to Review + reload persistence with Generate enabled + generate error path with verified recovery buttons (Back to Review + Try Again → Review recovery) + Ctrl+E editor toggle.

**25/25 assertions on first attempt** with a fresh tmux-detached `--strictPort` server
after proactively killing any port-4173 orphan before server start (the owned server
outlives the hunt's failed EADDRINUSE child, so no teardown race — same class avoided
by Run 90/91/95/96/97/98/99/101/104/107/108/110/111/112/113/115/116/117/118/119/120/121/122/123/124/125/126/127/128/129/130/131/143/146/148/149 precedent).

## Quality Gates

All gates pass. Zero app-code commits between Run 149 base `fd73fa11` and
Run 150 base `1d20d5b3` — 3 docs-only commits (`c3399d24` Run 149 audit,
`adb7e092` repokeeper cycle 56 sixth retention purge, `1d20d5b3` bugfixer
cycle 54). App code byte-identical to Run 149; covered green by this sweep.

Browser hunt/sweep/gates validated tree `1d20d5b3` (= `origin/main` at run
start).

Playwright Chromium (ARM64, chromium-1255 full + headless shell) freshly
installed on runner (cache empty at run start).

Test count: **3,176** (1,511 web + 558 api + 1,107 shared) — unchanged vs
Run 149, no test-affecting commits between bases.

Secrets scan: **363 files** (Run 149 recorded 360; current-tree count after
the 3 base docs commits).

No actionable Lighthouse optimization opportunities — only known bytes-only
flags (unused-javascript 48,866 B, unused-css-rules 11,342 B) with scores
already at/above threshold and savings>0 (time) audits = 0 on all three
passes, same no-action disposition as Run 106–149.

No app code changes required.

🧛‍♂️
