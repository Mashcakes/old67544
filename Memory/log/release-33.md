# Build 33 · verification and limits

**[VERIFIED 2026-12-23]** Same simulation and public filename, `out-on-parole.html` (21,611,377 bytes, sha256 `b83cb10f4b324551`). `palmera.html` 6,570,124 bytes, sha256 `b4fb5306df04fb5e`, 473 numbered scripts. Label `Version Beta FE 0.1A 33`; no scope in the ledger closed, so the letter did not move. Folder 33 preserves build 32. No new dependencies, save fields, settings or key bindings.

## What was found before changing anything

- **F.** Pressed with real key events in the real frame loop at nine positions round the player's car and six speeds. One press always registered. It looked ignored in three cases: from the kerb side the character spent five to eight seconds finding a way round to the driver's door; at more than 2.4 m/s it said "stop first" and did nothing more; from 4.4 m or further it did nothing at all.
- **Sport.** `motionInput` multiplied torque by 1.21 and `driveLoad` multiplied fuel use by 1.24 in Sport, on any vehicle.
- **Parts.** Upgrades were "Engine parts Lv 1/3", "Road tires", "Performance brakes" and so on.

## Checks

- **499.** `python3 -B edits/followChecks499.py` passed: four kerb-side positions each seated in under 5.2 s from one press; no detour on the driver's side; in from 3.9, 5.5 and 6.8 m; refused at 14 m; cancelled by walking off; out from 1, 3, 5, 8 and 14 m/s with one press, slowing at about 7.6 m/s² from 14 m/s; cancelled by the throttle; refused at 20 m/s.
- **500.** `python3 -B edits/modeChecks477.py` passed with new assertions: Sport's 0–100 km/h within 0.35 s of Normal's and never slower, same top speed; pedal, steering and stability figures ordered PWR < Sport < R Mode < Track; nothing for a car without the setting; pedal travel Sport > Normal > Eco with lift-off immediate in all; fuel factor 1.05 or less at a top-gear cruise and over 1.15 with second gear held.
- **501.** `python3 -B edits/partsChecks501.py` passed: nine systems of three named parts; electric variants for engine and tune; a stock build sheet; a part ordered by name, fitted after its bay time and listed; a 16-part sheet.
- **Older checks, passed:** `soundChecks470`, `consoleChecks464`, `chassisChecks438`, `deskChecks479`, `hailChecks`, `stairChecks484`, `choreChecks498`.
- **Checks changed, and why.** `deskChecks479` presses "Stage 1 ECU flash" where it pressed "Tune stage". `doorChecks491` now asks for another car when dispatch sends one without a rear seat or finds no kerb.
- **Intermittent.** `doorChecks491` failed 3 runs in 7 with this build's stages and 0 in 4 without them, each time differently and each time in getting a ride to arrive or finish, not in seating. After the check was made to retry dispatch it passed 4 in 4. I could not find a path from these stages to ride dispatch, and seven runs do not prove there is none.
- **Not rerun in this build:** `pickupChecks492`, `mateChecks489`, `valetChecks483`, `sportChecks486`, `roomAudit487`, `originChecks473`, `sanitationChecks373` and others listed in `release-32.md`. `playbayChecks`, `screenChecks`, `trafficChecks356`, `replyChecks` and `pursuitChecks` are as recorded before.
- **Smoke test, and the "Failed to fetch" from builds 31 and 32.** The built site started a new game on desktop and 390 px mobile with the right label. The one unhandled "Failed to fetch" was traced: the only network request the page makes is the hosting platform's own page-view call, from the script the platform injects into `index.html`, and this work environment cannot reach that host. It is not the game's code, and the game makes no request of its own.
- **Not verified by a person.** Nothing here has been played or driven.

**[INFERRED]** 71% of this three-stage scope, and three of about twelve things asked for. Not the whole game.
