# Release 75 · Beta OE 0.1A 75 · stage 648 · 2026-12-29

Reported regressions, measured against archived builds before anything was changed.

## Causes and fixes
- **Pursuits and the wanted system. A regression from build 63.** Its pursuit policy (628) ended a chase after 12 to 24 s of driving 36 to 60 mph with officers in clear view. Every unit then stopped dead in the road, and patrols ignored the driver for three game hours. A non-violent notice, theft included, was also closed next morning with a fine. Build 61 keeps the same chases going. Two older faults, present in 61 too: a chasing officer lost you beyond 42 m on a clear road, and the search clock ran down whenever no unit was within 40 m, even with you in sight.
  *Now:* while anyone sees you the chase goes on and the clock does not run. Followers keep sight to 140 m (46 m on foot), cut short by walls, bends, dark and rain, and keep up on straights to about 70 mph. A call-off needs a non-violent offence, long driving more than 25 mph over the limit, a known driver or plate, **and** 8 s out of sight. Units drive on in their lane. Patrols may spot you again after 8 s. Only traffic offences turn into a mailed charge.
- **Tire marks.** No code difference was found: the same slides leave the same marks in builds 52 and 74. What was missing in all of them: marks from hard stops and launches, and any marks at all on the expressway, Juniper Cut, the farm road and parking lots. All added, a little darker, with tire sound. Cars from before 1991 lock up and leave black lines; newer ones leave faint ones. None in rain or on soaked roads. **Easy drive holds the throttle at about half, so launch marks need it off.**
- **Toyoda Camara XSE.** The game calls it a hybrid with an electronic CVT, so it had one "gear" and held about 5,400 rpm for the whole pull, with or without parts. Nothing is named a supercharger; the closest is the *Stage 3 turbo and fuel kit*, which is not the cause. Under throttle and in Sport it now steps through six preset ratios, shown as D1 to D6, with the revs falling at each step. The Aura H climbs smoothly instead of sitting at one speed.
- **Mood box** back to 232 x 69 px as in build 70. Text is 13.5 and 11.5 px (was 13 and 11) and lighter.

## [VERIFIED]
- `pursuitChecks648.py`: five 60 s chases (none ends in view, no unit stops dead), sight, clock, corners, call-off, notices, leaving; fifteen tire cases by place, car, weather and frame rate; the hybrid; every geared car, stock and tuned, works up through its gears; mood size.
- **Needs readout** identical to build 74 in 91 measured states.
- Regression, a selected 25 checks and not the whole list: 21 passed in the shared run. `cruiseChecks517` and `sirenChecks593` passed alone. `driveChecks526` expected a hybrid to show only "D" and was updated. Its trace also showed the display flickering between D and D4 near top speed; a short hold was added after the shared run, and `driveChecks526`, `pursuitChecks648` (tires, hybrid, mood), `motorChecks516` and `gradeChecks573` were run again on the final code. `benchChecks646` failed once in the shared run and passed twice alone; the cause of that one failure was not found.
- Source for the stepped ratios: Toyota's 2025 Camry brochure, search extract ("ECVT with sequential shift mode"). Six steps on the current car: other search extracts.

## Limits
- Sight distances, speeds, call-off times and shift points are game values. The call-off rule follows the idea of the policies cited for build 63, not one agency's text.
- At about 60 mph a driver still outruns them in the test and is lost in 45 s.
- The test chases move the car along streets by script. No hand play, no blind test by a person, no sound heard, no phone or controller.
- What the police text says and for how long is unchanged; it is still planned.
