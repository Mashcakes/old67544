# Release 56 · Beta OE 0.1A 56 · stages 601–603 · 2026-12-27

## Done
- **601 beside a bus.** Cause of the town 8 halt: a car merging beside a city bus was stopped by the bus's side, and the bus by the margin it keeps from cars. The driver now runs parallel until the bus is past; the bus passes a stopped car it is already clear of.
- **602 fast steps.** 2x, 4x and 8x pass the same time in steps of up to 1/20 s instead of one step per multiple. Nothing in the simulation is skipped. Also used by ride and order tracking.
- **603 home session.** Home computers and portable interfaces record at any hour, also across midnight. Only Palm FM has closing hours. One take a day still applies.

## [VERIFIED]
- `passChecks597.py 2 8` passes with its 45 s limit unchanged (13 s and 19 s). Ten four-minute runs over nine towns: longest halt 28 s.
- `busChecks601.py` fails on build 55 and passes here. `speedChecks602.py` and `homeChecks603.py` pass.
- Simulation cost per 60 fps picture on this machine: 2x 8.9 to 4.7 ms, 4x 15.2 to 9.7 ms, 8x 31.3 to 14.6 ms. Drawing adds about 6 ms of script time, so 8x is still over 16.7 ms here. GPU time was not measured.
- Regression: 71 of 73 passed. `sirenChecks593` and `vaultChecks` failed while sharing the machine and passed alone. Not run: addressChecks522.py, statementChecks521.py, aisleChecks520.py, awarenessChecks518.py, cruiseChecks517.py, motorChecks516.py.
- Ambulances: 37 calls, 35 finished (longest wait 2.5 s), **2 stalled**, both from the diner with a patient aboard.

## Open fault
Two ambulances reaching Mercy together block each other on the apron. Traced case: Medic 21 for bay 1 at (36, 35) from the clinic, Medic 23 for bay 3 at (29, 33), both in phase 3. **Not fixed.**

## White squares: not reproduced
All car types, both sides, doors shut; patrol and taxi through the door swing; several damaged cars. Patrol panels and the taxi's checker band move with the door correctly. Night, distance and rideshare signs were not tried. Needs the model and place from the owner.

## Limits
No hand play or blind test by a person. No real sound, phone, controller or slow-hardware frame rate.
