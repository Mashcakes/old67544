# Build 27 · verification and limits

**[VERIFIED 2026-12-23]** Same simulation and public filename, `out-on-parole.html` (21,572,471 bytes, sha256 `2b2a251423908e6d`). `palmera.html` 6,531,218 bytes, sha256 `87a60179d04e708b`, 456 numbered scripts. Label `Version Beta FE 0.1A 27`. Folder 27 preserves build 26. No new dependencies, settings or key bindings. No new save fields: television power, computer last-use time and the valet's car id are numbers in the existing saved `G.cool` bag; a fourth storage tier is now accepted.

## What was found before changing anything

- **Cloud plans.** Three tiers per platform at 5 / 25 / 80 MB and 15 / 40 / 100 MB for $0 / 3 / 7 and $0 / 4 / 8. Billing, proration, yearly terms, lapse and over-limit pausing already worked. Photo room on the phone was already tied to the handset's storage in stage 452.
- **Surf.** Measured on the live audio graph: full at the waterline, exactly zero 10 m back from the beach entrance, zero in every building including the ones on the sand.
- **Screens.** A television existed as "on" only while its panel was open; "Power off" was the close button. Computers already remembered being shut down.
- **Delivery.** `summon` charged $20 and set the car's position to a free spot beside the player.
- **Cedar Forest.** No place of that name exists in this game.

## Checks

- **480.** `python3 -B edits/planChecks480.py` passed: both ladders, prices rising with size and falling per megabyte, quota and photo room for each tier, tier 3 kept across a reload, tier 9 clamped, renewal at $10, lapse when broke, plans page at 390 px.
- **481.** *Corrected in build 29: the figures on this line were raw readings at an arbitrary point of the swell; see `release-29.md`.* `python3 -B edits/surfChecks481.py` passed: level 0.118 / 0.039 / 0.007 / 0 at 2 / 25 / 120 / 300 m; hiss gone by 120 m; 256 Hz falling to 219 Hz; 0.015 behind a building against 0.032 in the open; +0.72 right, −0.72 turned round, centred facing the water; inside Lantern Point 0.011 by the door and 0.008 across the room; home, library and an inland street silent. Target levels, not a listening test.
- **482.** `python3 -B edits/powerChecks482.py` passed both parts, including two reloads and a power cut.
- **483.** `python3 -B edits/valetChecks483.py` passed all three parts. The 1,755 m run from home storage took over four minutes of play.
- **Older checks, passed:** `driveChecks377`, `photoChecks453`, `syncChecks378`, `cloudChecks376`, `platformChecks375`, `routineChecks`, `roomChecks475`, `consoleChecks464`, `hailChecks`, `passengerChecks`, `deskChecks479`, `soundChecks470`, `modeChecks477`.
- **Check changed.** `driveChecks377` now pays $1 and $2 instead of $3 and $4 and expects the matching balances, because the prices changed.
- **Failing, not caused by this build.** `screenChecks.py` fails on the tube set with stage 482 removed as well; it was not in earlier regression lists and has probably been failing for some time. `trafficChecks356.py` is intermittent: 1 failure in 5 runs without stage 483 and 2 in 4 completed runs with it. The two share no code path for a courier's car, and the check does not seed its traffic, but four runs cannot rule the new stage out; it should be seeded and rerun.
- **Not rerun in this build:** `originChecks473`, `foldChecks474`, `leadChecks476`, `chassisChecks438`, `curbChecks433`, `transportChecks`. `replyChecks.py` and `pursuitChecks.py` are as recorded for build 24.
- **Not verified by a person.** Nothing here has been played or listened to.

**[INFERRED]** 66% of this four-stage scope, and four of about fourteen things asked for. Not the whole game.
