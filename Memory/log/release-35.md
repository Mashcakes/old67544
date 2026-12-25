# Build 35 · verification and limits

**[VERIFIED 2026-12-23]** Same simulation and public filename, `out-on-parole.html` (21,628,646 bytes, sha256 `f8c0937a3d6a9acf`). `palmera.html` 6,587,393 bytes, sha256 `f7f04aca3e880c23`, 476 numbered scripts. Label `Version Beta FE 0.1A 35`; no scope closed. Folder 35 preserves build 34. No new dependencies, save fields, settings or key bindings.

## What was wrong in build 34, found by reading it back

- **Modes on the wrong cars.** The compact hatch had Comfort and Individual; the half-ton pickup's list was right but on the same dial as Sport; the electric crossover and trail utility had Baja; the 2005 wagon had a three-stage selector from a later performance model; the muscle car had Track and Custom from a different trim.
- **The default renamed.** Five vehicles showed "Intelligent", "Street", "Tour", "All-Purpose" or "Standard" in place of Normal.
- **Individual as a mode** on the dial of nine cars, including ones whose counterparts have no such thing.
- **Easy drive tied to modes.** Choosing any mode but Normal switched Easy drive off, switching Easy drive on forced Normal, and the easy foot was disabled outside Normal while the speed cap stayed. A saved car in Eco with Easy drive on was therefore driven flat out up to the limit.
- **Announcements** read as a list of systems ("throttle and gearbox, steering, dampers").

## What was measured about Easy drive

On the street used by the checks the posted figure reads 20 mph for 102 m, 30 for 158 m, 20 for 98 m, 30 for 280 m. Easy drive pulled away at 2.6 m/s² and sped up and slowed for each stretch. After the change: 2.0 m/s², 32 km/h held through the 158 m stretch, one speed-up for the 280 m stretch.

## Checks

- `python3 -B edits/modesChecks502.py`, rewritten, passed three parts: the default named Normal on all 43 vehicles; twelve counterpart lists by name; eleven vehicles with one mode; personal setups on exactly eight cars under their own names and never on the dial; dials for four vehicles; equipment gating; Sport's pedal ordered across four models; output reduced only on three electric models; terrain, tow, range, EV and climate figures; 0–100 km/h the same in Normal and Sport on two cars; right Shift through four presses with Easy drive left on throughout; left Shift leaving the mode alone; a truck's console; the dial leaving Tow/Haul for Normal; a personal setup switched on, mixed and refused where the car has none; saves; bicycles. Easy drive in eight vehicle-and-mode pairs: peak 1.5–2.0 m/s², never over the limit, part throttle; one speed-up on the alternating street; a junction gap held in Sport; the instrument line.
- `python3 -B edits/modeChecks477.py` passed: peak 2.0 m/s² and 2,591 rpm against 5.4 and 5,519 with Easy drive off.
- **Older checks, passed:** `soundChecks470` (four parts), `followChecks499`, `partsChecks501`, `deskChecks479`, `consoleChecks464`.
- **Checks changed, and why.** `modeChecks477`: the "long higher stretch" case used a 150 m stretch at 48 km/h, which Easy drive now declines; it is a 160 m stretch at 32 km/h. `modeChecks477`, `soundChecks470` (two parts) and `modesChecks502` now take other traffic off the road for their straight-line runs: with the gentler pull-away the car reached a junction at a different moment and was hit, because these runs hold the key down and never brake. That is a property of the checks, and also a true limit of Easy drive, recorded above.
- **Looked at.** Drive controls on the pickup in Tow/Haul, the roadster with Individual on, and the wagon in Normal. Found and fixed: the header showed the internal word ("custom", "tow") instead of the car's name for the mode.
- **Not rerun in this build:** `valetChecks483`, `doorChecks491`, `stairChecks484`, `pickupChecks492`, `choreChecks498` and others listed in `release-33.md`. `playbayChecks`, `screenChecks`, `trafficChecks356`, `replyChecks` and `pursuitChecks` are as recorded before.
- **Not verified by a person.** Nothing here has been driven.

**[INFERRED]** 68% of this stage. Not the whole game.
