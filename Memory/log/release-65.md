# Release 65 · Beta OE 0.1A 65 · stages 631–632 · 2026-12-28

## Done
- **631 top left.** The clock box and the speed row are one block that follows its own height. Mood icons share one calmer strength; the hue still differs.
- **631 light bar.** A thin blue and red bar over the cash flashes while police lights are in view or in the mirror (white and red for ambulances and fire engines). Two new signs: *Lights behind you* when driving, *Siren nearby* when one can be heard but not seen. It does not say whose siren, or why. Steady, not flashing, with reduced motion.
- **632 two wheels.** Bikes and riders lean by speed and turn rate; slow riders wobble; parked bikes rest on the stand. Motorcycles can be knocked over, which only light rides could before. Riding any two-wheeler hard into a wall throws the rider. Helmets now help on motorcycles too.

## Rule kept
No stars and no hidden information. Searches, reports and bulletins never appear on the HUD unless the character could see or hear it.

## [VERIFIED]
- `feelChecks631.py`: the block at six screen sizes; lights ahead, behind, on foot, unlit, far, indoors, ambulance; a hidden search shows nothing; lean by speed and turn; seven knocks and crashes; save and pick up.
- `hudChecks615.py` passes; lowest text contrast 6.8 to 1. Its reader was updated for blended colours.
- Regression: 104 checks. 100 passed in the shared run; `sirenChecks593` and `finishChecks595` passed alone; `callChecks610` alone: passed, given more time. `countyChecks` still fails, as on earlier builds. `policeChecks627` and `radioChecks630` pass as well.

## Limits
- Lean is appearance only: it follows the steering and does not change it. No sliding out in corners, no falls from braking, no acted foot-down when stopping.
- Bicycle, motorcycle and lean limits are assumptions, not measured from named models.
- Leaning was looked at in still pictures, not in motion. No hand play or blind test by a person; no sound, phone or controller.
