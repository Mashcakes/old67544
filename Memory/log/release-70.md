# Release 70 · Beta OE 0.1A 70 · stage 644 · 2026-12-28

## Done
- **644 car panel.** Every vehicle has instruments of its own kind instead of one shared readout: twin dials; a central rev counter (Portsches, GT-X, MX-6); segment rev bars (Prairie GT, Comet ZR, Civita R, Yamato); one round speedometer (cruiser, bus, two older Fordes); a strip speedometer (1982 Estate); a charge and power bar for electric and hybrid cars. Bicycles, boards and scooters keep the plain number. The number is always shown. Redlines come from each engine.
- **Drive modes.** Same modes, same keys. Sport and track warm the colors, and on five cars with screens they bring the rev counter to the middle. Eco, snow and the like cool it.
- **Speed limit** is a US black-on-white sign instead of a round European one, and glows red when you are over.
- **Phones** keep their size, about 6 px taller: the number and a thin rev line, no dials.
- **City reference.** Long Beach, California, researched and written down as a proposal: [CITY-REFERENCE.md](../CITY-REFERENCE.md). Nothing in the game changed for it.

## [VERIFIED]
- `dialChecks644.py`: all 50 vehicles at three speeds (hands match speed and revs, nothing outside the box, no sign over a number, scales long enough); modes; km/h; charging and pulling; passenger, car wash; seven vehicles at eight screen sizes with no overlap; about 0.05 ms per update on the test machine.
- Looked at in pictures: ten vehicles close up, and the panel on three phone sizes.
- Regression, a selected 23 checks and not the whole list: 21 passed in the shared run. `cruiseChecks517` failed there and passed three times alone. `countyChecks` still fails, as on earlier builds.

## Limits
- Which car has which face is a judgement by type and era, not a copy of a real cluster and not checked against sources. Two eighties cars have an 85 mph dial from general knowledge.
- The power bar is estimated from acceleration, not from a battery model.
- The view from the driver's seat still has its older dashboard. No new car modifications yet.
- The city sources are an encyclopedia read in part and search extracts; census figures were not checked at the source.
- No hand play, no blind test by a person, no sound, phone or controller.
