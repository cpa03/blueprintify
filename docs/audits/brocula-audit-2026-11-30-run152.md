# BroCula Audit — Run 152 (2026-11-30)

**Branch:** `brocula/loop-2026-11-30-run152`
**Base:** `origin/main` at `449e6c86` (5 commits past Run 151 audit base `559f811f` — `449e6c86` fix(web) show Exporting... not Generating... as export button spinner text #4109 [app change covered green by this sweep], `c6b7d012` chore(deps) production-dependencies group #4112 [dompurify 3.4.18 → 3.5.0, @uiw/react-codemirror 4.25.12 → 4.25.13], `d02836ec` chore(deps-dev) #4113, `0f198fbf` Run 151 audit docs #4110, `8ac4252c` repokeeper cycle 58 docs #4111)

## Summary

BroCula ULW Loop — LH **97 hunt / 98-98 warm — 100-100-100** ⭐

| Gate | Result |
| --- | --- |
| Console errors | **0** |
| Console warnings | **0** |
| Failed non-API requests | **0** |
| Interactive sweep | **25/25 assertions** |
| Lighthouse hunt | Perf 97 / A11y 100 / BP 100 / SEO 100 |
| Lighthouse warm1 | Perf 98 / A11y 100 / BP 100 / SEO 100 |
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
- Performance: 97
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- FCP/LCP: 0.6s
- TBT: 190ms
- CLS: 0.007
- Byte weight: 279 KiB
- Savings >0 (time) audits: 0
- Main-thread: 1.9s / JS execution: 0.5s
- Network requests: 45
- `unused-javascript` bytes-only flag: 48,866 B total = `vendor-react-dom-CNuhVDjA.js` 25,801 B of 65,716 B (framework-inherent, same chunk as Run 106–151) + `schemas-fy1VVhR7.js` 23,065 B of 25,254 B — packages/shared Zod schema bundle statically imported by `security-*.js`, score-neutral with `total-byte-weight` already 1 — no code-level action per Run 106–151 bytes-only-flag precedent
- `unused-css-rules` bytes-only flag: 11,342 B `index-Bbzi2R2B.css` of 15,192 B transfer — main Tailwind stylesheet shared across landing + wizard routes; unused portion is off-screen wizard-step utilities, score-neutral — no code-level action (byte-identical to Run 151)

### Warm pass 1
- Performance: 98
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- FCP/LCP: 0.6s
- TBT: 160ms
- CLS: 0.007
- Byte weight: 279 KiB
- Savings >0 audits: 0
- Main-thread: 1.9s / JS execution: 0.5s

### Warm pass 2
- Performance: 98
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- FCP/LCP: 0.7s
- TBT: 160ms
- CLS: 0.007
- Byte weight: 279 KiB
- Savings >0 audits: 0
- Main-thread: 1.9s / JS execution: 0.5s

All three passes 97–98 perf / savings>0 (time) 0 = ARM64 runner CPU variance per Run 67/70/71/73/74/75/76/78/79/80/81/82/90/91/92/93/94/95/96/97/98/99/100/101/102/103/104/105/106/107/108/109/110/111/112/113/114/115/116/117/118/119/120/121/122/123/124/125/126/127/128/129/130/131/132/133/134/135/136/137/138/139/140/141/142/143/144/145/146/147/148/149/150/151 precedent (known TBT variance band 100–530ms; this run TBT 160–190ms), not a regression.

### Byte weight (279 KiB) — fully accounted, score 1

+1 KiB vs Run 151's 278 KiB, fully accounted: `purify.es-rgX_WSIa.js` 12,384 B (**+586 B** vs Run 151's 11,798 B — dompurify 3.4.18 → 3.5.0 in #4112) and `accessibility-B6rl3sn9.js` 14,552 B (+1 B), offset by `index-CZs0iTFJ.js` 15,434 B (−11 B, #4109 spinner copy), `vendor-react-dom-CNuhVDjA.js` 66,071 B (−3 B) and `es-DNlCgMMb.js` 21,127 B (+1 B).

Top transfer: `vendor-react-dom-CNuhVDjA.js` 66,071 B, JetBrains Mono woff2 31,369 B (`fonts.gstatic.com`, `display=optional` — timing-dependent load per non-render-blocking design in `apps/web/index.html`), `schemas-fy1VVhR7.js` 25,608 B, `es-DNlCgMMb.js` 21,127 B, `index-Bbzi2R2B.css` 15,539 B, `index-CZs0iTFJ.js` 15,434 B, `accessibility-B6rl3sn9.js` 14,552 B, `purify.es-rgX_WSIa.js` 12,384 B, `is-svg-component-CZyqRTUQ.js` 11,611 B, `api-CzKoJIMB.js` 10,600 B — `total-byte-weight` score = 1 (no penalty), no regression.

## Interactive Sweep (25/25)

Landing load/scroll + keyboard nav with Home/End roving tabindex + shortcuts dialog + template select → wizard auto-advance to Review + reload persistence with Generate enabled + generate error path with verified recovery buttons (Back to Review + Try Again → Review recovery) + Ctrl+E editor toggle.

**25/25 assertions on first attempt** with a fresh detached `--strictPort` server on a
clean runner (no pre-existing port-4173 process at run start; the owned server outlives
the hunt's failed EADDRINUSE child, so no teardown race — same class avoided by
Run 90/91/95/96/97/98/99/101/104/107/108/110/111/112/113/115/116/117/118/119/120/121/122/123/124/125/126/127/128/129/130/131/143/146/148/149/150/151 precedent).

## Quality Gates

All gates pass. 5 commits between Run 151 audit base `559f811f` and
Run 152 base `449e6c86`: 1 app change `449e6c86` fix(web) export spinner text #4109 —
covered green by this sweep (web test count 1,512 → **1,513** / total 3,177 → **3,178**,
+1 web case fully accounted by #4109 `EditorToolbar.test.tsx`) — plus 2 dependency bumps
(`c6b7d012` #4112 production deps incl. dompurify 3.5.0 which explains the purify chunk
delta above, `d02836ec` #4113 dev deps) and 2 docs-only (`0f198fbf` Run 151 audit #4110,
`8ac4252c` repokeeper cycle 58 #4111).

Browser hunt/sweep/gates validated tree `449e6c86` (= `origin/main` at run start).

Playwright Chromium (ARM64, chromium-1255 full + headless shell) freshly
installed on runner (cache empty at run start).

Test count: **3,178** (1,513 web + 558 api + 1,107 shared) — +1 web vs Run 151,
fully accounted by #4109 export-spinner test case.

Secrets scan: **363 files** (unchanged by this report — `.md` files are outside
the scanner's extension set; Run 151 also recorded 363), re-validated on the
final tree before PR.

No actionable Lighthouse optimization opportunities — only known bytes-only
flags (unused-javascript 48,866 B, unused-css-rules 11,342 B) with scores
already at/above threshold and savings>0 (time) audits = 0 on all three
passes, same no-action disposition as Run 106–151.

No app code changes required.

🧛‍♂️
