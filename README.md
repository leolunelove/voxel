# Voxel

A single-player prison game set in Block 07: arrive by transport, register at Reception, collect an issued pickaxe and report to Cell 07. Mine Deepwell, sell at the Pay Office, unlock separate labour wings and improve your tools. Return to your cell to rest and review the shift.

## Develop

Node.js 22+ and Python 3 are sufficient. No npm packages need installing.

```sh
npm run dev       # http://127.0.0.1:4317
npm run check     # syntax, reference checks and regression tests
npm run build     # reproducible production release in dist/
npm run qa        # isolated workbench at http://127.0.0.1:4342/dev/
npm run font      # rebuild the original pixel font
```

On macOS, `Play Voxel.command` also starts the development server. Edit root/source files; `dist/` is disposable generated output and is never authoritative. Remove it after deployment if local storage is a priority.

## Controls and saves

WASD moves, Shift sprints, Space jumps and mouse looks. Without pointer lock, hold RMB to look. Hold LMB to mine, chop or swing; draw a bow by holding and release to fire. E interacts, Tab opens skills/routes, Escape pauses, Q switches combat weapons and R returns to the yard, forfeiting risky monster loot. E at your assigned bed rests; L reviews the last shift report.

Credits, inventory, equipment, skill XP, intake, stamina and shift reports save locally in this browser. Reload forfeits unbanked monster loot. Saves on localhost and the live domain are separate. Use the menu's reset control to start a new character.

Keyboard and mouse desktop play is supported. Responsive menu/HUD layouts are provided; touch controls and mobile gameplay are not implemented. At prison level 5 (200 blocks), use Tab → Underblock to reach the southwest yard gate. Descend to the Warden seal, cycle difficulty with F and enter with E. Clear every room and claim the gold exit with E. R abandons the run and forfeits its loot.

## Structure

- `src/game/`: pure rules, the authoritative Foundry layout, work mechanics, combat and dungeon systems.
- `src/engine/`, `src/ui/`: rendering, controls, feedback and presentation.
- `assets/`: only runtime brand exports and the compressed pixel font.
- `design/`: approved references and original brand masters; excluded from deployment.
- `dev/`: isolated gameplay fixtures and useful model/material studies; excluded from deployment.
- `tests/`, `scripts/`, `tools/`: regression coverage, build/reference checks and editable font generator.
- `docs/`: current architecture, progression, verification and cleanup report. Superseded notes are consolidated under `docs/history/`.
- `vendor/`: pinned official Three.js r180 modules, provenance and MIT licence.

## Deploy

The GitHub Pages workflow verifies and builds the game, then deploys only `dist/` in a separate dependent job. The release includes `CNAME` for `voxel.leolune.fun`, `.nojekyll` and a SHA-256 manifest. Git history is retained; old maps and releases can be recovered from earlier commits without keeping duplicate working copies. No accounts, server, analytics or remote gameplay dependencies are required.
