# Build 31 · verification and limits

**[VERIFIED 2026-12-23]** Same simulation and public filename, `out-on-parole.html` (21,593,047 bytes, sha256 `803023a7c529c9b4`). `palmera.html` 6,551,794 bytes, sha256 `eebd0478bce7f516`, 466 numbered scripts. Label `Version Beta FE 0.1A 31`. Folder 31 preserves build 30. No new dependencies, save fields, settings or key bindings.

## The pictures deleted in build 30 are back

All 85 files (`edits/*.png`, 16, and `edits/*.jpg`, 69) were restored before anything else. GitHub could still not be reached from the work environment, so they were fetched one by one from a public CDN mirror of the project repository, by the 85 names recorded when they were deleted. Each file was confirmed to be an image of its type. **They were not compared byte for byte with the repository**, because the repository cannot be reached; a mirror can lag behind. When the repository is reachable, compare them once.

The end-of-build picture step now compares against that fetched set, restores anything a check has overwritten, and deletes nothing.

## What was found before changing anything

- **Seats.** A ride stored a seat chosen in the app. Boarding always used the kerb-side door; a rider who had picked "Left" got in on the right and slid across. A rideshare could not seat anyone in the front.
- **Vylo.** Cancelling always refunded the whole fare. A driver waited at the kerb for ever. There was no PIN.
- **Stairs.** Speed went from nothing to full in one frame; a quarter turn was instant; height was a straight line in distance; the pace was 2.7 steps a second.

## Checks

- **491.** `python3 -B edits/doorChecks491.py` passed: three rides, standing at each door in turn; the prompt names the seat; the seat, the door that opens and the seated position agree; boarding takes under 4.2 s (no slide); the trip panel reports the seat and has no picker; each ride completes; a taxi still seats the rider rear right from the kerb whatever door they stand at; seven saved-value cases.
- **492.** `python3 -B edits/pickupChecks492.py` passed: PIN stable and shown; free cancel at once; $5 at the kerb, to the cent; the driver's question at the door; a nudge after 180 s and gone after 300 s with $5 kept; taxi and lift exempt. The $3 mid-way fee is in the code and was not exercised by the check.
- **493.** `python3 -B edits/stairChecks484.py` passed with new assertions: between 6 and 8 distinct tread heights seen on a flight, the height holding on each; speed rising over the first frames from a standstill; the facing angle taking several frames to turn; stopping dead in the hall. `mateChecks489` and `landingChecks` pass at the new pace.
- **Looked at.** One frame half way into the rear-left seat from the street side; one frame climbing and one descending, both in the top-down room view.
- **Older checks, passed:** `hailChecks`, `passengerChecks`, `cabinChecks`, `partnerChecks351`.
- **Checks changed, and why.** `stairChecks484`: more frames allowed for each leg and 7–12 s a floor instead of 4–8, because the pace is slower; standing still is measured after the body has come to rest. `mateChecks489`: 6–18 s a floor instead of 4–14.
- **Not rerun in this build:** `valetChecks483`, `sportChecks486`, `roomAudit487`, `originChecks473`, `surfChecks481`, `roomChecks475`, `powerChecks482`, `viewChecks485`, `soundChecks470`, `modeChecks477`, `deskChecks479`. `playbayChecks`, `screenChecks`, `trafficChecks356`, `replyChecks` and `pursuitChecks` are as recorded before.
- **Smoke test.** The built site started a new game on desktop and 390 px mobile with the right version label. The first run logged one unhandled "Failed to fetch" on each; a second run with every failed request logged showed none and no page error. The work environment's network has been unreliable since build 30, so this is recorded as not reproduced rather than as clean.
- **Not verified by a person.** Nothing here has been played.

## Published copy

As in build 30, the host refuses Python files, so the published workspace browser and project zips do not include the edit scripts or checks. The pictures are published again.

**[INFERRED]** 70% of this three-stage scope, not the whole game.
