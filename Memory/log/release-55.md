# Release 55 · Beta OE 0.1A 55 · stage 600 · 2026-12-27

## Done
- **Kerb manners.** The town's kerbside cars take the nearest legal space instead of a driveway, bicycle lane, through lane, ramp or loading bay. Runs for new and saved cities. The player's own cars and stolen cars are never moved.
- **Junction rule narrowed (a build 54 fault).** 598 also released a junction held by a driver merely stalled inside it. That let others in behind and locked it. Now only a parked, standing or disabled holder is released.
- **Ambulance stop (a build 54 fault).** A car pulled over in the space the ambulance needed and each waited for the other. Traffic drives on when the ambulance is within 45 m of its stop or blocked.

## [VERIFIED]
- Parked cars, six towns: 803 of 960 legal before, 960 of 960 after. `kerbChecks600.py` passed (three towns, a save, a taken ambulance stop).
- Junction comparison, four-minute towns. The build 54 rule reached 45 s, 149 s, 153 s and 72 s in 14 runs. The narrowed rule stayed at 28 s or less in its first six.
- Final code: seven town runs, longest halts 19 to 34 s in five, 13 s, and **60 s in town 8**; three repeats of town 8 gave 39 s each. `passChecks597.py` therefore **still fails** its 45 s limit. Runs are not fully repeatable.
- Ambulances: before the fix 9 of 10 calls finished and one stalled. After it 13 of 13 finished, longest wait 9.5 s. The 40-call target was not reached.
- `finishChecks595.py` passed alone, before these edits. The nine scripts build 54 missed all passed.
- Regression: 70 of 74 passed. Not run: contactChecks515.py, spillChecks512.py, pedalChecks508.py, pursuitChecks.py stop service tackle dui bus. `sirenChecks593`, `trafficChecks356` and `vaultChecks` failed while sharing the machine and passed alone; cruise alone rc=0.

## Baselines for later work
- **Speed:** about 5 ms for a 0.05 s step; 31 ms for the eight steps of one frame at 8x, on this machine. A 60 fps frame has 16.7 ms, so 8x cannot hold 60 fps here. Traffic is the largest part measured (1.45 ms a step), then walkers (0.65 ms). Drawing was not measured.
- **White squares:** not reproduced on six clean car types from one side. The scan of all types did not finish.

## Limits
No hand play or blind test by a person. No real sound, phone, controller or slow-hardware frame rate.
