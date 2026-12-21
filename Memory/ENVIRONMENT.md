# Environment · map, build chain, and how to re-verify it

Commands and install steps are in the root `README.md`. This page is the map, the reasons, and the proof.

## Map of the workspace

**[VERIFIED 2026-12-21]** by listing the folders and reading the scripts that use them.

```
Latest Build (standalone)/     LATEST BUILD. One playable file and a note with its size and hash. The build never reads it
Older Builds/                  OLDER BUILDS, each with a note. Includes pre build 0.1a/, the original HTML that assembly reads
Repo Archive/                  a separate git clone of the repo at commit 111860e, for reference. Never edit, never work in it
Memory/                        documentation, handoff and the long-term log
README.md                      this map in short, plus install and build commands
REFERENCE.md                   pointer to Memory/ (kept because the notes always said to keep it with the source)

── everything below is the CURRENT WORKING ENVIRONMENT ──
edits/                         329 numbered edit scripts, the parts they pull in, and check scripts (1,327 files)
palmera.html                   OUTPUT of assembly: the game in hosted form
scripts/portable.mjs           packs palmera.html + public/ into one file
scripts/assemble.py            runs edits/assemble.py with the original HTML from Older Builds/pre build 0.1a/
scripts/project-zip.mjs        packs the project into the zips the debug menu downloads (in npm run build)
scripts/host-dotfiles.json     generated: copies of .gitignore and vercel.json, which the host does not upload intact
scripts/workspace-browser.mjs  the /workspace/ page: lists and serves the workspace in the preview window (last step of npm run build)
ENVIRONMENT-MANIFEST.tsv       every working-environment file with size and SHA-256 (npm run env:check)
public/                        images, audio, fonts (embedded by portable.mjs; served by the hosted page)
src/  index.html               the hosted page: mounts palmera.html, game window only
package.json  package-lock.json  vite.config.ts  tsconfig*.json  eslint.config.js  vercel.json
dist/                          OUTPUT of the build. Safe to delete. Not stored
node_modules/                  installed packages. Safe to delete
art/  before.png  before2.png  from the repo; the build does not read them
```

- **[VERIFIED 2026-12-21]** `art/`, `before.png` and `before2.png` are not referenced by any script in `edits/`, `scripts/` or `src/`.
- **[UNKNOWN]** What they are for. Four 1536 × 1024 images and two 1440 × 900 screenshots.

## Build chain

**[VERIFIED 2026-12-21]** by running each step and comparing outputs byte for byte.

| Step | Command | Reads | Writes | Needs |
| --- | --- | --- | --- | --- |
| Assemble | `npm run assemble` | the original HTML in `Older Builds/pre build 0.1a/`, `edits/`, `node_modules/fflate`, `node_modules/.bin/esbuild` | `palmera.html` | Python 3 (no packages), Node packages installed |
| Package | `npm run standalone` | `palmera.html`, `public/` | `dist/out-on-parole.html` | Node only |
| Hosted page | `npm run build` | `src/`, `index.html`, `palmera.html`, `public/` | `dist/` including the standalone file | Vite, React, TypeScript, Tailwind |
| Everything | `npm run release` | | | all of the above |
| Next build number | `npm run bump` | `edits/version337.json` | the same file, build number plus one | Node only |
| Indexes | `npm run memory` | `Memory/log/`, `edits/` | the four generated files in `Memory/log/` | Python 3 |
| Repo check | `npm run repo:check` | `Repo Archive/`, the working files | nothing; prints a report: archive intact, working files against the repo, and damage checks on `edits/` | Python 3; Pillow if installed, for the image check |

How assembly works is in `EDITS.md`.

## Versions this was verified with

**[VERIFIED 2026-12-21]**

| Tool | Version | Pinned? |
| --- | --- | --- |
| Node.js | 24.19.0 | no. Vite 7 asks for 20.19 or newer |
| Python | 3.12.3 | no |
| fflate | 0.8.2 | **exact**. Its bundle and licence text are copied into the game |
| esbuild | 0.28.2 | **exact**. It produces that bundle |
| Vite | 7.3.6 | range |
| TypeScript | 5.9.3 | range |
| React / React DOM | 19.3.0 | range |
| Tailwind CSS | 4.2.1 | range |

## Re-verify the environment in five minutes

Do this after cloning, after upgrading anything, and before trusting a build. Expected values are **[VERIFIED 2026-12-21]**.

```bash
npm ci
npm run release
sha256sum palmera.html dist/out-on-parole.html "Latest Build (standalone)/BetaFE 0.1A 5.html"
```

| File | Expected SHA-256 begins | Bytes |
| --- | --- | ---: |
| `palmera.html` | `8230adb3395dbabe` | 5,409,078 |
| `dist/out-on-parole.html` | `b3c1ecd854ded211` | 20,450,331 |
| `Latest Build (standalone)/BetaFE 0.1A 5.html` | `b3c1ecd854ded211` | 20,450,331 |

If `palmera.html` differs: check the `fflate` and `esbuild` versions first, then whether an edit script changed. If only the standalone differs: something in `public/` or `scripts/portable.mjs` changed.

These expected values describe build 5, at stage 343. After the next stage they will change; update this table and `BUILDS.md` in the same session.

## Regression checks

- **[VERIFIED 2026-12-21, by reading]** `edits/check.py` drives Chromium through Python Playwright and uses Pillow. It serves `dist/` at a made-up address, so run `npm run build` first. The 52 `edits/*Checks.py` scripts import it.
- **[RECORDED]** The release routine was: assemble, `npm run build`, then `python -u edits/filmChecks.py --release`.
- **Not run in this workspace.** Install with `pip install playwright pillow` and `python3 -m playwright install chromium`.

## Hosting

- **[VERIFIED 2026-12-21]** The deployed site is `dist/`: the hosted page at the root and the standalone file beside it as `out-on-parole.html`, which the in-game "Download game" button fetches.
- **[VERIFIED 2026-12-21]** `index.html` contains scripts added by the hosting platform. Edit single lines in it; never rewrite the file.
- **[VERIFIED 2026-12-21]** The project's address still carries the name of the first experiment ("x1"). It is only a name.
- **[UNKNOWN]** Whether the hosting build has Python. That is why `npm run build` does not assemble (see `DECISIONS.md` D10).

## What the repo does not contain

**[VERIFIED 2026-12-21]** against `Mashcakes/old67544` at commit `111860e`. These exist only in this workspace until someone commits them:

`package.json`, `package-lock.json`, `vite.config.ts`, the `tsconfig` files, `eslint.config.js`, `vercel.json`, `.vercelignore`, `scripts/assemble.py`, `README.md`, the whole `Memory/` folder, `Older Builds/` (including the original HTML in `pre build 0.1a/`), `Repo Archive/` itself, and `edits/334-336-recovered.py`.

## The repo archive

- **[VERIFIED 2026-12-21]** `Repo Archive/old67544 @ 111860e/` is a separate git clone of the repo, with its history, on that commit and with no local changes: 1,346 files. The earlier commit `9409781` is in its history. The working `edits/` folder in the root is a different folder and was never moved.
- **[VERIFIED 2026-12-21]** Layout difference: the repo keeps `.js`, `.css` and `.glsl` parts in `edits/JS_CSS/`; the working folder keeps them directly in `edits/`, which is where `edits/assemble.py` looks. Contents are identical. See `Repo Archive/README.md`, "Conflicts".
- **[VERIFIED 2026-12-21]** 1,343 of them are identical in the working environment (832 of those under `edits/` rather than `edits/JS_CSS/`). None is missing or truncated. The three that differ on purpose are `REFERENCE.md`, `palmera.html` and `index.html`. `Repo Archive/README.md` says where each original is and how to recover or resync.
- **[VERIFIED 2026-12-21]** `.vercelignore` keeps the archive out of the site upload. It is not needed to build.

## Gotchas

- **Assembly executes every edit script as Python.** One of them (`260-palmzip.py`) runs `esbuild`. Only run assembly on edit scripts you trust.
- **Assembly overwrites `palmera.html` without asking.** If the file was changed any other way, that change is lost. This is why hand edits are banned.
- **`python` or `python3`.** The notes say `python`; the npm script says `python3`. Use whichever your system has.
- **Use `npm run assemble`, not `edits/assemble.py` directly.** The repo's script looks for the original HTML in the root; it lives in `Older Builds/pre build 0.1a/`, and the owner does not want it in the root. The wrapper lends it for the run. If a run is killed part-way, a stray copy may be left in the root: delete it (`npm run env:check` reports one).
- **The live preview rewrites what it serves.** Vite adds a script to every `.html` it serves and rewrites `.js`, `.mjs` and `.tsx`, so `/palmera.html` in the live preview is not the stored file, and a path that does not exist returns the game page with status 200. Exact bytes come from `/workspace/files/<path>`. Names that start with a dot are refused by the platform's preview proxy.
- **The deployed site is built on the host from uploaded sources**, not from the local `dist/`. `Repo Archive/` and `.gitignore` are not uploaded, and `vercel.json` is rewritten on the way.
- **`dist/workspace/` is a copy, about 77 MB.** It is rebuilt by every `npm run build`. Never edit it; never count it as a second environment.
- **Order before shipping: documents, then `npm run env:check`, then `npm run build`.** The project zip contains the manifest and the Memory notes, so anything written after the build is missing from the download.
- **A check must not write into `edits/`** if it compares the project zip with the workspace: its own screenshot becomes the difference. `projectChecks.py` writes its pictures to `/tmp`.
- **Do not run two check scripts at once.** Three browsers together made every page load time out.
- **The offline packer refuses any `fetch('/…')` written with a quoted path.** The project download builds its paths in a variable and never fetches when `standalone206` is true.
- **`npm run env:check` after any build or move.** It fails if a working file is missing, if the original HTML is not in `pre build 0.1a/`, or if `palmera.html` and the standalone in the latest build folder are not the same build.
- **The check scripts write screenshots into `edits/`**, over files of the same name that came from the repo (for example `curCall.png`). After running them, run `npm run repo:check` and copy any changed `.png` back from `Repo Archive/`. Delete `edits/__pycache__/`.
- **A person's saved body values are only the keys a new person starts with.** A new value in `bio` is lost on reload unless it is also added to the default in slot 978 (stage 341 does this). Values are saved as numbers from 0 to 120, so store durations, not timestamps.
- **A statement followed by `;` in the original cannot be swapped for a `{block}`** when an `else` follows on the next line; use an expression.
- **The player's car is only looked up among ordinary cars.** `car()` searches `G.cars`; pursuit units live in `police`. Anything that seats the player in a unit must move it into `G.cars` first (stage 342 does this in `sitIn`).
- **A car's saved flags are two fixed lists**, a reader in slot 1071 and a compact writer in slot 1095. A new flag is lost on reload unless it is added to both.
- **A check's helper names can collide with the game's own.** A helper called `take` silently called the game's inventory function. Give helpers a stage suffix.
- **A traffic stop sets the game's clock running** (`rate=1`). A check that stops between steps must set `rate=0` again or the world moves on between its steps.
- **Run everything from the root.** The scripts use relative paths.
- **`dist/` is rebuilt from scratch by Vite.** Do not keep anything there.
