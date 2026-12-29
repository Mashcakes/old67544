# Release 62 · Beta OE 0.1A 62 · stages 624–626 · 2026-12-28

## Done
- **624 one corner.** Cash and bag share one width at any amount. Mood and police signs are neon icons. Indoors the minimap is a plan of the room (hidden on portrait phones, as before).
- **625 your stairs.** Direction was recalculated from the camera every frame, so turning the view mid-flight sent you back. It now belongs to the held key. From a prompt, Upstairs and Downstairs stop on a middle landing; pressing again carries on. Choosing a named floor still enters it.
- **626 households.** 28 unrelated residents were registered at Sunset Apartments. All 414 now live alone, with a partner, family or roommates; Sunset has two households. "Who's at home?" is a new topic. Saved in `G.homes626`.

## [VERIFIED]
- `homeChecks626.py` passes on 62; its stairs part fails on 61.
- Regression: 92 of 101 passed. Not run: aisleChecks520.py motorChecks516.py contactChecks515.py spillChecks512.py pedalChecks508.py. Rerun: `vaultChecks` and `thresholdChecks560` pass (the latter updated for the landing); `trafficChecks356` passed in a separate run.
- **Unresolved:** `sirenChecks593` failed twice and `cruiseChecks517` failed then timed out, both under load; both passed on 61 when run alone. `callChecks610` and `finishChecks595` hit the time limit and were not rerun. `frameChecks` and `countyChecks` also fail on 61.

## Limits
Household mix is an assumption. No children on the streets, no dating between residents over time. No hand play or blind test by a person.
