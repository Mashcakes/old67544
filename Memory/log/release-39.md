# Build 39 · Beta AE 0.1A · checks and limits

**[VERIFIED 2026-12-19]** Original simulation and public `out-on-parole.html`. Archive folder 39 holds the previous source and offline game. No change to the drive-mode UI or its controls. No new dependencies. Optional save state includes the hybrid reserve, fallen frame and rider recovery, and the resident's unfinished serving.

| File | Bytes | SHA-256 |
| --- | ---: | --- |
| `palmera.html` | 6,625,391 | `028accde056670879a5cf3421024e70044695c98883678bf2cf7f67a888ad644` |
| `dist/out-on-parole.html` | 21,666,644 | `d93188c12285bd8a98dc688efeec27be80a4d849d3b0e42ac692cdf6465e1f7f` |

## Driver input and vehicle response · overrides build 38

- `CHECK_TIMEOUT=45000 python3 -B edits/pedalChecks508.py` exercised accelerator replay across 50 model IDs and 139 combinations including personal settings. For 14 simulated seconds per pair at a 56 km/h sign, the same accelerator requests with assistance disabled reproduced speed, gear, rpm, pedal opening, fuel and brake state frame by frame. These controlled runs held position fixed to isolate the vehicle. They did not compare full throttle to partial throttle.
- The normal Toyoda Camara reached 23.3 mph after 5 s toward a 48 km/h limit, against 19.5 recorded in 38. Its peak was 2.83 m/s². With 32 / 40 / 48 / 56 / 104 km/h signs it settled in D2 / D3 / D3 / D4 / D6 at about 1,841 / 1,720 / 2,064 / 1,696 / 1,921 rpm. In Eco / Normal / Sport it reached 12.5 / 15.6 / 16.8 mph at 3 s. First upshift at 15.9 / 16.5 / 18.9 mph respectively. A sampled rolling corner returned to second. The car's own calibration determines shifts. No universal gear-per-mph rule: some short-geared heavy vehicles and snow programs still use higher gears at the same speed.
- Seven timestep sizes, 1/240 to 0.08 s. An unexpected lower sign from 19 m/s led to lift-off and coasting, no service braking. Explicit negative input then applied the brake. On two actual 90 m approaches with traffic rules enabled (`roadLeg(-7,-2,1)` and `roadLeg(-7,-3,1)`), holding forward did not stop or engage brake lamps. No automated signal handling, collision avoidance or legal immunity is promised. The player must slow down and stop. Separate voluntary guidance and F exit still have their own controls.
- A second sweep across 1,134 steady starts (nine signs and all listed modes excluding light rides) found no gear reversal in acceleration or sign overshoot above 0.11 km/h. This is not proof for hills, shifting limits, damaged vehicles, all traffic or physical hardware.

**[RECORDED] Reference points.** Car and Driver US specifications consulted for the 2017 Toyota Camry XLE 2.5 automatic (3.30/1.90/1.42/1/.71/.61, axle 3.63), 2024 Nissan GT-R Premium (six, axle 3.70), 2025 Honda Civic Type R manual (six, axle 3.84), 2024 BMW 740i (eight, axle 3.08), 2025 Nissan Rogue S CVT (2.95–.36, axle 5.68) and 2025 Toyota Camry LE hybrid. Additional comparison: 2024 F-150 XL, 2021 Voyager L, 2023 Challenger SXT. Some table values were unavailable, including top ratios for the pickup, and the latter trim is not an R/T. **[INFERRED]** These are reference points, not confirmation of every fictional trim. The other reductions, loaded wheel radii, pedal, clutch, battery and shift behaviour are simulation approximations. No current prices or exact US legal claims are implied.

## Review follow-ups and 512

- `spillChecks512.py`: one contact in the straight occupied type 22 case. The car started at 17.88 m/s (40 mph), retained 16.97 m/s and moved about 32 m during the trial. The bike fell, the person was injured and separated, the frame retained about 8/100 condition. Stopping and saving close to the incident preserved one matching rider and a report that requested medical help. The test also covered crossing traffic, no rider, player as rider, helmet versus no helmet, low-speed nudge, other light rides and a rear impact. It uses controlled hull sweeps; no claim about every live route, deck or multiple contacts.
- `trafficChecks356` failed once while reading a missing order status. After adjusting the reroute interval a repeat passed including one credit and cancellation. Keep this intermittent case open. During the pass `chassisChecks438`, `driveChecks377`, `claimChecks`, `landingChecks`, `sanitationChecks373`, `collisionChecks385`, `hailChecks`, `playbayChecks`, `replyChecks` and `screenChecks` produced passing reports. Re-running one of these is not a rerun of every historical build. `pursuitChecks` and `witnessChecks` completed without reported errors; stationary refusal progress stayed at zero, moving refusal at 5.2 s / 62 m produced a pursuit without a personal ticket.

## 513–514 · continuing the existing plan

- Notice samples before and after: ten simulated minutes of walk, drive, pickup, ride and shop at widths 320 and 1280. Eight visible notices in each run; ordinary samples about 2.75 s rather than 3.25 s. The route did not exercise simultaneous speech captions. The change prioritizes short-deadline instructions and groups switch feedback; it does not imply fewer distinct events.
- Eating: a hot meal started at food 15, one bite reached 28; pausing, saving and resuming retained the four remaining bites. Walking to completion ended at 80 food and 30 comfort from 18, with one meal used. `routineChecks` and `retailChecks357` passed. Drinks and already timed breaks are separate.
- **515 observation only.** A centered unarmed focus probe at 1.1 m found a person, while a 0.6 m lateral offset missed on either side. No change to combat in this release. Test this against actual hand contact and obstacles, not just the projected aim point.

**[INFERRED]** 76% of these four work areas, not the entire request or the game. **[UNKNOWN]** Human driving feel, listening, physical-device behavior and parity with absent builds. See `../PLAN.md` and `review-23-37.md` for open items.
