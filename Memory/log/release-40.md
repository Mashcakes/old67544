# Build 40 · Beta AE 0.1A · checks and limits

**[VERIFIED 2026-12-19]** Same simulation and public filename. Archive folder 40 contains the preserved 39 source, standalone and original note. No dependency or save slot changes.

| File | Bytes | SHA-256 |
| --- | ---: | --- |
| `palmera.html` | 6,648,356 | `ffcac6479ce05641e81fe1b35e9fa9766966d6630bf37bb2c1047e0d3142538d` |
| `dist/out-on-parole.html` | 21,689,609 | `af77e6137561f06596eba4b3543ffd046401b9e590221d98909ad65eddae67e5` |

## Results from this pass

**[VERIFIED 2026-12-19]** Chromium, software WebGL and the local-only test bridge. These are sampled checks, not human gameplay or hardware results.

- `contactChecks515.py`: offset adult at 1.1 m forward, ±0.6 m lateral; focus, click/tap, wind-up, single contact, recoil, injury, witness and report. Eleven non-contact cases, first person, overhead and reload. `pursuitChecks.py tackle stop` passed. This is close contact, not all force or investigations.
- `motorChecks516.py`: MOTOR AVE. No wet road sample in 24,087 checks. First water about 12.3 m from road center, past the 10.83 m path edge. Eight moving passes in clear weather and rain. `corridorChecks388.py` passed its road/door and GPS checks. The separate legacy `corridorChecks.py` reported six completed crossings but failed its <11,000 iteration bound at 12,321. Leave open rather than dropping the assertion.
- `cruiseChecks517.py`: 20 desktop and 32 touch views; city card, CaseLink, K, brackets, switch, remapping, 50 model IDs, accelerator override, recovery and cancellation. The top-left record card is independent. K on foot remains contextual. `pedalChecks508.py` and `spillChecks512.py` passed. **[RECORDED]** US Car and Driver specification sheets for 2025 Rogue S FWD and Civic Type R Manual list cruise. **[INFERRED]** The fitted list and minimum speeds are fictional trim decisions, not a verified catalogue or adaptive cruise.
- `awarenessChecks518.py`: caller visibility, turning away, bus occlusion, hidden unfiled and visible filed report, no witness, queued notices, urgent order and 26 linked layouts. `safetyChecks396.py` passed. No change to the simulated mobile UI. Remaining information leaks and larger captions need review.
- Static geometry is retained. Dynamic stream comparisons across separate sessions varied; paired swaps of old/new point and quad code in the same scene produced zero different stream values in 15 views. Across the separate 15-view samples the number of fresh point outputs fell from 172,975 to 38,286. A 260-pair CPU-only trial with GPU calls stubbed measured medians of 2.5 ms both ways, not an established FPS gain. One short live software-rendered run measured about 6 FPS. Synthetic 33.3 ms intervals held a 520 m cap, sustained 53 ms intervals reduced it to 380 m, and recovery restored 520 m. Actual weather can still affect visibility. `lensChecks.py` passed camera checks then failed its expectation of a visible Debug menu in Pause. No change to console access.
- `inspectionChecks450.py` and `interiorChecks383.py` passed, including 1,054 room layouts and 25,793 pieces. These tests do not prove that drawn furniture is placed correctly. Dynamic walking probes found a counter obstruction at the diner and failed routes near stationary bystanders. Not fixed here; see the 520 reproduction in `../PLAN.md`.

**[INFERRED]** 74% of the five work areas, not whole-game completion. **[UNKNOWN]** Performance on physical devices, all trims, actual large-type readability and full force/crowd interactions. Keep the earlier review, interior, inventory and long-term work in order.
