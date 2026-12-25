# Build 34 · verification and limits

**[VERIFIED 2026-12-23]** Same simulation and public filename, `out-on-parole.html` (21,625,255 bytes, sha256 `c1607f25f8abe9e6`). `palmera.html` 6,584,002 bytes, sha256 `cc7adf24ac4618bf`, 475 numbered scripts. Label `Version Beta FE 0.1A 34`; no scope in the ledger closed. Folder 34 preserves build 33. No new dependencies, settings or key bindings. One save field added: `mix502` on a vehicle's build (0–26, validated); `mode` accepts thirteen more values.

## What was found before changing anything

- Three modes existed for every vehicle: Eco (torque × 0.77, top speed × 0.85, fuel × 0.81), Normal, and Sport where a table allowed it. A 1972 fastback and a 1999 hatchback had Sport. Trucks had none.
- Build 33's mode descriptions said what Sport does not do ("no extra power"), and the controls page told owners what their car lacked.
- The valet was removed from the world once 70 m from the player.

## Checks

- **502.** `python3 -B edits/modesChecks502.py` passed both parts: every vehicle has Normal and only known modes; all sixteen kinds are on some vehicle; six counterpart lists by name; five old cars with one mode; a Tuner mode from a stage 2 tune; equipment gating on a car with none; Sport's pedal time ordered by model; no torque figure above 1 for any vehicle in any mode; snow, rock, tow, sand, mud, range and EV figures; fuel in EV and Eco with and without the air conditioning; 0–100 km/h 5.8 s in both Normal and Sport on a car without a torque map, 5.8 s against 5.1 s on one with, 8.2 s against 4.6 s for Chill against full output; pace on sand 5.1 m/s in Sand mode against 3.4 m/s in Normal; right Shift through five presses; the words in the announcements; Individual; the controls page; a saved mode the car does not have; unknown values; bicycles unchanged.
- **503.** `python3 -B edits/valetChecks483.py`, delivery part, passed with new assertions: the map present with the car on it at order; after the handover the screen says delivered and walking back; the valet still exists 90 m from the player and has made 20 m of progress; arrives within 3 m of the desk. Looked at once during a drive: the first version drew the route behind the car as well as ahead, which was fixed.
- **Older checks, passed:** `soundChecks470`, `modeChecks477` (Easy drive), `followChecks499`, `partsChecks501`, `deskChecks479`, `consoleChecks464`.
- **Checks changed.** The Sport half of `modeChecks477` was removed and its cases rewritten in `modesChecks502`, because the lists it asserted (Sport on a 1972 car, none on trucks) were the thing being corrected.
- **Not rerun in this build:** the other three parts of `valetChecks483`, `doorChecks491`, `pickupChecks492`, `stairChecks484`, `mateChecks489`, `choreChecks498` and others listed in `release-33.md`. `playbayChecks`, `screenChecks`, `trafficChecks356`, `replyChecks` and `pursuitChecks` are as recorded before.
- **Not verified by a person.** Nothing here has been driven or played.

**[INFERRED]** 70% of this two-stage scope, and two of about seven things asked for. Not the whole game.
