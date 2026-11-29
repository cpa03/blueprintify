# BroCula Audit — Run 149 (2026-11-29)

**Branch:** `brocula/loop-2026-11-29-run149`
**Base:** `origin/main` at `fd73fa11` (2 commits past Run 148 audit base `ff1bdd2f` — 1 app change covered green by this sweep: `fd73fa11` fix(web) reveal heading anchor on hover-none devices for touch reachability #4100; 1 docs-only: `674e8f2c` Run 148 audit docs #4101)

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
| Secrets scan (360 files) | ✅ |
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
- TBT: 170ms
- CLS: 0.007
- Byte weight: 278 KiB
- Savings >0 (time) audits: 0
- Main-thread: 2.1s / JS execution: 0.5s
- Network requests: 45
- `unused-javascript` bytes-only flag: 48,866 B total = `vendor-react-dom-nzDyrI2d.js` 25,801 B of 65,719 B (framework-inherent, same chunk as Run 106–148) + `schemas-fy1VVhR7.js` 23,065 B of 25,254 B — packages/shared Zod schema bundle statically imported by `security-BoG29GI4.js`, score-neutral with `total-byte-weight` already 1 — no code-level action per Run 106–148 bytes-only-flag precedent
- `unused-css-rules` bytes-only flag: 11,342 B `index-Bbzi2R2B.css` of 15,192 B transfer — main Tailwind stylesheet shared across landing + wizard routes; unused portion is off-screen wizard-step utilities, score-neutral — no code-level action (byte-identical to Run 148)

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
- FCP/LCP: 0.6s
- TBT: 160ms
- CLS: 0.007
- Byte weight: 278 KiB
- Savings >0 audits: 0

All three passes 98–99 perf / savings>0 (time) 0 = ARM64 runner CPU variance per Run 67/70/71/73/74/75/76/78/79/80/81/82/90/91/92/93/94/95/96/97/98/99/100/101/102/103/104/105/106/107/108/109/110/111/112/113/114/115/116/117/118/119/120/121/122/123/124/125/126/127/128/129/130/131/132/133/134/135/136/137/138/139/140/141/142/143/144/145/146/147/148 precedent (known TBT variance band 100–530ms), not a regression. Hunt TBT 170ms and warm TBT 130–160ms within band.

### Byte weight (278 KiB) — fully accounted, score 1

Top transfer: `vendor-react-dom-nzDyrI2d.js` 66,074 B, JetBrains Mono woff2 31,369 B (`fonts.gstatic.com`, `display=optional` — timing-dependent load per non-render-blocking design in `apps/web/index.html`), `schemas-fy1VVhR7.js` 25,608 B, `es-yNarrea6.js` 21,126 B, `index-Bbzi2R2B.css` 15,539 B (byte-identical to Run 148), `index-qecaBDVf.js` 15,441 B (+1 B vs Run 148's `index-D04IiHOS.js` — #4100 heading-anchor bundle), `accessibility-DKL7ieN3.js` 14,551 B (+1 B vs Run 148's `accessibility-DVp2xIPU.js` — #4100 accessibility constants), `purify.es-DITawkbe.js` 11,798 B — `total-byte-weight` score = 1 (no penalty), no regression.

## Interactive Sweep (25/25)

Landing load/scroll + keyboard nav with Home/End roving tabindex + shortcuts dialog + template select → wizard auto-advance to Review + reload persistence with Generate enabled + generate error path with verified recovery buttons (Back to Review + Try Again → Review recovery) + Ctrl+E editor toggle.

**25/25 assertions on first attempt** with a fresh tmux-detached `--strictPort` server
after proactively killing the stale hunt-orphan on port 4173 (the `brocula-hunt`
parent exit left its `vite preview` child listening — same teardown-race class as
Run 90/91/95/96/97/98/99/101/104/107/108/110/111/112/113/115/116/117/118/119/120/121/122/123/124/125/126/127/128/129/130/131/143/146/148 precedent; killed before sweep start, so no ERR_CONNECTION_REFUSED this run).

## Quality Gates

All gates pass. 1 app change between Run 148 and Run 149 bases (`fd73fa11`
hover-none heading anchor, #4100) — covered green by this sweep; 1 docs-only
commit (`674e8f2c`).

Browser hunt/sweep/gates validated tree `fd73fa11` (= `origin/main` at run
start).

Playwright Chromium (ARM64, chromium-1255 full + headless shell) freshly
installed on runner (cache empty at run start).

Test count: **3,176** (1,511 web + 558 api + 1,107 shared) — web +6 vs Run 148
fully accounted by `fd73fa11` #4100 `useHoverNone.test.ts` +
`HeadingAnchor.test.tsx` cases.

Secrets scan: **360 files** (Run 148's 358 + the 2 new source files added by
`fd73fa11`).

No actionable Lighthouse optimization opportunities — only known bytes-only
flags (unused-javascript 48,866 B, unused-css-rules 11,342 B) with scores
already at/above threshold and savings>0 (time) audits = 0 on all three
passes, same no-action disposition as Run 106–148.

No app code changes required.

🧛‍♂️
