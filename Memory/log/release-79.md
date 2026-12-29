# Release 79 · Beta OE 0.1A 79 · stages 654-659 · 2026-12-29

## Done
- **654 controls and sirens.** Q is horn and siren at the wheel; `@left654` Look left is unbound and can be set. `siren654`: mechanical wind-up and air horn for engines, electronic wail and yelp for ambulances. Judged by pitch curves, not by ear.
- **655 handling.** `force655`, `turned655`, `wear655`: the lever locks the rears while the engine drives its own axle; burnouts also in Easy drive; 180s; tread and service wear.
- **656 lamps and map.** `tellRow656` buttons, colours by car (`skins656`), Easy drive green, oil and lamp warnings, driver habits (`quirk656`), map categories (`autos656`).
- **657 police facts.** Only shown for the car you are in or clothes you wear. `ran657`: a plate leads to the owner's address after 0.5 to 1.5 h; a letter arrives after about 6 h.
- **658 bay.** Drive-in bay at Tessa Respray and the service bay (`bay655.js`), live paint and wheel preview, same work orders as the desk.
- **659 care.** Bandage and pain relief items, dressings per body area, first aid kit no longer restores 45 health. Papers, tailoring and gear moved from the bag to the phone's Wallet app.

## Checked
- `stageChecks654.py` passed, five screen sizes. Afterwards the bay frame rate, dash arrows, list colours and phone row height were changed; it was NOT rerun after those.
- Regression run, sharing the machine and partly on earlier code of this build: 31 of 49 files passed.
- **Not passed, not all explained:** `sirenChecks593 knownChecks637 pursuitChecks648 balanceChecks538 policeChecks627 callChecks610 hudChecks615 responseChecks531 cruiseChecks517 awarenessChecks518 stopChecks649 claimChecks threadChecks routineChecks accountChecks536 vaultChecks clearChecks639 dialChecks644`.
  - `balanceChecks538` fails the same way on build 78.
  - `callChecks610 accountChecks536 clearChecks639` ran out of time. `sirenChecks593 responseChecks531 cruiseChecks517 vaultChecks routineChecks` have failed under load before and passed alone; not rerun alone here.
  - `claimChecks` looks for Pawn tickets in the bag, which moved. `threadChecks` cause not looked into. `stopChecks649` expected the old beam labels; edited, not rerun.
  - `hudChecks615`: at 390 x 844 the help bar covers four buttons while driving. Not known whether build 78 does this. `awarenessChecks518`: a notice covers the speed readout at 568 x 320.
  - `knownChecks637` had a real save mismatch, fixed, not confirmed by a full run. `policeChecks627`, `pursuitChecks648` and `dialChecks644` are open.
- Nobody has played this by hand, listened to the sirens or tried a real phone.

## Not done
One custom shop only; no body kits, no visible work in the bay. No visible bandage choice by body side. Drivers do not misuse high beams. Tire changes by hand.
