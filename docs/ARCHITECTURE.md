# Current architecture

There is one authoritative prison: `FoundryWorld` in `src/game/foundry-world.js`, built by `foundry-prison.js` and its arrival, courtyard, mine and skill-wing builders. `WorkWorld` supplies shared materials, three-log harvesting/regrowth, ore visual updates, gates, ray obstruction and refill timing. Superseded campus/strict/four-mine renderers are removed; their useful mechanics tests now exercise the current world.

`rules.js`, `camp-rules.js`, `hunt-rules.js`, `dungeon-rules.js`, `shift-rules.js` and other rules modules remain independent of Three.js/DOM/audio. Save migration fields and legacy equipment validation are retained intentionally. Presentation never grants inventory or XP.

`main.js` composes the game and coordinates a fixed 120 Hz player simulation with display-frame interpolation. Keep input, camera motion and weapon presentation independent. Mining completion follows actual contact; pickups reserve inventory before their magnetic arrival. Block refills defer while the player occupies Deepwell and never move the player.

World geometry and moving props share materials, cached procedural textures and instanced immutable scenery. Doors and targetable actors are excluded from static batching. Door leaf collision follows their transforms. Blocker boxes and the ray-obstruction vector are reused; invisible Foundry motes do no per-frame matrix work. The existing adaptive resolution and nearby-light budget are retained.

`src/engine/feedback.js` owns viewmodel tools, cracks and impact effects; `archery.js` owns swept projectile hits. `hunt.js` owns monster AI, telegraphs, knockback, death and loot. The yard grille and staircase in `foundry-underblock.js` share dimensions, clearance, floor heights and seal detection with `underblock-entry-rules.js`. The seal and the local workbench use the same generated dungeon, combat and reward logic.

`src/ui/` presents state and requests mutations through callbacks. Menu/office/skill screens pause simulation and clear held inputs. Public pages have no diagnostic global or QA position output. Local diagnostic inspection is opt-in with `qa=1`, and dungeon fixture events additionally require port 4342.

The dependency-free build copies an explicit public-asset allowlist and the actual module closure. It verifies imports/local references and writes hashes. Reference checks also cover every retained test and development study and reject orphan source modules. Procedural geometry, textures and sound synthesis are editable code, not missing source assets.
