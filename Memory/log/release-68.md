# Release 68 · Beta OE 0.1A 68 · stages 634–640 · 2026-12-28

Builds 66 (634–638) and 67 (639) were made in earlier sessions but never deployed or recorded. They ship here for the first time.

## Done
- **634 roadside posts.** 206 marker posts, signs and speed limits on the county roads are objects: hit, slow the car, fall, stay down after a reload, repaired after two days. Farm-road junction cleared of overlapping posts and paint.
- **635–636 signs.** Words keep or lose detail as a whole at a distance. Fuel boards use one layout near and far, in dollars per gallon. Low-detail versions kept.
- **637 police strip** over the light bar: what is in front of you, and what the character has reason to believe police have. Lights follow the number of police cars in view. The wanted system is unchanged.
- **638 expressway lamps** give light at night.
- **639 clear roads.** Wrecks and abandoned cars are reported and towed; drivers get out or leave with the ambulance first. HUD buttons let go of focus after a click; keyboard focus is a thin warm-white line instead of orange.
- **640 live radio.** Safety app, Radio tab. Open police dispatch, fire, medical and tow calls, a few seconds late, with the phone away. No names or plates. A patrol car you sit in has the full police radio with details. A call that matches you is remembered as "sounds like you". It never says a search is on, how big it is or that it ended.
- **Project download.** It left out every older build's text note and the current one. Both are in now, build 63's missing note was written, and `npm run zip:check` proves the archive.

## [VERIFIED]
- `zip:check`: nothing missing, different or risky in either zip (secret patterns, environment and platform files). Each zip, unpacked alone with a clean `npm ci`, rebuilt the same `palmera.html`, standalone and zip.
- `radioChecks640.py`, `clearChecks639.py`, `knownChecks637.py`, `postChecks634.py`.
- Regression, a selected 44 checks and not the whole list: 38 passed in the shared run. `sirenChecks593`, `cruiseChecks517`, `trafficChecks356` and `vaultChecks` failed there and passed alone. `knownChecks637` found a real save slip, fixed, and passes. `countyChecks` still fails, as on earlier builds.
- After that run only the one-line save fix changed; the five checks above and `radioChecks640` ran on the fixed code.
- Source for the radio rule: searched 2026-12-28; California is mixed, with many dispatch and fire or medical channels open and others encrypted. Read as search extracts only.

## Limits
- "Ambulances never arrive" was not reproduced in trials in town, on the farm road, on the expressway and on Founders Pike. Injured officers have no medical call yet. No tow truck is seen driving up.
- The radio is text only, no voices. The channel split is a design choice for a fictional city, not one real agency's.
- The download leaves out: older builds as HTML (hundreds of MB), node_modules, dist, request screenshots in `uploads/`, and the host's own files. The secret scan looks for known key formats only.
- Folder 66 has no separate `palmera.html` for build 65; its standalone is there.
- The owner's highway request arrived cut off ("restore the…"); what to restore is unknown.
- No hand play, no blind test by a person, no sound, phone or controller.
