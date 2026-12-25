# Build 26 · verification and limits

**[VERIFIED 2026-12-23]** Same simulation and public filename, `out-on-parole.html` (21,556,106 bytes, sha256 `ecdbd2cfeaf2e881`). `palmera.html` 6,514,853 bytes, sha256 `81344645508f3eba`, 452 numbered scripts. Label `Version Beta FE 0.1A 26`. Folder 26 preserves build 25. No new dependencies or save fields. One optional key binding added (Sport mode); right Shift changes meaning at the wheel only.

## What was wrong

- **The limiter was a cap on a floored pedal.** Holding the key gave full throttle to the limit, then a hard cap. Full throttle on the Camara is about 5.8 m/s² and 5,500 rpm, measured here with the assist off; build 24 had already recorded the pedal at 100% under the limiter.
- **The surge between junctions was real.** The posted limit is read per street, but the 9–18 m in the middle of a junction reads the district default. On a 32 km/h street that is 48 or 56, so the car leapt forward across every junction and was pulled back on the far side.
- **Both Shift keys toggled the limiter.** Sport existed only as a menu entry, on every vehicle including buses.
- **Tessa Respray was nine instant buttons.** Repair, service, tune and parts happened the moment they were pressed.

## Checks

- **477–478.** `python3 -B edits/modeChecks477.py` passed both parts. Easy drive for a simulated minute: peak 2.7 m/s², 2,818 rpm, pedal never over 62%, no brake lamps, never more than 2 km/h over. A 12 m stretch reading 56 in a 32 street: top speed 32.6 or less. A 16 zone after a 48 stretch: entered at 19.5 km/h or less with no lamps and at most 2.4 m/s². Sport: names for eleven sampled models, tuner map, key sequence on a GT-X, a Camara and an F-160, sprint on foot, D6 / D5 / D4 at the same light throttle in Eco / Normal / Sport, no gear hunting on 135 points including a closed throttle.
- **479.** `python3 -B edits/deskChecks479.py` passed on desktop and 390 × 844 touch: inspection all clear on a sound car and correct on a damaged one, labour plus parts equal to the price for seven sample prices, cancel free, nothing changed until the work finishes, one charge, bay time 0.8–1.4 times the quoted hours on the city clock, invoice, $70 service unchanged, upgrade only after its bay time, walking away free, no order without the money.
- **Live run.** Real frame loop with audio on a GT-X: Easy drive at 35% pedal, right Shift to R Mode and 85 km/h, left Shift back, slowing with lamps because it was 50 over. No page or WebGL errors.
- **Older checks, passed:** `soundChecks470`, `chassisChecks438`, `originChecks473`, `consoleChecks464`, `foldChecks463`, `passengerChecks`, `cabinChecks`, `hailChecks`, `partnerChecks351`, `coverageChecks358`, `insuranceChecks359`, `trafficChecks356`.
- **Checks changed, and why.** `chassisChecks438` now approves the repair and waits for the bay, because repair is no longer instant. `soundChecks470` drives for 26 s instead of 15 before reading the held limit, because Easy drive gets there more slowly. Its "pitch follows revs" line now compares firing rate, not spectral centroid: the analyser window is one idle cycle long and the idle centroid read 65 Hz or 135 Hz depending on where it fell. That instability was in the check since build 24; the sound did not change.
- **Not rerun:** `foldChecks474`, `roomChecks475`, `leadChecks476`, `curbChecks433`, `transportChecks`, audio, photo and sports checks. `replyChecks.py` and `pursuitChecks.py` are as recorded for build 24.
- **Not verified by a person.** Nobody has driven or listened to this build. Whether Easy drive feels right, and whether Sport feels like the cars it is named for, is unknown.

**[INFERRED]** 71% of this three-stage scope, not the whole game.
