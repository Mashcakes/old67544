# Builds register

Every build we can point to. The game's own line comes first, newest to oldest; files outside that line follow. "Stage" is the highest numbered edit a build contains.

## Builds held in this workspace

| # | Build | Where | Stage | Form | Bytes | SHA-256 (first 16) | Sure? |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| **Latest** | "BetaFE 0.1A 5" | `Latest Build (standalone)/BetaFE 0.1A 5.html` | 343 | Standalone, one file, plays offline | 20,450,331 | `b3c1ecd854ded211` | **[VERIFIED 2026-12-21]** built in this workspace; title screen reads `Version BetaFE 0.1A 5`; `filmChecks.py --release` passed on it |
| same | The latest build, rebuilt | `dist/out-on-parole.html` after `npm run standalone` or `npm run build` | 343 | Standalone | 20,450,331 | `b3c1ecd854ded211` | **[VERIFIED 2026-12-21]** identical to the row above |
| same | The latest build, source form | `palmera.html` (root) | 343 | Hosted form: assets loaded by URL from `public/` | 5,409,078 | `8230adb3395dbabe` | **[VERIFIED 2026-12-21]** produced by `npm run assemble`; packages into the row above |
| same | The project as a download | `dist/out-on-parole-project.zip` and `-lean.zip`, saved from the game's debug menu | 343 | Zip of the working environment and `Memory/` | about 41.4 MB and 17.4 MB | changes with every file; recorded in `dist/out-on-parole-project.json` | **[VERIFIED 2026-12-21]** `projectChecks.py`; an unzipped copy rebuilt this build byte for byte |
| 6 | "BetaFE 0.1A 4" | `Older Builds/6 - BetaFE 0.1A 4 (stages to 342)/BetaFE 0.1A 4.html`, with its `palmera.html` beside it | 342 | Standalone, and hosted form | 20,443,875 and 5,402,622 | `9cdf64a66fdc497d` and `8de3d63c61e93b12` | **[VERIFIED 2026-12-21]** the latest build until build 5; moved here unchanged |
| 5 | "BetaFE 0.1A 3" | `Older Builds/5 - BetaFE 0.1A 3 (stages to 341)/BetaFE 0.1A 3.html`, with its `palmera.html` beside it | 341 | Standalone, and hosted form | 20,441,337 and 5,400,084 | `2a6cf80d79d642db` and `f3fc995867e6c685` | **[VERIFIED 2026-12-21]** the latest build until build 4; moved here unchanged. Its `palmera.html` was recovered with `Memory/tools/unpack.mjs` and has the hash recorded when build 3 was made |
| 4 | "BetaFE 0.1A 2" | `Older Builds/4 - BetaFE 0.1A 2 (stages to 340)/BetaFE 0.1A 2.html`, with its `palmera.html` beside it | 340 | Standalone, and hosted form | 20,433,031 and 5,391,778 | `8bbade2a6dafd7b0` and `fd2b17f1fa1dcfc8` | **[VERIFIED 2026-12-21]** the latest build until build 3; moved here unchanged. Its `palmera.html` was recovered from the standalone and has the hash recorded when build 2 was made. It cannot be rebuilt from today's `edits/`, because stage 338's part changed in build 3 |
| 3 | "asstra beta a4-1" | `Older Builds/3 - asstra beta a4-1 (stages to 336)/asstra beta a4-1.html`, with its `palmera.html` beside it | 336 | Standalone, and hosted form | 20,425,543 and 5,384,290 | `3d959aa7539ccec6` and `f886419df8191ba3` | **[VERIFIED 2026-12-21]** the latest build until build 2; moved here unchanged; identical to the repo's copy |
| 2 | Previous build | `Older Builds/2 - previous build (stages to 333)/palmera.html` | 333 | Hosted form | 5,375,702 | `ce7574ae2ece1b34` | **[VERIFIED 2026-12-21]** identical to the repo's loose `palmera.html`, and to assembling edits 1–333 only. Packaged, it is 20,416,955 bytes, the size the log records for the 328–333 release |
| 0 | "pre build 0.1a" | `Older Builds/pre build 0.1a/1797255460527_aml1ovxpi.html` | 0 | An old build, and the file every edit is applied to | 368,086 | `8ed6f9029b191dd7` | **[RECORDED]** the owner's name for it and that it is an old build. **[VERIFIED 2026-12-21]** assembly runs against it without a failed check. Assembly reads it from this folder: do not rename, move or edit it |
| 1 | Very old build | `Older Builds/1 - very old build (first attachment) and X1 experiment/input/game.html` | none | Different, earlier game file ("Palmera Bay") | 268,781 | `a412af2f1cb62b80` | **[RECORDED]** the owner called it "a very old build". **[VERIFIED 2026-12-21]** it is not the original HTML above. **[UNKNOWN]** how it relates to that file |
| 1 | X1 experiment | same folder, `out-on-parole-x1.html` | none | The very old build plus an unrelated expansion | 328,993 | `ac400972b7398024` | **[VERIFIED 2026-12-21]** made in this workspace before the repo was provided. Not part of the game's line |

**[UNKNOWN]** What "asstra beta a4-1" stands for. It is the file name as received.

To play any standalone file: open it in a browser. To play a hosted-form `palmera.html`: copy it over the root `palmera.html`, run `npm run standalone`, open `dist/out-on-parole.html`, then restore the root file with `npm run assemble`.

## Release sizes the log records

**[RECORDED]** These files are not in the workspace. The sizes let you recognise one if it turns up.

| After stages | Standalone size (bytes) | Logged in |
| --- | ---: | --- |
| 343 (build 5) | 20,450,331 | `log/stages-299-onward.md` |
| 342 (build 4) | 20,443,875 | `log/stages-299-onward.md` |
| 341 (build 3) | 20,441,337 | `log/stages-299-onward.md` |
| 337–340 (build 2) | 20,433,031 | `log/stages-299-onward.md` |
| 334–336 | 20,425,543 | `log/stages-299-onward.md` |
| 328–333 | 20,416,955 | `log/stages-299-onward.md` |
| 320–327 | 20,376,178 | `log/stages-299-onward.md` |
| 312–319 | 20,309,342 | `log/stages-299-onward.md` |
| 306–311 | 20,235,575 | `log/stages-299-onward.md` |
| 299–305 | 20,159,769 | `log/stages-299-onward.md` |
| 283–290 | 19,978,747 | `log/stages-254-298.md` |
| 265–270 | 19,839,469 | `log/stages-254-298.md` |
| 210–214 | 21,777,701 | `log/stages-204-253.md` |
| 204, 206–209 | 21,248,872 | `log/stages-204-253.md` |

## When a new build arrives or is made

1. Run `npm run bump` so the label carries the next build number, then `npm run release`. Note the size and SHA-256 of `dist/out-on-parole.html` (`sha256sum dist/out-on-parole.html`).
2. Move the file now in `Latest Build (standalone)/` into a new folder, and recover its `palmera.html` beside it with `node Memory/tools/unpack.mjs "<that file>" "<folder>/palmera.html"` (an older build's `palmera.html` cannot be rebuilt from `edits/` once an earlier part has been touched). The folder is `Older Builds/<next number> - <label> (stages to NNN)/`. Copy the current `palmera.html` there too.
3. Put the new standalone file in `Latest Build (standalone)/`, named after its label, and add the moved file to `MOVED` at the top of `Memory/tools/repo_check.py` if it came from the repo.
4. Add a row at the top of the first table here and demote the old "Latest" row to a number.
5. Add the size to the release table and to the log entry for the pass.
6. Last, after every other file is written: `npm run env:check`. It must end with "OK"; it rewrites `ENVIRONMENT-MANIFEST.tsv` and the note in the latest build folder.

If a build arrives from outside with **no matching edits**, do not continue from the old sources. Bring the sources up to it first; `DECISIONS.md` D5 and D7 describe how that was done for 334–336.
