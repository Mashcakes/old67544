# Build 52 · Beta OE 0.1A · checks and limits

**[VERIFIED 2026-12-27]** 529 numbered edits through 594. The fixed value changed from AE to OE. No new dependency, save slot or public filename. It follows the [audit of 38–51](../AUDIT-2026-12-27.md).

| File | Bytes | SHA-256 |
| --- | ---: | --- |
| `palmera.html` | 7,007,044 | `ad085fb6f6713f23adc63762f57b0a123cfe53da70eb6b2fb13d1ccedd50c479` |
| `dist/out-on-parole.html` | 22,048,297 | `4da83310612594dd12950b94c60586df70c3fd008104b565bb3288a2747e5e73` |

## What changed, and the evidence

- **588 · Players crossing.** `spacePlayers68` measured each pair after earlier pairs had already moved, so three converging players compounded. All pushes are now measured first and added once, with the longest rounded off. The audited court case fell from 14.1 to 9.7 m/s. `formationChecks587.py` passes for all six sports; it now reports every venue instead of stopping at the first failure. Crowding did not get worse (`spacingChecks588.py`).
- **589 · Nobody left on the pavement.** When Mercy has no unit free for about 20 city minutes, a county ambulance drives in from the edge of town, delivers to Mercy and leaves by road. Stolen or wrecked Mercy vehicles return to service, never in view. `coverChecks589.py`: wait, drive, reload on the way, handoff, exit, the player's own call, desktop and touch.
- **590 · Crewed ambulance.** F reaches an ambulance that is answering a call and asks before a carjacking. Both medics get out, the theft is reported and the patient goes back into the queue. It stays locked while boarding, treating or carrying someone. `cabChecks590.py`.
- **591 · Stalled ambulances.** Three causes were found by sampling fresh cities: people pulled back into the lane on the same tick, a kerb space boxed in by a parked car, and a changing choice of where to step. The first two are fixed at the cause; the third by keeping the chosen spot. 2 of 16 calls stalled on each side of the first attempt, and 1 of 34 after the next. **The final version was not sampled again at that size.** `yieldChecks591.py` covers the driveway cases.
- **592 · Painted kerbs.** The asphalt ends 7.50 m from the road line; the paint was drawn from 7.09 to 7.50. All 270 strips now lie from 7.50 to 7.78. Two zones that shared a bus stop's paint and seven strips under pedestrian malls are gone. Parking rules did not move. `curbChecks592.py`, plus seven street views looked at.
- **593 · E at the wheel.** Tap: siren on or off. Hold: second tone while it is on, horn while it is off. Ordinary cars: horn for as long as E is held; bicycles ring once. Any other action E offers on screen comes first. Drivers ahead move to a free kerb and stop, or slow if it is full; cars at a red light stay put. `sirenChecks593.py` uses real key presses, touch taps and rendered sound.
- **594 · A missing car.** Being seen beside a parked car is no longer an instant report. A passer-by has to find it odd: 16 of 60 noon thefts with four people placed nearby were called in. Otherwise the owner notices when their day returns them to the space, then reports the plate and never the driver. Bring it back first and nobody knows. Patrols act on the plate, not on you once you walk away. Recovered cars go home. `theftChecks594.py`.

## Found on the way

- The first version of 589 crashed the player's **EMS details** screen. The regression run caught it before release.
- Checks written before build 47 were updated for the shared ambulances: 512, 537, 557 and `pursuitChecks`. Their questions were kept; only the setup changed. In 557 the ambulance now moves with the rest of the city.

## Regression

**[VERIFIED 2026-12-27]** 85 check scripts ran on a frozen copy: every stage script from 500 on, plus 16 older ones. 82 passed. The three that did not:

- `sirenChecks593.py` failed while two suites shared the machine. It passed three times in a row when run alone.
- `curbChecks.py` (assisted pull-over) and `cityChecks419.py` fail the same way on a build 51 reassembled for the comparison. They are older faults or outdated checks, not caused by this build. **Cause not traced.**

## Not covered

**[UNKNOWN]** Nobody has played this by hand. Checks use software graphics, synthetic keys and touches on a two-core machine that runs far below real time. Feel, loudness, real frame rate, phones and controllers are not covered.

- Owner routines are drawn from age, day, hour and district, not from a full simulated diary. A car stolen **from** the player still uses the older rules.
- Traffic makes way only for the player's siren. NPC ambulances keep their own passing rules.
- `layoutChecks546.py` opens **Files** on some runs and not on others. Cause unknown; the drag code looked correct.
