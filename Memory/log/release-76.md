# Release 76 · Beta OE 0.1A 76 · stages 649–650 · 2026-12-29

## Measured on build 75 first
- A patrol passing the other way never turned back: the gap grew past 400 m. After losing sight, units drove to the exact last spot and so round the block.
- Hitting a bus at 6 to 22 m/s: car 100%, no injury, no sound. Buses were not vehicles to the crash code.
- Notices lay over the minimap, needs or cash box in 18 of the layouts tried.
- The arrow on the speedometer was the turn signal, drawn grey even when off.

## Done
- **649 traffic stops.** No "Drive off" button. Press the accelerator and the car rolls: the officer shouts. Stop within 9 m and the stop goes on, but a warning becomes a ticket. Keep going and it is a pursuit. A key still held from pulling over does nothing until released. Talk is a two-way panel with a transcript: hand over documents, ask why, decline questions, ask how long, ask about court; the drink-driving questions use it too.
- **649 police.** Units make a U-turn, backing up if it does not fit. For 11 s after losing sight they steer by your last heading and speed, from what was seen or from the call. A pursuing officer can recognise the described car on the described road beyond plate-reading distance. Turning off still loses them.
- **650 notices** move beside the panels when their usual place is covered.
- **650 dash.** Turn arrows show only when signalling. Ten drawn warning lights, lit only when true: low beam, high beam, belt, airbag, parking brake, check engine, tires, fuel, charge, engine off.
- **650 headlights** light the road. Low: 33 m, wide, below eye level. High: 92 m, narrower, up into signs. `/` or Drive controls switches. A dead lamp halves the light. Oncoming drivers flash you if you do not dim.
- **650 crashes.** Buses count: damage, dents, injury, sound; a rider is thrown. Hard crashes cost any car more (50 mph into a bus: 61% left, was 100%).
- **650 handling.** Brake-stand burnouts (W and Space from standstill, Easy drive off, enough power) with smoke and tire wear; steering swings a rear-drive car round. Longer handbrake turns.

## [VERIFIED]
- New: `stopChecks649.py` (stops with real buttons and keys, six U-turn chases, five bus crashes, lamps, beam brightness from pictures, burnouts, 54 notice layouts).
- 30 related checks finished on this code; `sirenChecks593` and `cruiseChecks517` only when run alone. `pursuitChecks.py` expected the removed button and was updated.
- The needs readout measures identical to build 75.

## Limits
- "Bouncing" off vehicles was not reproduced; cars stopped dead rather than bounced. The missing bus damage was.
- A handbrake turn gives about 168° in the rear-drive car tested and 134° in the front-drive one. Not a full 180.
- Only your own car lights the road; other cars show lit lamps. High beams are never ticketed. A bus never moves or stops for the crash.
- Distances, damage and reactions are game values, not measurements. Scripted tests only: nobody drove it by hand; sound, real phones and controllers untested. Touch players leave a stop with the stick; that was not tested.
