# Older builds

Nothing in this folder is deployed. One file is read by the build: the original HTML in `pre build 0.1a/`. The numbered folders run oldest to newest. The full register, with sizes and hashes, is `Memory/BUILDS.md`. The latest build is in `Latest Build (standalone)/`.

| Folder | What it is |
| --- | --- |
| `pre build 0.1a/` | `1797255460527_aml1ovxpi.html`, an old build, named by the owner. It is also the file every numbered edit is applied to, so **assembly reads it from here: do not rename, edit or move it.** Not in the repo |
| `1 - very old build (first attachment) and X1 experiment/` | `input/game.html` is a very old build of the game, attached on 2026-12-21. Everything else in the folder is an experiment made on top of it before the real sources were provided: `out-on-parole-x1.html`, its patch tooling (`tools/`), tests (`qa/`) and research notes (`input/research/`). None of it is in the current game. Its scripts expect the folder layout of that time and will not run where they are now |
| `2 - previous build (stages to 333)/` | `palmera.html` as it was in the repo's loose files: the game one release before the latest. It is exactly what `edits/assemble.py` produces from edits 1–333 |
| `3 - asstra beta a4-1 (stages to 336)/` | The latest build until build 2 on 2026-12-21: the standalone file exactly as it came from the repo, and the `palmera.html` it was packaged from |
| `4 - BetaFE 0.1A 2 (stages to 340)/` | Build 2: the standalone file as shipped, and its `palmera.html` |
| `5 - BetaFE 0.1A 3 (stages to 341)/` | Build 3: the standalone file as shipped, and its `palmera.html` |
| `6 - BetaFE 0.1A 4 (stages to 342)/` | Build 4: the standalone file as shipped, and its `palmera.html` |

When a newer build replaces the latest one, move the old latest here as `7 - …`. Steps are in `Memory/BUILDS.md`.
