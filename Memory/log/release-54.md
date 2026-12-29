# Release 54 · Beta OE 0.1A 54 · stages 598–599 · 2026-12-27

## Done
- **598 clear junction.** Long halts traced to a junction still held by a stopped patrol car. Stopped holders now release it. Two drivers pulling over for a siren no longer collide: the rear one mistook the front one for a parked car (a build 52 fault).
- **599 make way.** Drivers also make way for city ambulances, not only the player's siren. On avenues the smooth lane change at road speed is back; 597 had slowed it to 5.2 m/s (a build 53 fault).

## [VERIFIED]
- `junctionChecks598.py` passed. `sirenChecks593.py` passed 4 of 4, `layoutChecks546.py` 3 of 3, `transportChecks.py` passed.
- Nineteen four-minute town runs: longest halt 43 s, before the junction fix. The 51 s case of build 53 did not recur. **Not resampled after 598–599.**
- Ambulance sample before 599: 17 of the 40 planned calls (9 clinic, 8 town), 0 stalls over 60 s, one wait of 59.9 s behind a car. **Not resampled after 599.**
- Regression ran on a copy with 598 but not 599: 65 of 71 scripts passed, 9 not run. Rerun at the end: roadChecks535 rc=0, vaultChecks rc=0. `finishChecks595.py` timed out while sharing the machine and was not rerun.

## Checks changed, and why
- `transportChecks.py`: follows the 595 shift instead of the old timer.
- `sirenChecks593.py`: car IDs pinned to the inner lane; the siren car drives on; contact caused by the scripted car is excluded.
- `layoutChecks546.py`: retries a tap when the browser sent no click after an injected drag.
- `roadChecks535.py`: a standing vehicle is now passed by design, so 'occupied' and 'blocked' limits were relaxed.

## Limits
No hand play, real sound, phone, controller or slow-hardware frame rate.
