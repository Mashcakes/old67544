# Release 81 · Beta OE 0.1A 81 · stages 670-671 · 2026-12-29

## Done
- **670 sidewalks.** Two garages had a bus stop on the driveway: Coral Bluffs (`addr317`, with its subway lift) and Vista Heights (`addr325`). The garage now goes on the clear side of the house, checked on both sides (`atStop670`). Street lamps move along the curb out of driveways (`flushLamps670`; about a dozen did). A car saved in a moved driveway moves with it (`follow670`).
- **Map audit**, all 434 driveways and about 11,500 solid objects: nothing solid blocks a driveway (villa gate posts stand at the edges on purpose), no doors blocked, no poles in buildings, nothing on open roads except expressway columns.
- **671 instruments.** One size per car in every state tested. The light or stop sign ahead sits between speed and limit sign, with distance. Road names, damage and drive mode take turns on one line. Drive mode is in the Easy drive color while Easy drive is on.
- **Warning lamps by car** (`lamps671`): airbag, belt, brakes, engine hot, check engine (from 1981), electric fault, oil service, tires (from 2008), stability (from 2010), bulb, fuel or charge, diesel preheat, neutral on motorcycles, door, key. More than fit show as +n. The model-year limits are approximations.
- **Key reminder.** Getting out with the engine on rings a bell, a buzzer in 1980s and older cars, soft tones in new ones, and lights the door and key lamps. Switch the engine off first and it stays quiet. Not for stolen cars, buses or motorcycles.

## Checked
`dashChecks670.py`: both moved garages driven out and back, old save, lamps, 463 junctions, real F key, five screen sizes. 33 of 36 older files passed, including `passChecks597`, `hudChecks615` and `claimChecks` from the open list of build 80.
**Open, same result on build 80:** `policeChecks627` (one seed: a patrol car off its lane for 80 steps), `sirenChecks593`, `cruiseChecks517` (both depend on speed of the test machine; not proven).
Old checks updated for the new lamp row and for Easy drive burnouts (allowed since build 79).
Not listened to, not played by hand, not tried on a real phone.

## Not done
You always take the key when you leave; it cannot be left behind on purpose. No door lamp for passengers. The audit checks boxes, not looks: overlapping roofs or leaves would not show.
