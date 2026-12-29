# Release 59 · Beta OE 0.1A 59 · stages 613–615 · 2026-12-27

## Survey of the map's edges
Sixteen places photographed at noon in clear weather. South and east end in open sea with boats and buoys: sound. North and west end in a fence and hills: sound, apart from two faults, both fixed below.

## Done
- **613 county edge.** Far cliffs near Juniper's Cut, and far towers, faded to a haze lighter than the sky and looked like white shapes. Above the ground, distance now takes the sky's own tone. The north-west corner, where both ridges stopped at a gap, is closed by a hill with trees and a county sign. **No new land can be walked on yet.**
- **614 known faces.** Teammates greet you by your shared history: last score, a long absence, an injury, how close you are. A friend passing within 9 m waves once a day.
- **615 one identity, pass 1.** The HUD, shared menus, settings, debug console, conversations, notices and name labels now share the title screen's look: warm ink, slanted orange keys, highway numerals for money and time. Three typefaces became two. Outlines were removed from things that only inform. Styles and label paint only: no control, position or behaviour changed. Phones, maps and apps keep their own design on purpose.

## [VERIFIED]
- `hudChecks615.py`: six screen sizes in three situations. Nothing overlaps or leaves the screen; the lowest text contrast found on HUD panels was 7.3 to 1. Seven HUD views at two sizes, and seven menus, were also looked at in screenshots.
- `hailChecks614.py` passed. The edges were judged from screenshots, not by a script.
- Regression: 89 of 95 passed. Not run: none. Settings and debug colours changed after most of it had run. Rerun alone: cruiseChecks517 alone rc=0; sirenChecks593 alone rc=0; hudChecks615 alone rc=0; callChecks610 alone rc=0.
- `focusChecks.py` and `countyChecks.py` fail the same way on build 58. Older faults or outdated checks; **cause not traced.**

## Open fault
`fleetChecks557.py`: in one of six runs an ambulance waited 390 s about 36 m from its bay with a patient aboard. Not repeated in five more runs, nor in two on build 58. **Cause unknown.**

## Limits
No hand play or blind test by a person; whether the new look pleases is the owner's call. No real sound, phone, controller or slow-hardware frame rate. Night and rain views of the edges were not checked.
