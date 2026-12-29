# Release 72 · Beta OE 0.1A 72 · needs readout restored · 2026-12-29

## Done
- **The needs change of build 71 is taken out**, at the owner's request. All ten needs show again in every size of the panel (full, icons, folded), with the old names, text sizes, order and place under the minimap.
- Kept from build 71: the speedometer and the mood text. The wanted-status work (637, 640, 642) is untouched.

## What was wrong
Build 71's folded panel hid seven of the ten needs and was 15 px taller on a desktop, which pushed the minimap up. The owner had not asked for either.

## [VERIFIED]
- Compared with the archived build 70 source: no line of the needs code or styles differs. What still differs is the speedometer, the mood text and the version label.
- Measured in builds 70, 71 and 72: 91 states (street and home, three panel sizes, calm and low needs, seven screen sizes, the fold button). 70 and 72 are identical in every one, including each need's position to 0.1 px. 71 differed in 51.
- `needsChecks645.py`, rewritten: all ten visible, right values, fold cycle, clear of the minimap. `hudChecks615.py`, `knownChecks637.py` (wanted status) and `dialChecks644.py` pass. The wider regression was not run for this change.

## Limits
- No hand play, no real phone.
