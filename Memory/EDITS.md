# The numbered-edit system

How the game is changed. Read this before writing an edit. A table of all scripts is generated in `log/EDIT-FILES.md`.

**[VERIFIED 2026-12-19] Build 51.** 522 numbered edits through `587-formation-motion.py`. Next unused number **588**. See `log/release-51.md` and `PLAN.md`.

**[VERIFIED 2026-12-19] Build 50.** 512 numbered edits through `577-juniper-finishes.py`. Next unused number **578**. See `log/release-50.md` and `PLAN.md`.

**[VERIFIED 2026-12-19] Build 48.** 498 numbered edits through `563-road-load.py`. Next unused number **564**. See `log/release-48.md` and `PLAN.md`.

**[VERIFIED 2026-12-19] Build 47.** 494 numbered edits through `559-warning-panel.py`. Next unused number **560**. See `log/release-47.md` and `PLAN.md`.

**[VERIFIED 2026-12-19] Build 46.** 488 numbered scripts through `553-juniper-cut.py`. Next unused number **554**. See `log/release-46.md` and `PLAN.md`.

**[VERIFIED 2026-12-19] Build 44.** 475 numbered edits through `540-engine-voices.py`. Next unused number **541**. See `log/release-44.md` and `PLAN.md`.

**[VERIFIED 2026-12-19] Build 43.** 470 numbered edits through `535-wheel-load.py`. Next unused number **536**. See `log/release-43.md` and `PLAN.md`.

**[VERIFIED 2026-12-19] Build 42.** 464 numbered edits through `529-coach-gaps.py`. Next unused number **530**. See `log/release-42.md` and `PLAN.md`.

**[VERIFIED 2026-12-19] Build 41.** 459 numbered edits through `524-case-record.py`. Next unused number **525**. See `log/release-41.md` and `PLAN.md`.

**[VERIFIED 2026-12-19] Build 40.** 454 numbered edits through `519-street-frames.py`. Next unused number **520**. See `log/release-40.md` and `PLAN.md`.

**[VERIFIED 2026-12-19] Build 39 override.** 449 numbered edits through 514. The three `512-z*` follow-ups precede `513-notice-priority.py` and `514-portions.py`. The current driving parts are `foot508.js` and `driveline508.js`; the earlier parts are assembly inputs, not final behavior. Next unused number **515**.

**[VERIFIED 2026-12-19] Build 38 override.** 444 numbered scripts through 512. Four `509-` follow-ups sort after `509-recovered.py`; `510` and `511` follow, then both `512` files. Next unused number **513**. Keep 344–348 and 400–407 reserved. Edit the sources, not assembled HTML. Read `log/release-38.md` for coverage.

**[VERIFIED 2026-12-19] Resynced baseline.** Build 37 here has 435 numbered edits through 461 plus `509-recovered.py` reading 36 parts. Its output matches the registered source hash. Consult `log/snapshots/EDIT-FILES-build-37.md` for historical filenames, not for availability. In particular a loose JS part may be changed again later in the same slot; inspect the final assembly before adding a follow-up. Never replay the original scripts 462–509 on top of the recovery.

**[VERIFIED 2026-12-23] Build 37 override.** 481 scripts through 509. 508 undoes the mode set-aside of 505 and the gearbox special case of 504. Next unused number **510**. Keep 344–348 and 400–407 reserved.

**[VERIFIED 2026-12-23] Build 36 override.** 479 scripts through 507. Next unused number **508**. Keep 344–348 and 400–407 reserved.

**[VERIFIED 2026-12-23] Build 35 override.** 476 scripts through 504. `modes504.js` replaces the section `modes502.js` put in. Next unused number **505**. Keep 344–348 and 400–407 reserved.

**[VERIFIED 2026-12-23] Build 34 override.** 475 scripts through 503. Next unused number **504**. Keep 344–348 and 400–407 reserved.

**[VERIFIED 2026-12-23] Build 33 override.** 473 scripts through 501. Next unused number **502**. Keep 344–348 and 400–407 reserved.

**[VERIFIED 2026-12-23] Build 32 override.** 470 scripts through 498. Next unused number **499**. Keep 344–348 and 400–407 reserved.

**[VERIFIED 2026-12-23] Build 31 override.** 466 scripts through 493. Next unused number **494**. Keep 344–348 and 400–407 reserved. A part that reads constants from another part in the same slot must be inserted with `after`, not `before`.

**[VERIFIED 2026-12-23] Build 30 override.** 463 scripts through 490. Next unused number **491**. Keep 344–348 and 400–407 reserved.

**[VERIFIED 2026-12-23] Build 29 override.** 461 scripts through 488. Next unused number **489**. Keep 344–348 and 400–407 reserved.

**[VERIFIED 2026-12-23] Build 28 override.** 458 scripts through 485. Next unused number **486**. Keep 344–348 and 400–407 reserved.

**[VERIFIED 2026-12-23] Build 27 override.** 456 scripts through 483. Next unused number **484**. Keep 344–348 and 400–407 reserved.

**[VERIFIED 2026-12-23] Build 26 override.** 452 scripts through 479. Next unused number **480**. Keep 344–348 and 400–407 reserved.

**[VERIFIED 2026-12-23] Build 25 override.** 449 scripts through 476. Next unused number **477**. Keep 344–348 and 400–407 reserved. `.tmp/slots.py "text"` prints which slot holds a piece of assembled text.

**[VERIFIED 2026-12-23] Build 24 override.** 445 scripts through 472. Next unused number **473**. Keep 344–348 and 400–407 reserved. `soundChecks470.py` adds a probe inside the Sound module for its own run; use it for any audio measurement.

**[VERIFIED 2026-12-23] Build 23 override.** 440 scripts through 467. Next unused number **468**. Keep 344–348 and 400–407 reserved. Check scripts honour `CHECK_TIMEOUT` (ms) on slow hosts.

**[VERIFIED 2026-12-19] Build 22 override.** 435 scripts through 461. Next unused number **462**. Keep 344–348 and 400–407 reserved.

**[VERIFIED 2026-12-19] Build 21 override.** 424 scripts through 450. Next unused number **451**. Keep 344–348 and 400–407 reserved.

**[VERIFIED 2026-12-19] Build 20 override.** 416 scripts through 442. Next unused number **443**. Keep 344–348 and 400–407 reserved.

**[VERIFIED 2026-12-19] Build 19 override.** 406 scripts through 432. Next unused number **433**. Keep 344–348 and 400–407 reserved.

**[VERIFIED 2026-12-19] Build 18 override.** 398 scripts through 424. The next unused number is **425**. Keep 344–348 and 400–407 reserved.

**[VERIFIED 2026-12-19] Build 17 override.** 393 scripts through 419. The next unused number is **420**. Earlier reservations remain in place.

**[VERIFIED 2026-12-19] Build 16 override.** 387 scripts through 413. Reserve 400–407 for the rolled-back pass. Next unused number **414**.

**[VERIFIED 2026-12-19] Build 13 override.** 374 scripts through 392. Next unused number **393**. Earlier suggested numbers are historical.

**[VERIFIED 2026-12-19] Build 12 override.** 368 scripts through 386. Next unused number **387**, saved-coordinate migration. Earlier suggested numbers are historical.

**[VERIFIED 2026-12-19] Build 11 override.** 361 scripts through 379. Next unused number **380**. See `PLAN.md` for the phone setup follow-up.

**[VERIFIED 2026-12-19] Build 10 override.** 356 scripts through 374. Next unused number **375**, driver minimap. Earlier suggested numbers are historical.

**[VERIFIED 2026-12-19] Build 9 override.** 352 scripts through 370. Next unused number **371**. See `PLAN.md` for the upper-floor baseline.

**[VERIFIED 2026-12-19] Build 8 override.** 348 scripts through 366. Next unused number **367**. Use the existing assembly, device frames, circulation records and retail stock. Older next numbers below are historical.

**[VERIFIED 2026-12-19] Build 7 override.** 342 scripts through 360. Next unused number **361**. 344–348 remain reserved. `edits/version337.json` has `Beta` and `AE` in separate fields. The assembly and package tools insert the space. Previous counts and next numbers below are historical.

## How assembly works

**[VERIFIED 2026-12-21]** by reading `edits/assemble.py` (15 lines) and running it.

1. It reads the original HTML, `1797255460527_aml1ovxpi.html`, into a list with one entry per line: 3,169 **slots**. Slot `n` is original line `n`.
2. It finds every file in `edits/` named `<number>-<name>.py`, sorts them by the number, and executes each one in turn in the same Python namespace.
3. Each script calls helpers that change the text held in a slot. A slot can grow to thousands of lines; it is still one slot.
4. It joins the slots and writes `palmera.html`.

The original HTML is kept in `Older Builds/pre build 0.1a/`. `edits/assemble.py` looks for it in the root, so always start assembly with `npm run assemble`; `scripts/assemble.py` puts the file in place for the run and removes it afterwards. **[VERIFIED 2026-12-21]**

| Helper | What it does |
| --- | --- |
| `edit(n, old, new)` | Requires `old` to be present in slot `n` (assembly stops if not), then replaces **every** occurrence in that slot |
| `after(n, text)` / `before(n, text)` | Appends or prepends text to slot `n` |
| `line(n, text)` | Replaces the whole of slot `n` |
| `setlines(a, b, text)` | Puts `text` in slot `a` and empties slots up to `b` |
| `part('file')` | Returns the contents of `edits/file`, with leading and trailing whitespace removed |
| `section(n, start, stop, body)` | Replaces from `start` up to `stop` inside slot `n`. Defined in `35-daily-life.py`, so available to every later script |

Consequences worth remembering:

- **Order is everything.** A later script can change text an earlier one added. Scripts are not independent.
- **Helpers defined in one script are visible to all later ones**, because they share a namespace.
- **`edit` replaces all matches in the slot.** Make `old` long enough to be unique there.
- **Slot numbers are original line numbers and never shift**, however much text has been added.
- **Assembly is deterministic**, apart from the `fflate` bundle made by `260-palmzip.py`, which depends on two package versions (`ENVIRONMENT.md`).

## Conventions the project follows

- **[VERIFIED 2026-12-21, by observation]** One script per stage, named `<stage>-<topic>.py`. Larger code goes in a part file whose name ends with the stage number, for example `shared333.js`, pulled in with `part()`.
- **[VERIFIED 2026-12-21, by observation]** New identifiers in the game's code end with the stage that introduced them: `setAside335`, `layers334`, `cue334`. This is how 334–336 could be told apart at all.
- **[RECORDED]** Never renumber an existing address, person, wardrobe entry or vehicle model.
- **[RECORDED]** Checks live beside the edits as `edits/<topic>Checks.py` and are run after assembly and build.
- **[VERIFIED 2026-12-21]** In the working environment every part sits directly in `edits/`, because `part()` reads `edits/<name>`. The repo moved its parts to `edits/JS_CSS/` on 2026-12-21 without changing `part()`, so the repo's layout does not assemble as committed. Keep new parts directly in `edits/` unless the owner decides otherwise (`Repo Archive/README.md`, "Conflicts").
- **[VERIFIED 2026-12-21]** Stage numbers are not continuous. No script carries 92, 93, 115–118, 125, 137, 138, 176–179, 187, 188, 195, 205 or 247, and 335 and 336 exist only inside the recovered script. A missing number is normal.

## Adding a stage

**[VERIFIED 2026-12-19] Build 6 override.** Highest numbered edit 354, 336 scripts total. 344–348 are reserved by the earlier plan. Next unused number **355**; follow-ups to existing stages can keep their numbers. Use the corresponding new number in the example below. The former bump command is absent from this checkout; change only the build integer in `edits/version337.json` once per release.

1. Decide the next free number. **[VERIFIED 2026-12-21]** The highest in use is 343, so the next is **344**.
2. Create `edits/343-<topic>.py`. Put new code in `edits/<topic>343.js` or `.css` and bring it in with `before(n, part('<topic>343.js'))` or `after(...)`. Stages 337–342 are recent examples; 341 shows a new item, a saved body value and a hook in the hourly body step, and 342 a saved car flag.
3. To change existing code, use `edit(n, old, new)`. To find `n`, search `edits/` for a nearby line of the code: the script that added it names the slot. Most game code sits in a few slots (1580, 2423, 1654, 1576, 2179, 1889 are the most used).
4. Run `npm run assemble`. A failed `assert` names the slot and the text it could not find.
5. Run `npm run build`, test the affected path, then write the pass into the log (`Memory/README.md` has the template).

## Version label

**[VERIFIED 2026-12-23]** `edits/337-version.py` writes the title-screen label from `edits/version337.json` (`stage`, `fixed`, `number`, `build`). `scripts/version.mjs` holds the rules: `npm run bump` adds one to `build`; `npm run pass:close` advances the letter (A to F, then the decimal to 42, then the primary, resetting the build only then); `npm run version:test` checks them. Because the label is part of `palmera.html`, bumping changes the assembled file and both hashes; update `BUILDS.md` and `ENVIRONMENT.md` when you ship.

## Writing a check

**[VERIFIED 2026-12-21]** `edits/pursuitChecks.py` is a current example in the project's style: it imports `edits/check.py`, opens the game with a probe, builds a small world with `boot()`, and steps the simulation with `simulate(.05)`. Reproduce a fault with a check before fixing it; stage 340 was done that way.

## The recovered script

`edits/334-336-recovered.py` is not an original stage script. **[VERIFIED 2026-12-21]** It is the exact difference between the stage-333 build and the latest build, written as 57 `edit()` calls across eight slots, and assembly with it reproduces the latest build. Treat it as one unit. Add new work as 337 onward; do not edit this file to add features. Its header comment and `DECISIONS.md` D7 explain why it is one file.

## What is not known

- **[INFERRED]** Why numbers are skipped: most of the missing ones are stages the log records at 0% (planned in a pass, not built), so no script was written. Not confirmed by the owner.
- **[VERIFIED 2026-12-21]** Scripts 1–21 and 76–84 exist but the log has no pass notes for them. The earliest stage the notes describe is 22. For 76–84 only the owner's request survives (the "Mercy General" request in `PROMPTS.md`); **[INFERRED]** from the script names (`76-mercy.py` … `84-browser.py`) that they answer it.
