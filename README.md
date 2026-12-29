# Out on Parole — Palmera City

## Where things are

| Looking for | Go to |
| --- | --- |
| **The latest build** (one file, open it in a browser) | `Latest Build (standalone)/` |
| **Older builds** | `Older Builds/` (a note in the folder says what each one is) |
| **A separate clone of the repo**, kept as a reference copy for recovery and resync (not in every checkout) | `Repo Archive/` (not the working environment; never edit) |
| **The current working environment** | This folder itself: `edits/`, `palmera.html`, `scripts/`, `public/`, `src/` and the config files. Described below. `ENVIRONMENT-MANIFEST.tsv` lists every file with its size and hash |
| **Build output** | `dist/`, written by `npm run build`: the hosted page and `out-on-parole.html`, the same file as the latest build |
| **The project as one download** | In the game: debug menu, **Project**. Two zips, everything (44 MB) or build essentials (20 MB), each checked before it is saved. An unzipped copy rebuilds the game with `npm install` and `npm run release` |
| **All of the above from the preview window** | Open `/workspace/` on the site or the live preview. It lists the standalone, the working environment, the output and `Memory/`, and returns each file byte for byte |
| **What is going on, what to do next, and the project's history** | `Memory/` — start with `Memory/HANDOFF.md` |

Everything in the working environment has to stay where it is: the build scripts use paths relative to this folder.

### If your file view shows fewer files than this

Everything in the table is on disk, in the places named. A code view provided by the hosting platform is outside the workspace and may not list all of it. The likely ones to go missing are large files (the standalone is 19.5 MB, `palmera.html` 5.2 MB) and the long `edits/` folder (1,327 files). Two things do not depend on that view:

- **`/workspace/` on the site** lists every file below and returns each one unchanged. `/out-on-parole.html` on the site is the standalone build itself.
- **`ENVIRONMENT-MANIFEST.tsv`** in this folder lists every working file, the output and the standalone with size and SHA-256. Compare it with what you can see.

`dist/` is no longer listed in `.gitignore`, so a file view that follows that file can show the compiled output. Only `dist/workspace/`, the browsable copy of these same files, is still ignored. The small `.ignore` file keeps search tools out of `dist/`.

## Build environment

The game is one simulation, `palmera.html`. It is assembled from an original HTML file plus numbered edits, then packaged two ways: a single offline file and a hosted page.

```
Older Builds/pre build 0.1a/1797255460527_aml1ovxpi.html
                               original HTML the edits are applied to (never edit)
edits/NN-name.py + parts       numbered edits, applied in order by edits/assemble.py
        │  npm run assemble
        ▼
palmera.html                   the assembled game (hosted form, assets by URL)
        │  node scripts/portable.mjs      embeds public/ assets as data URIs
        ▼
dist/out-on-parole.html        the standalone build: one file, no network
```

## What you need

| To do this | You need |
| --- | --- |
| Assemble `palmera.html` | Python 3 (standard library only) and `npm install`, because `edits/260-palmzip.py` bundles `fflate` with `esbuild` from `node_modules` |
| Produce the standalone HTML | Node.js (20.19 or newer, which is what Vite 7 asks for; set up and tested on 24.19). Nothing else: `scripts/portable.mjs` uses only Node built-ins and the files in `public/` |
| Build the hosted page | Vite, React, TypeScript and Tailwind (already in `package.json`). `src/App.tsx` mounts `palmera.html` in the page |
| Run the `edits/*Checks.py` regression scripts | `pip install playwright pillow`, then `python3 -m playwright install chromium`. They read `dist/`, so build first |

Vite is only needed for the hosted page. The standalone file does not go through it.

Two versions are pinned exactly because their output is copied into the game: `fflate` 0.8.2 and `esbuild` 0.28.2. With `fflate` 0.8.3 the assembled file differs by 7 bytes and a licence year. Change either only on purpose, and expect `palmera.html` to change with it.

## Install

```bash
npm install          # Node dependencies, including fflate and esbuild
python3 --version    # any Python 3; assemble.py needs no packages
```

On systems where the command is `python`, run `python scripts/assemble.py` instead of `npm run assemble`.

The repo's own `edits/assemble.py` expects the original HTML in this folder. It is kept in `Older Builds/pre build 0.1a/`, so use `npm run assemble`: `scripts/assemble.py` lends the file to this folder for the run and removes it afterwards. `edits/assemble.py` itself is unchanged.

## Commands

| Command | What it does |
| --- | --- |
| `npm run assemble` | `python3 scripts/assemble.py`, which runs the repo's `edits/assemble.py`. Rewrites `palmera.html` from the original HTML and every numbered edit |
| `npm run standalone` | Writes `dist/out-on-parole.html` from `palmera.html`. Node only, no Vite |
| `npm run build` | `tsc -b && vite build && node scripts/portable.mjs && node scripts/project-zip.mjs && node scripts/workspace-browser.mjs`. Hosted page plus the standalone file in `dist/`, then the project zips for the debug menu, then the browsable copy of the workspace in `dist/workspace/` |
| `npm run release` | `assemble`, then `build`. The whole chain from sources |
| `npm run dev` / `npm run preview` | Vite dev server / preview of `dist/` for the hosted page |
| `npm run bump` | Adds one to the build number in the title-screen version label (`edits/version337.json`). Run it once for each build you ship |
| `npm run memory` | Rebuilds the generated indexes in `Memory/log/`. Not part of the game build |
| `npm run env:check` | Confirms the working environment is complete and that `palmera.html` and the standalone in `Latest Build (standalone)/` are the same build, by packaging one and unpacking the other in a scratch folder. Rewrites `ENVIRONMENT-MANIFEST.tsv` (working files, `dist/` and the standalone, with sizes and hashes). Add `-- --full` to also reassemble from the original HTML |
| `npm run zip:check` | Compares both project downloads with the files on disk, looks for secrets, then unpacks each alone and rebuilds the game from it. `--quick` skips the rebuild |
| `npm run repo:check` | Confirms `Repo Archive/` is complete, lists which working files differ from the repo or are missing or truncated, and checks `edits/` for damaged files |

Run from this folder. `edits/assemble.py` and `portable.mjs` use relative paths.

After editing anything under `edits/`: `npm run release`. After editing only `public/` assets or `scripts/`: `npm run build`, or `npm run standalone` if you only want the single file.

## Current release · Version Beta OE 0.1A 81 ([checks and limits](Memory/log/release-81.md))

Previous:

## Current release · Version Beta OE 0.1A 80 ([checks and limits](Memory/log/release-80.md))

Previous:

## Current release · Version Beta OE 0.1A 79 (stages 654-659, [checks and limits](Memory/log/release-79.md))

Previous:

## Current release · Version Beta OE 0.1A 78 (stages 652–653, [checks and limits](Memory/log/release-78.md))

Previous: Version Beta OE 0.1A 77 (stage 651, [checks and limits](Memory/log/release-77.md))

Previous: Version Beta OE 0.1A 76 (stages 649–650, [checks and limits](Memory/log/release-76.md))

Previous: Version Beta OE 0.1A 75 (stage 648, [checks and limits](Memory/log/release-75.md))

Previous: Version Beta OE 0.1A 74 (stage 647, [checks and limits](Memory/log/release-74.md))

Previous: Version Beta OE 0.1A 73 (stage 646, [checks and limits](Memory/log/release-73.md))

Previous: Version Beta OE 0.1A 72 (needs readout restored, [checks and limits](Memory/log/release-72.md))

Previous: Version Beta OE 0.1A 71 (stage 645, [checks and limits](Memory/log/release-71.md))

Previous: Version Beta OE 0.1A 70 (stage 644, [checks and limits](Memory/log/release-70.md))

Previous: Version Beta OE 0.1A 69 (stages 641–643, [checks and limits](Memory/log/release-69.md))

Previous: Version Beta OE 0.1A 68 (stages 634–640, [checks and limits](Memory/log/release-68.md))

Previous: Version Beta OE 0.1A 65 (stages 631–632, [checks and limits](Memory/log/release-65.md)); previous: Version Beta OE 0.1A 64 (stage 630, [checks and limits](Memory/log/release-64.md)); previous: Beta OE 0.1A 63 (stages 627–629, [checks and limits](Memory/log/release-63.md)); previous: Version Beta OE 0.1A 62 (stages 624–626, [checks and limits](Memory/log/release-62.md)); previous: Version Beta OE 0.1A 61 (stages 622–623, [checks and limits](Memory/log/release-61.md)); previous: Version Beta OE 0.1A 60 (stages 616–621, [checks and limits](Memory/log/release-60.md)); previous: Beta OE 0.1A 59 (stages 613–615, [checks and limits](Memory/log/release-59.md)); previous: Beta OE 0.1A 58 (stages 611–612, [checks and limits](Memory/log/release-58.md)); previous: Beta OE 0.1A 57 (stages 604–610, [checks and limits](Memory/log/release-57.md)); previous: Beta OE 0.1A 56 (stages 601–603, [checks and limits](Memory/log/release-56.md)); previous: Beta OE 0.1A 55 (stage 600, [checks and limits](Memory/log/release-55.md)); previous: Beta OE 0.1A 54 (stages 598–599, [checks and limits](Memory/log/release-54.md)); previous: Beta OE 0.1A 53 (stages 595–597, [checks and limits](Memory/log/release-53.md)); previous: Beta OE 0.1A 52

**[VERIFIED 2026-12-27]** Shared ambulances with county cover, players crossing in sports, painted kerbs, siren and horn on E, and car thefts noticed by people rather than by proximity. Same public `dist/out-on-parole.html` (22,048,297 bytes). Folder 52 preserves 51. See `Memory/HANDOFF.md` and `Memory/log/release-52.md`.

## Previous release · Version Beta AE 0.1A 51

**[VERIFIED 2026-12-19]** Juniper service map, upper-floor layouts, car audio, fitting rooms, care products, sizing and sports. Same public `dist/out-on-parole.html` (22,032,421 bytes). Folder 51 preserves 50. See `Memory/HANDOFF.md` and `Memory/log/release-51.md` for checks and limits.

## Previous release · Version Beta AE 0.1A 50

**[VERIFIED 2026-12-19]** Motel framing, glove contact, loaded grades, stair movement and interiors, Juniper Cut and Motor Court. Same public `dist/out-on-parole.html` (21,997,425 bytes). Folder 50 preserves 49. See `Memory/HANDOFF.md` and `Memory/log/release-50.md`.

## Previous release · Version Beta AE 0.1A 49

**[VERIFIED 2026-12-19]** Driving and stair camera continuity, player and ball motion, live sports coverage, dialogue timing and procedural stories. Same public `dist/out-on-parole.html` (21,976,949 bytes). Folder 49 preserves 48. See `Memory/HANDOFF.md` and `Memory/log/release-49.md`.

## Previous release · Version Beta AE 0.1A 48

**[VERIFIED 2026-12-19]** Home entry, usable stair flights, gear selection, conversions and road load. Same public `dist/out-on-parole.html` (21,931,178 bytes). Folder 48 preserves 47. See `Memory/HANDOFF.md` and `Memory/log/release-48.md`.

## Previous release · Version Beta AE 0.1A 44

**[VERIFIED 2026-12-19]** Partial accounts, follow-up after care, cornering, North Quay and vehicle audio. Same public `dist/out-on-parole.html` (21,765,107 bytes). Folder 44 preserves build 43. See `Memory/HANDOFF.md` and `Memory/log/release-44.md`.

## Previous release · Version Beta AE 0.1A 43

**[VERIFIED 2026-12-19]** Defensive contact and optional victim statements, automatic shifting, tire loads, handling, route signals, County Line and parked-car clearance. The game remains `dist/out-on-parole.html` (21,744,924 bytes). Folder 43 preserves 42. See `Memory/HANDOFF.md` and `Memory/log/release-43.md`.

## Previous release · Version Beta AE 0.1A 42

**[VERIFIED 2026-12-19]** Police escort, automatic shifts and stock sound, stair and crutch movement, Build & Buy upstairs and bus spacing. The public game is `dist/out-on-parole.html` (21,725,078 bytes). Folder 42 preserves build 41. See `Memory/HANDOFF.md` and `Memory/log/release-42.md`.

## Previous release · Version Beta AE 0.1A 41

**[VERIFIED 2026-12-19]** Occupied aisles, witness reports, police response, encounter instructions and records. The public game is `dist/out-on-parole.html` (21,709,905 bytes). Folder 41 preserves build 40. See `Memory/HANDOFF.md` and `Memory/log/release-41.md`.

## Previous release · Version Beta AE 0.1A 40

**[VERIFIED 2026-12-19]** Contact, Motor Ave, vehicle-specific cruise, notices and frame pacing. The public game is `dist/out-on-parole.html` (21,689,609 bytes). Build 39 is preserved in folder 40. See `Memory/HANDOFF.md` and `Memory/log/release-40.md`.

## Previous release · Version Beta AE 0.1A 39

**[VERIFIED 2026-12-19]** Accelerator-only Easy drive, vehicle response, light-ride impacts, delivery retries, notices and interruptible meals. `dist/out-on-parole.html` matches `Latest Build (standalone)/out-on-parole Beta AE 0.1a 39.html` (21,666,644 bytes). Build 38 is preserved in folder 39. See `Memory/HANDOFF.md` and `Memory/log/release-39.md`.

## Previous release · Version Beta AE 0.1A 38

**[VERIFIED 2026-12-19]** Service and save repairs, driving inputs and transmissions, evidence, traffic stops, collision choices and custody routes. `dist/out-on-parole.html` matches `Latest Build (standalone)/out-on-parole Beta AE 0.1a 38.html` (21,647,734 bytes). See `Memory/HANDOFF.md` and `Memory/log/release-38.md`. The previous release is preserved in archive folder 38.

## Previous release · Version Beta FE 0.1A 37

**[VERIFIED 2026-12-23]** Realistic gear ratios; Easy drive changes only the driver's foot; hazard lights by hand. `dist/out-on-parole.html` matches `Latest Build/out-on-parole Beta FE 0.1a 37.html` (21,630,316 bytes). See `Memory/HANDOFF.md` and `Memory/log/release-37.md`.

## Previous release · Version Beta FE 0.1A 36

**[VERIFIED 2026-12-23]** Easy drive sets the drive mode aside and returns it; weighted traffic mix for new cities; less per-frame memory when drawing vehicles. `dist/out-on-parole.html` matches `Latest Build/out-on-parole Beta FE 0.1a 36.html` (21,630,417 bytes). See `Memory/HANDOFF.md` and `Memory/log/release-36.md`.

## Previous release · Version Beta FE 0.1A 35

**[VERIFIED 2026-12-23]** Drive modes corrected to each counterpart's own selector; Easy drive is independent of them and gentler. `dist/out-on-parole.html` matches `Latest Build/out-on-parole Beta FE 0.1a 35.html` (21,628,646 bytes). See `Memory/HANDOFF.md` and `Memory/log/release-35.md`.

## Previous release · Version Beta FE 0.1A 34

**[VERIFIED 2026-12-23]** Each vehicle has its counterpart's drive modes, and a mode moves only the systems that vehicle is fitted with; Kerbside shows the valet and the car on a live map. `dist/out-on-parole.html` matches `Latest Build/out-on-parole Beta FE 0.1a 34.html` (21,625,255 bytes). See `Memory/HANDOFF.md` and `Memory/log/release-34.md`.

## Previous release · Version Beta FE 0.1A 33

**[VERIFIED 2026-12-23]** F at a vehicle follows through on one press; Sport mode sharpens pedal and handling without adding power; modifications are named parts from parody makers with a build sheet. `dist/out-on-parole.html` matches `Latest Build/out-on-parole Beta FE 0.1a 33.html` (21,611,377 bytes). See `Memory/HANDOFF.md` and `Memory/log/release-33.md`.

## Previous release · Version Beta FE 0.1A 32

**[VERIFIED 2026-12-23]** New version naming rules (`npm run pass:close`); rubbish carried to the carts by hand; televisions left on show their channel; the washer window follows the cycle; the door mat fits the porch. `dist/out-on-parole.html` matches `Latest Build/out-on-parole Beta FE 0.1a 32.html` (21,602,752 bytes). See `Memory/HANDOFF.md` and `Memory/log/release-32.md`.

## Previous release · Version Beta FE 0.1A 31

**[VERIFIED 2026-12-23]** Rideshare and lift seats are chosen by the door you walk to; Vylo has a ride PIN, cancellation fees and a no-show rule; stairs are climbed a tread at a time. `dist/out-on-parole.html` matches `Latest Build/out-on-parole Beta FE 0.1a 31.html` (21,593,047 bytes). See `Memory/HANDOFF.md` and `Memory/log/release-31.md`.

## Previous release · Version Beta FE 0.1A 30

**[VERIFIED 2026-12-23]** Household members use every floor of the house and walk the stairs between them; Kerbside valet requests show their progress and can be cancelled. `dist/out-on-parole.html` matches `Latest Build/out-on-parole Beta FE 0.1a 30.html` (21,587,472 bytes). See `Memory/HANDOFF.md` and `Memory/log/release-30.md`.

## Previous release · Version Beta FE 0.1A 29

**[VERIFIED 2026-12-23]** Football leagues and cheer divisions by gender, an interior audit with one sound fix, and no more ambulance jump in traffic. `dist/out-on-parole.html` matches `Latest Build/out-on-parole Beta FE 0.1a 29.html` (21,579,146 bytes). See `Memory/HANDOFF.md` and `Memory/log/release-29.md`.

## Previous release · Version Beta FE 0.1A 28

**[VERIFIED 2026-12-23]** Stairs are walked, run, stopped on and turned back on by the player; the climbing cutscene is gone. Clear-day view distance is about 520 m. `dist/out-on-parole.html` matches `Latest Build/out-on-parole Beta FE 0.1a 28.html` (21,577,043 bytes). See `Memory/HANDOFF.md` and `Memory/log/release-28.md`.

## Previous release · Version Beta FE 0.1A 27

**[VERIFIED 2026-12-23]** Cloud storage has four tiers per platform at prices shaped like the real services; the sea is heard by distance, direction and cover; televisions keep their power state and computers sleep; vehicle delivery is a valet driving the car through traffic. `dist/out-on-parole.html` matches `Latest Build/out-on-parole Beta FE 0.1a 27.html` (21,572,471 bytes). See `Memory/HANDOFF.md` and `Memory/log/release-27.md`.

## Previous release · Version Beta FE 0.1A 26

**[VERIFIED 2026-12-23]** Left Shift is Easy drive, a relaxed lawful pace driven by the character; right Shift is the car's own sport setting where it has one; Tessa Respray writes a repair order, inspects the car and takes bay time. `dist/out-on-parole.html` matches `Latest Build/out-on-parole Beta FE 0.1a 26.html` (21,556,106 bytes). See `Memory/HANDOFF.md` and `Memory/log/release-26.md`.

## Previous release · Version Beta FE 0.1A 25

**[VERIFIED 2026-12-23]** Emergency vehicles drive from Mercy General and Fire Station 4 instead of appearing near the scene; dented cars are cheaper to draw with the same picture; indoor rain varies by building and position; between a man and a woman the man usually asks first. `dist/out-on-parole.html` matches `Latest Build/out-on-parole Beta FE 0.1a 25.html` (21,541,796 bytes). See `Memory/HANDOFF.md` and `Memory/log/release-25.md`.

## Previous release · Version Beta FE 0.1A 24

**[VERIFIED 2026-12-23]** The speed limiter now governs the throttle instead of braking, gears follow the pedal, each model has an engine voice after its counterpart, and road noise rises with speed as a rumble. `dist/out-on-parole.html` matches `Latest Build/out-on-parole Beta FE 0.1a 24.html` (21,535,745 bytes). Sound was verified by measurement only. See `Memory/HANDOFF.md` and `Memory/log/release-24.md`.

## Previous release · Version Beta FE 0.1A 23

**[VERIFIED 2026-12-23]** The needs display is one line and a ten-level strip by default and stays clear of the minimap. The debug menu gains Current car, Spawners and Social media. Tire and mount condition now affect the driver. `dist/out-on-parole.html` matches `Latest Build/out-on-parole Beta FE 0.1a 23.html` (21,523,550 bytes). See `Memory/HANDOFF.md` and `Memory/log/release-23.md` for tests, one older failing check and what was not run.

## Previous release · Version Beta AE 0.1A 22

**[VERIFIED 2026-12-19]** Uploaded photos free local slots. Cab passengers use rear seats and tire noise has its own slider. `dist/out-on-parole.html` matches `Latest Build (standalone)/Beta AE 0.1A 22.html` (21,506,923 bytes). See `Memory/HANDOFF.md` and `Memory/log/release-22.md` for tests and the remaining resident cab issue.

## Previous release · Version Beta AE 0.1A 21

**[VERIFIED 2026-12-19]** The live Needs display now shows all nine daily needs, health, stamina and stress. Tap the heading to switch layouts or tap or hover over a reading for an explanation. `dist/out-on-parole.html` matches `Latest Build (standalone)/Beta AE 0.1A 21.html` (21,477,137 bytes). See `Memory/HANDOFF.md` and `Memory/log/release-21.md`.

## Previous release · Version Beta AE 0.1A 20

**[VERIFIED 2026-12-19]** Stages 433–442 cover ambulance access, wheel clearance, impact deformation, the Body & suspension inspection and sound. `dist/out-on-parole.html` matches `Latest Build (standalone)/Beta AE 0.1A 20.html` (21,442,982 bytes). See `Memory/HANDOFF.md` and `Memory/log/release-20.md`.

## Previous release · Version Beta AE 0.1A 19

**[VERIFIED 2026-12-19]** Stages 425–432 continue the title town's roadside response through relief, transport, station intake and hospital care. `dist/out-on-parole.html` matches `Latest Build (standalone)/Beta AE 0.1A 19.html` (21,381,597 bytes). See `Memory/HANDOFF.md` and `Memory/log/release-19.md`.

## Previous release · Version Beta AE 0.1A 18

**[VERIFIED 2026-12-19]** Stages 420–424 fix cross-resident privacy, pickup restarts and title patrol continuity. `dist/out-on-parole.html` matches `Latest Build (standalone)/Beta AE 0.1A 18.html` (21,348,444 bytes). See `Memory/HANDOFF.md` and `Memory/log/release-18.md`.

## Previous release · Version Beta AE 0.1A 17

**[VERIFIED 2026-12-19]** Stages 414–419. Loop now draws on events in the saved city. Blockline is available via the phone store, desktop and web. This build also changes sports restarts and title-town traffic incidents. `dist/out-on-parole.html` matches `Latest Build (standalone)/Beta AE 0.1A 17.html` (21,336,411 bytes). See `Memory/HANDOFF.md` for play paths and `Memory/log/release-17.md` for verification.

## Previous release · Version Beta AE 0.1A 16

**[VERIFIED 2026-12-19]** Stages 408–413. `dist/out-on-parole.html` and `Latest Build (standalone)/Beta AE 0.1A 16.html` are the same offline file (21,246,131 bytes). Live sports now support spectator seating and venue staff. See `Memory/HANDOFF.md` for the new play paths, and `Memory/PLAN.md` for the next check.

## Previous release · Version Beta AE 0.1A 7

**[Verified 2026-12-19]** Stages 355–360. `dist/out-on-parole.html` and `Latest Build (standalone)/Beta AE 0.1A 7.html` are the same offline file (20,660,873 bytes). See `Memory/HANDOFF.md` for checks and the remaining traffic case. The original build 6 paths below are historical; its source, standalone and note are in `Older Builds/8 - BetaFE 0.1A 6 (stages to 354)/`.

## Previous release · Version BetaFE 0.1A 6

**[Verified 2026-12-19]** Stages 349–354, based on `2a71a32`. Play the same game in the hosted window or `dist/out-on-parole.html`. Its reference copy is `Latest Build (standalone)/BetaFE 0.1A 6.html` (20,562,496 bytes). See `Memory/HANDOFF.md` for each play path and regression check. `npm run env:check -- --full` confirmed the source, pack and unpack match. The previous edition is in `Older Builds/7 - BetaFE 0.1A 5 (stages to 343)/`. Folders 1–6 and `Repo Archive/` in the earlier history are not present in this checkout.

The `bump` alias described above is not in this package. Increment the `build` integer in `edits/version337.json` once for a new release instead. `npm run memory` rebuilds the log indexes; run `python3 -B Memory/tools/requests.py` separately for the older asks.

## Prior state on 2026-12-21 (retained as supplied)

- The current build is **Version BetaFE 0.1A 5**, stages to 343. `npm run assemble` reproduces the committed `palmera.html` byte for byte (5,409,078 bytes).
- Edits 1–333 alone reproduce the earlier `palmera.html` kept in `Older Builds/2 - previous build (stages to 333)/`.
- `npm run standalone` and `npm run build` both write a `dist/out-on-parole.html` identical to `Latest Build (standalone)/BetaFE 0.1A 5.html` (20,450,331 bytes).
- **[Checked 2026-12-21]** `npm run env:check -- --full` passes: the original HTML plus the 329 numbered edits reassemble `palmera.html`, and packaging it gives the standalone, both byte for byte. The one file the build reads from outside this folder is the original HTML in `Older Builds/pre build 0.1a/`.
- **[Checked 2026-12-21]** `/workspace/` was fetched from the live preview (2,832 files) and from the built `dist/` (1,429 files) and every link compared with the file on disk: all identical. On the deployed site 1,428 of 1,429 were identical; the exception is `vercel.json`, which the deploy step rewrites. The published site leaves out the five superseded builds and `Repo Archive/` (168 MB); the live preview lists them too.
- `Repo Archive/` is a separate git clone of the repo at commit `111860e` (1,346 files, no local changes). `npm run repo:check` re-verifies it and checks the working `edits/` folder for missing, truncated or damaged files: none found. The repo keeps its `.js` and `.css` parts in `edits/JS_CSS/`; here they stay directly in `edits/`, where assembly looks for them.
- Checks run on this build and passing: `edits/projectChecks.py`, `pursuitChecks.py`, `witnessChecks.py`, and `filmChecks.py --release` on the hosted and standalone builds. `garageChecks.py` passed on build 4 and `dispatchChecks.py` on build 2. The other check scripts were not run.

## Other folders

- `Latest Build (standalone)/` — the compiled standalone HTML of the current build, with a short note beside it giving its size and hash. Reference copy; the build does not read it.
- `Older Builds/` — superseded builds, and the original HTML in `pre build 0.1a/`, which assembly reads. Nothing there is deployed.
- `Repo Archive/` — a separate git clone of the repo at commit `111860e`, with a manifest. A reference copy: never edited, never built.
- `Memory/` — handoff, plan, vision, the owner's requests, decisions and the long-term log.
- `public/` — images, audio and fonts that `portable.mjs` embeds, plus the files the hosted page serves.
- `art/`, `before.png`, `before2.png` — from the repo; the build does not read them.
