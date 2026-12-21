# Out on Parole — Palmera City | working reference

**This reference now lives in the `Memory/` folder.** Start with `Memory/HANDOFF.md`. The full text that used to be in this file is preserved word for word in `Memory/log/`, with an index in `Memory/log/INDEX.md`.

Keep this file and `Memory/` with the source. The rules that opened the old reference still stand:

The hosted version and `out-on-parole.html` use the same `palmera.html` simulation. `edits/assemble.py` applies the numbered edits to the original HTML in order; run `python edits/assemble.py` and `npm run build` after editing them. (In this workspace use `npm run assemble`: the original HTML is kept in `Older Builds/pre build 0.1a/`.) Never renumber an existing address, person, wardrobe entry or vehicle model to insert another one. Existing manual slots, autosaves and imported saves are part of the game.

## What is in this folder

This folder is the working environment for the current build, **Version BetaFE 0.1A 5** (stages to 343).

| Part | Where |
| --- | --- |
| Loose files: numbered edits and their parts | `edits/` (1,327 files, all directly in the folder) |
| The assembled, unmerged HTML of the current build | `palmera.html` (5,409,078 bytes) |
| Assets that get merged into the standalone | `public/` |
| Build scripts | `scripts/assemble.py`, `scripts/portable.mjs`, `edits/assemble.py` |
| Hosted page and tool configuration | `src/`, `index.html`, `package.json`, `package-lock.json`, `vite.config.ts`, `tsconfig*.json`, `eslint.config.js`, `vercel.json` |
| Build output | `dist/` (written by `npm run build`; its `out-on-parole.html` is the standalone) |
| All of this as one download | in the game: debug menu, Project (made by `scripts/project-zip.mjs`) |
| All of this, browsable in the preview window | the page at `/workspace/` (made by `scripts/workspace-browser.mjs`) |
| The compiled standalone HTML of the same build | `Latest Build (standalone)/BetaFE 0.1A 5.html` (20,450,331 bytes) |
| The original HTML the edits are applied to | `Older Builds/pre build 0.1a/1797255460527_aml1ovxpi.html`. An old build; it stays there, not in this folder |
| Every file above with its size and SHA-256 | `ENVIRONMENT-MANIFEST.tsv` |

`npm run env:check` confirms nothing is missing and that `palmera.html` and the standalone are the same build. `npm install` creates `node_modules/`, which is not stored.

| For | Read |
| --- | --- |
| Current state and the exact next step | `Memory/HANDOFF.md` |
| What to do next | `Memory/PLAN.md` |
| Standing rules | `Memory/DEMANDS.md` |
| The owner's requests, word for word | `Memory/PROMPTS.md` |
| Where every build is | `Memory/BUILDS.md` |
| An untouched copy of the repo | `Repo Archive/README.md` |
| One past pass or stage | `Memory/log/INDEX.md`, `Memory/log/STAGES.md` |
| Everything else | `Memory/README.md` |
