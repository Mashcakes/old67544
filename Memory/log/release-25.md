# Build 25 · verification and limits

**[VERIFIED 2026-12-23]** Same simulation and public filename, `out-on-parole.html` (21,541,796 bytes, sha256 `abdafd6a329f2acd`). `palmera.html` 6,500,543 bytes, sha256 `4e4dc546a154a88e`, 449 numbered scripts. Label `Version Beta FE 0.1A 25`. Folder 25 preserves build 24. No new dependencies, save fields, settings or key bindings.

## What was found before changing anything

- **Appearing vehicles.** An ambulance was created 58 m short of the patient and a fire engine 58 m short of the fire; the engine was then deleted 54 m down the road. Police already answer from their beats and officers step out of their cars.
- **Appearing people.** A probe stepped the city for 120 to 150 simulated seconds in seven runs at six places and logged anyone who became visible within 75 m of the player away from a door or a vehicle, or moved more than 5 m in a step. It found none; the five appearances it saw were at doors. That is a sample, not a proof: scenes, parties, time skips and loading were not covered.
- **Dented cars.** With eight cars beside the player, a frame cost 8.8 ms intact, 13.5 ms after one dent each and 17.9 ms after four, and the first frame after the hits took about 90–100 ms. A third of the draw was one function folding about 11,000 points per close car every frame, although a dent does not change between hits.
- **Indoor rain.** One level and one fixed stereo position for every building that is not the player's home.

## Checks

- **473.** `python3 -B edits/originChecks473.py` passed: ambulance 497 m from Mercy in 41 s at up to 21 m/s, largest step 1.05 m, handoff at the Mercy curb; reload 146 m into the run; Engine 4 384 m from the firehouse in 24 s and back.
- **474.** `python3 -B edits/foldChecks474.py` passed: reused points equal the fold equations exactly in the outside view, first person, zoomed out, after a new dent and after reload; a new dent refolds once; repair clears it; 190 panel cuts over three frames with at most 6.1 ms in one.
- **475.** `python3 -B edits/roomChecks475.py` passed: shed 0.080 at 540 Hz, shopfront 0.048 at 1,211 Hz, quiet hall 0.010; 0.050 by the door against 0.024 across the room; left and right swap when the player turns round; dry weather silent. These are target levels on the live audio graph, not a listening test.
- **476.** `python3 -B edits/leadChecks476.py` passed: as a couple over eight days he asks for a kiss six times and a date six times, she twice each; a same-gender pair is unchanged at six and two.
- **Older checks, passed:** `soundChecks470`, `transportChecks`, `curbChecks433`, `coverageChecks358`, `mercyChecks367`, `radioChecks425`, `chassisChecks438`, `inspectionChecks450`, `partnerChecks351`, `socialChecks`, `consoleChecks464`.
- **Not rerun:** `passengerChecks`, `foldChecks463`, `cabinChecks`, audio, photo and sports checks. `replyChecks.py` and the random failures in `pursuitChecks.py` are as recorded for build 24.
- **Consequences to know.** Help now takes as long as the drive: about 40 s of play from Mercy to the library, about two minutes to the stadium. A home fire burns for longer before Engine 4 arrives, so the existing smoke and spread rules bite harder. Neither was balanced by play.

**[INFERRED]** 66% of this four-stage scope, and four of roughly twelve things asked for. Not the whole game.
