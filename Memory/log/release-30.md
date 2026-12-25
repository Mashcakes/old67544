# Build 30 · verification and limits

**[VERIFIED 2026-12-23]** Same simulation and public filename, `out-on-parole.html` (21,587,472 bytes, sha256 `4148892641b5f118`). `palmera.html` 6,546,219 bytes, sha256 `e17bf030734faf9d`, 463 numbered scripts. Label `Version Beta FE 0.1A 30`. Folder 30 preserves build 29. No new dependencies, save fields, settings or key bindings.

## What was found before changing anything

- **Household members.** In a three-floor house with two members, each stayed at one spot on the ground floor for the whole test: ten seconds, the player going upstairs, and two hours of game time. `moveIn` sets their room to the ground floor and nothing else ever changes it. Their routines (`residentSteps`) only run in the room the player is in.
- **Kerbside.** `summon` returned early for a car "in other use", which a car being fetched is, so pressing its button did nothing. Build 27's check asserted exactly that and called it "a second request is not taken".

## Checks

- **489.** `python3 -B edits/mateChecks489.py` passed both parts: a member seen walking to the door with no step over 0.12 m, on the flight for 69 drawn frames with no WebGL error, floor changes only at half landings, 6.3 s a floor including the walk to the door; an unseen descent of two floors in 12.6 s and seen arriving; seated and sleeping members refused; the name tag following the body; the right floor for night, bladder and hunger; a member whose bed is on the third floor walking up at 23:12 and staying; a reload with someone on the stairs, after which they are inside a room.
- **Looked at.** One frame of a member half way up the flight in the room view. The first version left the name tag at the door; fixed and looked at again.
- **490.** `python3 -B edits/valetChecks483.py` passed all four parts, including the new one: $24 refunded in full before pickup; $15 kept after fuel was added; pulled over legally 19 m on after cancelling on the move, with no refund and no jump.
- **Older checks, passed:** `stairChecks484`, `landingChecks`, `routineChecks`, `kitchenChecks`, `consoleChecks464`, `originChecks473`, `roomAudit487`.
- **Check changed.** `valetChecks483` expected a second press to do nothing; it now expects the status sheet.
- **Failing, not caused by this build.** `playbayChecks.py` fails with stages 489 and 490 removed as well (it reads a property of something undefined). It was not in any earlier regression list here. `screenChecks`, `trafficChecks356`, `replyChecks` and `pursuitChecks` are as recorded for build 27.
- **Not rerun in this build:** `sportChecks486`, `surfChecks481`, `roomChecks475`, `planChecks480`, `powerChecks482`, `viewChecks485`, `soundChecks470`, `modeChecks477`, `deskChecks479`, `transportChecks`, `curbChecks433`.
- **Not verified by a person.** Nothing here has been played.

## Damage done in this session, not yet repaired

**[VERIFIED 2026-12-23]** At the end of this build the network in the work environment went down. My end-of-build step clones the project repository and compares the pictures in `edits/` against it, removing any that are not in the clone. The clone failed, the step did not check that, and it removed **all 85 reference pictures** (`edits/*.png` and `edits/*.jpg`: 16 PNG and 69 JPG, including `title337.png`, the `view*.jpg` and `sc-*.jpg` sets). Nothing else was touched. The game file is unaffected: `dist/out-on-parole.html` is byte-identical before and after.

- **Where they still are:** the project repository (`Mashcakes/old67544`, `edits/`), from which every earlier build restored them.
- **Where they are not:** this workspace, and the workspace browser published with build 30 (1,724 files instead of 1,809).
- **First thing next session:** clone the repository, copy `edits/*.png` and `edits/*.jpg` back, confirm 85 files, rebuild and redeploy. Do this before any other work.
- **So it cannot happen again:** the comparison must stop if the clone directory does not exist or holds no pictures. Never delete on the strength of a missing reference.
- Any check that reads one of these pictures will fail until they are back. None of the checks run in this build did.

## What is published changed

**[VERIFIED 2026-12-23]** The host's deploy gate refused this build until no Python file was in the deployment ("disallowed_extension:.py"), which it had not done for earlier builds. `.vercelignore` now has `**/*.py`, and `scripts/workspace-browser.mjs` skips Python files. Effect: the 597 Python files (the numbered edit scripts, the check scripts, `scripts/assemble.py` and the memory tools) are no longer in the published workspace browser or in the two project zips built on the host. They are untouched in the workspace and the repository. A build from the uploaded files was simulated here without them and produced the same game file, byte for byte. If the owner needs those files published, that has to be raised with the host; it was not worked around.

**[INFERRED]** 71% of this two-stage scope, not the whole game.
