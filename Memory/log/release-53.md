# Release 53 · Beta OE 0.1A 53 · stages 595–597 · 2026-12-27

## Done
- **595 call finish.** The player's ambulance shift now shows the crew, patient, stretcher, one treatment choice, loading, handoff and a run summary. The van is held while the doors are open and the timer stops with a patient aboard. A patient is cleared, then signs out, gets a ride, or is walked out after two hours.
- **596 one clock.** Cause: within 98 m of a live game the clock used the match's pace. At 1x on foot it still does. At 2x, 4x, 8x, or while driving, it follows the city clock.
- **597 going round.** Drivers wait for a gap and pass parked, double-parked and slow vehicles. On double-yellow streets they pass a moving car only under half the limit (after Ohio ORC 4511.31, read as a search extract). Jammed cars 110–206 m from the player and scooters can now work free.

## [VERIFIED] checks
- `clockChecks596.py` and `finishChecks595.py` passed.
- `passChecks597.py`: every street case passed. **Its town case failed once**: longest halt 51 s against a 45 s limit, mean 5.5 m/s. Limit not relaxed.
- Five-minute towns, full simulation, before the last tuning of 597: halts over 25 s in 7 of 12 on build 52, 0 of 10 on this build (two towns did not finish).
- Regression: 36 of 38 scripts passed; **39 queued scripts were not run**. `sirenChecks593.py` and `cruiseChecks517.py` failed while sharing the machine; rerun alone: siren alone rc=124, cruise alone rc=124.

## Limits
No hand play, real sound, phone, controller or slow-hardware frame rate. The large sample of ambulance calls planned for 595 was not run.
