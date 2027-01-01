# Beta AE 0.1B 103 · walking and home entrances

[Request](../PROMPTS.md#build-103--walking-and-home-entrances). Stages 786–787 only. Folder 101 preserves build 102. Public standalone: `out-on-parole.html`. Earlier build-81 passes remain on hold.

- 786: Caps Lock switches the controlled character’s saved Everyday pace. Shift raises it one step (walk → jog, jog → sprint). Only sprint spends sprint stamina. Kept the vehicle bindings and text entry separate.
- 787: Move-in and garage exits use the front-walk side of the driveway. Clicks and taps recognize the door and shutter. The ground-floor stair hall keeps E for the exit and G for the garage. Shallow single bays have clearance for long vehicles, and the full shutter is usable. Moving the Coral Keys lamp reconnects two tiles in either orientation; the old arrangement is repaired on load without replacing the furnishings.

**[VERIFIED]** Chromium: `thresholdChecks560.py` (desktop and emulated touch, including saved pace and 294 houses), `stairChecks609.py`, `garageChecks392.py`. Additional checks covered both orientations of all 25 plans, old saves, mouse/touch hits and 3,920 garage routes with parked vehicles. `env_check.py --full` matched the assembled and standalone copies.
