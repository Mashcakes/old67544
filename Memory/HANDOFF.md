# Handoff · Beta AE 0.1B 106 · device themes and TV scrolling

**[VERIFIED]** [Release 106](log/release-106.md) · `CHECK_TIMEOUT=82500 python3 -B edits/displayChecks794.py` checks Vylo under both HUD skins and scroll, season, remote and Back controls on Palm TV and VistaView. `screenChecks.py` covers the live channel guide. Folder 104 preserves build 105. Next unused edit: 795. Earlier build-81 passes remain on hold.

# Handoff · Beta AE 0.1B 105 · voices, layered laundry and inventory mosaic

**[VERIFIED]** [Release 105](log/release-105.md) · `CHECK_TIMEOUT=84000 python3 -B edits/careChecks791.py` checks closet space, pocket safety, washing, drying and reloads. `cutChecks569.py` and `cityChecks349.py` check broadcast timing and inventory privacy. Folder 103 preserves build 104. Next unused edit: 793. Earlier build-81 passes remain on hold.

# Handoff · Beta AE 0.1B 104 · vehicle freezes across reloads

**[VERIFIED]** [Release 104](log/release-104.md) · `CHECK_TIMEOUT=78000 python3 -B edits/meetChecks788.py` covers the outdoor car-meet routing crash and saves. Folder 102 preserves build 103. Next unused edit: 789. Earlier build-81 passes remain on hold.

# Handoff · Beta AE 0.1B 103 · walking and home entrances

**[VERIFIED]** [Release 103](log/release-103.md) · `CHECK_TIMEOUT=83000 python3 -B edits/thresholdChecks560.py` covers Caps Lock, Shift, the stair hall and both home entrances. Folder 101 preserves [build 102](log/release-102.md). Next unused edit: 788. Earlier build-81 passes remain on hold.

# Handoff · Beta AE 0.1B 101 · empty clothing stack

**[VERIFIED]** [Release 101](log/release-101.md) · `CHECK_TIMEOUT=64000 python3 -B edits/cityChecks349.py` covers the inventory and manual wardrobe paths. Folder 99 preserves build 100. Next unused edit: 777. Earlier build-81 passes remain on hold.

# Handoff · Beta AE 0.1B 100 · audit only

**[RECORDED]** [Release 100](log/release-100.md) · [Audit](PLAN.md). Folder 98 preserves build 99. Next unused edit: 776. The deployment reminder stopped feature work at 775. Earlier build-81 passes remain on hold.

# Handoff · Beta AE 0.1B 99 · audit only

**[VERIFIED]** [Release 99](log/release-99.md) · [Audit](PLAN.md). Folder 97 preserves build 98. Next unused edit: 769. Earlier build-81 passes remain on hold.

# Handoff · Beta AE 0.1B 98 · audit only

**[VERIFIED]** [Release 98](log/release-98.md) · [Audit](PLAN.md). Try Club Velvet → Dance floor → One song, Debug → Interiors, and Town lives → Locate home. Folder 96 preserves build 97. Next unused edit: 763. Earlier build-81 passes remain on hold.

# Handoff · Beta AE 0.1B 97 · audit only

**[RECORDED]** [Release 97](log/release-97.md) · [Audit](PLAN.md). Check Debug → Teleporter, Crime life, Gang life and Economy. In creation try Appearance → Layers and Your life → Edit history. Folder 95 preserves build 96. Next unused edit: 759. Earlier build-81 passes remain on hold.

# Handoff · Beta AE 0.1B 96 · audit only

**[VERIFIED]** [Release 96](log/release-96.md) · [Audit](PLAN.md). Run `CHECK_TIMEOUT=66000 python3 -B edits/motionChecks749.py` after assembly. Try **Motion & voice**, **Driving** and **Play & HUD** for movement, wheel and instrument checks. Folder 94 preserves build 95. Next unused edit: 752. The [build-81 passes remain on hold](PLAN.md#earlier-passes-on-hold).

# Handoff · Beta AE 0.1B 94 · audit only

**[VERIFIED]** [Release 94](log/release-94.md) · [Audit](PLAN.md). Run `CHECK_TIMEOUT=60000 python3 -B edits/accessChecks736.py` after assembly. Debug → Spawners → Spawn unlocked places an unowned car. Plates & keys controls registration, plate, door and key location separately. Folder 92 preserves build 93. Next unused edit: 739. The [build-81 passes remain on hold](PLAN.md#earlier-passes-on-hold).

# Handoff · Beta AE 0.1B 93 · audit only

**[VERIFIED]** [Release 93](log/release-93.md) · [Audit](PLAN.md). Run `CHECK_TIMEOUT=50000 python3 -B edits/workshopChecks734.py` after assembly. Inspect the active driver under Car mods → Workshop bays and the mesh counts in the frame statistics. Build 92 is preserved in folder 91. Next unused edit: 736. The [build-81 passes remain on hold](PLAN.md#earlier-passes-on-hold).

# Handoff · Beta AE 0.1B 86 · audit only

**[VERIFIED]** [Release 86](log/release-86.md) · [Audit](PLAN.md). Use `mapChecks690.py` for light-mode place sheets and the two-resident phone handoff, `playChecks694.py` for gait, game clocks and playable controls. The console now exposes **Devices → Map appearance**, **Identity & voice → Preview run**, and **Sports → Match setup**. Auto pace is optional. The solid HUD remains available under **Play & HUD**.

**[RECORDED]** Next unused edit: 695. Keep [debug coverage](DEMANDS.md#debug-coverage--build-85-onward) in sync. The [build-81 passes remain on hold](PLAN.md#earlier-passes-on-hold) until the owner separately requests them.

# Handoff · Beta AE 0.1B 85 · audit only

**[VERIFIED]** [Release 85](log/release-85.md) · [Audit](PLAN.md). Stages 685–689 extend the existing debug console and trial translucent controls. Switch off **Translucent HUD** under **Play & HUD** or **Debug → HUD & alerts** to restore the original surfaces. The browser remembers the choice. Build 84 is preserved in folder 83.

**[RECORDED]** The [earlier passes remain on hold](PLAN.md#earlier-passes-on-hold). When adding a system, include its [debug controls in the same build](DEMANDS.md#debug-coverage--build-85-onward). Register the section or extend an existing one in `modules371`, reuse live actions, and test keyboard, touch and persistence with `consoleChecks371.py` and `systemChecks689.py`. Next unused edit: 690.

# Handoff · Beta AE 0.1B 84 · audit only

**[VERIFIED]** [Release and checks](log/release-84.md) · [Audit plan](PLAN.md). Build 83 was packaged through 682; 84 fixes its standing-width failure and removes both City record actions from Free Life. Keep the county record in Fines & reports. Use the assembled result after `683-free-life-boundary.py` and `684-standing-fit.py`, not the earlier parts alone. Next unused edit: 685. The build 81 passes are [still on hold](PLAN.md#earlier-passes-on-hold) until requested separately.

# Handoff · Beta AE 0.1B 82 · audit only

**[RECORDED]** Stages 672–677 are the phone and driving audit, not the previous queue. See [release and tests](log/release-82.md) and [the separate hold](PLAN.md#earlier-passes-on-hold). The build 81 passes are **not authorized**. Do not start them unless the owner separately asks to resume them. [Build 81 release notes](log/release-81.md) · [Owner requests](PROMPTS.md).

# Handoff · Beta OE 0.1A 78 · 652–653

[Checks and limits](log/release-78.md) · [next focus](PLAN.md) · [INVENTORY.md](INVENTORY.md). A new single thing is `add652({t,at,…})` plus its name, icon, weight and a line in `restore652`. Afford checks use `purse607()`, which may include the bank; use `cash607()` where the bank is added separately. Cloth: `hang652` in `pt`, set only while the torso's clothes are drawn.

# Handoff · Beta OE 0.1A 77 · 651

[Checks and limits](log/release-77.md) · [next focus](PLAN.md) · [INVENTORY.md](INVENTORY.md). **Change counts, never places:** alter `G.inv` or a container's bin and let `kit651` / `box651` follow. Cash in the wallet is `G.cash` minus loose notes, so never store it twice.

# Handoff · Beta OE 0.1A 76 · 649–650

[Checks and limits](log/release-76.md) · [next focus](PLAN.md). Stops, talk and U-turns: `edits/stop649.js`; buses, dash lamps, beams, burnouts, notices: `edits/drive650.js`; wiring: `edits/649-stops-and-turns.py`. Beams are two shader uniforms, `lamp650` and `cast650`. Police may only use `last649`, which is filled from sight or from a call: never give a unit the player's real position.

# Handoff · Beta OE 0.1A 75 · 648

[Checks and limits](log/release-75.md) · [next focus](PLAN.md). Pursuits: `edits/pursuit648.js`; tire marks: `edits/tires648.js`; hybrids: `edits/hybrid648.js`. **Compare a reported regression with the archived `palmera.html` files first:** link `edits`, `node_modules` and `public` beside an old copy and run the same script in both. A check that only asserts new behaviour will not notice that it is worse: `policeChecks627.py` passed while chases were being dropped in plain view.

# Handoff · Beta OE 0.1A 74 · 647

[Checks and limits](log/release-74.md) · [next focus](PLAN.md). Shop policy: `edits/647-one-policy.py`; every shop job asks `shop647`, never `c.own`. New jobs go into the table in `benchChecks646.py`.

# Handoff · Beta OE 0.1A 73 · 646

[Checks and limits](log/release-73.md) · [next focus](PLAN.md). Shop rule and home parts: `edits/bench646.js`, `edits/646-one-shop-rule.py`. Anything offered at a shop must use `desk646` for place and `keys646` before work starts; do not write a second distance rule.

# Handoff · Beta OE 0.1A 72

[Checks and limits](log/release-72.md). **Do not hide, shorten or rearrange the needs, or move the minimap, unless the owner asks.** To prove a panel is unchanged, run `needsChecks645.py --dump file.json` in two builds and compare; the older copy needs the fonts from `public/` in its `dist/`.

# Handoff · Beta OE 0.1A 71 · 645

[Checks and limits](log/release-71.md) · [next focus](PLAN.md). Needs: `edits/645-needs-and-mood.py`, `edits/needs645.css`. The car panel's second pass is in `dials644.js` and `dials644.css`. Look at a new panel at real size, not only enlarged: that is how build 70's crowding was missed.

# Handoff · Beta OE 0.1A 70 · 644

[Checks and limits](log/release-70.md) · [next focus](PLAN.md). Car panel: `edits/dials644.js` (`faces644` and `skins644` say which car has what) and `edits/dials644.css`. Give a new car type a row there and in `plants469`. The panel keeps its parts and moves only the hands; do not go back to replacing its whole markup. City proposal: `CITY-REFERENCE.md`, undecided.

# Handoff · Beta OE 0.1A 69 · 641–643

[Checks and limits](log/release-69.md) · [next focus](PLAN.md). Overtime: `edits/overtime641.js`; police line: `edits/line642.css`; buses: `edits/643-round-the-bus.py`. The top row of the HUD hangs from `--top642`; use it instead of `--gap` for anything level with it.

# Handoff · Beta OE 0.1A 68 · 634–640

[Checks and limits](log/release-68.md) · [next focus](PLAN.md). Radio: `edits/radio640.js`; clearing roads: `edits/clear639.js`; police strip: `edits/known637.js`; posts: `edits/posts634.js`. **Write records and deploy as soon as the focused checks pass:** builds 66 and 67 were lost to long regression runs. Failures in a shared run often pass alone (`trafficChecks356`, `sirenChecks593`, `cruiseChecks517`, `vaultChecks`). Run `npm run zip:check` after the build.

# Handoff · Beta OE 0.1A 65 · 631–632

[Checks and limits](log/release-65.md) · [next focus](PLAN.md). HUD senses: `edits/senses631.js`. Two wheels: `edits/lean632.js`. `browserChecks.py` and `tradeChecks.py` do not exist; leave them out of regression lists. `callChecks610.py` needs up to five minutes alone.

# Handoff · Beta OE 0.1A 64 · 627–630

[Checks and limits](log/release-64.md) · [next focus](PLAN.md). Police behaviour: `edits/police627.js`, `edits/radio630.js`. Run `policeChecks627.py` and `radioChecks630.py` after police or traffic changes. Write records before deploying: 63 went out without them.

# Handoff · Beta OE 0.1A 62 · 624–626

[Checks and limits](log/release-62.md) · [next focus](PLAN.md). Start with the four checks listed there.

# Handoff · Beta OE 0.1A 61 · 622–623

[Checks and limits](log/release-61.md) · [next focus](PLAN.md). Basketball lives in `edits/hoops622.js`. Run `rosterChecks.py` after any sports change.

# Handoff · Beta OE 0.1A 60 · 616–621

[Checks and limits](log/release-60.md) · [next focus](PLAN.md). `/tmp` does not survive between sessions: keep nothing there that is needed later. Rules for Vylo work live in `edits/eats620.js`; land in `edits/tule617.js`.

# Handoff · Beta OE 0.1A 59 · 613–615

[Checks and limits](log/release-59.md) · [next focus](PLAN.md). The identity lives in `edits/identity615.css`, loaded last; change its variables rather than adding colours elsewhere.

# Handoff · Beta OE 0.1A 58 · 611–612

[Checks and limits](log/release-58.md) · [next focus](PLAN.md). Look at a screenshot of every new panel. Teammate data lives in `G.mates612`, keyed by walker number, and survives the walker becoming a contact.

# Handoff · Beta OE 0.1A 57 · 604–610

[Checks and limits](log/release-57.md) · [next focus](PLAN.md). Ship and record before starting another stage: build 57 sat unshipped for a session.

# Handoff · Beta OE 0.1A 56 · 601–603

[Checks and limits](log/release-56.md) · [next focus](PLAN.md). Always run a new check against the previous build too: the first bus check passed on both.

# Handoff · Beta OE 0.1A 55 · 600

[Checks and limits](log/release-55.md) · [next focus](PLAN.md). Never release a junction because a driver inside it has stalled. Rerun a failed check alone before trusting it.

# Handoff · Beta OE 0.1A 54 · 598–599

[Checks and limits](log/release-54.md) · [next focus](PLAN.md). 599 has had targeted checks only, no town or ambulance sample.

# Handoff · Beta OE 0.1A 53 · 595–597

[Checks and limits](log/release-53.md) · [next focus](PLAN.md). Test traffic only with full `simulate`. The town halt case is still failing.

# Handoff · Beta OE 0.1A 52 · 588–594

**[VERIFIED 2026-12-27]** [Checks and limits](log/release-52.md) · [next focus](PLAN.md). Same `out-on-parole.html`, save slots and pass.

- **Next: 595, injury to discharge.** Start by sampling ambulance calls; steps are in `PLAN.md`.
- An incident never creates a Mercy vehicle. Only a county crew may join, after the wait, by road.
- A witness must have a reason to think a car is stolen. Owners report a plate, never a face.
- E at the wheel gives way to any other action shown for E. X is still the short horn.
- Paint is drawn on the kerb, but `curbPaint` keeps the parking zone's position. Do not merge the two.
- `edits/vocals103.py` is restored, so `edits/` holds everything the repository had at `8a09beb`.

# Handoff · resync of 2026-12-27 · still Beta AE 0.1A 51

**[VERIFIED 2026-12-27]** This workspace was rebuilt from repository commit `8a09beb` ("Beta AE 0.1A 51"). No game change, no new stage, no version bump. `npm run env:check -- --full` passed: `palmera.html` and the standalone match the hashes in [release 51](log/release-51.md).

- The repository does not hold `package.json`, `package-lock.json`, `vite.config.ts`, the `tsconfig` files, `eslint.config.js` or `vercel.json`. They come from this environment; the npm scripts were written again from `README.md`. `fflate` 0.8.2 and `esbuild` 0.28.2 are pinned.
- `index.html` keeps this environment's hosting scripts. Only its title, colour, font preload and entry line follow the repository.
- **[UNKNOWN]** One file in `edits/` is missing: the index counts 173 helper `.py` files and 172 were found. No assembly script needs it. Compare the folder with the repository when it can be reached directly.
- There is no `Repo Archive/` and no numbered archive folders in this checkout. The next step is unchanged and follows below.

# Handoff · Beta AE 0.1A 51 · 578–587

**[VERIFIED 2026-12-19]** [Checks and limits](log/release-51.md) · [next check](PLAN.md). Folder 51 preserves 50. Same `out-on-parole.html`, save slots and pass. Keep the summary to one line.

- Keep Build & Buy independent of the Plumbline app. A car can tune FM without a phone; a phone cannot keep the car's station without Soundwave. Confirmed clothing changes happen behind the curtain. Keep the store's sizing based on cut and measurements, not a gender lock.
- **[INFERRED]** 77% of the listed scope. Reproduce the failed court re-call before changing motion. Keep the title, stands and TV viewpoints distinct, and retain the player’s camera setting.

## Preserved handoff · Beta AE 0.1A 50 · 571–577

**[VERIFIED 2026-12-19]** [Checks and limits](log/release-50.md) · [next check](PLAN.md). Same game, `out-on-parole.html`, controls and save slots. Folder 50 preserves 49. No pass change.

- Completed the motel, ball contact and loaded-grade checks first. Keep the camera chosen by the player on stairs. Test both wings, the intermediate landing and the entrance from inside an edited house.
- The Juniper survey now drives the lane checks and signs. The City Hall map still rejects a Motor Court pin. Start at that boundary in 578; do not enlarge the playable footprint. Keep the force/care checks open.
- **[INFERRED]** 77% of these seven areas, not the game. Keep the shipping summary to one line.

## Preserved handoff · Beta AE 0.1A 49 · 564–570

**[VERIFIED 2026-12-19]** [Checks and limits](log/release-49.md) · [next check](PLAN.md). Same game, public `out-on-parole.html` and save slots. Folder 49 preserves 48. No pass change.

- Keep the driver's lens and indoor perspective stable. Sports broadcasts use the same fixture as the field, not a separately staged result. Check actual cleat, hand and ball positions, not just pose flags.
- Beacon uses separate marks for the scene, the first word and the response. A new city can get a different story; a bookmark, a live retune and a replay must preserve the production. **[INFERRED]** 78% of this group. Keep earlier driving and force checks open and the shipping summary to one line.

## Preserved handoff · Beta AE 0.1A 48 · 560–563

**[VERIFIED 2026-12-19]** [Checks and limits](log/release-48.md) · [next check](PLAN.md). Folder 48 preserves 47. Same game, public filename, controls and save slots. No pass change.

- At the home door E enters, O still works from the curb. V goes up, E by an upper landing goes down. Test both stairs with the mouse and touch after any camera change.
- Normal is a drive mode, not a fixed ratio. Keep the same shift schedule for the same pedal input. Compare both Auto and D against the speed, gear, tach and rendered engine sound. **[INFERRED]** 76% of this group. Keep the previous force check open and the shipping summary to one line.

## Preserved handoff · Beta AE 0.1A 47 · 554–559

**[VERIFIED 2026-12-19]** [Checks and limits](log/release-47.md) · [next check](PLAN.md). Start with the existing 559 assembly. Folder 47 preserves 46. Same public file and save slots. No pass change.

- `t.driver` is the historical detainee profile, not the officer. Verify the actual officer at the wheel and the booked player's seat separately. A call to Mercy is not a collapse. The same vehicle ID must not do two jobs.
- **[INFERRED]** 75% of the six areas in this group. The cutoff leaves the broader simulation reminders open. Keep the shipping summary to one line.

## Preserved handoff · Beta AE 0.1A 46 · 547–553

**[VERIFIED 2026-12-19]** Same public `out-on-parole.html`, same save slots. The game is built through 553. [Checks and limitations](log/release-46.md) · [Scope and next check](PLAN.md). Folder 46 contains 45; 45 contains 44. No change of pass.

- The owner's deployment cutoff stopped this pass. Juniper Motor Court is a physical location, not a scheduled car show. Don't describe hydraulic contests, custom liveries or forced-induction choices as shipped. The exact location restore at the court needs a regression check first.
- **[INFERRED]** 64% of the seven scoped changes. Continue tracking the standing force, driving, voice, music, desktop and inventory requests. Keep summaries to one line.

## Preserved handoff · Beta AE 0.1A 44 · 536–540

**[VERIFIED 2026-12-19]** Same game, same saves and `out-on-parole.html`. Folder 44 preserves build 43. Read `DEMANDS.md`, [checks](log/release-44.md) and [next step](PLAN.md). **[INFERRED]** 74% of these five areas, not the game. Keep the force pass open.

- **541 next:** compare conflicting accounts in the interrupted response fixture. A witness who only saw the breakaway cannot establish who initiated the encounter. Treatment is not an arrest.
- Use North Quay for grip, exit speed and camera checks. Compare real audio output, not just gear labels. The voices are synthesized, not recordings. Keep the driving and Salt Creek reminders in the existing order. One-line shipping summary.

---

## Preserved handoff · Beta AE 0.1A 43 · 530–535

**[VERIFIED 2026-12-19]** Read `DEMANDS.md`, [checks](log/release-43.md) and [next step](PLAN.md). Still one game, same `out-on-parole.html` and saves. Archive folder 43 preserves 42. **[INFERRED]** 73% of this group of changes only. The force pass remains open.

- **536 next:** test interrupted victim statements and conflicting accounts before broadening defense. Keep actual contact, role, evidence and later actions separate. Do not delete a prior search, mark every hit justified, or turn an optional conversation into a police order.
- The selected range, actual ratio, tire load and GPS signal have different jobs. Keep Easy drive accelerator-only. The two County Line flares are not a citywide road resize. The supplied Salt Creek photo is a queue reference, not a map of the interchange. Retain the neighborhood, backstory and services reminders in `PLAN.md`. Keep the shipping summary to one line.

---

## Preserved handoff · Beta AE 0.1A 42 · 525–529

**[VERIFIED 2026-12-19]** Read `DEMANDS.md`, [release 42](log/release-42.md) and [PLAN](PLAN.md). Archive folder 42 holds the previous game and source. Same `out-on-parole.html`, same saves. **[INFERRED]** 74% of this pass only. The force pass continues.

- Keep the actual officer with the person during the walk out. Do not substitute an automatic fine, an instant transfer or a wanted meter. **530 next:** the defense and disengagement control described in `PLAN.md`.
- Drive range is not a fixed ratio. Keep Easy drive accelerator-only. The owner’s photo shows Salt Creek, served by B2. A controlled four-coach reproduction is not a reconstruction of their save.
- Stairs and crutches share the character rig. The upper-floor catalog edits the occupied room, not the ground floor. Plumbline remains available for renovations. Backstory connections, domestic staff, gardeners and designer proposals are reminders for the existing roadmap, not shipped in 42. Keep the one-line summary.

---

## Preserved handoff · Beta AE 0.1A 41 · 520–524

**[VERIFIED 2026-12-19]** Read `DEMANDS.md`, [release 41](log/release-41.md) and [PLAN](PLAN.md). Archive 41 preserves 40. One game, unchanged `out-on-parole.html` and save slots. **[INFERRED]** 73% of this pass only. The current force pass is not closed.

- **525 next:** trace the diner escort to the same car. A submitted report, identification, actual contact and a court outcome remain distinct. Keep the underlying search working without a star or level meter. Check the voluntary approach and the interrupted-call control across a reload.
- The owner's bus picture is pending. The seed and observed delays in the release notes are starting evidence, not a diagnosis. The law, handling, island, forest and physical storage reminders remain attached to the plan without changing priorities. One-line shipping summary.

---

## Preserved handoff · Beta AE 0.1A 40 · 515–519

**[VERIFIED 2026-12-19]** Read `DEMANDS.md`, [release 40](log/release-40.md) and the top of [PLAN](PLAN.md). Folder 40 preserves 39. Same game and offline `out-on-parole.html`. No new dependencies. The force pass remains open. **[INFERRED]** 74% of this build's five work areas only.

- Contact is resolved on the swing, not on selection. Keep holstering and surrender available. A phone does not tell the player whether a report succeeded. Never remove the underlying filing or appeal.
- **Motor Ave**, not Malta, is the western spring at `road(-8)`. K is still contextual. The city card opens the record, not cruise. The cruise switch appears on equipped trims only. Keep Easy drive accelerator-only.
- `panel519` in the debug world view shows outdoor frame timing. Do not infer hardware FPS from software WebGL or a test with drawing disabled.
- **520 next:** reproduce the blocked diner approach and the library control before extending officer response. Retain the earlier review and the owner's reminders. Report only the work actually shipped, one line.

---

## Preserved handoff · Beta AE 0.1A 39 · driving and rider follow-ups, 513–514

**[VERIFIED 2026-12-19]** Read `DEMANDS.md`, [release 39](log/release-39.md) and the first section of `PLAN.md`. Build 38 is preserved in folder 39. Same public `out-on-parole.html`, version **Beta AE 0.1A 39**, unchanged drive controls. Older handoffs are historical, especially the brake request from 38.

- `512-z-driver-input.py` replaces the earlier driver logic with `foot508.js` and `driveline508.js`. **Only the accelerator.** No automatic stop, choice of vehicle mode, altered automatic shift program or police exception. Compare `pedalChecks508.py` both ways. Road-trip guidance is separate.
- `spillChecks512.py` covers light rides, not every traffic or medical edge case. The same rider, loss and incident must survive a reload. Courier rerouting still needs repeated runs.
- 513 measured notices before and after. 514 keeps the open serving on the resident, not in the activity queue. No new bindings or dependencies.

**[INFERRED]** 76% of these four areas. **515 next:** reproduce the offset contact miss on mouse and touch; follow the exact matrix in `PLAN.md` before changing combat. Keep the [review backlog](log/review-23-37.md) and all prior reminders. No scope closed. One-line chat summary.

---

## Preserved handoff · Beta AE 0.1A 38 · review repairs, 510–512

**[VERIFIED 2026-12-19]** Read `DEMANDS.md` and [release 38](log/release-38.md). The [builds 23–37 review](log/review-23-37.md) came first. Its right column is a backlog, not a list of things fixed. The original 37 and its matching `palmera.html` are in archive folder 38. One public file, `out-on-parole.html`. No new dependencies. The fixed value is now **AE**, with the space; no scope closed.

- **Money and saves:** `kerb483` stores the job, not the route graph. A 37 save has only an ID; don't invent an amount to refund. Run the whole city, not just `valetTick483`, when testing a blocked road. Vylo waits use simulation seconds.
- **Driving:** `driver508.js` only requests pedal and braking. `transmissions508.js` serves all drivers. A gear selected by Easy drive, a rewritten speed, or an exemption from police observation would be regressions. The player still steers and watches traffic.
- **Evidence:** see [the charge trace](log/charge-paths-510.md). A description, a plate, a personal ID and a charge are different. Do not use the simulation's actor ID to fill a missing witness. A pursuit can occur without a personal fine.
- **Scenes:** `scene512.js` leaves the switch to the driver. `rounds512.js` routes staff outside the cell. Test blocked routes, not just the walking animation.

**[INFERRED]** 69% of the four work areas assessed in this pass, not of the game. **Next: 513**, measure notices in ten minutes of normal play before changing them. See `PLAN.md` for the exact capture, remaining evidence checks and the owner's other reminders. Keep the chat summary to one line.

---

## Preserved handoff · Beta FE 0.1A 37 · 508–509

**[VERIFIED 2026-12-19] Review completed before starting 38.** Read `log/review-23-37.md` and the review checkpoint in `PLAN.md`. Here folder 37 is not on disk. Preserve the recovered build 37 before replacing it. First reproduce the paid service reload loss; then pick up 510 where the recorded handoff below left it.

**[VERIFIED 2026-12-23]** Build 36 is in archive folder 37. No new dependencies. See `log/release-37.md`. Chat summaries are to be very short.

- **Easy drive is the driver, not the car.** It never changes the drive mode, the gearbox programme or the instrument's mode text. It is a light foot that keeps to the limit. Three builds got this wrong in three ways; read `DECISIONS.md` build 37 before touching it.
- **Instrument:** `EASY DRIVE` only when no mode is selected; with a mode, the mode's name with a green light. Off: no trace.
- **Gearbox:** `ratios469` is now a six-speed automatic's spread. 35 mph on a light foot is fourth gear.
- **Hazard lights** are not switched on for the player after an injury collision.

**[INFERRED]** 66% of these stages. **510 next:** evidence before a charge; see `PLAN.md`.

---

## Preserved handoff · Beta FE 0.1A 36 · 505–507

**[VERIFIED 2026-12-23]** Build 35 is in archive folder 36. No new dependencies. See `log/release-36.md`. Chat summaries are to be very short.

- **Easy drive** (left Shift) sets the car's drive mode aside and shows as `EASY DRIVE` where the mode is shown. Off, the mode is back and Easy drive is not shown. `set502(c)` is the stored mode, `mode502(c)` the one in effect; never write Normal over the stored mode for Easy drive's sake.
- **Traffic** for a new city is drawn from `mix506` in `edits/506-us-traffic-mix.py`. Fixed placements (patrol, taxi, vans, one of each newer model) are separate and still heavy.
- **Performance:** measure with the CPU profiler and the allocation sampler before changing anything; this environment showed no slowdown with speed, only more memory collection. `pt` is the largest allocator left.

**[INFERRED]** 62% of these stages. **508 next:** falls and belts; see `PLAN.md`.

---

## Preserved handoff · Beta FE 0.1A 35 · 504

**[VERIFIED 2026-12-23]** Build 34 is in archive folder 35. No new dependencies. See `log/release-35.md`. Chat summaries are to be very short.

- **Drive modes** follow each counterpart's real selector (`fit502` in `edits/modes504.js`, one commented row per vehicle). The default is always "Normal". Do not add a mode to a vehicle unless its counterpart has it.
- **Right Shift** turns the road settings. Terrain and Tow/Haul are in Drive controls. A personal setup is a switch on eight cars that replaces Normal.
- **Easy drive (left Shift) is not a drive mode** and must stay independent of them. It is the character's casual, lawful driving: light foot, early gears, the limit held, no surging.
- The owner listed real-world modes as background on how they work, not as a list to add everywhere. Treat such lists as reference.

**[INFERRED]** 68% of this stage. **505 next:** crutches; see `PLAN.md`.

---

## Preserved handoff · Beta FE 0.1A 34 · 502–503

**[VERIFIED 2026-12-23]** Build 33 is in archive folder 34. No new dependencies. See `log/release-34.md`. Chat summaries are to be very short.

- **Drive modes** are the vehicle's own. Right Shift steps through them; Drive controls lists them with what each one moves on that vehicle. Individual lets you pick pedal, steering and stability separately. Left Shift is still Easy drive, which belongs to Normal.
- **Kerbside** is in My vehicles: a live map of the valet and your car. After the handover the valet walks back to the desk at Coastline Motors.
- **Tables to keep honest:** `fit502` (modes, equipment and names per vehicle), `base502` (what each kind of mode does), `cal502` (model exceptions) in `edits/modes502.js`.

**[INFERRED]** 70% of these stages. **504 next:** crutches; see `PLAN.md`.

---

## Preserved handoff · Beta FE 0.1A 33 · 499–501

**[VERIFIED 2026-12-23]** Build 32 is in archive folder 33. No new dependencies. See `log/release-33.md`. Chat summaries are to be very short.

- **F at a car:** one press. From the kerb side you walk round to the driver's door; a few steps away you walk over first; still rolling, the car brakes and you get out. Walk off or press the throttle to cancel.
- **Sport** adds no power. It sharpens the pedal, quickens the steering and lets the car move around more, by the car's own mode (PWR is mild, Track is loose). It uses more fuel only when revs are held high.
- **Normal** now has a short pedal travel instead of instant full throttle.
- **Parts** at Tessa Respray have names and makers, and each car has a build sheet on the service desk.

**[INFERRED]** 71% of these stages. **502 next:** the kitchen bin; see `PLAN.md`.

---

## Preserved handoff · Beta FE 0.1A 32 · 494–498

**[VERIFIED 2026-12-23]** Build 31 is in archive folder 32. No new dependencies. See `log/release-32.md`. **The owner wants a very short summary in chat from now on.**

- **Version names:** `npm run bump` for each build. `npm run pass:close` when a whole pass or scope closes; it moves the letter A to F, then the decimal to 42, then the primary, and resets the build only with the primary. Never edit the fixed value. The scope ledger in `PLAN.md` says what closes each scope. Nothing has closed yet: the label is `Version Beta FE 0.1A 32`.
- **Rubbish:** Trash & recycling at home offers a bag to carry. Take it out of the door to the carts at the kerb and press E at the cart with the matching lid. You walk while carrying.
- **Televisions** left on show a coarse moving picture of their channel.
- **The washer's window** shows the cycle: filling, washing with suds, rinsing, spinning.
- **The door mat** is the size of a door mat.

**[INFERRED]** 71% of these stages. **499 next:** a kitchen bin as an object; see `PLAN.md`.

---

## Preserved handoff · Beta FE 0.1A 31 · 491–493

**[VERIFIED 2026-12-23]** Build 30 is in archive folder 31. No new dependencies. The 85 pictures deleted in build 30 are restored, from a CDN mirror of the repository; compare them with the repository once it can be reached. See `log/release-31.md`.

- **Rideshare and lifts:** when the car pulls up, walk to the door you want. The prompt reads **Get in · front seat**, **rear right** or **rear left**; that door opens and that is where you sit. Taxis are as before.
- **Vylo:** the tracking screen shows a ride PIN and the driver asks for it at the door. Cancelling is free at first, $3 when the driver is most of the way, $5 once they are at the kerb. Keep a driver waiting five minutes and they leave with a $5 no-show fee.
- **Stairs:** eight treads a flight, climbed a step at a time; you build up speed, turn at the hall, lean into the climb and hear each step. Slower and steadier than before: about eight seconds a floor at a walk. Household members climb the same way.

**[INFERRED]** 70% of these stages. **494 next:** Build & Buy on every floor; see `PLAN.md`.

---

## Preserved handoff · Beta FE 0.1A 30 · 489–490

**[VERIFIED 2026-12-23]** Build 29 is in archive folder 30. The pictures deleted at the end of that session were restored in build 31.

- **Household members use the stairs.** In a house with more than one floor they go to their own bed at night (the household in order, the beds from the ground floor up), to the nearest toilet or shower, to the kitchen when hungry, sometimes to whichever floor you are on, and back to the living floor by day. They walk to the door and take the flights at your pace; you can watch them leave, meet them arriving, or see them on the flight.
- **They only act where you are.** A member on another floor is there, but does nothing until you are on that floor too.
- **Kerbside:** the button on a car that is on its way now opens a status sheet. **Cancel request** refunds everything before the valet reaches the car, keeps any roadside charge after that, and once the car is moving makes the valet pull over and lock up with no refund.

**[INFERRED]** 71% of these stages. **491 next:** Build & Buy on every floor; see `PLAN.md`.

---

## Preserved handoff · Beta FE 0.1A 29 · 486–488

**[VERIFIED 2026-12-23]** Build 28 is in archive folder 29. No new dependencies. See `log/release-29.md`, including a correction to the surf figures reported for build 27.

- **Football:** tackle football is Men's or Women's. Public games at the stadium alternate between the two leagues and each is played by that league's players. You try out for, and play in, the one for your character; a character who is neither picks either. Flag football and the other sports still offer a co-ed Open roster as well.
- **Cheer:** squads are All-Girl or Co-ed. A woman cheers on an All-Girl squad; anyone else cheers Co-ed. The Cheerleading notice says which.
- **Indoor rain and surf** now come from the building's street entrance. Before, they were placed by a washroom door.
- **Ambulances** no longer jump to the scene when traffic holds them up.

**[INFERRED]** 76% of these stages. **489 next:** NPCs on the stairs; see `PLAN.md`.

---

## Preserved handoff · Beta FE 0.1A 28 · 484–485

**[VERIFIED 2026-12-23]** Build 27 is in archive folder 28. No new dependencies. See `log/release-28.md` for what was found first, the changed check and the intermittent one.

- **Stairs:** walk into a floor's door to enter the stair hall. From there, move towards the flight you want; the flight up and the flight down are on opposite sides. Keep moving to climb, let go to stop, pull back to turn round, hold Shift to run. Keep holding the same direction and you carry on to the next floor. Walk back through the door to return to the room. **Upstairs** and **Downstairs** buttons, and E at the door, walk the route for you; moving the stick takes over.
- **Ground floor:** E at the door still leaves the building.
- **View distance:** clear days are drawn to about 520 m, and the haze starts about three blocks away instead of under one. Rain and mist look as they did. If frames run slow, the existing automatic range (Settings) pulls the far edge in.

**[INFERRED]** 71% of these stages. **486 next:** sports by gender; see `PLAN.md`.

---

## Preserved handoff · Beta FE 0.1A 27 · 480–483

**[VERIFIED 2026-12-23]** Build 26 is in archive folder 27. No new dependencies. See `log/release-27.md` for what was measured first, the two failing older checks and what was not rerun.

- **Storage plans:** four tiers on each platform. FruitCloud 5 / 50 / 200 / 2,000 MB for $0 / 1 / 3 / 10 a month; Link One 15 / 100 / 200 / 2,000 MB for $0 / 2 / 3 / 10. Anyone already subscribed keeps their tier and now pays less for more.
- **The sea:** audible for a couple of blocks inland as a low wash, quieter behind buildings, from the side the water is on, and faintly through the door of a seafront room.
- **Televisions:** picking up the remote turns the set on. **Leave on** puts the remote down with the set still on and lit in the room. The power button shows a dark screen with a standby light. Sets other than the 19-inch tube go to standby after four hours without a button press.
- **Computers:** the display sleeps after ten idle minutes; press a key to wake. Shut down is unchanged.
- **Kerbside valet:** in **My vehicles**, the old Deliver button. A valet goes to the car, fixes what stops it moving, and drives it to a kerb near you. Stay outdoors and nearby; walk up to the valet to take the key. From about $20, more with distance, plus $15 fuel, $18 for a flat or the roadside rate for a wreck. Refunded to savings if it cannot be delivered.

**[INFERRED]** 66% of these stages. **484 next:** sports by gender; see `PLAN.md`.

---

## Preserved handoff · Beta FE 0.1A 26 · 477–479

**[VERIFIED 2026-12-23]** Build 25 is in archive folder 26. No new dependencies. See `log/release-26.md` for what was measured and which checks were changed.

- **Left Shift · Easy drive.** Hold the throttle and the driver does the rest: a gentle pull away, early gears, the posted limit, and lifting off before a slower zone. The speedometer reads EASY DRIVE. How brisk it is depends on who is driving: stressed is heavier, tired is lighter.
- **Right Shift · Sport.** On cars that have it, under the maker's name: R Mode, Sport Plus, Track, +R, Overdrive, PWR, S# and others. A stage 2 tune or parts give any car a Tuner map. Trucks say Tow/Haul instead. Sport turns Easy drive off and the other way round; with both off the car is in Normal and the pedal is direct. **Controls → Drive → Sport mode** can be rebound.
- **Tessa Respray · service desk.** A repair order, a multi-point inspection of the actual car, and each job quoted as labour and parts. Approve it and the car is in the bay for the quoted time; you are charged once, when it is done. Prices are what they were.
- **My vehicles:** each card has a one-line health summary from the same inspection.

**[INFERRED]** 71% of these stages. **480 next:** sports by gender; see `PLAN.md`.

---

## Preserved handoff · Beta FE 0.1A 25 · 473–476

**[VERIFIED 2026-12-23]** Build 24 is in archive folder 25. No new dependencies. See `log/release-25.md` for what was measured first and what each check covers.

- **Emergencies:** Mercy EMS now drives from Mercy General and Engine 4 from Fire Station 4, and the engine drives home afterwards. Expect real response times: under a minute downtown, about two minutes at the stadium. In EMS details, **Change view** follows the unit.
- **Crashes:** a dented car no longer costs extra every frame once the metal has settled, and the first frame after a hit is about half as long. The picture is unchanged.
- **Rain indoors:** it depends on the building and on where you stand. Warehouses and depots drum, cafés and shops patter on the street side, theatres and libraries are nearly silent. Walk towards the door and it grows; turn round and it changes ears.
- **Dating:** a boyfriend asks for a kiss or a date on most days; a girlfriend mostly waits for a male player to ask, unless he has just flirted. Same-gender pairs are as before. Every ask can still be declined.

**[INFERRED]** 66% of these stages. **477 next:** sports rosters by gender, starting with a written audit; see `PLAN.md`.

---

## Preserved handoff · Beta FE 0.1A 24 · 468–472

**[VERIFIED 2026-12-23]** Build 23 is in archive folder 24. No new dependencies. **Nobody has listened to this build**; see `log/release-24.md` for what was measured instead.

- **Limiter on:** holding the key at the limit is now part throttle, with no brake lamps. Entering a slower zone eases down in about three seconds; a few km/h over is lift-off only.
- **Gears:** an automatic that follows the pedal. Light foot shifts early (48 km/h in D5 near 1,600 rpm), a floored pedal holds each gear and kicks down. The rev dial reads the same crank speed as the sound.
- **Engines:** each model has a power unit after its counterpart: fours, sixes, cross-plane V8s, a boxer, twins, diesels that knock, turbos that spool, a hybrid that goes silent at a stop. Idle is quiet and low; only revs and throttle make it loud.
- **Road noise:** a low rumble that grows with speed, near nothing in town, level with the engine around 100 km/h. **Settings → Audio & voices → Tire noise** still trims it.

**[INFERRED]** 70% of these stages. **473 next:** a listening pass on five named cars before any constant is changed; see `PLAN.md`.

---

## Preserved handoff · Beta FE 0.1A 23 · 462–467

**[VERIFIED 2026-12-23]** Build 22 is in archive folder 23. No new dependencies. See `log/release-23.md` for the checks, one older failing check and what was not run.

- **Needs on the HUD:** one line and a strip of ten levels by default, under or above the map depending on the screen. Tap **Needs** to step through strip, labels and icons. Hover over or tap a segment to read it. **Settings → Play & HUD → Minimize needs HUD** stores the choice.
- **Debug → Current car:** sit in a vehicle or stand within 12 m of one. Condition, fuel, upgrades, each tire's tread, pressure and leak, body reset and paint. Cabs, patrols and hired rides are read only.
- **Debug → Spawners:** park any model near you, optionally registered to you; bring a known resident; ask street life for a scene. **Debug → Social media:** likes from residents allowed to see your latest post, due reactions, following, notices, resident posts.
- **Driving:** a soft, bald or flat tire now wears on the driver. Stress rises and comfort falls while you drive it; the strip and Life show it. A sound car adds nothing.

**[INFERRED]** 73% of these stages. **468 next:** check the strip in room view and during linked navigation at 390 × 844 and 320 × 568; see `PLAN.md`.

---

## Preserved handoff · Beta AE 0.1A 22 · 451–461

**[VERIFIED 2026-12-19]** Build 21 is in archive folder 22. No new dependencies. See `log/release-22.md` for the checks and a failed resident trip.

- **Camera roll → Photo sync:** an upload frees the phone slot on success. With no connection or no cloud space, the original stays on the phone. **Keep on phone** and **Remove download** change offline availability without deleting the original. The library is part of the game save.
- **Vylo:** choose a rear seat before boarding. City cabs use the back seat. The boarding pose, seat view and phone camera share the passenger position. Seated hair now uses the detailed style at close range.
- **Settings → Audio & voices → Tire noise:** lower rolling, spray and skid sounds without muting the engine. Foot contacts use the walking phase and footwear. Surf follows the coast; sink sounds follow the water flow.

**[INFERRED]** 79% of these stages. **462 next:** reproduce the unfinished resident cab ride after reload. Player fare checks passed separately.

---

## Preserved handoff · Beta AE 0.1A 21 · 443–450

**[VERIFIED 2026-12-19]** Build 20 is preserved in folder 21. The hosted and offline game still share the simulation, save keys and controls. No new dependencies. Test evidence and limitations: `log/release-21.md`.

- **In play:** the HUD shows Hunger, Hydration, Energy, Hygiene, Bladder, Social, Fun, Comfort and Environment, plus Health, Stamina, Stress and equipped Armor. The values come from the current resident. High stress is bad; high hunger and bladder readings mean well fed and comfortable.
- **Needs:** tap the heading to swap labels and compact icons. Tap or hover over an individual meter to read how the resident feels, without opening Life. Low needs change color, critical ones also get a striped track. On wider displays arrows mark recent changes. No extra needs timer or resource consumption.
- **Settings → Play & HUD → Compact needs HUD** stores the display choice. **Controls → Shortcuts** offers an unassigned toggle. On a narrow room view, **City map** is next to the clock controls, leaving the furniture accessible.
- The previous inspection follow-up was completed at **450**. At narrow widths the turntable now reserves space for its arrows.

**[INFERRED]** 86% of this eight-stage pass. **451 next:** check the Fairmount Park nameplate and vehicle labels against the new instrument, starting at 390 × 844. See `PLAN.md`.

---

## Preserved handoff · Beta AE 0.1A 20 · 433–442

**[VERIFIED 2026-12-19]** Folder 20 preserves build 19. The hosted game and offline `out-on-parole.html` share the same source. Controls, save slots and dependencies are unchanged. See `log/release-20.md` for tested scenarios and limits.

- **Vehicles → Body & suspension:** rotate the actual model or choose a side. Inspect panels, lamps, mounts and tires. Stand by a parked owned vehicle to refit a section or align a mount. Body work does not fix a leaking tire. Tessa handles full collision service.
- **Settings → Audio & voices:** Vehicles & roads controls the player's engine, tires, cabin and impacts. City & rooms controls passing traffic, local sirens, appliances and weather.
- **Title → On patrol:** the Mercy receiving curb checks now cover two simultaneous crews and a cleared obstruction.

**[INFERRED]** 81% for this bounded pass. **443 next:** verify narrow-screen inspection framing; see `PLAN.md`.

---

## Preserved handoff · Beta AE 0.1A 19 · 425–432

**[VERIFIED 2026-12-19]** Continued the single available patrol test from build 18, preserved in archive folder 19. The same game still runs on the site and in `out-on-parole.html`. No new dependencies, save slots or controls. See `log/release-19.md` and `log/stages-299-onward.md`.

- **Title → On patrol → eye:** follow the current unit. With speech bubbles enabled, the small radio display shows its area and action. Nothing forces a crash or a particular verdict.
- **At an incident:** callers, patrols, evidence and passengers stay with their cases across camera changes. If a car fails, responders can hand over on foot. Intake and the later hearing are separate.
- **Mercy EMS:** look for bystanders clearing space, a walk from a blocked curb, stretcher handling and the return trip. The title town is not a saved household.

**[INFERRED]** 81% of this bounded pass. **433 next:** two crews at a blocked receiving curb; see `PLAN.md` for the comparison.

---

## Preserved handoff · Beta AE 0.1A 18 · 420–424

**[VERIFIED 2026-12-19]** Continued build 17, archived in folder 18. The hosted game and `out-on-parole.html` still use one assembly. No new dependencies, controls or save slots. See `log/release-18.md` and `log/stages-299-onward.md`.

- **Loop → Activity / Saved posts:** changing residents or withdrawing access now affects queued reactions, badges and previews. Messages resolves shared links against the current audience.
- **Messages → Palmera 311:** open the reference to view the current request. Personal mail, specialist reminders and appointment history stay with the intended resident. **Calendar → Add event** offers household sharing; other members can read it but not edit it. Family reminders are shared.
- **Sit here before a game:** missed throws fall and roll. Look for sideline retrievals and returns on the court and soccer pitch. An absent receiver cannot take the ball away during a broadcast.
- **Title → On patrol:** active calls continue through sports cuts. Witnesses, units and custody trips are assigned by incident, not by camera. The title town is separate from saved households.

**[INFERRED]** About 85% of this bounded pass. Next free stage **425**: verify replacement patrol under contention, as described in `PLAN.md`.

---

## Preserved handoff · Beta AE 0.1A 17 · 414–419

**[VERIFIED 2026-12-19]** The hosted game and `out-on-parole.html` still share `palmera.html`. Build 16 is preserved in folder 17. No new dependencies. See `log/release-17.md` and `log/stages-299-onward.md` for checks and limits.

- **Loop → City buzz** shows event posts with their sources. Use Search, Profile → Privacy, Saved posts, Activity or the composer. Replies and visibility depend on the resident and post. A private outing requires trust with both participants.
- **Phone store → Blockline**, desktop Applications or **Internet → Blockline** opens district conversations. Check Prices for current specials and tap a shop for its map. These are local simulated accounts, not connected to an external service.
- **Liberty Ballpark → Sit here** before play to follow loose pickup balls. During a game, watch the handoff into the next possession. The same sequence plays in GameDay and title feeds.
- **Title → On patrol** can follow actual dispatches. A witness call, investigation, transport and hearing are separate. No incident is guaranteed or forced to play on camera.

**[INFERRED]** About 80% of these six stages. Next free edit **420**, cross-household privacy regression in `PLAN.md`.

---

## Preserved handoff · Beta AE 0.1A 16 · 408–413

**[VERIFIED 2026-12-19]** The restored source ended at 399. Archive folder 16 holds build 14, not the rolled-back work numbered 400–407. The current public file is still `out-on-parole.html`. See `log/stages-299-onward.md` for test results and limits.

- Walk around a live venue: play stays at 1× unless deliberately accelerated. **Find seats** routes around the playing area. Use **Watch from stands** at the aisle or **GameDay → Choose seats**. No charged phone needed at the venue.
- Choose a row. Drag to look, track the ball, cheer, hide the scoreboard or stand up. **Bleachers → Sit here** rests in place between games. **Wait for start** advances time deliberately.
- Ask an attendant for directions. Leave the playing area when warned. Repeated refusal can cost this resident stand access until the end of this fixture.

**[INFERRED]** 85% of this spectator scope. Next free edit **414**, see `PLAN.md` for the pickup regression. No unrelated systems restored by this pass.

---

## Preserved handoff · Beta AE 0.1A 14 · 393–399

**[VERIFIED 2026-12-19]** The game and `out-on-parole.html` still share `palmera.html`. Build 13 is preserved in folder 15. Release cutoff at 399. See `PLAN.md` for the remaining regression, and the newest entry in `log/stages-299-onward.md` for scope and limits.

| Play path | Checks in `edits/` or direct Chromium probes |
| --- | --- |
| Phone store → City Hall, Applications → City Hall, Internet → city.state, or the City Hall terminal | `hallChecks393.py` · office search, appointments, Calendar, reschedule, check-in |
| Service map → Power / Water / 311 → report → My requests | `serviceChecks395.py` · map and work-order scenarios; outage interruption verified from Charging |
| Police reports → recent incident or non-emergency form / help phone | `safetyChecks396.py` · statement, intake, block summary, resident switch and reload |
| Settings → Battery → Charging options, or Objects → Charge phone | `cellChecks397.py`, `cloudChecks376.py`, `shadeChecks.py --droid` and direct tests of ten counters, notebook reserve, interrupted wall charge, history and spares |

**[INFERRED]** About 80% of these seven stages, not whole-game completion. Next unused stage: **400**.

---

## Preserved handoff · Beta AE 0.1A 13 · 387–392

**[VERIFIED 2026-12-19]** Build 13 ends at 392. The public file remains `out-on-parole.html`. All 374 numbered edits reassembled and the offline file round-tripped byte for byte. Folder 14 holds build 12. See `log/stages-299-onward.md` for test results and limitations.

| Play path | Passing checks in `edits/` |
| --- | --- |
| Load a previous save → Grand Blvd → Orchard Hill | `surveyChecks387.py`, `corridorChecks388.py` |
| Park → Driver mode → Pair phone → Maps → Resume | `projectionChecks389.py` on FruitOS and DroidOS |
| Orchard Farm Stand → Growers’ rows → Cannery Freight | `growerChecks390.py` |
| 2F → Build & Buy → Layouts → work order | `upstairsChecks391.py` |
| Owned garage → Build & Buy → Fit workbench → Use | `garageChecks392.py`, `garageChecks.py` |

**[INFERRED]** 80% of the six bounded stages below, not of the full request. Next free edit **393**; see `PLAN.md` for unresolved items.

---

## Preserved handoff · Beta AE 0.1A 12 · 380–386

**[VERIFIED 2026-12-19]** 368 numbered edits. Full reassembly and standalone pack/unpack matched byte for byte. Build 11 is preserved in folder 13. See `PROMPTS.md` and `log/stages-299-onward.md` for the scope, measurements and limits.

| Play path | Evidence in `edits/` |
| --- | --- |
| Motor office → Waiting seats; diner → Restroom; club at 20:00 → Dance floor → One song | `interiorChecks383.py`: fixture survey, use, privacy, outage, NPCs, dance and foot contact |
| Reported incident → surrender → patrol approach → Central Station | `patrolChecks384.py`: roster, route time, rain, reload and booking |
| Stop near a collision → check driver → request help or exchange details → traffic desk | `collisionChecks385.py`, `coverageChecks358.py`, `worksChecks372.py`: damage, statements, claims, repair, ambulance and utilities |
| Westgate → Athletics → competition program → lineup; GameDay → My team | Touch registration and match probe; `sportsChecks369.py` for fixtures, training, play and contracts |

**[INFERRED]** 60% of the current request. Next unused stage **387**, saved-coordinate migration. The 132 m block trial did not change the shipped map. No jurisdiction-specific legal accuracy claim. See `PLAN.md`.

---

## Preserved handoff · Beta AE 0.1A 11 · 375–379

**[VERIFIED 2026-12-19]** 361 numbered edits. The assembled game and `out-on-parole.html` round-trip exactly. Folder 12 preserves build 10. The request is in `PROMPTS.md`; the stage ledger and limits are in `log/stages-299-onward.md`.

| In-game path | Evidence in `edits/` |
| --- | --- |
| Phone → FruitCloud or Droid Link → Phone backup / Nimbus | `platformChecks375.py`, `cloudChecks376.py`: provider and OS checks, downloads, power and layout |
| Drive → Device / account / Nimbus; Storage plans | `driveChecks377.py`, `vaultChecks.py`, `profileChecks.py`: real archive round trips, desktop connections and billing |
| Account → Photos / Notes / Keep → Jotpad or Satchel | `syncChecks378.py`, `exchangeChecks.py`: per-device sync, shared print, notes and reload |
| Tech store → Change phone → Apps & data | `platformChecks375.py`, `deviceChecks.py replace`, targeted counter probes: clean switch, same-OS restore and local data warning |

**[INFERRED]** 85% of this cloud request. Next unused edit **380**: interrupt setup after selecting an older destination-OS backup. See `PLAN.md`. This is an in-game simulation, not a remote backup service.

---

## Preserved handoff · Beta AE 0.1A 10 · 371–374

**[VERIFIED 2026-12-19]** 356 numbered edits. `palmera.html` and `out-on-parole.html` round-trip exactly. Build 9 is archived in folder 11. The original request is in `PROMPTS.md` and the evidence and limits are at the top of `log/stages-299-onward.md`.

| Entry point | Passing checks in `edits/` |
| --- | --- |
| Shift+F12 or hold the Pause heading on touch → existing gate → Find a system | `consoleChecks371.py` · 22 sections, bounds, undo, reset and save |
| Municipal gate on foot; Contacts → Services → Palm Current → Network | `worksChecks372.py` · gate, report, utility loss, recovery, held order and vehicle impact |
| Home → Trash & recycling; Palm Current → Waste; Public Works Depot | `sanitationChecks373.py` · sorting, collection, reminders, refunds and compost |
| Business desk → Plan; Cannery Freight or Harbor Logistics → Freight desk; QuickCart | `freightChecks374.py`, `deskChecks352.py`, `retailChecks357.py` · inventory, payment, delays, retail demand and settlement |

**[INFERRED]** 44% of this request. Next unused edit: **375**. See `PLAN.md` for the parked pairing → first Orchard Farm Stand turn test. No new in-play driver projection, widened streets or farm plots in build 10.

---

## Preserved handoff · Beta AE 0.1A 9 · 367–370

**[VERIFIED 2026-12-19]** The assembled city is 5,797,282 bytes. The offline build is `out-on-parole.html` (20,838,535 bytes). Folder 10 holds build 8. See `PROMPTS.md` → Build 9 for the wording and the latest `log/stages-299-onward.md` table for evidence and limits.

| Entry point | Passing checks in `edits/` |
| --- | --- |
| Health → Specialists, Calendar → appointment, Mercy General → reception | `mercyChecks367.py`: booking, check-in, plastic surgery preview, speech, missed visit and records |
| Field, TV or GameDay → match | `motionChecks368.py`: six field types and a loose-ball handover |
| GameDay → My team → training, Sports career; Agreements → sports contract | `sportsChecks369.py`: drill, schedule, captions, battery interruption, varsity movement and professional promotion |
| Park and storefronts; Applications → search or Shut down | `streetChecks370.py`: geometry and clearance, search, screen state, device isolation and reload |

**[INFERRED]** About 56% of the six requested work areas, not the game. **Next free edit and exact focus: 371.** On `addr931Up`, compare the zero-clear-window floor with its mirror. Test a reversible layout through the existing Plumbline drawing, quote, installation and reload before extending garage layouts. No Build & Buy changes in this release.

---

## Preserved handoff · Beta AE 0.1A 8 · 361–366

**[VERIFIED 2026-12-19]** `Version Beta AE 0.1A 8` · hosted source `palmera.html` (5,748,045 bytes), offline `dist/out-on-parole.html` (20,789,298 bytes). Folder 9 preserves build 7. Next unused edit: **367**. The newest request is in `PROMPTS.md`; the detailed results are at the top of `log/stages-299-onward.md`.

| In-game path | Evidence [VERIFIED 2026-12-19] |
| --- | --- |
| Phone → Fruit Maps / Googie Maps → Groceries or Libraries → Directions. Computer → Applications → Maps | `mapChecks362.py`: filters, addresses, drafts, transit, walking GPS across reload, two phone systems and paired desktop. |
| Phone or computer → Books; library → Library desk; bag → Library books | `readingChecks364.py`: 800 editions sampled, reading time, recall, Jotpad, checkout, holds, calendar and returns. |
| Maps → grocery branch → QuickCart or walk in | `branchChecks365.py`, `retailChecks357.py`: aliases, layouts, station routes, stock, pack volumes and purchasing. |
| Local conversation → Grocery tips / Reading anything?; Business desk → Plan → Sales floor | Browser probes checked a remembered purchase, a saved recommendation, midnight stock, truck arrival and a locked Express shift after changing tomorrow’s plan. |

**[INFERRED]** About 84% of this bounded pass, not of the game. **Exact next focus 366b:** reproduce a last-item sale, pre-receiving cancellation and reload at a 24-hour branch; reconcile the shopper, stock, refund and posted truck time. See `PLAN.md` for the controls, map and reading follow-ups. Keep 356b open.

---

## Preserved handoff · Beta AE 0.1A 7 · 355–360

**[VERIFIED 2026-12-19]** The existing city now displays `Version Beta AE 0.1A 7`. `palmera.html` is 5,619,620 bytes. The offline copy in `Latest Build (standalone)/` matches `dist/out-on-parole.html` (20,660,873 bytes). Build 6, its source and its original note are preserved in folder 8. Work only in numbered edits. The next free number is 361; the previous backlog is still in `PLAN.md`.

| Entry | Evidence and limitations [VERIFIED 2026-12-19] |
| --- | --- |
| 355–356 · QuickCart → Orders → track a delivery outside | `trafficChecks356.py`: sidewalk sweeps; seeded 108 passed the loaded drive, return and payment cases. Random traffic is not an all-clear: see 356b below. |
| 357 · Maps → Services → Food & pharmacy, or QuickCart | `retailChecks357.py`: branch/catalog coverage, membership, purchase and reload, stock and weather. |
| 358–359 · Insurance, Contacts → Services, or Rover → `harbor.cap` | `coverageChecks358.py` and `insuranceChecks359.py`: financial, repair, care, claims, handset and desktop checks. |
| 360 · Phone → All apps → Agreements; computer → Applications → Agreements; Insurance → Agreements | Viewed empty and populated files, opened a signed counter lease. `localChecks350.py`, `deskChecks352.py`, `partnerChecks351.py` and `propertyChecks353.py` passed. These are transaction regressions, not an audit of every signature. |

**[INFERRED] Scope:** about 80% of this pass only. **Exact next focus 356b:** compare market → Sunset Apartments on seeds 104 and 108 with walkers advanced throughout. Check why 104 recorded a pedestrian stop and canceled after reload. Keep the no-clipping rule and verify exactly one refund or delivery. Full reproduction, remaining work and ideas: first entry in `log/stages-299-onward.md`.

---

## Preserved handoff · BetaFE 0.1A 6 · 349–354

**[VERIFIED 2026-12-19]** The active environment is the clean `2a71a32` tree plus this pass. `npm run env:check -- --full` reassembled all 336 scripts and verified both directions of the offline packaging. `palmera.html`: 5,521,243 bytes. `Latest Build (standalone)/BetaFE 0.1A 6.html` and `dist/out-on-parole.html`: identical, 20,562,496 bytes, SHA-256 `9d52cc93ae56e1d4dd75afb256c7a037fe99404cdb924b5b782c738af7efb1d7`. Build 5, its hosted source and its note are in `Older Builds/7 - BetaFE 0.1A 5 (stages to 343)/`.

**[VERIFIED 2026-12-19] Where to play and reproduce**

| Stage | Entry point | Regression evidence (`python3 -B edits/…`) |
| --- | --- | --- |
| 349 | Adult at home → My wardrobe → Base model · Mosaic; Get dressed restores the same look | `cityChecks349.py` |
| 350 | Work & careers → Explore local shifts; computer → Workpad | `localChecks350.py` |
| 351 | Vylo → Drive or Work → Side jobs; check Earnings and the itinerary | `partnerChecks351.py` |
| 352 | Properties → Business → select a shop → Review lease / Run this business | `deskChecks352.py` |
| 353 | Phone → Properties; install from the phone store if absent. Computer → Applications → Properties | `propertyChecks353.py` |
| 354 | Maps → Saved / Properties. City → 165 Liberty Ave → Save stop → Edit saved | Browser scenario and exact assertions in the 349–354 log entry |

**[VERIFIED 2026-12-19]** These paths passed the scoped checks, as did `filmChecks.py --release` on both packages. Simulated curb arrivals do not prove the whole drive in traffic. The older project’s dates, tests and archive references below are historical, not current test results. The optional separate `Repo Archive/` and older folders 1–6 are not in this checkout. No older code or settings were imported.

**[INFERRED] Scope:** about 82% of these six stages only. `PLAN.md` keeps the earlier 342c and 344–348 queue. **Next: 352b.** Run a live parcel pickup from the leased salon across closing, reload on both sides of midnight and reconcile the order, stock, till, worker and driver to one settlement each. See `log/stages-299-onward.md` for the invariant and the no-collection control. Next unused number: 355. For a future release increment `build` once in `edits/version337.json`; this checkout has no `npm run bump` alias.

---

## Preserved prior handoff · state on 2026-12-21, after build 5

One page. Rewrite it at the end of every session. History belongs in `log/`.

## Where things are

| What | Where | Sure? |
| --- | --- | --- |
| **Latest build** (one playable file) | `Latest Build (standalone)/BetaFE 0.1A 5.html` | **[VERIFIED 2026-12-21]** 20,450,331 bytes, stages to 343, labelled `Version BetaFE 0.1A 5`. Built here; identical to `dist/out-on-parole.html` |
| **Current working environment** | The workspace root: `edits/` → `palmera.html` → `dist/out-on-parole.html`. Assembly starts from the original HTML in `Older Builds/pre build 0.1a/`, which the owner wants kept there and not in the root. Every file is listed in `ENVIRONMENT-MANIFEST.tsv` | **[VERIFIED 2026-12-21]** `npm run release` rebuilds the latest build byte for byte; `npm run env:check` repeats the comparison |
| **Older builds** | `Older Builds/`. Build 4 is folder 6, build 3 folder 5, build 2 folder 4; "asstra beta a4-1" (stages to 336) is folder 3 | **[VERIFIED 2026-12-21]** unchanged, see `BUILDS.md` |
| **The project as a download** | In the game: debug menu, Project. Built by `scripts/project-zip.mjs` into `dist/` | **[VERIFIED 2026-12-21]** `projectChecks.py`; an unzipped copy rebuilt the game byte for byte |
| **A separate clone of the repo**, for reference only | `Repo Archive/` | **[VERIFIED 2026-12-21]** commit `111860e`, no local changes. It is not the working environment |
| **Memory** | `Memory/` (this folder) | |

## The game

- **[VERIFIED 2026-12-21]** This session added stage 343, a Project section in the debug menu that downloads the build environment and the Memory notes as a checked zip, and continued 342: a patrol car at someone else's traffic stop can be taken while its officer is out, and a crewed ambulance can be carjacked. Earlier builds the same day: 4 (342, taking patrol cars and ambulances), 3 (341, alcohol and sobriety checks), 2 (337–340). Detail is in the top entries of `log/stages-299-onward.md`.
- **[VERIFIED 2026-12-21]** Checks that passed on this build: `projectChecks.py` (26), `pursuitChecks.py` (68), `witnessChecks.py`, and `filmChecks.py --release` on the hosted and standalone builds. `garageChecks.py` passed on build 4 and `dispatchChecks.py` on build 2; neither was rerun. One bus check failed once in four runs; see the log entry.
- **[RECORDED]** The owner's current request is large (police, vehicles, theft, furnishings). About 22% of it is done; 342 is at about 70% and five further stages, now numbered 344–348, are not started.
- **[RECORDED]** The owner's request behind stages 334–336 has now been supplied ("Older 19" in `PROMPTS.md`): switch the clothing layer off and a base model on during the mosaic. That matches what the code was seen to do. Their titles and what was tested are still **[UNKNOWN]**.
- **[RECORDED]** Twenty older requests (stages 204–336) were added to the Memory on 2026-12-21. `REQUESTS.md` sets each of their 82 asks beside the log's estimate and a search of the build; `PLAN.md` section 7 keeps what is unresolved. None of it was play-tested.

## Version label

- **[RECORDED]** Format: `Version <Current Version><Fixed Value> <current version number> <current build number>`. `FE` stays fixed until the owner says otherwise. The build number goes up with every build.
- **[VERIFIED 2026-12-21]** This build shows `Version BetaFE 0.1A 5`. **Before shipping the next build run `npm run bump`** (it makes the number 6), then `npm run release`.

## Repo and working folder

- **[VERIFIED 2026-12-21]** The repo keeps its `.js` and `.css` parts in `edits/JS_CSS/`; the working folder keeps them directly in `edits/`, where assembly looks. The repo's own layout does not assemble as committed. Do not move the working parts until the owner decides (`Repo Archive/README.md`, "Conflicts").
- **[VERIFIED 2026-12-21]** The repo does not have stages 334–343, the config files, `Memory/` or the original HTML. They exist only here.

## Open questions for the owner

1. Should the working `edits/` folder adopt the repo's `edits/JS_CSS/` layout, or stay as it is?
2. Is a true soft-body simulation required, or is per-part deformation and damage enough? Soft-body physics for a whole city of vehicles may not run acceptably in this engine; it should be measured before it is promised.
3. Should drugs and new crimes follow the project's existing limits (fictional, non-graphic, optional)? The plan assumes yes.
4. What were stages 334, 335 and 336 called, and what did you test? (Their purpose is now known from your older request.)
7. Do you have the requests for stages 85–203? They are the last gap in `PROMPTS.md`.
8. In `PLAN.md` section 7, which unresolved themes matter most to you? They are ordered by the log's estimates, not by your priorities.
10. **Partly answered.** The owner wants the full workspace accessible in the preview window and code space. The preview window now has it: the page at `/workspace/`, and since build 5 the game's debug menu downloads the project as a zip. The page lists and serves the standalone, the working environment, the output and `Memory/` (`scripts/workspace-browser.mjs`). **[UNKNOWN]** whether the owner has opened it, and what the platform's own code view shows; that view cannot be seen or changed from inside a session. If they still report files missing, ask whether `/workspace/` opens for them. Do not move or copy workspace files to guess at it.
5. What should the build file be called? They are named after their labels, for example `BetaFE 0.1A 5.html`.
9. Should fire engines and tow trucks become real vehicles that can be driven and taken? Today neither exists as one, so they cannot be made stealable without building them first.
6. Should bars, clubs and parties serve drinks on the premises, and should NPCs drink and sometimes drive impaired? Both are the natural next part of 341 and neither is built.

## Exact next step

**342c.** First rerun `python3 -u edits/pursuitChecks.py bus` ten times and find why "bicycle left in the lane" sometimes fails. Then the player's own traffic stop: after stepping out, the officer's car is standing there and is still refused. Allow taking it, as flight plus theft of an emergency vehicle in one event, and check what `afoot338` and `flee338` do when the unit is the car the player is in. Then the ambulance on a call. Full wording is at the end of the top log entry.

## Starting a session

1. Read this page and `DEMANDS.md`.
2. Paste the new request at the top of `PROMPTS.md`.
3. `npm install`, then `npm run release`. Confirm `palmera.html` did not change before you edit anything.
4. Add the next numbered edit in `edits/` (see `EDITS.md`); the next free number is **344** (342 is still open and continues in `edits/342-service.py`). Never edit `palmera.html` or the original HTML by hand. Never edit anything in `Repo Archive/`.
5. Before shipping: `npm run bump`, `npm run release`, run the checks, then follow "when a new build arrives" in `BUILDS.md`.
6. Finish with the end-of-session list in `Memory/README.md`.
