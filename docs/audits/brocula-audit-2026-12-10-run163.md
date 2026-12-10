# BroCula Audit — Run 163 (2026-12-10)

**Branch:** `brocula/loop-2026-12-10-run163`
**Base:** `origin/main` at `a030399f` (validated tree `a030399f` = `origin/main` at run start, 7 commits past Run 162 base `0b6529f4`: `3563d26f` Run 162 audit docs #4148, `0fd31bd6` fix(a11y) Ctrl/Cmd+F shortcut in shortcuts modal #4149 [app], `57ffe943` flexy Iteration 229 #4147 [app refactor], `86e83484` BugFixer Cycle 64 docs #4146, `bdd765bc` repokeeper Cycle 61 docs #4150, `da5bc0aa` repokeeper Cycle 62 docs #4152, `a030399f` BugFixer Cycle 65 docs #4151 — 5 docs-only + 2 app-touching commits; branch then rebased onto latest `origin/main` before PR if moved)

## Summary

BroCula ULW Loop — LH **97 hunt / 97-98 warm — 100-100-100** ⭐

| Gate | Result |
| --- | --- |
| Console errors | **0** |
| Console warnings | **0** |
| Failed non-API requests | **0** |
| Interactive sweep | **25/25 assertions** |
| Lighthouse hunt | Perf 97 / A11y 100 / BP 100 / SEO 100 |
| Lighthouse warm1 | Perf 98 / A11y 100 / BP 100 / SEO 100 |
| Lighthouse warm2 | Perf 97 / A11y 100 / BP 100 / SEO 100 |
| Typecheck | ✅ |
| Lint (0 errors, 0 warnings) | ✅ |
| Build | ✅ |
| Build:api | ✅ |
| Prettier | ✅ |
| Secrets scan (362 files) | ✅ |
| npm audit (production) | ✅ 0 vulnerabilities |
| validate:wrangler | ✅ |
| validate:models (56 agent files) | ✅ |
| Tests | **3,223 pass** (1,546 web + 558 api + 1,119 shared) |

## Lighthouse Details

### Hunt pass
- Performance: 97
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- FCP/LCP: 0.7s
- TBT: 200ms
- CLS: 0.007
- Byte weight: 280 KiB
- Savings >0 (time) audits: 0
- Main-thread: 2.3s / JS execution: 0.6s
- Interactive: 2.8s / Speed Index: 1.4s
- Requests: 45
- `unused-javascript` bytes-only flag: 48,866 B total = `vendor-react-dom-CNuhVDjA.js` 25,801 B of 65,716 B (framework-inherent, same chunk as Run 106–162) + `schemas-fy1VVhR7.js` 23,065 B of 25,254 B — packages/shared Zod schema bundle statically imported by `security-*.js`, score-neutral with `total-byte-weight` already 1 — no code-level action per Run 106–162 bytes-only-flag precedent
- `unused-css-rules` bytes-only flag: 11,391 B `index-BwMi0u3Q.css` of 15,254 B transfer — main Tailwind stylesheet shared across landing + wizard routes; unused portion is off-screen wizard-step utilities, score-neutral — no code-level action (byte-identical CSS to Run 156–162)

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

### Warm pass 2
- Performance: 97
- Accessibility: 100
- Best Practices: 100
- SEO: 100
- FCP/LCP: 0.6s
- TBT: 180ms
- CLS: 0.007
- Byte weight: 280 KiB
- Savings >0 audits: 0

All three passes 97–98 perf / savings>0 0 = ARM64 runner CPU variance per Run 67/70/71/73/74/75/76/78/79/80/81/82/90/91/92/93/94/95/96/97/98/99/100/101/102/103/104/105/106/107/108/109/110/111/112/113/114/115/116/117/118/119/120/121/122/123/124/125/126/127/128/129/130/131/132/133/134/135/136/137/138/139/140/141/142/143/144/145/146/147/148/149/150/151/152/153/154/155/156/157/158/159/160/161/162 precedent (known TBT variance band 100–530ms; this run TBT 160–200ms), not a regression. No LCP spike, no third confirmation pass required.

### Byte weight (280/279/280 KiB all passes) — fully accounted, score 1

Top transfer set (score-neutral, no regression): `vendor-react-dom-CNuhVDjA.js` 66,071 B (byte-identical to Run 162), JetBrains Mono woff2 31,369 B (`fonts.gstatic.com`, `display=optional` — timing-dependent load per non-render-blocking design in `apps/web/index.html`), `schemas-fy1VVhR7.js` 25,608 B (byte-identical to Run 162), `es-DNlCgMMb.js` 21,127 B (byte-identical to Run 162), `index-BwMi0u3Q.css` 15,601 B (byte-identical hash vs Run 156–162 — no app CSS change), `index-DGwQ4Cbj.js` 15,453 B (new hash vs Run 162 `index-CK3PR20n.js` 15,447 B, +6 B from #4149 shortcut modal + #4147 flexy refactor), `accessibility-Bsh1lmxi.js` 14,980 B (new hash vs Run 162 `accessibility-DIQKA_Kh.js` 14,969 B, +11 B from #4149 Ctrl/Cmd+F shortcut entry), `purify.es-ClL0jhe1.js` 12,563 B (byte-identical to Run 162) — `total-byte-weight` score = 1 (no penalty).

## Interactive Sweep (25/25)

Landing load/scroll + keyboard nav with Home/End roving tabindex + shortcuts dialog + template select → wizard auto-advance to Review + reload persistence with Generate enabled + generate error path with verified recovery buttons (Back to Review + Try Again → Review recovery) + Ctrl+E editor toggle.

**25/25 assertions on first attempt** with a fresh setsid-detached `--strictPort` server after proactively freeing port 4173, no teardown race per Run 90/91/95/96/97/98/99/101/104/107/108/110/111/112/113/115/116/117/118/119/120/121/122/123/124/125/126/127/128/129/130/131/143/144/146/148/149/150/151/152/153/154/155/156/157/158/159/160/161/162 precedent.

## Quality Gates

All gates pass. 7 commits between Run 162 base `0b6529f4` and Run 163 base `a030399f`:

- **App changes (2, covered green by this sweep):** `0fd31bd6` fix(a11y) list Ctrl/Cmd+F search shortcut in shortcuts modal #4149, `57ffe943` refactor(flexy) centralize HTML tag/content-attribute selectors and toast dataset IDL reads Iteration 229 #4147
- **Docs-only (5):** `3563d26f` Run 162 audit #4148, `86e83484` BugFixer Cycle 64 #4146, `bdd765bc` repokeeper Cycle 61 #4150, `da5bc0aa` repokeeper Cycle 62 #4152, `a030399f` BugFixer Cycle 65 #4151

Browser hunt/sweep/gates validated tree `a030399f` (= `origin/main` at run start).

Playwright Chromium (ARM64, chromium-1255 full + headless shell) freshly
installed on runner (cache empty at run start).

Test count: **3,223** (1,546 web + 558 api + 1,119 shared) — +14 vs Run 162's
3,209, fully accounted: `0fd31bd6` +2 web (KeyboardShortcutsModal.test.tsx
Ctrl/Cmd+F cases) + `57ffe943` +12 shared (config.test.ts selector/IDL cases).

Secrets scan: **362 files** on the pre-docs tree; temporary Lighthouse JSON
artifacts (`lighthouse-report.json`, `lighthouse-report-warm.json`,
`lighthouse-report-warm2.json`) removed before the scan — markdown audit docs
remain outside the scanner's extension set; re-validated green on the final
tree before PR.

Retention: 0 reports aged ≥31 days as of 2026-12-10 (30 reports remain,
Runs 133–162 dated 2026-11-19 through 2026-12-08; youngest 21 days old) —
no purge this run. Run 163 adds 1 report → 31 reports dated 2026-11-19
through 2026-12-10 (Runs 133–163); 0 aged ≥31 days.

No actionable Lighthouse optimization opportunities — only known bytes-only
flags (unused-javascript 48,866 B, unused-css-rules 11,391 B) with scores
already at/above threshold; savings>0 (time) audits = 0 on all three passes,
same no-action disposition as Run 106–162.

No app code changes required.

🧛‍♂️
