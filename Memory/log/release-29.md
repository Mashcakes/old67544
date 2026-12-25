# Build 29 · verification and limits

**[VERIFIED 2026-12-23]** Same simulation and public filename, `out-on-parole.html` (21,579,146 bytes, sha256 `2546bb81a99f1760`). `palmera.html` 6,537,893 bytes, sha256 `4960cd3c67578a2d`, 461 numbered scripts. Label `Version Beta FE 0.1A 29`. Folder 29 preserves build 28. No new dependencies, save fields, settings or key bindings.

## What was found before changing anything

- **Sports.** The plan said gendered rosters were missing. They were not: stage 386 gave every sport Women's, Men's and Open brackets, public games rotate through the three, and the player defaults to their own. What was left mixed was the Open bracket of tackle football and the cheer squad, which was always three women and two men.
- **Interiors.** Clean on the five things the probe can measure. The one fault it exposed was in sound code from builds 25 and 27.
- **Ambulance.** `originChecks473` failed 1 run in 4. The cause was not the check: a unit blocked for 14 seconds was "diverted" by `step201`, which places it at its stop.

## Checks

- **486.** `python3 -B edits/sportChecks486.py` passed both parts: 42 days of public fixtures, 14 days of football casts, entry options for a man, a woman and a non-binary player, the player's own games, two saved Open registrations settled, and squads for three player genders in city and college cheer.
- **487.** `python3 -B edits/roomAudit487.py` passed both parts. `roomChecks475` and `surfChecks481` pass with positions measured from the street entrance.
- **488.** `python3 -B edits/originChecks473.py` passed in full 3 times in a row with the final rule and its new forced 14-second hold-up. The leg that had been failing passed in all 18 runs made after the fix, 12 of them with the final rule; runs that were genuinely held up took 49 and 53 s instead of 41 and showed no step over 1.05 m.
- **Older checks, passed:** `rosterChecks`, `sportsChecks369`, `leagueChecks`, `transportChecks`, `curbChecks433`, `mercyChecks367`, `stairChecks484`.
- **Checks changed, and why.** `roomChecks475` and `surfChecks481` stood the player relative to the interior door; they now use the entrance. `surfChecks481` also reports each reading at mid-swell: the surf rises and falls on a slow wave, so two raw readings taken a few seconds apart could differ by a factor of two for no reason. **The surf figures printed in `release-27.md` were raw readings at whatever point of the swell they fell on.** The comparisons that check made were real but the margins were partly luck. Current figures: 0.133 / 0.051 / 0.007 / 0 at 2 / 25 / 120 / 300 m; 0.020 behind a building against 0.045 open; 0.017 by the entrance against 0.009 across the room.
- **Not rerun in this build:** `valetChecks483`, `planChecks480`, `powerChecks482`, `viewChecks485`, `soundChecks470`, `modeChecks477`, `deskChecks479`, `landingChecks`, `chassisChecks438`, `passengerChecks`. `screenChecks`, `trafficChecks356`, `replyChecks` and `pursuitChecks` are as recorded for build 27.
- **Not verified by a person.** Nothing here has been played or listened to.

**[INFERRED]** 76% of this three-stage scope, not the whole game.
