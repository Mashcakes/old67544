# Build 28 · verification and limits

**[VERIFIED 2026-12-23]** Same simulation and public filename, `out-on-parole.html` (21,577,043 bytes, sha256 `9641317060adbd33`). `palmera.html` 6,535,790 bytes, sha256 `6c382164766f6961`, 458 numbered scripts. Label `Version Beta FE 0.1A 28`. Folder 28 preserves build 27. No new dependencies, save fields, settings or key bindings.

## What was found before changing anything

- **Stairs.** Each floor of a house is its own room. Changing floor was a timed activity of 1.63 s (`climb246`) that animated the character through the door and up a flight, then swapped the room. The stair flight was already drawn beside the door on every floor.
- **Elevators.** There are none. The word appears only in story text.
- **View distance.** On a clear day the world was drawn to at most 355 m, and the shader began blending every surface into the sky colour at 28% of that: 99 m, less than one 132 m block.
- **Build & Buy upstairs.** `openBuild` opens the ordinary editor only on the ground floor. On any other floor it opens Plumbline, because the editor reads and writes the ground floor's record (`G.room`) and upper floors are stored elsewhere (`G.property.fitted262`).

## Checks

- **484.** `python3 -B edits/stairChecks484.py` passed both parts in a three-floor house: nothing happens at the door until the stick pushes into it; stop and stand in the doorway; step back out; hold one direction from the ground-floor hall to the top hall; height changes by less than 6 cm a step except the cut at each half landing; 4.9 s of walking per floor; turn back mid-flight; down again; running 44% quicker and costing stamina; no flight below the ground floor; the Upstairs button walking two floors in 14 s and then running its callback; the stick taking over; refusal during a pursuit; a reload on the stairs.
- **485.** `python3 -B edits/viewChecks485.py` passed: far edge 519 / 475 / 232 / 260 m for clear, cloud, rain and mist; haze start 311 m clear and 76 m mist; limiter range 158–520 in both directions; no WebGL error.
- **Looked at.** One frame on the stairs in the room view and the follow view, and one clear-day street at 520 m. Nothing else was looked at.
- **Older checks, passed:** `landingChecks`, `upstairsChecks391`, `frameChecks`, `routineChecks`, `powerChecks482`, `deskChecks479`, `hailChecks`, `consoleChecks464`, `foldChecks463`, `foldChecks474`.
- **Check changed.** `landingChecks` drove the old cutscene by stepping the activity queue. It now also steps while the character walks to the door, and expects the destination floor in the list of floors passed through, because the walk now continues into it.
- **Intermittent.** `originChecks473` failed once in three runs on the ambulance's return leg (a position step larger than its speed allows) and passed twice. It was not rerun in build 27, so which build introduced this is not known. `trafficChecks356` and `screenChecks` are as recorded for build 27.
- **Not rerun in this build:** `valetChecks483`, `surfChecks481`, `planChecks480`, `soundChecks470`, `modeChecks477`, `chassisChecks438`, `passengerChecks`, `driveChecks377`.
- **Not verified by a person.** Nothing here has been played.

**[INFERRED]** 71% of this two-stage scope, and two of about fifteen things asked for. Not the whole game.
