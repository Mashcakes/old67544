# Build 37 · verification and limits

**[VERIFIED 2026-12-23]** Same simulation and public filename, `out-on-parole.html` (21,630,316 bytes, sha256 `d4f190fabe12e9e3`). `palmera.html` 6,589,063 bytes, sha256 `a53ad1e4a35c1ae8`, 481 numbered scripts. Label `Version Beta FE 0.1A 37`; no scope closed. Folder 37 preserves build 36. No new dependencies, save fields, settings or key bindings.

## What was found before changing anything

- Overall gear ratios were 13.68, 9.27, 6.82, 5.28, 4.08, 3.21. At 35 mph that is 1,425 rpm in sixth and 2,343 rpm in fourth, so a light foot was in sixth by about 38 mph and passed through every gear on the way. A real six-speed's top gear is about a quarter shorter than this one's fourth.
- Build 36 made Easy drive set the car's mode aside; build 35 made the gearbox read Easy drive's pedal specially. Both changed the car.
- Easy drive pulled away at 2.0 m/s².

## Checks

- **508.** `python3 -B edits/modesChecks502.py` passed three parts with new cases: left Shift leaves Sport in effect with Sport's own pedal and gear hold; the mode key steps the dial with Easy drive still on; Tow/Haul stays in effect; Easy drive is never listed among the car's modes; the instrument reads R MODE with a green light, R MODE with a plain light, nothing, EASY DRIVE with a green light in the four states; gearbox on a light foot: 20 mph third at 1,495 rpm, 35 mph fourth at 1,915 rpm after three shifts, 65 mph sixth at 2,146 rpm, never above 2,600 rpm on the way; eight vehicle-and-mode pairs at 1.1–1.5 m/s², never over the limit; in Sport the same foot with revs at least 300 higher, because the car holds gears.
- `python3 -B edits/modeChecks477.py` passed: peak 1.5 m/s² and 2,362 rpm against 5.4 and 5,519 with Easy drive off.
- `python3 -B edits/soundChecks470.py` passed four parts with the new ratios: 32 km/h in third at 1,495 rpm, 48 km/h in fourth at 1,642, flat out through three gears in 25 s, bus 1,729 rpm.
- **509.** `python3 -B edits/hazardChecks509.py` passed: an injury collision opens the accident record and leaves the lights off if they were off, on if they were on.
- **Looked at.** The speed panel in the four states.
- **Older checks, passed:** `followChecks499`, `consoleChecks464`, `deskChecks479`.
- **Checks changed, and why.** `modesChecks502`: the build 36 cases asserted that Easy drive set the mode aside; they now assert that it does not.
- **Not rerun in this build:** `hailChecks`, `doorChecks491`, `chassisChecks438`, `valetChecks483`, `partsChecks501` and others listed in `release-33.md`. `playbayChecks`, `screenChecks`, `trafficChecks356`, `replyChecks` and `pursuitChecks` are as recorded before.
- **Not verified by a person.** Nothing here has been driven.

**[INFERRED]** 66% of these two stages. Of the request, two of about eleven things. Not the whole game.
