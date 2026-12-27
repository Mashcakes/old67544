# Build 44 · Beta AE 0.1A · checks and limits

**[VERIFIED 2026-12-19]** One game, unchanged public filename, controls, saves and dependencies. Archive 44 preserves build 43. Chromium checks use software WebGL and synthetic inputs. No supplied photo was put into the game.

| File | Bytes | SHA-256 |
| --- | ---: | --- |
| `palmera.html` | 6,723,854 | `ef20144b8513c054c85106091db2228e4dd68a02f424c7beaa980373e2944d86` |
| `dist/out-on-parole.html` | 21,765,107 | `271a53526b864307a5ed76deb5c03053343c6d323f1235d6ad16fa0e5c2e2b8e` |

**[VERIFIED 2026-12-19]**

- 536 · `accountChecks536.py` covered late witnesses, contact, interruption, deferral and duplicate filing on desktop and touch. A last movement alone does not establish who started an incident. Regressions included `responseChecks531.py` and `escortChecks525.py`.
- 537 · `dischargeChecks537.py` followed care, recognition, walking to the same unit, boarding and station intake. Also checked a failed sighting and no contact. No automatic arrest on discharge.
- 538 · `balanceChecks538.py` compared three cars, three speeds, four compounds and two weather states, then 360 mirrored maneuvers. With the Prairie GT at 18 m/s, .28 opposite lock and .05 s steps, holding power left .373 radians of slip at 1.5 s versus .046 on lift. The early handbrake recovery regression in `roadChecks535.py` passed after adjustment. Pedal replay and transmission checks passed.
- 539 · `quayChecks539.py` covered both North Quay bends with three frame steps. A 15 m/s entry peaked around .422 radians of slip, recovered below .01 at exit and did not damage the car. Desktop and touch runs completed the timed gates in both directions. Checked rain, reduced motion, camera and trace expiry. License eligibility is explicit in the test, not changed in the game.
- 540 · `voiceChecks540.py` rendered stereo sound for 50 models, including pedal and electric controls. Highest tested isolated peak .413235. Compared load, idle, hardware, cabin and ignition off on eight models. Eleven acceleration/lift traces checked gear agreement, turbo response and audio release. `driveChecks526.py` and `audioChecks.py` also passed. Voices are synthesized from the simulated shaft, firing pattern and resonances, not vehicle recordings.

**[INFERRED]** 74% of the five scoped areas; calculation and 541 in `../PLAN.md`. **[UNKNOWN]** Human listening, physical controllers, real-device performance and contradictory witness testimony. No claim of measured vehicle parity or real-world legal rules.
