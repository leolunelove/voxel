# Voxel cleanup report — release 0.93.0

| Measure | Before | After |
|---|---:|---:|
| Project file contents | 32.862 MB | 5.228 MB |
| Files in the working project | 434 | 158 |
| Production release, uncompressed | 2.616 MB | 1.184 MB |
| Production files, including manifest | 100 | 82 |
| Runtime source modules | 87 | 69 |
| All source modules | 92 | 69 |

**Saved 27.635 MB (84.09%) of working-project file contents.** The production release is 54.75% smaller. MB means 1,000,000 bytes. Before includes the old `dist/`; after excludes generated `dist/`, which was rebuilt and tested before removal. Keeping the verified release locally would add 1.184 MB. Git history is preserved remotely and is not included in these file-content measurements. This is a logical-size comparison, not an APFS free-space claim.

## Removed and consolidated

304 former paths were removed, including renamed/consolidated sources and generated output; see [the exact inventory](CLEANUP_INVENTORY.csv). Removed five obsolete ZIP exports, old release screenshots, rejected art/logo directions, Finder metadata, alternate-hosting metadata, the integrated arrival prototype and one-off versioned test pages. Historical textual decisions were consolidated into one clearly marked history document.

Removed 25 superseded map modules after checking the runtime, retained tests and development-tool reference closure. Extracted shared work mechanics into `work-world.js` and a small occupancy-key utility. Retained mechanics, save compatibility and all current Foundry, weapon, monster, dungeon, shield, shift and atmosphere systems. Useful tool/material studies remain under `dev/studies/`; one guarded workbench replaces old fixture pages. No installed npm dependencies, hidden caches, model/audio/video files or large unused runtime textures were present.

## Optimised

- Three.js remains r180 with the same 422 exports. Official minified ES modules reduce the vendor JavaScript from 2,006,568 to 720,024 bytes (64.12%). MIT notice and upstream hashes/source locations remain under `vendor/`.
- Original pixel font: 30,776-byte TrueType → 2,444-byte WOFF (92.06% smaller), with identical table data and 102 glyphs. The editable font generator can still export TrueType.
- Approved transparent brand PNG masters were losslessly recompressed. The chosen logo concept and Iron & Ember mockup retain original resolution and identical decoded pixels in lossless WebP. Runtime WebP branding was already small and remains unchanged.
- Removed repeated per-frame blocker arrays/box clones and ray-obstruction vectors; skipped 32 invisible mote matrix updates per frame. Static/dynamic batching and adaptive resolution remain intact. No FPS or heap-size gain is claimed without a controlled device benchmark.
- Source imports have no manually maintained build-number suffixes. The build now adds one cache epoch from `package.json`, copies only the actual module closure and explicit runtime assets, and verifies references. Checks cover development links and orphan source too.
- Fixed pre-existing coplanar Timber foundation/floor rendering and restored collision delegation for the retained dungeon integration. No yields, prices, movement, attack timings or save schemas were rebalanced.

## Largest retained files

- `design/references/iron-and-ember.webp` — 1.038 MB. Approved visual reference retained at original resolution.
- `design/brand/x-master.png` — 1.027 MB. Approved editable brand master.
- `design/brand/wordmark-master.png` — 0.854 MB. Approved editable brand master.
- `design/references/chosen-logo.webp` — 0.743 MB. Approved visual reference retained at original resolution.
- `vendor/three.core.js` — 0.381 MB. Required pinned rendering engine module.
- `vendor/three.module.js` — 0.339 MB. Required pinned rendering engine module.

## Verification and limits

188 retained gameplay/presentation checks pass, plus syntax and project-reference validation. The baseline passed 238 checks; 52 obsolete map-layout checks were retired and two current-world regressions added. [Detailed browser evidence and test boundaries](VERIFICATION.md) cover intake, moving doors, mining/selling/forging/reload, all-log harvesting, melee/banking, fixed/moving archery targets, a complete Underwarden run, harder-run generation/retreat and post-run sleep/day rollover. Desktop and 390 × 844 responsive layouts were inspected; no console errors were observed.

Mobile touch gameplay is not implemented. The current Foundry map has no public dungeon gate; the complete retained system is exercised through the isolated development workbench. Longer sessions, physical-device profiling and independent listening checks remain useful. A tree-shaken engine bundle could reduce cold-load requests further if measurements justify adding a build dependency.

The authoritative source is this project root. `npm run check` verifies it; `npm run build` recreates the disposable production release. `.gitignore` excludes build output, exports, caches, logs and local credentials. No full-project backup or Git history rewrite was created.
