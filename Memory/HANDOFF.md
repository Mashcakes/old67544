# Handoff · state on 2026-12-21, after build 5

One page. Rewrite it at the end of every session. History belongs in `log/`.

## Where things are

| What | Where | Sure? |
| --- | --- | --- |
| **Latest build** (one playable file) | `Latest Build (standalone)/BetaFE 0.1A 5.html` | **[VERIFIED 2026-12-21]** 20,450,331 bytes, stages to 343, labelled `Version BetaFE 0.1A 5`. Built here; identical to `dist/out-on-parole.html` |
| **Current working environment** | The workspace root: `edits/` → `palmera.html` → `dist/out-on-parole.html`. Assembly starts from the original HTML in `Older Builds/pre build 0.1a/`, which the owner wants kept there and not in the root. Every file is listed in `ENVIRONMENT-MANIFEST.tsv` | **[VERIFIED 2026-12-21]** `npm run release` rebuilds the latest build byte for byte; `npm run env:check` repeats the comparison |
| **Older builds** | `Older Builds/`. Build 4 is folder 6, build 3 folder 5, build 2 folder 4; "asstra beta a4-1" (stages to 336) is folder 3 | **[VERIFIED 2026-12-21]** unchanged, see `BUILDS.md` |
| **The project as a download** | In the game: debug menu, Project. Built by `scripts/project-zip.mjs` into `dist/` | **[VERIFIED 2026-12-21]** `projectChecks.py`; an unzipped copy rebuilt the game byte for byte |
| **A separate clone of the repo**, for reference only | `Repo Archive/` | **[VERIFIED 2026-12-21]** commit `111860e`, no local changes. It is not the working environment |
| **Memory** | `Memory/` (this folder) | |

## The game

- **[VERIFIED 2026-12-21]** This session added stage 343, a Project section in the debug menu that downloads the build environment and the Memory notes as a checked zip, and continued 342: a patrol car at someone else's traffic stop can be taken while its officer is out, and a crewed ambulance can be carjacked. Earlier builds the same day: 4 (342, taking patrol cars and ambulances), 3 (341, alcohol and sobriety checks), 2 (337–340). Detail is in the top entries of `log/stages-299-onward.md`.
- **[VERIFIED 2026-12-21]** Checks that passed on this build: `projectChecks.py` (26), `pursuitChecks.py` (68), `witnessChecks.py`, and `filmChecks.py --release` on the hosted and standalone builds. `garageChecks.py` passed on build 4 and `dispatchChecks.py` on build 2; neither was rerun. One bus check failed once in four runs; see the log entry.
- **[RECORDED]** The owner's current request is large (police, vehicles, theft, furnishings). About 22% of it is done; 342 is at about 70% and five further stages, now numbered 344–348, are not started.
- **[RECORDED]** The owner's request behind stages 334–336 has now been supplied ("Older 19" in `PROMPTS.md`): switch the clothing layer off and a base model on during the mosaic. That matches what the code was seen to do. Their titles and what was tested are still **[UNKNOWN]**.
- **[RECORDED]** Twenty older requests (stages 204–336) were added to the Memory on 2026-12-21. `REQUESTS.md` sets each of their 82 asks beside the log's estimate and a search of the build; `PLAN.md` section 7 keeps what is unresolved. None of it was play-tested.

## Version label

- **[RECORDED]** Format: `Version <Current Version><Fixed Value> <current version number> <current build number>`. `FE` stays fixed until the owner says otherwise. The build number goes up with every build.
- **[VERIFIED 2026-12-21]** This build shows `Version BetaFE 0.1A 5`. **Before shipping the next build run `npm run bump`** (it makes the number 6), then `npm run release`.

## Repo and working folder

- **[VERIFIED 2026-12-21]** The repo keeps its `.js` and `.css` parts in `edits/JS_CSS/`; the working folder keeps them directly in `edits/`, where assembly looks. The repo's own layout does not assemble as committed. Do not move the working parts until the owner decides (`Repo Archive/README.md`, "Conflicts").
- **[VERIFIED 2026-12-21]** The repo does not have stages 334–343, the config files, `Memory/` or the original HTML. They exist only here.

## Open questions for the owner

1. Should the working `edits/` folder adopt the repo's `edits/JS_CSS/` layout, or stay as it is?
2. Is a true soft-body simulation required, or is per-part deformation and damage enough? Soft-body physics for a whole city of vehicles may not run acceptably in this engine; it should be measured before it is promised.
3. Should drugs and new crimes follow the project's existing limits (fictional, non-graphic, optional)? The plan assumes yes.
4. What were stages 334, 335 and 336 called, and what did you test? (Their purpose is now known from your older request.)
7. Do you have the requests for stages 85–203? They are the last gap in `PROMPTS.md`.
8. In `PLAN.md` section 7, which unresolved themes matter most to you? They are ordered by the log's estimates, not by your priorities.
10. **Partly answered.** The owner wants the full workspace accessible in the preview window and code space. The preview window now has it: the page at `/workspace/`, and since build 5 the game's debug menu downloads the project as a zip. The page lists and serves the standalone, the working environment, the output and `Memory/` (`scripts/workspace-browser.mjs`). **[UNKNOWN]** whether the owner has opened it, and what the platform's own code view shows; that view cannot be seen or changed from inside a session. If they still report files missing, ask whether `/workspace/` opens for them. Do not move or copy workspace files to guess at it.
5. What should the build file be called? They are named after their labels, for example `BetaFE 0.1A 5.html`.
9. Should fire engines and tow trucks become real vehicles that can be driven and taken? Today neither exists as one, so they cannot be made stealable without building them first.
6. Should bars, clubs and parties serve drinks on the premises, and should NPCs drink and sometimes drive impaired? Both are the natural next part of 341 and neither is built.

## Exact next step

**342c.** First rerun `python3 -u edits/pursuitChecks.py bus` ten times and find why "bicycle left in the lane" sometimes fails. Then the player's own traffic stop: after stepping out, the officer's car is standing there and is still refused. Allow taking it, as flight plus theft of an emergency vehicle in one event, and check what `afoot338` and `flee338` do when the unit is the car the player is in. Then the ambulance on a call. Full wording is at the end of the top log entry.

## Starting a session

1. Read this page and `DEMANDS.md`.
2. Paste the new request at the top of `PROMPTS.md`.
3. `npm install`, then `npm run release`. Confirm `palmera.html` did not change before you edit anything.
4. Add the next numbered edit in `edits/` (see `EDITS.md`); the next free number is **344** (342 is still open and continues in `edits/342-service.py`). Never edit `palmera.html` or the original HTML by hand. Never edit anything in `Repo Archive/`.
5. Before shipping: `npm run bump`, `npm run release`, run the checks, then follow "when a new build arrives" in `BUILDS.md`.
6. Finish with the end-of-session list in `Memory/README.md`.
