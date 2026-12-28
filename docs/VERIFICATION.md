# Cleanup release verification

## Automated

Baseline: 238 checks passed before editing. After cleanup, 188 retained checks pass, plus syntax/reference/orphan-source validation. Fifty-two obsolete map-geometry checks were retired with the eight superseded map suites; their reusable harvesting, migration, inventory and fracture coverage was ported to current-world suites. Two new regressions cover collision-array reuse and active dungeon collision delegation.

Coverage includes fixed-step movement/jumps, current prison routes and clearance, two-sided moving doors, ore contact/refill/capacity/magnetism, three-log harvesting and regrowth, tool/weapon gates, arrow collision/embedding, monster AI/death/loot, shields, generated dungeon connectivity/completion at all three difficulties, save migration, mining → dungeon → sleep → reload accounting, and day/night transitions. The vendor replacement exposes the same 422 exports at revision 180. Font packaging round-tripped every TrueType table unchanged. Brand masters and selected references were compared as decoded RGBA bytes after lossless optimisation.

## Actual browser play

Isolated local character on port 4342; production progress was untouched.

- Compared the menu, branding, font and arrival scene with live Build 92. Walked off the transport, through the opening Reception doors, logged belongings, checked in and collected the pickaxe. Reload preserved the assignment and Worn Iron.
- Walked out of Cell 07 to Deepwell, mined 22 resources, sold for 56 CR and forged Tempered Steel for 90 CR. Reload retained 5,966 CR and the upgraded pickaxe from a 6,000-CR test fixture.
- Chopped three separate logs and cleared a tree for 9 timber and 12 Woodcutting XP. Lowering the hidden Timber foundation removed coplanar floor flicker without changing collision height.
- Killed a crawler using sword contact, earned 12 Attack XP and 18 risky credits, walked out to bank and reloaded. Retained 6,018 credits, 12 XP, one kill and zero risky loot.
- Fired a real full-draw bullseye for 6 Archery XP and hit a moving target for 6 more. Checked arrow presentation, skill-book pause and return to play.
- Completed a four-room Scavenger dungeon through the actual main loop, including the Underwarden, buckler HUD and final seal. Earned 152 monster-loot CR plus 80 completion CR and 160 Dungeoneering XP. Reload retained 6,232 credits, 1,181 Attack XP and one dungeon completion. Also checked Lockdown/Blacksite generation and retreat; full harder-run accounting is automated rather than a complete manual playthrough.
- Slept after the completed run. Daily report correctly showed +232 CR, +101 Attack XP and +160 Dungeoneering XP. Woke into Shift 2 and reloaded with 6,232 credits intact. A separate fatigued fixture confirmed the 18-slate/+36-CR report and stamina restoration to 100.
- Checked the menu, settings/reduced motion, HUD and scrollable skill book at 390 × 844. No horizontal page overflow; font loaded. Restored the default viewport afterwards. No console errors were observed during these checks.

## Boundaries

Keyboard/mouse desktop play remains supported; responsive inspection is not a touch-device gameplay test. Touch controls are not implemented. The current live Foundry map has no dungeon gate; the localhost-only workbench exercises the retained dungeon system. No FPS, long-session heap or independent listening benchmark is claimed. No combat costs, yields, speeds or save schemas were rebalanced.

## Reproduce

Run `npm run check`, `npm run build`, then `npm run qa` and open `http://127.0.0.1:4342/dev/`. Fresh fixture links reset only that isolated test origin. Normal development is on port 4317. The production build must contain no `dev/`, `design/`, `docs/`, tests or credentials. Compare the deployed `release.json` and asset hashes with a newly generated `dist/`.
