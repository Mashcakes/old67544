# Build 36 · verification and limits

**[VERIFIED 2026-12-23]** Same simulation and public filename, `out-on-parole.html` (21,630,417 bytes, sha256 `a78a47c1d62d86ec`). `palmera.html` 6,589,164 bytes, sha256 `a6e44743a284f47a`, 479 numbered scripts. Label `Version Beta FE 0.1A 36`; no scope closed. Folder 36 preserves build 35. No new dependencies, save fields, settings or key bindings.

## Performance: what was measured before changing anything

- Frame cost (simulation and drawing, software rendering): 10.7 ms mean parked and 10.7 ms at 180 km/h over 260 frames each. Frames over 16.7 ms: 25 parked, 9 at speed. So no speed-dependent slowdown was reproduced here.
- CPU profile, 180 km/h against parked: the largest increase was the memory collector (156 ms against 37 ms over 260 frames).
- Allocation sampler: 3.7 MB allocated per frame parked, 4.7 MB at 180 km/h. Largest allocators: `pt` (a new triple per corner), `cutBox434` (a text key and a new list per body panel), `quad`.
- One frame of 31.6 s was seen once in an instrumented run and did not recur in three further runs; it is recorded and not explained.
- A first attempt that changed only the key was measured at 3.4 ms against 3.6–4.2 ms of drawing, inside the noise, and was withdrawn before the present version.

## Checks

- **505.** `python3 -B edits/modesChecks502.py` passed with new cases: left Shift on gives stored mode Sport, effective Normal, the Normal pedal figure, instrument `EASY DRIVE`, announcement "Drive mode · Easy drive"; left Shift off gives Sport back with its own pedal figure and "Drive mode · R Mode"; right Shift during Easy drive ends it at Sport, and the next press steps to Comfort; Tow/Haul set aside, kept through a save while aside, and returned; Drive controls lists Easy drive as the mode only while on; the instrument line reads `EASY DRIVE`, `R MODE`, absent, `EASY DRIVE` in the four states. Easy drive's driving figures in eight vehicle-and-mode pairs unchanged.
- **506.** Counted 200 moving vehicles in the standard city before and after (figures in the stage table). Ride dispatch, taxis and the service desk were rerun because they draw on traffic.
- **507.** Vertex output hashed for every non-open vehicle in four states (detailed, simple, door open, damaged colour): identical with and without the stage, and identical run to run. Two crashed, dented cars: identical in one comparison of two; the other differed in the same way that two runs of the same build differ, so dented panels are not proven identical. Allocation figures above.
- **Older checks, passed:** `modeChecks477`, `soundChecks470` (four parts), `followChecks499`, `consoleChecks464`, `hailChecks`, `doorChecks491`, `deskChecks479`, `chassisChecks438` (four parts).
- **Not rerun in this build:** `valetChecks483`, `partsChecks501`, `stairChecks484`, `pickupChecks492`, `choreChecks498` and others listed in `release-33.md`. `playbayChecks`, `screenChecks`, `trafficChecks356`, `replyChecks` and `pursuitChecks` are as recorded before.
- **Not verified by a person, and not on a real graphics card.** Whether driving fast feels smoother is unknown.

**[INFERRED]** 62% of this three-stage scope, and three of four things asked for touched; crash physics not started. Not the whole game.
