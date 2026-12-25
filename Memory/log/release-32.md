# Build 32 · verification and limits

**[VERIFIED 2026-12-23]** Same simulation and public filename, `out-on-parole.html` (21,602,752 bytes, sha256 `067a5751730668e6`). `palmera.html` 6,561,499 bytes, sha256 `e2fc23281fe35c7d`, 470 numbered scripts. Label `Version Beta FE 0.1A 32`. Folder 32 preserves build 31. No new dependencies, save fields, settings or key bindings. One new script, `scripts/version.mjs`, and three npm aliases.

## Version label under the new rules

Build 32, letter A, unchanged apart from the build number. The letter moves when a whole pass or scope closes. Going by the scope ledger now in `PLAN.md`, none has: every request since build 24 still has items not started. `node scripts/version.mjs test` passes 11 checks of the rules, including 0.1F to 0.2A, 0.42F to 1.0A with the build back to 1, and the build kept when only the decimal changes.

## What was found before changing anything

- **Door mat.** Drawn 1.51 m wide and 0.85 m deep at the front door: its back edge lay under the door frame and its front edge at the lip of the porch slab.
- **Screens.** A set left on (stage 482) showed one fixed skyline whatever the channel.
- **Washer.** Six white ovals in a straight row, 3 cm in front of the door glass, bobbing during every wet phase including the spin.
- **Rubbish.** `chore373` ran a four-second "pack up" animation and then moved every bag to the carts.

## Checks

- **494.** `npm run version:test`: 11 checks pass.
- **495–498.** `python3 -B edits/choreChecks498.py` passed both parts: the panel offers bags, not a button that does the job; a bag is still counted indoors while carried; Shift does not run; the bag is drawn; no prompt away from the carts; the wrong lid refuses; the right one takes it and a minute passes; a reload while carrying loses nothing; a set left on draws 144 cells that are identical 0.1 s apart and different 0.3 s apart, and differ by channel; the mat's new size; water and suds per washer phase with none in the spin, none when drying and none outside the porthole.
- **Looked at.** The mat from above, before and after. Six screens: home, news, film, series, the tube set, the 32-inch set. The washer porthole in six phases, twice: the first time the water was hidden behind the glass disc and the suds were still a row of beads; both were fixed and looked at again. One frame of the player at the carts with a bag.
- **Older checks, passed:** `sanitationChecks373` (rewritten to carry the bags), `powerChecks482`, `routineChecks`, `stairChecks484`, `linenChecks`, `kitchenChecks`.
- **Not rerun in this build:** `doorChecks491`, `pickupChecks492`, `mateChecks489`, `valetChecks483`, `sportChecks486`, `roomAudit487`, `originChecks473`, `soundChecks470` and others listed in `release-31.md`. `playbayChecks`, `screenChecks`, `trafficChecks356`, `replyChecks` and `pursuitChecks` are as recorded before.
- **Pictures.** The 85 reference pictures are present and unchanged by this build's checks. They are still not compared with the repository, which was not tried in this build.
- **Smoke test.** The built site started a new game on desktop and 390 px mobile with the label `Version Beta FE 0.1A 32`. As in build 31, each run logged one unhandled "Failed to fetch" and no failed local request. It has now appeared in two builds running; it is most likely the hosted page calling out while this environment's network is restricted, but that has not been confirmed and should be checked on the live site.
- **Not verified by a person.** Nothing here has been played.

**[INFERRED]** 71% of this five-stage scope, and five of about fifteen things asked for. Not the whole game.
