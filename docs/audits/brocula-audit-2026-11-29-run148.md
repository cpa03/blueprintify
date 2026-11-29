# BroCula Audit — Run 148 (2026-11-29)

**Branch:** `brocula/loop-2026-11-29-run148`
**Base:** `origin/main` at `ff1bdd2f` (5 commits past Run 147 audit base `46eefba2` — 3 app changes covered green by this sweep: `57685bdd` refactor(flexy) animation/effect CSS class name literals Iteration 225, `7e95fb4d` fix(web) stop announcing false loading status on deferred wizard placeholder, `ff1bdd2f` fix(web) restore focus to target tab after empty-state switch #4098; 2 docs-only: `6957446f` Run 147 audit docs, `2e6ba61e` bugfixer fatal-gate cycle 53)

## Summary

BroCula ULW Loop — LH **97 hunt / 97-96 warm — 100-100-100** ⭐

| Gate | Result |
| --- | --- |
| Console errors | **0** |
| Console warnings | **0** |
| Failed non-API requests | **0** |
| Interactive sweep | **25/25 assertions** |
| Lighthouse hunt | Perf 97 / A11y 100 / BP 100 / SEO 100 |
| Lighthouse warm1 | Perf 97 / A11y 100 / BP 100 / SEO 100 |
| Lighthouse warm2 | Perf 96 / A11y 100 / BP 100 / SEO 100 |
| Typecheck | ✅ |
| Lint (0 errors, 0 warnings) | ✅ |
| Build | ✅ |
| Build:api | ✅ |
| Prettier | ✅ |
| Secrets scan (358 files) | ✅ |
| npm audit (production) | ✅ 0 vulnerabilities |
| validate:wrangler | ✅ |
| validate:models (56 agent files) | ✅ |
| Tests | **3,170 pass** (1,505 web + 558 api + 1,107 shared) |

## Lighthouse Details

### Hunt pass
- Performance: 97
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- FCP/LCP: 0.6s
- TBT: 200ms
- CLS: 0.007
- Byte weight: 278 KiB
- Savings >0 (time) audits: 0
- Main-thread: 2.0s / JS execution: 0.5s
- Network requests: 45
- `unused-javascript` bytes-only flag: 48,866 B total = `vendor-react-dom-nzDyrI2d.js` 25,801 B of 65,719 B (framework-inherent, same chunk as Run 106–147) + `schemas-fy1VVhR7.js` 23,065 B of 25,254 B — packages/shared Zod schema bundle statically imported by `security-BoG29GI4.js`, score-neutral with `total-byte-weight` already 1 — no code-level action per Run 106–147 bytes-only-flag precedent
- `unused-css-rules` bytes-only flag: 11,342 B `index-Bbzi2R2B.css` of 15,192 B transfer — main Tailwind stylesheet shared across landing + wizard routes; unused portion is off-screen wizard-step utilities, score-neutral — no code-level action (CSS hash changed +1 B vs Run 147's `index-a4CJuUVq.css` from flexy Iteration 225)

### Warm pass 1
- Performance: 97
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- FCP/LCP: 0.6s
- TBT: 190ms
- CLS: 0.007
- Byte weight: 278 KiB
- Savings >0 audits: 0

### Warm pass 2
- Performance: 96
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- FCP/LCP: 0.7s
- TBT: 210ms
- CLS: 0.007
- Byte weight: 278 KiB
- Savings >0 audits: 0

All three passes 96–97 perf / savings>0 (time) 0 = ARM64 runner CPU variance per Run 67/70/71/73/74/75/76/78/79/80/81/82/90/91/92/93/94/95/96/97/98/99/100/101/102/103/104/105/106/107/108/109/110/111/112/113/114/115/116/117/118/119/120/121/122/123/124/125/126/127/128/129/130/131/132/133/134/135/136/137/138/139/140/141/142/143/144/145/146/147 precedent (known TBT variance band 100–530ms; warm2 TBT 210ms mirrors Run 144's 96-hunt at 210ms), not a regression. Hunt TBT 200ms within band.

### Byte weight (278 KiB) — fully accounted, score 1

Top transfer: `vendor-react-dom-nzDyrI2d.js` 66,074 B, JetBrains Mono woff2 31,369 B (`fonts.gstatic.com`, `display=optional` — timing-dependent load per non-render-blocking design in `apps/web/index.html`), `schemas-fy1VVhR7.js` 25,608 B, `es-yNarrea6.js` 21,126 B, `index-Bbzi2R2B.css` 15,539 B (+1 B vs Run 147), `index-D04IiHOS.js` 15,440 B, `accessibility-DVp2xIPU.js` 14,550 B (+176 B vs Run 147's `accessibility-Curx7ACD.js` — flexy Iteration 225 accessibility constants module), `purify.es-DITawkbe.js` 11,798 B — `total-byte-weight` score = 1 (no penalty), no regression.

## Interactive Sweep (25/25)

Landing load/scroll + keyboard nav with Home/End roving tabindex + shortcuts dialog + template select → wizard auto-advance to Review + reload persistence with Generate enabled + generate error path with verified recovery buttons (Back to Review + Try Again → Review recovery) + Ctrl+E editor toggle.

**25/25 assertions on first attempt** with a fresh tmux-detached `--strictPort` server
after proactively killing the stale hunt-orphan on port 4173 (the `brocula-hunt`
parent exit left its `vite preview` child listening — same teardown-race class as
Run 90/91/95/96/97/98/99/101/104/107/108/110/111/112/113/115/116/117/118/119/120/121/122/123/124/125/126/127/128/129/130/131/143/146 precedent; killed before sweep start, so no ERR_CONNECTION_REFUSED this run).

## Quality Gates

All gates pass. 3 app changes between Run 147 and Run 148 bases (flexy Iteration
225 CSS literals, deferred-wizard-placeholder loading announcement, #4098
empty-state tab focus restore) — all covered green by this sweep; 2 docs-only
commits (`6957446f`, `2e6ba61e`).

Browser hunt/sweep/gates validated tree `ff1bdd2f` (= `origin/main` at run
start).

Playwright Chromium (ARM64, chromium-1255 full + headless shell) freshly
installed on runner (cache empty at run start).

Test count: **3,170** (1,505 web + 558 api + 1,107 shared) — web +9 vs Run 147
fully accounted by `ff1bdd2f` #4098 `Editor.test.tsx` focus-restore cases +
`57685bdd` flexy Iteration 225 `accessibility.test.ts` constants cases.

No actionable Lighthouse optimization opportunities — only known bytes-only
flags (unused-javascript 48,866 B, unused-css-rules 11,342 B) with scores
already at/above threshold and savings>0 (time) audits = 0 on all three
passes, same no-action disposition as Run 106–147.

No app code changes required.

🧛‍♂️
