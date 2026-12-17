# BroCula Audit — Run 168 (2026-12-17)

**Branch:** `brocula/console-lighthouse-20261217-run168`
**Base:** `origin/main` at `e6387ddd` (browser hunt/sweep/gates validated tree `e6387ddd` = `origin/main` at run start and at PR time, 8 commits past Run 167 base `48645147`: 3 code-touching — `a163dc17` fix(a11y) advertise Alt+ArrowRight on wizard Next buttons #4200 [app], `d4f0cb76` flexy Iteration 235 boolean-attribute selector fragments #4198 [app], `a3e24ca3` fix(web) keep StepReview Generate/Back focusable via aria-disabled #4202 [app] — + 1 scripts `e6387ddd` fix(scripts) label normalizer workflow git credential #4206 + 4 docs-only `0254eb2d` Run 167 audit #4199, `35bac7da` bugfixer cycle 75 #4197, `01f048a1` repokeeper cycle 69 #4203, `66a27669` findings janitor #4204 — branch created from latest `origin/main` at `e6387ddd`, in sync at run start and re-fetched before PR)

## Summary

BroCula ULW Loop — LH **100 hunt / 100-100 warm — 100-100-100** ⭐

| Gate | Result |
| --- | --- |
| Console errors | **0** |
| Console warnings | **0** |
| Failed non-API requests | **0** |
| Interactive sweep | **25/25 assertions** |
| Lighthouse hunt | Perf 100 / A11y 100 / BP 100 / SEO 100 |
| Lighthouse warm1 | Perf 100 / A11y 100 / BP 100 / SEO 100 |
| Lighthouse warm2 | Perf 100 / A11y 100 / BP 100 / SEO 100 |
| Typecheck | ✅ |
| Lint (0 errors, 0 warnings) | ✅ |
| Build | ✅ |
| Build:api | ✅ |
| Prettier | ✅ |
| Secrets scan (362 files) | ✅ |
| npm audit (production) | ✅ 0 vulnerabilities |
| validate:wrangler | ✅ |
| validate:models (56 agent files) | ✅ |
| Tests | **3,286 pass** (1,567 web + 558 api + 1,161 shared) |

## Lighthouse Details

### Hunt pass
- Performance: 100
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- FCP/LCP: 0.6s
- TBT: 70ms
- CLS: 0.007
- Byte weight: 274 KiB
- Savings >0 (time) audits: 0
- Main-thread: 1.6s / JS execution: 0.3s
- Interactive: 2.6s / Speed Index: 1.4s
- Requests: 41 (vs Run 167's 41)
- `unused-javascript` bytes-only flag: 72,638 B total = `vendor-react-dom-CNuhVDjA.js` 27,759 B of 65,716 B (framework-inherent, same chunk as Run 106–167) + `schemas-fy1VVhR7.js` 23,065 B of 25,254 B (packages/shared Zod schema bundle statically imported by `security-*.js`, unchanged) + `es-DCHA516A.js` 21,814 B of 23,709 B (esbuild vendor chunk, byte-identical to Run 167) — byte-identical flag breakdown to Run 167, score-neutral with `total-byte-weight` already 1 and savings>0 (time) = 0 — no code-level action per Run 106–167 bytes-only-flag precedent
- `unused-css-rules` bytes-only flag: 11,453 B `index-1aJ8Xy9l.css` of 15,232 B transfer — byte-identical to Run 167; main Tailwind stylesheet shared across landing + wizard routes, unused portion is off-screen wizard-step utilities, score-neutral — no code-level action (byte-identical pattern to Run 164–167)

### Warm pass 1
- Performance: 100
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- FCP/LCP: 0.6s
- TBT: 80ms
- CLS: 0.007
- Byte weight: 274 KiB
- Savings >0 audits: 0

### Warm pass 2
- Performance: 100
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- FCP/LCP: 0.6s
- TBT: 70ms
- CLS: 0.007
- Byte weight: 274 KiB
- Savings >0 audits: 0

No LCP spike on either warm pass — no third confirmation pass required. All three passes 100 perf / savings>0 0 = ARM64 runner CPU variance within known TBT band 10–530ms (this run TBT 70–80ms), not a regression.

### Byte weight (274/274/274 KiB all passes) — fully accounted, score 1

Top transfer set (score-neutral): `vendor-react-dom-CNuhVDjA.js` 66,071 B (byte-identical to Run 163–167), JetBrains Mono woff2 31,369 B (`fonts.gstatic.com`, `display=optional` — timing-dependent load per non-render-blocking design in `apps/web/index.html`), `schemas-fy1VVhR7.js` 25,608 B (byte-identical to Run 163–167), `es-DCHA516A.js` 24,063 B (byte-identical to Run 167), `useReducedMotion-G3nBOthH.js` 15,599 B (new hash vs Run 167 `useReducedMotion-BW_eOc4E.js` 15,589 B, +10 B from #4200/#4198/#4202 app changes), `index-1aJ8Xy9l.css` 15,579 B (byte-identical to Run 167), `index-Bgh6A3cz.js` 15,367 B (new hash vs Run 167 `index-EvYGWeB1.js` 15,396 B, −29 B), `purify.es-ClL0jhe1.js` 12,563 B (byte-identical to Run 164–167), `api-C61LnCBD.js` 11,131 B (new hash vs Run 167 `api-Dj-AT4LC.js` 11,115 B, +16 B), `is-svg-component-C0sxvmH5.js` 10,943 B (byte-identical to Run 167) — net −3 B across the three hash-moved app chunks vs Run 167, `total-byte-weight` score = 1 (no penalty). Requests 41 vs Run 167's 41 (unchanged).

## Interactive Sweep (25/25)

Landing load/scroll + keyboard nav with Home/End roving tabindex + shortcuts dialog + template select → wizard auto-advance to Review + reload persistence with Generate enabled + generate error path with verified recovery buttons (Back to Review + Try Again → Review recovery) + Ctrl+E editor toggle.

**25/25 assertions on first attempt** with a fresh setsid-detached `--strictPort` server on port 4173 after proactively freeing the port, no teardown race per Run 90/91/95/96/97/98/99/101/104/107/108/110/111/112/113/115/116/117/118/119/120/121/122/123/124/125/126/127/128/129/130/131/143/144/146/148/149/150/151/152/153/154/155/156/157/158/159/160/161/162/163/164/165/166/167 precedent.

## Gates Detail

- **Typecheck:** ✅ all workspaces (`@blueprint/shared`, `@blueprint/api`, `@blueprint/web`)
- **Lint:** ✅ `eslint . --ext .ts,.tsx --max-warnings=0` — 0 errors, 0 warnings
- **Build:** ✅ vite production build
- **Build:api:** ✅ wrangler dry-run, no WARNING
- **Prettier:** ✅ all matched files
- **Secrets scan:** ✅ 362 files (final tree; temporary Lighthouse JSON removed after warm passes)
- **npm audit (production):** ✅ 0 vulnerabilities
- **validate:wrangler:** ✅ (`.dev.vars` absent — expected locally; API_KEY not in `[vars]`)
- **validate:models:** ✅ 56 agent files, all model references in sync
- **Tests:** ✅ **3,286 pass** — web 1,567 (96 files) + api 558 (35 files) + shared 1,161 (5 files); **+19 vs Run 167's 3,267** fully accounted by test additions in the three code-touching commits: `a163dc17` (StepFeatures/StepInfo/StepStack/platform tests, +13 web), `d4f0cb76` (accessibility.test.ts + config.test.ts, +6 shared split with web), `a3e24ca3` (StepReview.test.tsx aria-disabled focus cases)

## Environment

- Playwright Chromium (ARM64, chromium-1259 full + headless shell) freshly installed on runner (cache empty at run start)
- Lighthouse hunt via `chrome-launcher` on Playwright Chromium binary; warm passes via `scripts/lh-warm.mjs`
- Preview: `vite preview --port 4173 --strictPort` (setsid-detached for sweep; hunt script manages its own server)

## Verdict

Validates `origin/main` at `e6387ddd` (8 commits past Run 167 base `48645147`: 3 app-touching commits covered green by this sweep — `a163dc17` fix(a11y) Alt+ArrowRight wizard Next #4200, `d4f0cb76` flexy Iteration 235 #4198, `a3e24ca3` fix(web) StepReview aria-disabled #4202 — + 1 scripts `e6387ddd` label normalizer #4206 + 4 docs-only `0254eb2d`/`35bac7da`/`01f048a1`/`66a27669`), with **no regressions, no app code changes required**, 0 retention purge candidates (22nd check: 0 aged ≥31 days, oldest 28 days) 🧛‍♂️
