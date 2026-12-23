# Out on Parole — Palmera City

## Where things are

| Looking for | Go to |
| --- | --- |
| **The latest build** (one file, open it in a browser) | `Latest Build (standalone)/` |
| **Older builds** | `Older Builds/` (a note in the folder says what each one is) |
| **A separate clone of the repo**, kept as a reference copy for recovery and resync | `Repo Archive/` (not the working environment; never edit) |
| **The current working environment** | This folder itself: `edits/`, `palmera.html`, `scripts/`, `public/`, `src/` and the config files. Described below. `ENVIRONMENT-MANIFEST.tsv` lists every file with its size and hash |
| **Build output** | `dist/`, written by `npm run build`: the hosted page and `out-on-parole.html`, the same file as the latest build |
| **The project as one download** | In the game: debug menu, **Project**. Two zips, everything (41 MB) or build essentials (17 MB), each checked before it is saved. An unzipped copy rebuilds the game with `npm install` and `npm run release` |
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
| `npm run repo:check` | Confirms `Repo Archive/` is complete, lists which working files differ from the repo or are missing or truncated, and checks `edits/` for damaged files |

Run from this folder. `edits/assemble.py` and `portable.mjs` use relative paths.

After editing anything under `edits/`: `npm run release`. After editing only `public/` assets or `scripts/`: `npm run build`, or `npm run standalone` if you only want the single file.

## Current release · Version Beta AE 0.1A 22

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
