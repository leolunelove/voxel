# Historical development record

Superseded notes, retained for design decisions and migration context. Current architecture is documented in ../ARCHITECTURE.md.


---

## BUILD_58.md

# Build 58 — Block 07 courtyard

The compact yard now has a two-storey cellblock facade, barred upper windows, guard walkway, worn paving and drains, shift noticeboard, water point, storage and a forge flue/tool rack. The Deepwell entrance has a timber portal, safety markings and stronger metal structures at later mine stages. New lamps follow the existing day/night cycle. Repeated courtyard masonry is instanced.

Main routes, plot bounds, stairs, mining rules, equipment and save keys are preserved. Route regression coverage includes all three expansion stages, both side rooms, the hunting gate, shops and the bed.

Validation: 101 automated tests and static release checks pass. Visual browser and hands-on input QA remain unverified because browser access to the public domain is blocked by the client.


---

## BUILD_59.md

# Build 59 — Timber allotment and training wings

The forest now reads as a prison nursery with salvaged greenhouse framing, watering run, timber shelter and soil circles. Expansions add irrigation and a potting bench. The covered archery hall has numbered lanes, timber butts/backstop, roof supports, equipment racks and warm lamps. The condemned exercise yard has a scuffed court, barred recesses and rust-red wall strips.

The footprint, forest unlock, plot capacities, target positions and combat balance are unchanged. Decoration is instanced where repeated. Routes to trees, all shooting lines, the monster pursuit area and retreat route have regression coverage.


---

## BUILD_60.md

# Build 60 — The condemned service descent

The existing west wing now contains eight real 0.375-block steps to a landing three blocks below the yard. Retaining walls, rails, tunnel supports, pipes, barred recesses and a heavy sealed door make the descent part of the prison. Amber lights give way to cold green fixtures below. Underground lamps stay lit through the day/night cycle; light and fog transition with depth.

E enters and F changes difficulty at the lower seal. The old upper-floor activation area has been removed. Dungeon generation, combat, rewards and save keys are unchanged. The stairwell is inside the previous room footprint.

Regression checks cover descent and ascent without jumping at 30/60/120 Hz, seal height/proximity, retaining walls, the end door and clear entry routes.


---

## BUILD_61.md

# Build 61 — Buried prison rooms

All dungeon rooms are now roofed and connected by framed service passages with overhead conduit and threshold markings. Intake has receiving counters and barred service windows; Cellblock has sealed cell fronts; the cistern has pipework, hanging growth and shallow perimeter water; the forge has banked wall furnaces; the vault has brass-framed panels and ceiling coffers.

Room lighting and fog use restrained, related palettes. No flicker or bright floor rune competes with enemy windups. Repeated architecture is instanced; labels and geometry are disposed on run exit. Decorative geometry stays outside a seven-block-wide fighting square, with open generated doorways and unchanged enemy positions, progression and rewards.

Validation: 110 automated tests, including combat-space geometry, bow sightlines, connected passage routes, atmosphere state isolation and texture cleanup.


---

## BUILD_62.md

# Build 62 — Bow space and release

The visible arrow and projectile now use shared bow-space geometry. The arrow rests above the grip, pulls back along its aiming axis, and extends toward the crosshair rather than pointing parallel to an offset camera ray. Its screen-space muzzle is mapped from the 48-degree item camera to the game camera. Launch converges on the exact reticle ray, compensates gravity, retains tier speed and respects foreground walls. There is no enemy aim lock.

The draw raises a stable bow on the left, exposes the shaft and feathers, and bends attached limbs and two three-dimensional string cords. Release snaps the arrow out in 26ms, followed by short string oscillation and restrained forward recoil. Wrapped grip and arrow shelf add depth. World arrows have heads and feathers. Draw/release sound scales with charge, wall impacts have a separate thunk, and a two-degree focus zoom eases in without changing mouse sensitivity. Reduced motion keeps the draw readable.

114 checks cover rig attachment, reticle convergence, visible/real muzzle alignment at different FOV/pitch/yaw, framing on narrow/wide views, ballistic accuracy, jumping-height bullseyes and foreground occlusion, alongside existing progression and combat tests.


---

## BUILD_63.md

# Build 63 — Iron & Ember

The selected achievable art-direction mockup is now the courtyard's material and UI reference. Charcoal masonry, rust-red closed cell doors, amber fixtures, a larger timber-and-iron Deepwell portal, orange safety lanes, sparse wall patches and conduit replace the green yard palette. The existing compact plan and plot progression remain intact.

The cellblock has a usable half-block stair and solid upper gallery. New portal side walls keep the existing mine stair opening clear. A parked ore cart sits beside the approach. Both masonry passes use instancing. Sun shadows use a bounded 1024 map, refreshed four times per second; ore blocks do not cast shadows.

The HUD uses charcoal panels and amber borders with stamina bottom-left, tools centered, and haul bottom-right. Combat stats appear only in relevant areas. The center wayfinding billboard was removed so the mine silhouette stays visible. Menu and Exchange panels share the palette.

Validation: 115 checks pass, including all plot-stage routes, mine stairs, tree approaches, archery lanes, bed and side-room access, and actual movement up the new gallery stair. Browser verification on local preview: walk to mine, hold mining, ore collection, jump input, Exchange sale, pause/reload and saved credits/gear/plot tiers. No browser console errors observed. Gameplay balance and tool animation files are unchanged except cache versions. This is an in-engine interpretation of the mockup, preserving the existing map orientation, not a pixel-identical reconstruction. Low-end device and mobile performance are not benchmarked.


---

## BUILD_64.md

# Build 64 — Light on the stone

Three bounded amber spotlights now illuminate the mine jambs and a cell facade, with one static 512px shadow map. These work lights remain at half strength during the day and rise continuously to full strength at night. Existing night-only lamps keep their schedule. Older yard floods are reduced so they do not erase local contrast; their color is warmer. Lamp panes use untone-mapped amber materials, avoiding exposed white rectangles. Cool sky fill, a small night readability fill and lower daytime ambient create separation between warm work areas and cool masonry. Dungeon fill stays unchanged. The single-line mine sign is centered and larger.

116 checks pass, including a regression for work-light day/night behavior and amber lens color. Local browser preview inspected at sunset and after nightfall with clear entrance pools, readable paving and no console errors. Layout, collisions, progression, save schema and tool animations are unchanged. Hardware performance has not been benchmarked; only one additional small shadow map is used.


---

## BUILD_65.md

# Build 65 — Cellblock home and game menu

Cell 07 now occupies the eastern ground-floor cell beneath the gallery, with an open rust-red door, bed, desk, barred rear window and warm interior lamp. The old freestanding room and entrance dressing are removed. Rear facade and collision bounds are carved only for the new cell. Bed proximity and wake coordinates move together; the sleep/save format is unchanged.

The title screen is a single action stack over a framed view of the actual prison. A large Voxel Prison title, Continue/Start shift, Exchange, Settings and Controls replace the two-column promotional layout. Pause shows Resume shift. Save details are secondary. Settings and a concise control grid share the charcoal/amber palette, with focus outlines and reduced-motion hover behavior.

Validation: 117 checks pass. Collision checks cover all plot stages, the new threshold, wake position and physical bed, the cleared old room, gallery and all existing work routes. Local browser: Continue, Settings/back, Controls/back, pause/resume; walked into the new cell, slept, inspected the daily report and began shift 5 with 100 stamina and credits/gear retained. Menu checked at desktop and 390x844 with document width 390 and 320px buttons. Viewport restored afterward. No mobile gameplay or device performance claim is made.


---

## BUILD_66.md

# Build 66 — Breathing room

The mine and forest plots move six metres north as complete working areas. The yard gains a six-metre-deep paved forecourt, increasing the space between the work portals and cellblock by roughly 38%. Plot dimensions, ore weights, tree counts, expansion costs and tool rhythm stay unchanged. The forest gate, trees, nursery, fences, mine stairs, entry facade, lamp pools and perimeter follow the new coordinates. Cell 07, combat rooms and side entrances stay in place. The shop canopies are raised 1.2m to open sightlines; faded muster lines give the added paving scale without adding obstacles. The menu camera faces the relocated work frontage.

118 checks pass, including crossing the new forecourt, locked/unlocked forest access, all mine stairs, all plot-stage routes, archery lanes, cell sleep/wake access and the gallery. Static build verifies all local assets. Progress save formats are unchanged; the game does not persist a player position or mined-hole map across reload, so no position migration is required.


---

## BUILD_83.md

# Build 83 — A new arrival

Integrated the approved transport/reception art preview into the actual prison. The same source now supplies the preview and production architecture. Horizontal distances are 28% shorter and architectural heights 10% lower, while the player and officers keep adult proportions.

Property logging and registration happen at an occupied reception counter. Its real rear doorway opens into staffed tool control; collecting the displayed pickaxe releases the exit to the yard. Cellblock A is rebuilt at one-storey scale with real-sized beds, lockers, writing shelves and individual warm lights. A direct supervised passage replaces the long detour from the yard. Cell 07 remains the rest/wake location.

The opening uses brief contextual captions, one current objective, quiet controls and a transport-backed entry menu. Heavy HUD elements return for the work loop; residential/processing interiors stay calmer. Existing character saves, intake stage ordering, credits, skills and tool ownership remain intact. Replay arrival keeps earned progress.

Validation: 189 main tests and 3 art-preview tests pass; verified static release contains 84 files (2.37 MiB). Browser-played bus aisle and stairs, property logging, registration, tool pickup, direct Cell 07 route, north exit and mine ramp, hold-to-mine and magnet pickups, jump, reload, first sale, sleep summary and next-day wake. The test haul saved 12 Slate, sold for 24 CR, reported +8 Mining XP, and retained shift 2, 24 CR and full stamina after waking/reloading. No browser warnings/errors in that playthrough. Audio quality and subjective play feel still benefit from the player's review.


---

## BUILD_84.md

# Build 84 — A readable work block

Deepwell is relocated 22 metres east, directly across the courtyard, instead of behind the old northwest dogleg. Ore generation, canonical block identities, drop values, upgrades and permanent ramp geometry remain unchanged. Rendered ore and collision coordinates are translated together. The work chamber has solid retaining faces, a supported roof, suspended task lights and a guarded ramp.

The courtyard now has complete, human-scale frontages using reception's material palette: Deepwell north, Cellblock A through the west inspection passage, Pay Office east and processing south. The obsolete north cell exit is closed. Overlapping floor surfaces and the old courtyard foundation outside the walkable footprint are removed. Barred windows, plinths, cable runs, drains, benches, roll-call marks and actual doorway signage support the layout. Amber and pale route lines stay on traversable ground.

First-shift guidance follows real doors and landings, turns its arrow with the view and switches to the Pay Office after collecting a haul. Returning players spawn facing the new mine entrance. Saves, skills, credits, gear and timber allocations are retained.

The menu is rebuilt around the real player view with a clearer hierarchy, saved-shift information, useful controls and a guarded reset. Begin/Resume fade the interface away and hand off the same camera position, direction and FOV. Input stays gated during the brief handoff; pausing cancels it safely. Controls copy reflects the current map.

Validation: 198 main tests pass, including guided portal routes, all mine upgrades, translated ore collision/removal, permanent ramp ascent/descent, tree allocations and camera handoff/cancellation. Browser-played arrival, processing, tool issue, Cell 07, direct mine approach, mining/magnet pickups, Pay Office sale, reload, return to bed and daily summary. The test haul was 6 Slate / 12 credits / 4 Mining XP. The summary and next-day wake were verified. A local mine-view render sample recorded about 9.1 ms mean and 82 draw calls; this is a local sample, not a device-wide FPS guarantee.


---

## BUILD_85.md

# Build 85 — Strike the stone. Stamp the record.

Pickaxe mining commits a fixed amount of work on each actual impact, rather than accumulating damage invisibly between swings. Worn iron needs two contacts for starter slate; tempered steel needs one. Better picks also recover faster. Hold-to-mine remains the control. Release, pause and retargeting discard partial work. Other tool and combat rules retain their existing behavior.

Each block impact briefly arrests only the viewmodel, followed by sharper pitch recoil. Contact pulses the reticle; fracture stages advance on the blows. Material-colored chips have a larger break burst and a bounded lifetime/count. Ore bursts outward before a staggered magnetic return. Short material-specific impact recipes now have a fuller low-frequency body and a separate crumble tail; pickup tones are rate-limited to avoid a stack of simultaneous beeps. Resource counts, reservation/snapshot safety and ore values are unchanged.

The menu is an animated Block 07 admission record with barred insignia, numbered controls, a registered tool field and an intake/clearance stamp. New arrivals and returning prisoners receive different copy and record states. The original same-camera Begin/Resume handoff remains. Reduced motion disables the paper motion.

Validation: 201 tests pass, including no work between contacts, contact count differences for the first upgrade, retarget/release reset, pickups and save snapshots. Browser-played the menu, Begin, processing, tool issue, Cell 07, mining, jumping, collection and reloading. A 10-item Slate/Copper haul survived reload, sold once for 32 credits and persisted after another reload. Sound synthesis was exercised by the game; subjective listening and player feel still need the user's review.


---

## BUILD_86.md

# Build 86 — Timber Detail contact and payoff

Axe work now commits on contact, with three starter-hatchet chops, two steel chops or one jade chop per log at full stamina. Better axes recover faster. The axe's own forward pitch and supported grip retain the reticle-aligned working edge, with tool-only impact stops and recoil; camera and locomotion remain independent.

Hits throw thin grain-shaped splinters and deepen anchored wood notches, including a newly struck side of the same log. Each tree still requires all three individual trunk blocks. The final log releases a bounded leaf burst, a short layered canopy collapse, a heavier wood-split/rustle sound and a timber/XP payoff panel. That panel reports the existing yield and XP; it does not award additional resources. Stale partial-cut toasts are cleared. Regrowth timing, satchel reservation and saved values are retained.

Validation: the full rule/geometry/regrowth/save suite passes. New tests cover contact-only cutting, three/two/one-hit axe progression, release and retarget reset. Browser-played an isolated level-two character through the checkpoint, cut all three logs with the starter hatchet, observed the canopy/leaf payoff, collected nine timber worth 36 credits, jumped/moved, forged a steel axe for 85 credits and reloaded with 915 credits. Live user saves were untouched. Steel contact timing is covered by rule/pose tests; a second browser pass was interrupted by an automation timeout. Sound synthesis was exercised; subjective audio and feel remain for player review.


---

## BUILD_87.md

# Build 87 — Sword contact and Containment

Melee now drives a readable diagonal strike through the reticle, holds briefly at contact, follows through and returns to the right shoulder. A successful strike pauses only the held sword for 42ms (60ms on a kill), with backward recoil. The gameplay camera and player physics remain independent. Changing tools resets the previous swing so an axe cycle cannot become an immediate sword hit.

The blade has a small surface-tested sweep around the crosshair. Centre contact has priority; peripheral samples must still intersect an actual enemy mesh within 3.05 units and pass the world obstruction check. The viewmodel follows that contact with bounded correction. Hits create short, directional steel fragments and layered transient/body/armour audio. Damage appears briefly beside the reticle. The combat arrival banner is compact, the unrelated mining order is hidden during combat, and target text sits below the fighting view.

Regular monsters flinch, flash, recoil along the hit direction and lose their current windup. Ironbacks resist knockback; bosses retain their attack windups. Finishing blows kick back into a weighted collapse before shrinking away. The existing magnetic loot tokens remain presentation only. A short prison-styled defeat notice reports the existing Attack XP and credits at risk; it awards nothing.

## Current-map integration

The foundry prison had `inHunt` permanently false and an empty spawn list. Reconnected combat through a new compact Containment hall off the courtyard's south-east gate. Access opens after 60 blocks mined (Prison Level 3); legacy Attack progress also preserves access. A short roofed dogleg reveals the barred holding hall, using the current prison materials and lighting. Nearby enemies activate before distant threats. Walking back into the safe passage still banks loot exactly once. Mining, intake, Cell 07 and Timber Detail routes remain unchanged.

Sword and bow hotbar slots and their forge cards return once combat clearance is unlocked. The unavailable dungeon shield card stays hidden in this campus. No dungeon or archery wing has been added in this release.

## Validation

- All 213 syntax/rules/presentation checks pass via `scripts/check.mjs`.
- Geometry tests cover narrow/wide sword framing, exact reticle contact and a camera moving, turning and changing height independently of the swing.
- Contact tests cover 30/144Hz cadence, tool switching, real surfaces, reach, obstruction, regular/boss interruption, bounded effects, reduced motion and one-time rewards.
- Route tests cover the locked/open checkpoint, the complete dogleg in both directions, player-sized doorways and all three monster spawn positions.
- Chrome with an isolated local character: walked from the yard through the gate and passage; killed a crawler with the starter sword (12 Attack XP, 18 CR at risk); paused; returned through the doorway to bank; reloaded and confirmed 1,018 credits, 12 XP, one kill and zero risky loot.
- Continued to Deepwell, descended the permanent ramp and mined 12 slate drops worth 24 CR. Opened the forge and checked the visible, level-gated sword upgrade.
- The initial browser run exposed a doorway mob and ended in defeat; reduced distant enemy activation before the successful run.

A separate local checkpoint fixture was used for the final player-height sword/HUD inspection and another successful kill. It changes only the local spawn point, not encounter or reward rules, and is excluded from the deployed build.

Browser automation had variable input/observation latency. This is a functional and visual contact pass, not a hardware frame-time benchmark or an independent audio audition. Boss interrupt resistance and upgraded sword behavior are covered by tests; a full dungeon boss run was not browser-tested.


---

## BUILD_88.md

# Build 88 — Bow tension and monster contact

The visible arrow now rests on the string, pulls farther back during a full draw, and snaps forward on release. Limb flex and release recoil are stronger. A first-frame release clamp ensures a 30 or 20 Hz frame cannot skip the short visible arrow launch. The visible muzzle and world projectile still share the same projected position; arrows aim at the reticle with existing gravity, tier speed and damage.

Full-power shots deliver a longer, stronger directional flinch and knockback. Ironbacks resist the push; bosses retain windups and heavy resistance. Embedded arrows follow the actual struck limb, ring briefly at contact, and stay for up to 30 seconds, with a six-arrow cap and cleanup on death or reset. No whole-world freeze or camera kick was added; locomotion and look remain independent. Existing deliberate draw movement slowdown remains.

Bow hits share the readable damage number and finishing-hit treatment. Kills display Archery XP and loot at risk, clear stale toast messages and temporarily hide the overlapping aim label. The Containment panel now displays the equipped bow and Archery progress when appropriate. Existing charge-scaled impact audio, armour responses, sparks and magnetic loot are retained.

## Validation

- 215 automated checks pass, including draw/release geometry, arrow-to-muzzle alignment, multiple aspect ratios and upgraded bows, slow-frame release visibility, wall obstruction, embedded arrows following moving/rotating targets, capped effects, boss resistance, movement and save rules.
- Chrome, isolated local checkpoint using the real game: two full-draw shots killed a crawler at full health, produced 12 Archery XP and 18 credits at risk, and visibly left arrows lodged through the death reaction.
- Reload preserved the kill and 12 Archery XP; unbanked loot cleared as designed. A follow-up shot and jump confirmed the corrected Archery panel and independent player movement. Pause/resume worked.
- The checkpoint changes only the local spawn location and is excluded from deployment. Production character progress was not reset.

This is functional and visual browser validation, not a hardware frame-time benchmark or an independent audio audition. A full dungeon boss run was not manually replayed; its resistance is covered by automated checks.


---

## BUILD_89.md

# Build 89 — Bow Qualification wing

A new eastern wing is connected to the compact courtyard. Clearance 4 (120 mined blocks) opens its brass checkpoint. Existing Archery XP also preserves access. A roofed dogleg passes the armoury and reveals a long shooting hall with three numbered lanes, timber baffles, backstops, issue racks, a supervision window, dedicated task lights and a marked return route. The lane depths differ: Foundation, Tracking and Qualification.

The first target is stationary. Two rail targets move laterally at distinct speeds. Arrows remain attached to the moving target for six seconds; the retained-arrow effect is capped. Hits award the existing accuracy XP plus two XP for a moving target. The source of the shot must be behind the gold firing line; walking downrange cannot farm close-range qualification points. Target movement is based on elapsed simulation time, and all coloured rings and lodged arrows follow the same carriage. Pausing stops the simulation. Bow draw, recoil, ballistic gravity, upgrade stats and monster impact behavior remain intact.

The range automatically equips the bow. Its HUD explains scoring and the firing line, reports hits beside the reticle, and hides unrelated work-upgrade hints. The existing Archery forge and save schema are reused. No map reset or character reset is required.

## Validation

- All 219 checks pass. New coverage includes clearance and legacy access, player-width collision along the entire route in both directions, masonry boundaries, all three firing positions, bounded target motion, moving rings, accuracy XP, arrows following carriages, firing-line enforcement and wall obstruction.
- Chrome with an isolated local character: hit the Foundation target; hit the moving Tracking target repeatedly (36 to 46 Archery XP); walked back through the complete dogleg into the yard; opened the forge and bought the Steel recurve for 90 credits; returned to Deepwell and mined six additional slate drops; paused successfully.
- Reload confirmed 54 Archery XP, the Steel recurve, 928 credits and 18 slate drops.
- Local checkpoint changes only spawn position and is excluded from deployment. Production progress was not reset.

Browser testing is functional and visual, not a hardware frame-time benchmark. The existing eight-light budget and static scenery batching remain in use. Moving targets add only three updated base meshes and nine rings.


---

## BUILD_90.md

# Build 90 — Directions, safe refills and the Foundry identity

Navigation follows ordered physical portals rather than broad coordinate conditions. First-shift guidance no longer sends an off-centre player inside Deepwell back to the yard. The Tab skill book includes destination buttons for Deepwell, Pay Office, Cell 07 and the unlocked labour wings. Directions follow the correct doorways, permanent ramp and wing doglegs, including returns from other activities. A clearer Cell 07 aisle sign identifies the assigned doorway. No movement, tool contact, mining power or reward tuning changed.

Mine elapsed time begins with excavation. A depleted or aged seam starts a warning, then waits while a player remains in Deepwell. Work can continue through the pending state. The refresh runs after the player walks out, preserving their position, haul, gear and progression. The automatic reset handler no longer calls player.home(). Manual fresh-seam requests made from the mine queue the same safe reset. Pausing does not advance reset timing.

The approved Foundry wordmark is installed in the menu; its orange-centred X is used in the HUD and favicon. Transparent PNG masters are retained locally in art-direction; small WebP runtime versions add approximately 55 KB total.

## Validation

- Full syntax and gameplay suite includes real player-width route traversal through Cell 07, mine ramp, Pay Office and all three skill wings, in both outward and return journeys. Added cases cover the reported off-centre Deepwell arrow, overshot turns, pausing, untouched-seam age and repeated occupied-refill deferral.
- Real-world traversal checks caught and corrected a ramp railing corner, a yard signpost collision and Pay Office wall/approach errors before release.
- In-app browser, isolated local checkpoint: selected Deepwell directions in Tab, walked to the mine, held to break three blocks and collected 14 resources worth 52 CR. The checkpoint advances the seam age after the first break solely to exercise the normal reset rules quickly.
- Countdown reached zero with 81 blocks remaining, three excavated and waiting=true. The character stayed at the exact position (2.99, 2.65, -11.83); the removed blocks remained absent and the haul stayed intact.
- Walked out normally: reset restored all 84 blocks while the player was at (6.58, 2.65, 6.20), without teleporting to the spawn. Continued to Pay Office, sold the haul, paused and reloaded; 202 credits persisted (150 test credits plus 52 earned).
- Inspected the new menu wordmark visually. The checkpoint, accelerated test age and debug outputs are excluded from the deployed game. Production progress was not reset.

Chrome automation was unavailable this turn; functional browser checks used the in-app browser. Automated traversal covers the full new direction network; not every wing was manually walked again. This was not a hardware frame-time or independent audio test.


---

## BUILD_91.md

# Build 91 — Reception and tool issue reach

Reception now accepts interactions along its accessible counter frontage. Property logging and officer registration use the same front-of-counter standing area, so players can complete the two steps in place. Tool Control accepts the clear approach and walkable side of its issue counter, including positions that the old 1.85-unit point radius missed.

A shared intakeInteraction result supplies both the E handler and visible action prompt. Ready states use a stable brass-edged panel and larger E key. Outside reach, the panel and attempted interaction explain where to approach rather than repeating a generic objective. There is no crosshair or facing requirement. Bounds exclude the staff side, property cage, roof and the far side of the Tool Issue doorway. The processing order and one-time stage advancement remain enforced. Officer captions stay in-world; the property officer now correctly tells the player to remain at the counter.

## Validation

- 232 syntax/gameplay/presentation checks pass, including new frontage positions, sequential registration from the same position, approach and overshoot at Tool Control, wrong side/height/closed-door rejection and saved stage advancement.
- Physical-world tests verify the widened areas contain player-width standing positions at the actual Reception and Tool Control counters.
- In-app browser with an isolated fresh character: started at (5.8, 2.65, 56.8), outside the old officer hotspot; saw E / Log belongings, pressed once, saw E / Check in with duty officer, and registered from the exact same position.
- Walked through the unlocked Tool Issue door; at (9.35, 2.65, 49.35), the clear E / Collect assigned pickaxe prompt appeared. Pressing E advanced to the Cell 07 assignment, registered Worn Iron and opened the release gate. Pause remained functional.
- Reload preserved the registered Worn Iron and Cell 07 assignment. Continued through the release passage, registered Cell 07 and mined a first haul of 10 resources worth 32 CR with the issued pickaxe. Walked back to Pay Office, sold the haul for 32 CR, paused and reloaded; the 32 credits, registered tool and labour clearance persisted.
- The checkpoint changes only the isolated test spawn. It is excluded from deployment; production character progress was not reset.

## Deployment

The first publishing attempt uploaded the artifact before GitHub indexed it; rerunning the combined job created duplicate named artifacts. Build and deployment now run as separate dependent jobs, following the deploy-pages recommendation. A failed deploy can reuse the verified build without another upload.


---

## BUILD_92.md

# Build 92 — Opening doors and walking directions

Reception now has two steel leaves that swing on actual hinges when the player approaches from either side. Cell 07 has an assigned, opening door rather than a slab permanently parked beside the entrance. Door status lights change with clearance and approach, and restrained hinge/latch sounds accompany nearby opening and closing. Other cells remain secured; Tool Control, release and skill gates retain their progression locks.

Door motion uses a frame-rate independent update and separate opening/closing distances. The threshold stays open while a player passes or pauses. Collision boxes follow the moving leaves; closed panels are solid. Dynamic leaves are excluded from static batching. Reduced motion snaps to the same safe open state. Doors freeze with the simulation on pause.

Amber floor chevrons and a small walking-direction plate lead to the next real corner or doorway, from the transport aisle and stairs through Reception, Tool Control, Cell 07 and the first mining/selling assignment. After the first shift, selected Tab destinations use the same physical routes. The arrow turns with the view; distance and checkpoint name remain visible. Indicators hide at an actionable intake counter, during mining/combat and outside gameplay. They use one five-instance mesh with depth testing rather than lights or a post-processing effect.

## Validation

- 238 syntax/gameplay/presentation checks pass, including door hysteresis, frame-rate equivalence, reduced motion, clearance, real walking collision and two-sided passage through Reception and Cell 07.
- All existing first-shift and skill-wing routes still fit the real player collision body. The new arrival targets follow the bus exit, steps, portico and physical Reception doorway.
- Actual in-app browser on an isolated localhost origin: left the transport by its stairs, followed the new plate, watched Reception swing open, walked through it, logged belongings, checked in, collected the pickaxe and followed the release passage to Cell 07.
- Walked through Cell 07 from the inspection aisle, registered the cell, paused and reloaded. The registered pickaxe and labour clearance persisted. Walked out through its operating door after reload.
- Continued to Deepwell, mined three blocks for 18 resources, followed the exit ramp, reached Pay Office and sold for 36 CR. Pausing and reloading preserved all 36 credits and the registered tool. Production saves were not reset.
- Final browser screenshot verifies the guide and controls have separate space. Added no lights or external assets. Hardware frame-rate and independent audio listening were not benchmarked.


---

## BUILD_HISTORY.md

# Voxel — Block 07

A local, single-player prison work-yard game. A mine, forest, melee yard, archery room and an entrance to newly generated dungeons.

## Play

Double-click Play Voxel.command on macOS. It starts a local server on http://127.0.0.1:4317. Keep its terminal open. Alternatively, run python3 -m http.server 4317 --bind 127.0.0.1 from this folder.

WASD move; mouse look (right-drag in the embedded browser); hold LMB to mine, cut trunk blocks or attack; arrow keys also look; Space jump; Shift sprint; E Exchange; M plots; I cargo; R yard (forfeits unbanked monster loot); Escape pause. The correct tool equips automatically. Tab opens/closes the skill book and pauses play; Escape also closes it. Archery: hold to draw, release to shoot. E at the west lobby rune enters a fresh dungeon; E at its final seal completes a cleared run.

## Current slice — build 44

- Sword and bow forging: four visually distinct tiers gated at Attack/Archery levels 1,2,4,7. Upgrades cost90/340/1100credits, equip permanently and survive defeat/reload. Swords gain damage; bows gain draw speed, projectile speed and damage. Q switches between them during hunts or dungeon runs. Ranged monster kills award Archery XP and risky loot.
- Bow has a forward-facing aim pose at every draw amount, with string/nock pull, limb flex, release recoil, brief empty nock and a dedicated release sound.
- Permanent east Archery Range with a solid bow, drawing string, real swept-collision arrows, bullseye XP and saved Archery progression.
- West Underblock lobby: E generates a new four- or five-room dungeon each run, with connected corridors, room encounters, route guidance and a final exit seal. Clear every enemy and reach the seal for Dungeoneering XP and banked loot. R abandons with no completion XP and forfeits loot. Unfinished instances reset on reload.
- Tab skill book: Mining, Woodcutting, Attack, Archery and Dungeoneering levels, XP progress and total level. Work XP derives from saved counts (4 per block,12 per felled tree); all existing progress is retained. The book pauses combat and movement.
- Old Exercise Yard through the south gate: two monster types, 100 HP, Attack XP and levels, sword auto-equip, raised-arm attack windups, warning rings, backstep/jump dodging, hit stagger/knockback, falling defeats and respawns.
- Walk out to bank monster rewards. Defeat, emergency retreat or reload forfeits all unbanked monster loot; ore, timber, tools, banked credits and Attack XP remain safe. Heal outside the hunting yard. Pausing freezes combat.
- One compact yard with a mine and a forest, rather than separate mine destinations.
- Three mine stages expand the same excavation, deepen it and reveal richer ores.
- Forest opens at level 2, after 20 mined blocks. Three farm stages grow from 3 to 6 to 10 trees.
- Two trunk blocks must break before whole-tree felling; magnetic timber, visible sapling regrowth and four axe tiers.
- Six pickaxe tiers, nine resources, 96-slot starter cargo and ten satchel expansions.
- Solid 3D pickaxe, axe and sword, with contact-driven strikes.
- Original local Voxel Pixel font, beveled stone/wood menus, matching tool icons, selected-tool hotbar and segmented meters.
- Plot and tool upgrades share the Exchange. The HUD points to the cheapest available next upgrade.
- Automatic mine replenishment with a five-second warning; stairs provide a walking exit.
- Local save migration retains old credits, tools, satchels and cargo, converting mine permits into plot stages.

No installation, CDN, cloud account or multiplayer is required. Three.js is vendored. Sound is procedural. Terrain and tree edits replenish on reload; permanent purchased upgrades remain saved.

## Verification

Run node --test tests/*.test.js. The current suite has 68 passing tests. See docs/COMPACT_YARD.md and docs/VERIFICATION.md for checks and limits.

tests/camp-preview.html is a read-only visual comparison of the three expansion stages. It does not access gameplay saves.

Voxel Pixel is an original bitmap-outline font generated by tools/build-pixel-font.py using the Python standard library; its font file is bundled locally.


### Build 45 — Underblock contracts
At the west entrance rune, press F to select Scavenger, Lockdown or Blacksite; E starts a fresh run. Preview shows enemy health, loot multiplier and the completion chest (80 / 220 / 500 credits). Higher tiers also increase damage and Dungeoneering XP. Cellblock bars, green cistern vines, ember floor inlays and a violet Warden vault distinguish chambers while preserving clear corridors. Every run ends with the crowned Underwarden: its gold warning ring marks a heavy attack that resists interruption; backstep or jump to dodge. Clear all enemies and use the exit seal to bank monster loot plus the chest. Defeat or abandonment forfeits unbanked loot.


### Build 46 — Warden and archery feel
Underwarden has plated shoulders, a glowing slit visor, brass crown and articulated hammer. Hits flash armor and recoil without cancelling windups; the slam emits a ground ring. A longer defeat fall, gold burst and victory chime announce the unlocked reward. Archery has a smaller steady forward bow, full-draw cue and tightening reticle, distinct target/bullseye sounds, pulsing targets and short-lived embedded arrows. Verified a browser bullseye (+6 XP); automated checks cover hammer windup, reward uniqueness, arrow embedding and cleanup. Boss victory audio and full fight feel still need human review.


### Build 47 — Physical bow draw
Camera-local bow rig now pulls the nock 0.64 units toward the player with eased tension, bends the limbs with exactly attached string endpoints, seats the arrow into the forward sight line and launches it forward on release. Damped string rebound, brief empty nock and a forward bow follow-through replace the instant reset. Reduced motion retains readable tension without follow-through. Monster arrows produce stronger recoil, armor sparks and a short actual-damage / defeated readout; XP and loot still come only from combat rules. Browser checked a bullseye and an Ironback hit for 38 HP. Tests cover string attachment, forward launch, settling and every bow tier at narrow/wide aspects.


### Build 48 — Three-quarter bow view
Bow is presented at a three-quarter angle with thicker limb depth and a longer visible arrow shaft. Arrow orientation and launch are independently transformed into a forward camera-space path; turning the bow does not turn the shot sideways. Release shows 75 ms of forward flight before hiding the held arrow. Draw panel is moved below the arrow. Automated tests verify shaft parallax, framing, string attachment and forward launch; browser verified a bullseye with the angled view.


### Build 49 — Deeper tension and faster release
Nock travel increased from 0.64 to 0.94 units, with greater limb flex and a longer arrow to match. Held-arrow launch reduced from 75 ms to 38 ms, with a sharper forward follow-through and faster damped string rebound. Low rising tension cues accompany the draw. Regular monsters receive 25 percent more arrow knockback; impact sound is now a layered low thud rather than the training-target tone, with a longer hit marker. All 76 tests pass including full-draw framing across bow tiers; local browser firing and pause checked without runtime errors. Sound and subjective impact still require player review.


### Build 50 — Embedded monster arrows
Monster impacts lodge a voxel shaft, metal tip and feather fletching in the exact struck mesh, preserving world contact and incoming direction in limb-local space. Arrows follow movement, flinch and death animation; they never become damage targets. Each monster retains at most six arrows for eight seconds, with cleanup on reset, respawn and disposal. Regular monsters stagger longer from arrows; existing directional knockback and boss windup resistance remain. Automated swept-projectile tests confirm one damage event, real knockback, transform following and cleanup. Browser firing was checked without runtime errors; close visual inspection of embedded arrows during live combat remains limited.


### Build 51 — Monster silhouettes and readable combat
Crawler gains a ridged shell, jaw, fangs and claws; Ironback gains a helmet, shoulder plates, bracers and prison-striped torso. Distinct light/heavy gaits, idle breathing, head/body recoil and armor flashes make bow hits clearer. Eyes follow the head; embedded arrows follow struck meshes. Windups use splayed crawler claws or raised Ironback fists. Ground rings show the actual 2 m attack reach. Brief health bars show damage without becoming targets. Reduced motion suppresses head/body bob and walking accents. Browser reviewed both models and confirmed an Ironback bow hit for 38 HP; tests cover poses, health feedback, reach and reset.


### Build 52 — Death and magnetic combat loot
Defeated monsters recoil away from the killing shot, collapse with eased motion and shrink only at the end. Gold and green voxel tokens burst upward, then accelerate magnetically toward the player with collection chimes; bosses burst twice as many. Kill audio combines a falling thud and reward notes. Tokens are presentation only: combat rules award risky loot once on death, so collection cannot duplicate it or restore loot after defeat. Reset/disposal clears the bounded token pool; pausing freezes it. Browser confirmed a ranged Ironback kill and subsequent defeat clearing risky loot, with no build-52 runtime errors. Automated tests verify collapse, magnetic collection, banking once and defeat/reset cleanup.


### Build 53 — Dungeon buckler and combat HUD
Dungeon sword loadout gains a small 3D offhand buckler. Hold right mouse to guard frontal hits, with guard drain/recovery and a 0.18-second perfect-block window. Ordinary perfect blocks prevent damage and stagger the attacker; Warden heavy slams break guard and require dodging. Guard break briefly locks the shield. Bow lowers it; work-yard hunting has no shield. In pointer-lock fallback dungeon mouse movement looks freely, reserving RMB for guard. Independent mouse release and pause clear guard correctly. Permanent shield forge tiers unlock at Dungeoneering 3/6/9 with 160/500/1400 credit costs, validated saved tiers and distinct palettes. Dungeon-only HUD replaces work goals/cargo/hotbar with health, guard, room progress, boss warning and risky loot. Browser checked entry/model/HUD, right-button input and forge requirements with no runtime errors. Pure tests cover reduction, direction, timing, break/recovery, upgrades and save validation; full human block feel and boss balance still need review. Day/night fatigue/cell rest has been discussed but is not implemented in this build.


### Build 54 — Prison shifts, stamina and cell rest
A 12-minute active-play shift moves from 06:00 through daylight, dusk and night; at midnight time waits for voluntary sleep. Menus/pause freeze the shift. Yard sunlight, ambient light and fog follow the clock while warm lamps remain readable; dungeon lighting stays stable. Mining/chopping and active combat drain saved stamina; walking and jumping home are free. Below 20 stamina work power is 75 percent, at zero 50 percent; movement and combat remain available. A compact lit cell beside the yard has a physical doorway, bed, barred window and signs. E inside the cell ends the shift, restores health/stamina, advances the day and shows gross credits earned, newly gathered resource counts, all five skill XP gains and highlighted level-ups. Earnings already credited by sale/banking are never paid again. Shift state and baseline XP persist; sleep commits the new morning before showing its report, so reload cannot duplicate totals. Browser completed mining, sale, cell sleep and wake: 412 CR earnings, 6 slate/4 copper/3 iron, +12 Mining XP and level 3→4; reload retained shift 3, 529 credits and level 4. All 92 tests pass, including cell collision/reachability and shift validation. Full real-time night pacing and fatigue balance still need human playtesting.


### Build 55 — Atmospheric night and safe wake transitions
Sunset now blends amber into violet and deep blue rather than using a single daylight lerp. Yard and hunting lamps brighten at dusk, watchtower lamps cast warm pools, while the cell lamp stays lit. Moonlight, a voxel moon and sparse stars preserve night atmosphere and readable routes. Dungeon lighting remains stable. Sleep is now an explicit closing→report→waking→idle state flow: fade to black with a lights-out cue, commit the next day once, show the shift report, then fade into morning with a wake chime. Wake buttons debounce, movement/physics buffers reset and the player faces the cell exit. Wake uses the safe mouse-look fallback instead of requesting pointer lock while dismissal events settle. The original reported crash was not reproduced; two consecutive revised sleep/wake cycles were browser-tested with movement afterward and no console errors. Regression tests cover transition reentry, double clicks, lighting interpolation and lamp/cell behavior. tests/visual/daylight.html is a save-free lighting QA scene used to review day/sunset/night.


### Build 56 — Full shift save regression and retained report
Added full integration coverage for mining, resource sale, completed generated dungeons at all three difficulties, risky-loot banking, sleep/wake and serialized reload. Checks compare money, resources, skill XP, completions, stamina, next-day reset and no duplicate payouts. Found that completed daily reports were not retained; now the validated last report is stored separately and can be reopened with L in the cell without advancing the day. Browser verification of this build was blocked by the browser URL security policy; no workaround was attempted.

Publication remains incomplete: existing Sites identity and public audience were verified, latest_version_number remains 0 and no custom domains are attached. The supported source helper started, but its credential-input/upload step was rejected by automatic approval policy (sandbox approval unavailable). No source push, saved hosted version, deployment or DNS change was performed.


---

## COMPACT_YARD.md

# Voxel / compact work yard / build 26

The active game now uses CampWorld: one mine and one forest in a compact, enclosed prison yard. The former four-mine world remains unused reference code. The Exchange, tool bench, gates, benches, barred windows and guard walk retain Block 07's workers' identity.

## Progression

The mine has three permanent stages: a 6 by 8 starter seam, an 11 by 12 excavation for 260 credits, and a 15 by 16 deep excavation for 1,350 credits. Expansions widen and deepen the same pit, move its boundary fences and introduce richer ore. Existing mined holes remain open through expansion. Permanent half-block stairs provide a walking exit in every stage.

Prison level 2 is earned after 20 mined blocks and opens the forest automatically. An iron hatchet is included. The forest has three stages: three trees, six trees for 220 credits, and ten trees for 1,100 credits. A whole tree yields 9, 12 or 15 timber respectively, worth 4 credits each. Regrowth takes 24, 21 or 18 active seconds. Trees fall as a complete object; saplings visibly regrow and wait for the player to move clear before becoming solid.

The axe equips automatically at trees or inside the forest. Its four tiers provide 1, 1.8, 3 and 4.8 cutting power, costing 0, 85, 320 and 1,100 credits. Complete-tree toughness is 2.2, so stronger axes noticeably shorten the harvest. Pickaxes retain six tiers. Higher pickaxes require the appropriate mine expansion. Cargo starts at 96 fragments, increasing by 48 per satchel upgrade, so selling trips are less frequent.

Ore and full-tree yields reserve their entire capacity before harvesting. Magnetic drops and in-flight save snapshots remain intact. Expansions and forging happen through pure rules; visual animations do not award resources.

The mine warns for five active seconds before refilling when mostly depleted or after 150 active seconds with excavated blocks. Refilling returns an occupant of the pit safely to the yard. Walking between plots does not refill them. Pause stops regrowth, gate motion, mine timers, drops and harvesting.

## Tools and references

The pickaxe and axe are now thin pixel-built items with diagonal wooden handles, dark edge shading and separate stepped metal silhouettes. The supplied pickaxe image guided the final long shaft, tapering top arm, curved opposite point and rear wooden stub. The held pose uses a restrained wind-up, downward-forward contact and recoil; contact correction is bounded and never changes the gameplay camera. The shaft can naturally leave the bottom of the view while visible geometry remains horizontally framed.

Additional visual references: Minecraft's official Taking Inventory pages for Pickaxe (https://www.minecraft.net/en-us/article/taking-inventory-pickaxe) and Axe (https://www.minecraft.net/en-us/article/taking-inventory--axe). Tool geometry and palettes are authored locally; no game asset files were imported.

## Saves and verification

The menu, HUD and Exchange use the original bundled Voxel Pixel TrueType font, generated from authored bitmap glyphs by tools/build-pixel-font.py without dependencies. Pixel item icons share the same grid artwork as the 3D tools. A selected-tool hotbar, chest-style cargo slot, segmented meters and square beveled inventory panels carry the world style through gameplay and upgrades. The HUD suggests the least expensive eligible plot/tool upgrade. Mouse-capture help appears only once per page load.

Schema 4 adds mineLevel, forestLevel, axe and chopped. Previous permits map into mine expansion stages while credits, inventory, pickaxe, satchel and mined count survive. Terrain and tree edits remain session state and replenish on reload.

45 automated tests pass, including plot expansion, migration, complete-tree yields and regrowth, capacity, all-stage walking exits, auto-refill and actual visible pickaxe/axe vertices through the swing at three aspect ratios. Browser checks covered mining and pickups, selling, buying the six-tree expansion, forging the steel axe, automatic axe equipping, whole-tree felling and log collection. Reload retained the expansion, axe, balance and timber. Subjective swing/audio quality and long-session balance remain human playtesting boundaries.

The read-only tests/camp-preview.html shows all three plot stages without accessing saved gameplay.


---

## CONNECTED_PRISON.md

# Block 07 / Connected prison

The central yard is the starting point. Deepwell lies west through its starting-permit gate. The service road heads north: Ironworks branches west at its first junction; Gilded Fault and Ember Hollow branch west/east at the far junction. The timber yard is east of the central yard.

Each mine has its own physical lifting gate. Mine A starts open. B, C and D use existing sequential permits, equipment requirements and prices. Purchasing a permit opens the gate permanently; Show route gives directions and distance rather than teleporting. Moving between wings preserves mined blocks until reload or manual refill. Permanent half-block stairs lead from bedrock to the entrance in each wing. Walking handles these steps automatically; one-block obstacles still require jumping.

Prison level 2 is earned at 20 ore blocks mined. Timber does not contribute to this count. Level 2 opens the timber gate permanently, including for existing saves that have already mined 20 blocks. Hold the normal mining control on trunks to collect three timber fragments per block. Timber follows the magnetic pickup/capacity rules and sells for 4 credits per fragment. Fully harvested trees regrow after 35 active seconds; regrowth waits if the player occupies the trunk.

WASD, sprint, jump and the restrained pickaxe remain available throughout. E opens the Exchange. R returns to the central yard if needed. Menu pause stops harvesting, pickups, regrowth and gate animation.

Save schema 3 adds timber to the inventory. Schemas 1 and 2 migrate without losing ore, credits, equipment or permits. As before, terrain excavations and tree damage are session state rather than saved voxel edits. The game remains local and single player.

See VERIFICATION.md for automated and browser validation, including remaining manual play-feel and performance boundaries.


---

## ENVIRONMENTS_AND_CONTACT.md

# Distinct mines and contact-led mining

## Environment direction

Each rank now replaces its architecture, floor footprint, lighting, atmosphere and obstacles, rather than recoloring the same chamber. All use the Block 07 workers' network, common return-gate language, and existing permit/save rules.

| Mine | Layout and silhouette | Light and atmosphere |
|---|---|---|
| Deepwell | Rectangular prison-yard pit, perimeter walkway, masonry enclosure, timber watchposts and open sky | Daylight, warm watchpost lamps, drifting dust |
| Ironworks | Twin pits divided by a walkable inspection gantry, overhead steel supports, crane and furnace bank | Cool steel ambient light against warm furnace pools, low foundry rumble |
| Gilded Fault | Clipped octagonal excavation, raised outer gallery, radial vault ribs, sealed treasury door and crystal clusters | Blue crystal lights and warm gold highlights, quieter filtered air |
| Ember Hollow | Split irregular seams, raised rear terraces, non-minable basalt spine, staggered cavern walls and protected heated conduits | Ember-colored pools, purple-black ambient fill, rising motes and deeper rumble |

Layout footprints, bounds, bottom depth and spawn positions live in layouts.js. Architecture and lights live in environment.js. World generation and collision use the same column-top function. Decorations with blocking collision use explicit world-space boxes. Mines retain mined-out terrain collision and one-block jumpable height changes. R uses the current layout's gate. Travel and reload also spawn at that gate. Heated conduits are decorative; this update adds no damage mechanic.

Each layout has a different ore-field shape and block count. The renderer hides enclosed ore blocks, revealing neighbors when a block is removed. Non-ore floor tiles and motes use instancing. Old architecture, textures, geometry, and materials are disposed on regeneration/travel. These optimizations do not constitute a measured hardware performance guarantee.

## Pickaxe contact

The previous coarse-box head is replaced with a thinner, continuous stepped forged profile, cutting tips, grained haft, wraps and tier-specific fittings. No hand or sleeve is used. The leading tip drives the contact animation rather than a sideways sweep.

The strike has wind-up, acceleration, a compact contact pose, follow-through and recovery. At contact, the viewmodel pivot is solved so its leading tip projects onto the current aimed surface point. This is a first-person viewmodel alignment, not a physically simulated arm stretched across the full interaction range. The rig uses a separate lit camera and never rotates, locks or slows the gameplay camera. The player retains turning, walking, sprinting and jumping. Reduced motion scales the motion down.

Mining damage still accumulates against the current block; a block can now finish breaking only on a strike contact. Impact sound, contact chips, final break and ore release follow the same contact event. Nominal power remains data-driven; exact break times are quantized to strike cadence. The forge no longer claims an exact percentage reduction in real break time. Changing target or releasing still cancels partial mining progress.

## Reference review

Reviewed portions of these clips through browser playback and sampled frames, without downloading/copying their assets:

- [These Minecraft Animations Feel So Natural — Punchy Minecraft Mod](https://www.youtube.com/shorts/r2TqgNgzJbY): first-person presentation, compact anticipation and recovery. The sampled section also shows axe motion, so it was not treated as a precise pickaxe rig specification.
- [Mining Ores On A Fortune III Pickaxe](https://www.youtube.com/shorts/hXpfTk0gwl8): stylized tool/ore presentation; an animation reference, not a gameplay timing measurement.
- [Prison Mine Showcase — SpecificGame](https://www.youtube.com/watch?v=NlMwWYA0Fc8): masonry enclosure, perimeter traversal and timber detailing around an excavation. Voxel's four layouts are original compositions.

No claim of exact Minecraft reproduction or objectively perfect animation is made. The next useful check is the player's assessment of contact weight and repeated mining while moving.


---

## FIRST_15_MINUTES_AUDIT_2026-11-23.md

# Voxel opening-experience audit — 23 November 2026

## Scope and evidence

Played a fresh character on an isolated localhost origin using the current project build, preserving the user's live character. Completed transport exit, property logging, officer registration, tool pickup, Cell 07 registration, Deepwell approach and first mining. Collected 22 resources worth 56 CR. Attempted the Pay Office route; did not complete the first sale, first upgrade or next wing unlock in this session. Two browser-control calls stalled for approximately five minutes each. This is an opening-journey audit with actual interaction, not a claim of 15 uninterrupted minutes or a representative player completion-time study. Do not infer game performance problems from automation delays.

No game source, tuning, saves on the production origin or deployment changed. Only audit evidence and three uninstalled logo concepts were created.

## Five highest-priority fixes

### 1. Make first-shift guidance depend on actual route progress

Observed: Inside Deepwell, with the mine and ore visible, the objective pointed backward to “Deepwell / amber line · 16 m.” `workRoute()` selects the yard waypoint while z > -10 and the player is off the centre line. This includes part of the actual mine approach. Small position errors can therefore cause backtracking rather than forward guidance. Cell 07 was also easy to overshoot among similar frontage panels.

Proposed: Track reached portals, then guide only to reachable next points. Lock the mine-entry milestone once crossed. Give Cell 07 a distinctive lit 07 plate and the mine a clearly lit first face, with route markings that survive turns. A simple duty roster should show the current destination and return route.

Acceptance: Entering Deepwell never points back to the yard until returning to sell; approaching Cell 07 from either aisle direction identifies its actual open doorway. Test routes slightly off-centre and after overshooting.

### 2. Stop the first mining session being interrupted by a refill teleport

Observed: Shortly after the first mining hold, the HUD announced “FRESH SEAM IN 1s.” The character was subsequently in the yard with all 22 drops retained, without walking out. Source confirms `elapsed` counts from world play; once any block is excavated and elapsed exceeds 150 seconds, a refill starts. `main.js` then calls `player.home()` if the player is in the mine.

Proposed: Start depletion/refill timing at the first excavation, defer refill during active mining or while the player occupies a refill volume, and refresh only when safe. If relocation is unavoidable, explain it before moving and use a clearly authored exit transition.

Acceptance: Taking time during intake never causes the first few blocks to trigger a reset. Refills never silently teleport an actively mining player. Haul stays safe.

### 3. Make desk and doorway interaction forgiving and visible

Observed: Reception's doorway edge caught movement. At the officer's desk, E repeatedly returned “Register with the duty officer” until small lateral repositioning brought the player into the hotspot. Tool Issue's nearby E prompt was much clearer. Pay Office similarly required finding the particular counter position, while E elsewhere merely repeated the destination.

Source: Intake interaction checks use a 1.85-unit circular radius around fixed coordinates; the payment point uses a separate small radius. These regions do not communicate their extent visually.

Proposed: Use the reachable front of the counter as the interaction area. Show a persistent contextual E prompt as soon as the player faces an in-range desk. Differentiate “approach the counter” from “press E.” Review door jamb clearance and visual framing at player width.

Acceptance: Standing anywhere reasonable along the visible desk front produces the correct prompt and action; no repeated E presses with an unchanged generic instruction.

### 4. Teach the complete earn → upgrade → unlock loop

Observed: The instruction was simply “Mine your first haul.” After collecting resources it switched to selling, without first defining what counts as enough. The satchel showed 22 resources and 56 CR value, but neither number explains progress toward the 20-block Timber clearance threshold.

Source-confirmed follow-through risk: Clearance uses blocks mined; resources can yield several drops each; tool and allocation purchases use credits; skill levels use XP. The “NEXT UNLOCK” selector chooses the cheapest eligible purchase. These are different progress systems presented without a single clear short-term goal. The sale/upgrade portion was inspected in code, not completed in this playtest.

Proposed: Author a short first labour order with a visible block quota, first payout and a recommended first pickaxe upgrade. Show separate labels for clearance progress, carried value and skill XP. End the first payout with one clear next action. On Timber unlock, show what opened, where it is and why to go there.

Acceptance: A player can explain the next action, its requirement and reward. The HUD never implies that 20 resource drops equal 20 blocks mined.

### 5. Start the first workday around work, not orientation

Observed: Immediately after registering Cell 07 the shift clock already read 13:02. It reached 00:00 while the first labour order was still incomplete, with stamina showing 100. The browser stalls exaggerated elapsed-time exposure, so this is not a normal-player speed claim.

Source: The shift spans 720 seconds and time progresses while playing; stamina falls only while working/fighting. Time caps at midnight rather than starting a new day automatically. This creates two independent clocks that the introduction does not explain well.

Proposed: Treat admission as an untimed arrival prologue. Begin Shift 1 when the first work assignment starts, teach rest at a natural first-payout milestone, and show a clear first-night instruction at Cell 07. Keep voluntary rest understandable without adding pressure to the relaxed grind.

Acceptance: Admission delays do not consume the first workday; the first evening explains what rest does and where to go. The clock and stamina have distinct, readable meanings.

## What to retain

Reception has a strong illuminated landmark and useful officer dialogue. Tool Issue correctly gives an explicit nearby collect prompt. Mining produces clear tangible haul/value feedback and collecting a haul switches the assignment to selling. The compact yard can support a good loop once portal guidance and interaction reach are more reliable.

## Logo options

1. Foundry Wordmark: dimensional steel lettering, brass subtitle and forge symbol. Strong game-title treatment; decorative chain detail could be simplified before final production.
2. Block 07 Insignia: flat barred V emblem, cream/brass/rust palette. Recommended: most ownable prison identity and easiest to reproduce on signage, menu, icon and one-colour stamps. Simplify the emblem's interior for very small icons.
3. Broken Bar: bold voxel title, orange escaping block and iron plaque. Strongest voxel/game cue; anvil secondary mark could be replaced with the broken-V symbol during refinement.

These are raster concept proposals, not installed assets or final vector masters. The selected option should be refined into horizontal, stacked, monochrome and small-icon forms.


---

## MENU_BUILD_16.md

# Voxel menu — build 16

Full-screen title treatment: dimensional cream wordmark, copper and gold highlights, dark green prison backdrop, Block 07 workers' identity. Continue mining is the primary action. Current mine, tool and credits appear together; Exchange, Settings and How to play are secondary actions.

Volume, mute, reduced motion and mouse sensitivity persist separately from gameplay progress under voxel-settings. Audio uses a master gain bus. The title scene uses a separate camera, preserving the player's gameplay view.

The pickaxe now has a smaller arc, slower minimum cadence, less walking and turning sway, and contact correction capped at 0.05 viewmodel units. This deliberately limits snapping during movement; the ideal tip-contact solver is no longer applied in full during live swings.

Validation: 29 automated checks pass. Browser review at 677 by 752 confirmed title layout, Exchange navigation, settings, and volume persistence after reload. Final mining feel still needs human mouse-and-keyboard playtesting.

## Connected prison proposal — not implemented

Intake/cellblock leads into a central yard with the Exchange and forge. West is the mining wing, with the existing four mining ranks opening deeper sections. East is the level 2 timber yard, introducing woodcutting. North is a later workshop wing; a greenhouse can occupy a future outer courtyard. All unlocked areas are reached by walking through permanent gates. Keep the first build focused on the yard, mine and timber yard before adding further skills.


---

## voxel-68-notes.md

# Voxel 68 - Forward tool contact

Pickaxe and axe geometry now use a vertical shaft and a head built along the forward axis. Work tools have a smaller head, longer grip entering from the lower-right corner, and restrained roll. Tool scale is 0.78 instead of 1.08. Viewmodel lighting preserves metal face contrast.

The working point follows an explicit lift, accelerated downward/forward strike, brief contact hold, upward/backward rebound and quiet recovery. The grip is solved behind that point. This removes the old dip/float caused by blending a grip correction. Mining rules, rewards, camera and locomotion remain independent of presentation.

Validation: 120 tests pass; static asset closure and syntax pass. Local Chrome: walked to mine, collected diamond, jumped, opened Exchange, entered timber farm and broke a trunk block. A six-pose study uses the actual models and pose solver at tests/tool-preview.html. Automated browser input and visual inspection do not replace the player's mouse feel or audio assessment.


---

## voxel-69-notes.md

# Voxel 69 - Block contact polish

Block cracks now grow on tool contact rather than continuously between hits. Each block has a repeatable fracture network, with the primary scar anchored to its first struck face. The overlay copies the block world transform, including parent transforms. Aim changes reset unfinished mining as before.

Hit chips and larger break fragments eject out of the face, tumble, fall under gravity and shrink away. Their colours mix rock with the ore tint; timber uses wooden chips. Reduced motion lowers particle count. These fragments never award resources; magnet pickups still own collection.

Stone, metal, crystal and timber have short material-specific impact recipes: fast transient, compact body, and a separate crumbling break tail. Audio and particle events occur at the same animation contact. Tool recoil leaves the world camera and movement free.

Validation: 125 tests pass, syntax and static asset closure pass. Browser: fracture study and camera orbit, local mine diamond collection while walking/turning/jumping, Exchange. Offline Web Audio renders eight hit/break material combinations without clipping. Audio was rendered and checked, not judged by ear. Final live verification is reported in the chat.


---

## voxel-70-notes.md

# Voxel 70 - Timber cutting and skill rooms

All three trunk blocks must now be cut, in any order. Every block drops one third of the tree's total timber (3, 4 or 5 by forest stage); bag capacity reserves only that block's bundle. The final log clears the canopy, scatters leaves and awards the existing 12 Woodcutting XP. The canopy contracts and breaks rather than toppling sideways. Regrowth remains clear of the player. Wood impacts produce cross-grain notches, wooden chips, a restrained canopy quiver and a distinct finishing crunch. Total tree yield is unchanged.

The Deepwell now has a full masonry shell outside the maximum excavation bounds, a high ceiling, glazed rooflight, structural ribs, conduit and work lamps. Mine expansion still grows the pit inside the room. Timber gets a gatehouse and enclosed open-air allotment, while Attack and the existing Archery/Underblock wings have finished thresholds. All five skills have identifiable physical entrances.

Validation: 129 tests pass, including three-log ordering, duplicate-cut protection, per-log capacity/yield, canopy fragments, and all mine stages' stairs, entrance, walls, ceiling and forest access. Local Chrome: individually cut middle, lower and upper logs; collected 15 timber; completion awarded 12 XP; mined and jumped in the roofed room; collected haul and Woodcutting progress survived reload. No console errors in that run. Audio feel was not judged by ear. Live verification is reported in the chat.


---

## voxel-71-notes.md

# Voxel 71 / The training wings

The Iron Hall replaces the unfinished open combat yard with a complete high-roofed containment room: exposed steel ties, a glazed rooflight, rust-red lower walls, barred service bays, holding doors and caged amber work lamps. Its gatehouse opens directly off the cellblock passage. A marked threshold and an inward-facing sign explain where walking out banks loot.

The Long Room is a timber-lined archery hall with a finished ceiling, brass firing lines, three numbered target bays, equipment storage and warm light aimed across the targets. A timber portal and floor markers connect it to the central yard. The range HUD now shows the bow, Archery level and XP instead of the melee health/risk panel.

Both rooms use the existing physical footprints, entrances and skill triggers. New structure is instanced, and existing range/far-wall lamps are reused. Work lights stay on in daytime and brighten at night. No save schema, progression, weapon tuning, enemy stats or resource payouts changed.

Validation: 131 automated tests pass, including room ceilings, projectile clearance, jump headroom, yard routes, pursuit floor and all three firing lanes. Browser testing on the local game confirmed a target hit (+2 Archery XP), an Ironback kill (+34 CR), walking out to bank (32,270 → 32,304 credits), reload persistence, mining (haul 682 → 934 CR), jumping, pause and Exchange access. Day/night room lighting inspected in the dedicated rendering study. Live rollout verified separately after publishing.

No broad low-end hardware performance benchmark was performed.


---

## voxel-72-notes.md

# Voxel 72 — Draw, tension, release

The bow now uses a Minecraft-inspired hold-to-draw and release-to-fire rhythm. The starter bow takes one second to fully draw; upgrades retain faster draw times and higher full-charge damage. Short draws produce weaker, slower arrows with natural gravitational drop. Holding the draw never automatically fires. Drawing slows movement and suppresses sprinting, while turning and jumping remain available.

The rebuilt curved, solid 3D limbs sit on the right of the screen. The arrow visibly draws backwards, then launches in 26 ms with a short string recoil. The empty bow returns after release. Full draw adds a subtle tension tremor and a small pale arrow trail (disabled by reduced motion). Flying arrowheads now face the actual direction of travel; embedded arrows and monster reactions remain intact.

Right click draws when mouse capture is active. Left click remains supported. In the drag-to-look fallback, right click continues to look and left click draws. Switching weapons, leaving archery areas and pausing cancel the held draw to avoid unintended shots.

Validation: 135 automated tests passed, including charge/release, movement slowdown, input modes, arrow geometry/orientation, natural drop across 30/60/120 fps, walls and viewmodel alignment. Static build verified all module and asset references. Browser checks confirmed walking to the mine and range, mining increasing haul from 934 to 1,316 CR, opening the exchange, preserving that haul after reload, target bullseyes adding 6 Archery XP, pause and the skill panel. No browser console errors during the local check. Final bow poses were visually inspected using the real renderer in tests/bow-preview.html.

Limitations: native pointer-lock right-click behavior was unit-tested but could not be physically tested through browser automation, which used the fallback controls. No new full dungeon run or subjective audio listening was performed for this bow update.

Reference: https://www.minecraft.net/nb-no/article/taking-inventory--bow — draw/release controls, movement slowdown, charge strength, full-charge feedback and projectile gravity. Voxel uses its own geometry and code.


---

## voxel-73-notes.md

# Voxel 73 — Arrow contact, smoother rendering and material polish

Arrows now anchor at the actual struck surface and penetrate according to draw power. The shaft briefly vibrates around that fixed contact and follows the struck limb through flinches and death. Embedded arrows are capped at six per enemy, fade after nine seconds, and clear on reset/despawn. Full draws produce stronger recoil and knockback; incoming velocity determines the shove direction. Ordinary attacks are interrupted, Ironbacks resist the push, and the Underwarden retains its attack windup. Knockback stays within the combat room and uses frame-rate-independent displacement. Contact sound combines a short crack and low thud, with a separate metallic response on armor. Small directional fragments originate at contact; no camera shake is added. Rewards still happen once through the existing combat rules.

Smoothness: expanded-mine ore is now rendered in batches while each original block remains individually targetable and collidable. Broken instances disappear and exposed neighbors become visible immediately. Static scenery is batched by material and spatial region, excluding moving gates, lamps and gameplay objects. Eight nearby point lights are selected with hysteresis instead of evaluating every distant lamp. Camera positions interpolate the fixed 120Hz physics, and mouse orientation updates every displayed frame. Render resolution adjusts gradually between 0.85 and a device-limited 1.5 pixel ratio under sustained load; it does not alter gameplay speed.

Texture pass: new restrained 64px stone with faceted ore clusters; worn paving; bark with separate cut end-grain faces; pixel foliage. Three nursery work lamps reveal the timber textures after dark. No remote asset dependency or save migration was introduced. Static release: 60 files, 2.25 MiB.

Validation: 145 tests passed, including charge/contact, moving limb attachment, one-time rewards, boss windup, knockback direction and frame independence, block targeting/removal/refill, batched transforms, nearby light selection and camera interpolation. In the browser, a partial Jade longbow shot dealt 27 HP, a full draw finished the crawler, the corpse retained its arrows, and walking out banked 18 CR. Reload preserved 32,322 credits and 476 Archery XP. Mining raised haul value from 1,316 to 1,558 CR and reload retained it; chopping a log added five timber and revealed its end-grain. Walking, jumping, exchange, pause and collision/navigation tests passed. No local browser console errors were captured.

Performance evidence from the same expanded-mine diagnostic view at pixel ratio 1.75: before 667 draw calls / 1,984 scene meshes / 66.96ms mean frame / 4.72ms render submission; after batching and light budgeting 111 draw calls / 535 meshes / 33.26ms mean frame / 1.73ms submission. That is an 83% draw-call reduction. A later adaptive run settled at ratio 1.5 and measured 8.31ms average, but browser load and frame timing varied substantially; these are local measurements, not a guaranteed frame rate on other devices. Visual/performance harnesses are in tests/performance-preview.html and tests/monster-impact-preview.html and are excluded from the production build.

Limitations: native pointer-lock aiming and subjective audio balance need hands-on playtesting. This pass did not include a fresh full dungeon completion or physical low-end-device benchmark. Dungeon/boss behavior remains covered by automated regression tests.


---

## voxel-74-notes.md

# Voxel 74 — Iron & Ember architecture materials

Prison buildings and props now share a restrained surface treatment: charcoal stone courses with chipped mortar and small cracks; worn concrete slabs; iron seams, rivets and scuffs; chipped rust-red cell-door paint; and grain, joints and knots on timber posts, benches and crates. The existing material colors stay in control of the Iron & Ember palette. Large walls and small props use a consistent world-space texture size instead of stretching one image over the entire object. Stone top faces use a separate concrete tile, timber top faces use plank detail, and bright route markings stay legible.

The treatment uses one deterministic 256×128 RGBA atlas (128 KiB before mipmaps), with one texture lookup per fragment. Mixed-material instance batches carry a small per-instance style attribute; their instance counts, transforms, colors and draw calls remain intact. Existing ore, bark, foliage and paving maps bypass the architecture shader, as do transparent glass and emissive fixtures. Bedding keeps its plain cloth materials. The cell sign moved above the barred window, and the redundant mine header moved to an interior wall so the main MINE entrance sign is unobstructed.

Validation: 149 tests passed and the static release verified 61 files / 2.25 MiB. Browser comparison of the same courtyard view at pixel ratio 1.5 measured detail OFF: 8.38ms mean / 8.9ms p95 / 2.64ms render submission; detail ON: 8.33ms mean / 9.0ms p95 / 2.79ms render submission. Both used 102 draw calls and 49,112 triangles. This local comparison showed no meaningful frame-pacing regression; it does not guarantee a frame rate on other hardware.

Visual review covered courtyard masonry, Cell 07, the mine entrance and exchange props in daylight and at night. The playable browser check reached the cell rest prompt through the open doorway, confirmed solid wall/prop collision, walked to the mine, broke blocks, jumped and opened the exchange. Mining increased the saved haul from 1,618 to 1,860 CR. No local browser console errors were captured. Existing progression, day cycle and combat regression checks passed; no save schema changed.

The visual/performance study is tests/architecture-preview.html, excluded from the production build. Native mouse capture and physical low-end-device performance were not retested for this material-only update.


---

## voxel-75-notes.md

# Voxel Build 75 — Work Block and Conservatory

Block 07 is the first-shift starting area. New prisoners wake in Cell 07, follow the amber route to Deepwell, sell their first haul and upgrade their pickaxe. Existing progress remains intact.

Woodcutting now occupies a separate Conservatory wing beyond the east prison wall. Prison Level 2 (20 mined blocks) opens its checkpoint. A sheltered, lamp-lit service corridor turns twice before revealing the nursery, with planting beds, irrigation, potting furniture and a greenhouse landmark. Allotment upgrades expand within this wing. The return route stays connected to the yard.

Mining speeds, movement tuning, rewards, unlock requirements and save schema are unchanged. Forge furniture was moved clear of the cell exit. Tree bark and end-grain rendering now uses two material groups rather than six, reducing the fully expanded nursery study from 304 to 184 draw calls.

Validation: 156 automated checks passed; production build produced 63 files (2.26 MiB). A fresh-save browser playthrough covered the locked checkpoint, mining, selling, the first steel upgrade, earning Level 2, walking both corridor turns, cutting a complete tree, buying the first allotment expansion and returning home. Reload preserved credits, gear, mined count and allotment stage. No browser errors were observed. Final expanded nursery study at pixel ratio 1.5: 184 draw calls, 30,758 triangles, 8.93 ms mean frame interval, 10.0 ms p95 over 180 frames. These measurements are from this desktop, not a low-end-device guarantee. Native pointer lock and a new full dungeon run were not retested.


---

## voxel-76-notes.md

# Voxel Build 76 — Containment and Armoury Wings

Iron Hall and the Long Room are now separate prison wings beyond the starting work block. Each has a rising checkpoint portcullis, a covered corridor with two turns, a concealed room reveal, arrival title, its own route color, work lighting and return signs. Iron Hall uses rust-red containment markings and barred holding bays; the Long Room uses brass guidance, timber target bays and numbered firing lanes.

Prison Level 3 (60 mined blocks) opens Iron Hall; Level 4 (120 blocks) opens the Long Room. Level 2 / Conservatory remains 20 blocks. Existing saves with Attack or Archery XP keep access to the corresponding wing. Save schema, mining speeds, movement, combat stats, projectile physics and reward amounts are unchanged.

Rooms, enemy spawns, pursuit bounds, archery targets, colliders and HUD regions share the new coordinates. The approach corridors remain safe; leaving the arena still banks loot once. Defeat still forfeits unbanked loot. Static corridor meshes are instanced and collision walls are merged into continuous sections.

Validation: 162 automated checks passed, including threshold transitions, locked bars, round-trip routes, jumping clearance, reveal sightlines, all three target lanes with real projectile collision, legacy progress, safe-corridor healing and existing mining/dungeon/save regressions. Production build: 65 files / 2.27 MiB.

Browser QA used separate local origins for advanced and early-game saves. The 22-block save was physically blocked by both new gates and shown accurate remaining counts (38 / 98 blocks). The advanced save walked both doglegs and triggered both arrival titles. A full-draw archery target hit awarded XP. Two bow shots defeated an Ironback; walking back into the containment passage banked 34 CR, which survived reload. Mining added ore to the existing haul; selling paid 2,232 CR and the resulting 34,588 CR balance survived reload. Pause, Exchange and collision checks passed. No browser console errors were observed.

A renderer study including targets and monsters measured the archery reveal at pixel ratio 1.5: 8.61 ms mean frame interval, 9.7 ms p95, 33 draw calls and 8,662 triangles over 180 frames. This is a desktop study, not a low-end-device guarantee. Native pointer lock and a full new dungeon run were not retested. The six new integration tests plus existing dungeon regressions cover the unchanged dungeon path.


---

## voxel-78-notes.md

# Voxel 78 - Work Block intake

Rebuilt the prison around a southern arrival route: search, registration, controlled pickaxe issue, northward release to roll call, southwest assigned cells, southeast Pay Office, and northwest Deepwell mine. Timber Detail, containment and bow qualification occupy separate gated wings. The old-watch stair descends below the north watch.

Replay arrival preserves credits, equipment and skills. Intake checkpoints save independently. Existing established saves remain intact. Added seeded material-aware fractures and solid mine retaining walls.

Validation: 176 automated checks pass. Browser-tested search and registration reload, tool collection, walking, mining four blocks, collecting 12 slate and 8 copper, payment of 64 credits, saved progress reload, Cell 07 sleep report and next-day wake with restored stamina. Fixed cellblock ambience indexing. Layout study measured 9.86 ms mean and 17 ms p95 over 180 courtyard frames on the test browser; this is device-specific, not a universal performance promise. Existing dungeon regression checks passed; no new full dungeon run was performed in this release.


---

## voxel-79-notes.md

# Voxel 79 - Timber Detail

Level 2 labour checkpoint, enclosed dogleg transfer passage with barred tool-control hatch and amber duty markings, and a daylight reveal into an enclosed logging court. Added an inspection gallery and guard, processing lean-to, bundled mine-support timber, output signs, higher enclosing walls and a distinct works facade. Plot progression, tree cutting and save fields remain unchanged.

177 checks passed, including strict-world level-2 locking, return routes, concealed/revealed sightlines and approaches to every tree at all three expansion stages. Browser visual review covered entry, transfer and logging court.


---

## voxel-81-notes.md

# Voxel 81 - Replacement first-shift prison

The active runtime now constructs FoundryWorld. It does not instantiate the prior StrictPrisonWorld campus. The old training courts, trees, north-watch stairs and straight southern intake are absent from the playable map.

New first slice: transport threshold, property search, separate Records room, registered tool cage, roll call, opposing residential cell rows and dayroom, assigned Cell 07, Pay Office, and a terraced extraction pit with a permanent descending walkway. Onboarding requires checking in at Cell 07 before mining. Existing completed characters retain credits, skills and gear. Replay arrival and confirmed Reset character remain in the menu. Future skill sectors are sealed and unbuilt in this slice; their saved progress remains intact.

Mine upgrades open additional ore faces on middle/lower benches. Yield, cracks, impact, magnet collection and hold-to-mine rules are retained. Fixed ground contact on shallow steps and used the actual floor height when stepping onto the new walkway.

Validation: 183 automated checks passed, including gate order, assigned-cell routes, removed legacy footprints, every mine upgrade, and actual descent/return movement without jumping. Browser fresh-save walkthrough: search, registration, tool collection, Cell 07 check-in, ramp descent, mine and collect six slate, sell for 12 CR, reload preserving credits and intake completion, sleep report with +12 CR/+6 slate/+4 Mining XP, and Shift 2 wake in Cell 07. Tested jumping and corrected-ramp return; no console errors observed. Future skill wings are intentionally not playable yet. Test browser input used keyboard and fallback look controls; physical pointer-lock feel remains for user signoff.


---

## voxel-82-notes.md

# Voxel 82 - Arrival and L-shaped Timber Detail

Expanded the transport arrival court with a prison vehicle and reception officer. Arrival, property search, Records, tool issue and Cell 07 now have short confirmable briefings; play pauses during them, cancellation leaves progress unchanged, and registration checkpoints survive reload. Tool handover shows the registered pickaxe and the assignment explains the first mining/payment/rest loop. Intake gates lift visibly after confirmed processing. Replay arrival is available after tool issue and preserves existing progress; Reset character remains separately confirmed.

Built a new northeast L-shaped Timber Detail, expanding the perimeter. A level-2 gate (20 mined blocks) feeds a weighing house and western covered access arm. The long saw hall caps an outdoor logging arm, reached through an offset dispatch doorway. New tree positions and allocation bounds replace the old forest layout. Three, six and ten trees preserve log-by-log cutting, magnet collection, upgrades and regrowth. Unallocated plots stay locked; a permanent approach aisle keeps the reveal and return walkable. Mine refills retain tree targeting.

Validation: 187 automated checks pass, including gate order, Timber level-2 threshold, forward/return routes, reveal sightlines, every tree approach at every allocation, chopping, regrowth, mine refill and saved expansion level. Fresh browser run verified arrival, search cancellation, confirmed search and Records, checkpoint reload, pickaxe handover and the Cell 07 briefing. Visual review covered the campus silhouette, saw hall and outdoor reveal. Browser-based physical-pointer-lock feel remains for user signoff.
