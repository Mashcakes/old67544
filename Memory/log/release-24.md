# Build 24 · verification and limits

**[VERIFIED 2026-12-23]** Same simulation and public filename, `out-on-parole.html` (21,535,745 bytes, sha256 `69c9b63f57bb3fd6`). `palmera.html` 6,494,492 bytes, sha256 `bed8d8351f38beaa`, 445 numbered scripts. Label `Version Beta FE 0.1A 24`. Folder 24 preserves build 23. No new dependencies, save fields, settings or key bindings.

**Read this first.** No one has listened to this build. Every statement about sound below comes from `python3 -B edits/soundChecks470.py`, which reads the live Web Audio graph and measures the rendered vehicle bus with an analyser (A-weighted level, spectral centroid). That proves level, pitch and balance. It does not prove the cars sound like their counterparts.

## What was wrong in build 23, measured

| | Build 23 | Build 24 |
| --- | --- | --- |
| Pedal reading while holding the limit | 100% | 14% at 32 km/h, 19% at 48 |
| Deceleration into a lower zone, limiter on | 8.0 m/s², brake lamps | 2.4–4.6 m/s² with lamps; under 8 km/h over, lift-off at about 1.8, no lamps |
| Engine level, idle / at the 48 limiter / flat out (dBA) | −62.9 / −42.6 / −40.9 | −66.6 / −58.0 / −41.5 |
| Engine spectral centroid at the 48 limiter | 486 Hz, noise beds dominant | 106 Hz, firing orders dominant |
| Road beds at 20 / 48 / 100 km/h (dBA) | −68.2 / −63.4 / −55.4 | −77.9 / −64.1 / −52.9 |
| Road spectral centroid at 48 km/h | 1,300 Hz | 431 Hz |
| Revs at 48 km/h | 2,640 rpm in D3, plus 430 for load | 1,634 rpm in D5 |

So the complaint had three causes: the limiter left the pedal at full load, each lower zone was an emergency stop with lamps, and the "tire" hiss was mostly induction and valvetrain noise beds that ran at up to 1.6 times the exhaust level.

## Checks

- **468–472.** `soundChecks470.py` passed all four parts: limiter, gears, voices, steady work. `--table` prints the mix table for seven states.
- **Older checks, passed:** `audioChecks`, `hailChecks`, `cabinChecks`, `driveChecks377`, `trafficChecks356`, `passengerChecks --sweep` (the resident cab arrived again), `consoleChecks464`, `foldChecks463`, `chassisChecks438`.
- **`pursuitChecks.py` is flaky and was before this build.** "Refusing to pull over for 20 s" and the reload after it failed in one of two runs on build 23 and two of three on build 24; "on foot it can be shaken off again" failed in one run. The script does not seed `Math.random`. Not investigated further.
- **`replyChecks.py`** still fails as recorded for build 23. Not investigated.
- **Live run.** Real frame loop with audio on, key held for eight seconds: D1 to 32 km/h, settles in D3 at 14% pedal, no lamps, no page or WebGL errors.
- **Performance.** Chromium with a software GPU, two cores. Simulation 4.1–4.9 ms a step, HUD 1.0–1.2 ms, draw 3.6–9.7 ms; these are this machine's numbers, not a player's. In the step: traffic 42%, walkers 17%, transit 7%. Voice automation calls fell from about 35 to 1.2–1.4 a tick. Traffic limit lookups fell from 92 to 17 a step, about 0.18 ms. Heap after collection: 24.3 → 26.1 MB over 3,000 driving steps, 26.1 → 28.3 MB over 20 save-and-load cycles, level by the end; 28.3 → 29.6 MB over 120 panel openings. No unbounded growth seen in those loops. A long soak was not run.
- **Not done from the request.** Tire handling physics, world and city changes, rendering work, and any frame-rate measurement on real hardware.

## Mix table · Toyoda Camara, default sliders, outside view unless noted

| State | Engine dBA | Engine centroid | Road dBA | Road centroid | rpm |
| --- | ---: | ---: | ---: | ---: | ---: |
| Idle | −66.5 | 66 Hz | silent | | 700 |
| 20 km/h, 12% pedal | −59.4 | 105 Hz | −77.6 | 373 Hz | 1,547 |
| 48 km/h at the limiter | −58.1 | 106 Hz | −64.0 | 431 Hz | 1,634 |
| 48 km/h flat out in D2 | −44.9 | 153 Hz | −64.7 | 433 Hz | 3,712 |
| 100 km/h cruise | −51.1 | 145 Hz | −52.2 | 656 Hz | 2,678 |
| 100 km/h, cabin | −56.1 | 123 Hz | −58.3 | 449 Hz | 2,678 |
| 110 km/h flat out in D4 | −41.6 | 198 Hz | −51.0 | 719 Hz | 4,845 |

One run of `soundChecks470.py --table` on the shipped build. Levels are relative to full scale on the vehicle bus, not sound pressure, and vary by a few tenths between runs; the comparison table above is from separate runs.

**[INFERRED]** 70% of this five-stage scope, not the whole game.
