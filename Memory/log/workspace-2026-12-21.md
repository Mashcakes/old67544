# Log · workspace sessions, 2026-12-21

How the current workspace came to be. Fifteen workspace requests on one day, newest first. Game work from the same day (builds 2 to 5) is in `stages-299-onward.md`. The owner's exact words for each are in `PROMPTS.md` under "Workspace requests". Reasons are in `DECISIONS.md`. Labels are explained in `Memory/README.md`.

Nothing in these sessions changed the game's behaviour. The game in the workspace is the latest build.

---

### 15 · Structure fix finished without the reference; written up one request later

- **Asked.** Finish the file-structure fix without using the reference; make the environment, the output and the standalone accessible in the visible workspace and code space; keep the structure; report limits.
- **Found.** **[VERIFIED 2026-12-21]** The structure was already right and complete on disk. The platform's own file reader opened a file in each location. After a file is saved the platform runs only the build; nothing inside the workspace gathers files for its code view, so that view is fed some other way that cannot be inspected from a session.
- **Done.** `dist/` taken out of `.gitignore` (only `dist/workspace/` stays ignored), in case the code view follows that file. A small `.ignore` keeps search tools out of `dist/`. `README.md` and the note beside the standalone say where to get files a view does not show.
- **Not confirmed.** Whether any of it changed what the owner sees. **[UNKNOWN]**
- **What followed.** The owner's next request asked for a project download inside the game instead: stage 343, in `stages-299-onward.md`.

### 14 · Workspace made browsable from the preview window

- **Asked.** Clarification: the full workspace should be accessible in the preview window and code space; the loose-file environment, compiled output and current standalone visible there; structure unchanged; verify what is actually accessible; report platform limits.
- **Tested first.** **[VERIFIED 2026-12-21]** The live preview is the Vite dev server behind the platform's proxy. It had no file listing. Root files answered at their own paths, but HTML came back with a script added and scripts came back rewritten; a path that does not exist returned the game page; names starting with a dot returned 404; `/out-on-parole.html` returned the page shell, so the in-game download did not give the game there.
- **Done.** Added `scripts/workspace-browser.mjs`, one line in `vite.config.ts` and one step at the end of the `build` script. `/workspace/` now lists the standalone, the working environment, the output, `Memory/` and the original HTML, with open and download links, a filter, and a line saying whether the output matches the standalone. `/out-on-parole.html` now returns the real standalone in the live preview.
- **[VERIFIED 2026-12-21]** Live preview: 2,832 links fetched through the proxy, all identical to the files on disk. Built site, served from `dist/`: 1,429 links, all identical. The standalone opened from the page and read `Version BetaFE 0.1A 4`. Page checked at 1280 and 390 wide: no sideways scroll, no errors. No workspace file was moved, renamed or changed apart from the two one-line edits; `palmera.html` and the standalone are byte-identical to before.
- **Not published.** Five superseded builds and `Repo Archive/` (168 MB): named on the published page, served only by the live preview.
- **Limits.** **[UNKNOWN]** what the platform's code view shows; it cannot be seen or changed from a session. Dot-files cannot be served through the preview.
- **[VERIFIED 2026-12-21] Deployed site.** The same check was then run against the deployed site: 1,429 links, 1,428 identical to the workspace files. The one difference is `vercel.json`, which the deploy step rewrites (it adds the project name). The site is built on the host from uploaded sources, and two things are not uploaded: `Repo Archive/` (listed in `.vercelignore`) and `.gitignore`, so the deployed page does not print that file.

- **Asked.** Correction: the old build was not meant to go to the root; restore it to its older-build place. Have the current standalone in a Reference, Build or Latest Build folder. Keep the structure and other files unchanged; verify the standalone is current; report limits. (Request 12, cut off before a reply, asked for the same things to be visible, with the output folder.)
- **Done.** Removed `1797255460527_aml1ovxpi.html` from the root. The copy in `Older Builds/pre build 0.1a/` was never moved or changed. `scripts/assemble.py` is back to its earlier text, byte for byte in size (1,167 bytes): it lends the file for a run and removes it. `npm run env:check` now fails if a copy is in the root, and the manifest also lists `dist/`.
- **Not moved, renamed or reorganised.** Nothing else. No folder was added.
- **[VERIFIED 2026-12-21]** `Latest Build (standalone)/BetaFE 0.1A 4.html` is the current build: packaging today's `palmera.html` gives it byte for byte, unpacking it gives `palmera.html`, both read `Version BetaFE 0.1A 4`, and the original HTML plus 329 edits reassemble `palmera.html`. `dist/` holds 23 files; its `out-on-parole.html` is the same file.
- **Missing files.** None on disk.
- **Limits.** **[UNKNOWN]** what the owner's visible workspace shows. This is the third request saying files are not visible that are present on disk. Nothing inside a session shows the owner's file view. Candidates, none confirmed: large files hidden (the standalone is 19.5 MB, `palmera.html` 5.2 MB), folders in `.gitignore` hidden (`dist/`), long folders cut short (`edits/`, 1,327 entries). See question 10 in `HANDOFF.md`.

### 11 · Working environment checked complete; original HTML copied to the root; correspondence tool

*The root copy made here was removed again in session 13, at the owner's correction.*

- **Asked.** The owner reported that the workspace still lacked the complete build environment for the current build (loose files and unmerged HTML) and its standalone. Put the working environment with its root files beside the main reference, the standalone in the latest build folder, check they correspond, and report missing files and limits.
- **Found.** **[VERIFIED 2026-12-21]** Everything named was already in place: `edits/` (1,327 files), `public/`, `scripts/`, `src/`, the config files and `palmera.html` (stage 342) in the root beside `REFERENCE.md`, and `BetaFE 0.1A 4.html` in `Latest Build (standalone)/`. One file the build needs was outside the root: the original HTML, in `Older Builds/pre build 0.1a/` since request 7. The repo has had no new commit.
- **Done.** Copied the original HTML into the root (the other copy stays). `scripts/assemble.py` now checks the two agree instead of lending and removing. Added `npm run env:check`, `ENVIRONMENT-MANIFEST.tsv` (1,376 working files and the standalone, with sizes and hashes), a note beside the standalone, and a "What is in this folder" table in `REFERENCE.md`.
- **[VERIFIED 2026-12-21]** Correspondence: packaging `palmera.html` gives the standalone byte for byte; unpacking the standalone gives `palmera.html` byte for byte; both carry `Version BetaFE 0.1A 4`; the original HTML plus 329 numbered edits reassemble `palmera.html`. A copy of the root alone, without `palmera.html`, `node_modules/` or `dist/`, rebuilt both with `npm ci` and `npm run release`. The standalone opened from disk with the network off: right label, no requests, no errors.
- **Missing files.** None.
- **Limits.** The owner's view of the workspace cannot be seen from here, so why it looked incomplete is **[UNKNOWN]**. Two things could hide files in a file browser: size (`palmera.html` 5.2 MB, the standalone 19.5 MB) and a folder with 1,327 entries. The game was not rebuilt differently, renumbered or replayed; the regression scripts were not rerun, since no game byte changed.

### 10 · Older prompt history taken into the Memory

- **Asked.** Use an attached file of older prompts to build out and fill gaps in the Memory, vision and planning; compare it with the references and the implementation; keep historical requests apart from verified work; retain unresolved items.
- **Done.** Kept the file untouched in `Memory/sources/`. Quoted its twenty requests in `PROMPTS.md`. Added `REQUESTS.md`, generated by `Memory/tools/requests.py`: 82 asks, each beside the log's estimate and a search of the build. Widened `VISION.md` with the owner's own words, added 21 standing rules to `DEMANDS.md`, and a backlog to `PLAN.md` section 7.
- **[VERIFIED 2026-12-21]** Every quotation was checked against the source file by script. All 29 feature names searched for are present in the build. The file covers stages 204–336; it does not cover 85–203.
- **[INFERRED]** Which stages answered which request.
- **Not done.** No game change, no new build, no play-testing of the old asks. The game deployed is still build 3.

### 9 · Updated repo recloned; working `edits/` checked; nothing to restore

- **Asked.** Reclone the updated repo and check the working `edits/` folder for missing scripts and truncated files, restore as appropriate, report conflicts and anything that cannot be recovered, keep the archive separate.
- **Found in the repo.** **[VERIFIED 2026-12-21]** One new commit, `111860e` "Organization": 832 `.js`, `.css` and `.glsl` parts moved from `edits/` to `edits/JS_CSS/`. Pure renames; no content changed, nothing added or removed.
- **Found in the working folder.** **[VERIFIED 2026-12-21]** All 1,310 repo files under `edits/` are present and byte-identical. None missing, none truncated. Every Python script parses, every JSON file loads, every image decodes, no empty files, and every part a numbered script asks for is there. The one extra file is `334-336-recovered.py`.
- **Done.** Replaced the reference clone with a fresh clone at `111860e`, after confirming the earlier commit can be read back from its history. New manifest; the old one kept as `MANIFEST @ 9409781.tsv`. `npm run repo:check` now understands the repo's layout and also reports truncation and damaged files.
- **Restored.** Nothing; nothing needed it. No working file was changed.
- **Conflicts.** (1) The repo's new layout does not assemble with the repo's own `edits/assemble.py`, which still reads `edits/`. A two-line fallback in `part()` was tested and works with either layout; it was not applied. (2) The repo's `palmera.html` and `REFERENCE.md` are still at stage 333.
- **Cannot be recovered from the repo.** The three original scripts for 334–336; `.tmp/bench243.py`; notes for 334–336, 76–84 and 1–21.
- **[VERIFIED 2026-12-21]** `npm run release` still left `palmera.html` unchanged and produced a standalone file identical to the latest build.

### 8 · Repo archive remade as a separate git clone; nothing needed restoring

- **Asked.** Correction: the owner had not meant for the working `edits/` folder or environment to move. They wanted a separate clone of the repo in the repo archive as its own reference copy. Restore anything that was moved.
- **Checked first.** **[VERIFIED 2026-12-21]** Nothing had been moved. `edits/`, `palmera.html`, `scripts/`, `public/`, `src/` and the config files were all still in the root, and the working `edits/` folder matched the repo file for file, plus `334-336-recovered.py`.
- **Done.** Replaced the plain file copy in `Repo Archive/old67544 @ 9409781/` with a real `git clone` of the repo, history included. `npm run repo:check` now also reports the clone's commit and whether it has local changes.
- **[VERIFIED 2026-12-21]** The clone is on commit `9409781` with no local changes and matches the manifest. `npm run release` still left `palmera.html` unchanged and produced a standalone file identical to the latest build.
- **Left as it was.** `1797255460527_aml1ovxpi.html` stays in `Older Builds/pre build 0.1a/`, where request 7 asked for it. Assembly reaches it through `scripts/assemble.py`. To put it back in the root instead: move the file there and set the `assemble` script in `package.json` back to `python3 edits/assemble.py`.

### 7 · Repo archive added; original HTML moved to `pre build 0.1a`

- **Asked.** Make sure every file from the repo is in the workspace and visible, for resync and recovery. Move `1797255460527_aml1ovxpi.html`, an old build, into its own folder in older builds named `pre build 0.1a`. Preserve the working environment and the latest build.
- **Done.** Added `Repo Archive/old67544 @ 9409781/`: all 1,346 repo files, with `MANIFEST.tsv`, a README on recovery and resync, and `npm run repo:check`. Moved the original HTML to `Older Builds/pre build 0.1a/`. Added `scripts/assemble.py` so assembly still finds it; `npm run assemble` now runs that. Added `.vercelignore` for the archive.
- **[VERIFIED 2026-12-21]** The archive matches a fresh clone byte for byte. 1,343 repo files are also identical in the working environment; `REFERENCE.md`, `palmera.html` and `index.html` differ on purpose. After the move, `npm run release` left `palmera.html` unchanged and produced a standalone file identical to the latest build. The repo's own scripts are unmodified.
- **Found.** Every file in the repo's five commits is present in the newest commit.
- **Not in the archive** because the repo does not have them: the original HTML, the recovered 334–336 script, the package and config files, `Memory/`.

### 6 · Workspace organised; `REFERENCE.md` became `Memory/`

- **Asked.** Make it obvious where the latest build, older builds and the working environment are. Turn the reference into a Memory folder with fuller documentation and a long-term log that need not be read in full. Preserve the work; separate verified from uncertain.
- **Done.** `archive/` became `Older Builds/` with numbered, described folders. `REFERENCE.md` was split word for word into six log files; purpose-built pages and four generated indexes were added; `REFERENCE.md` now points here. `npm run memory` rebuilds the indexes. The root `README.md` gained a map.
- **[VERIFIED 2026-12-21]** The split loses nothing: the original text rebuilt from the pieces matched exactly. After the reorganisation `npm run release` still gave an unchanged `palmera.html` and a standalone file identical to the latest build.
- **Not done.** No game changes. No regression scripts run.

### 5 · Build scripts and configuration fitted to the repo

- **Asked.** Make the build script and configuration fit the repo's source; produce the standalone latest HTML; require tools only if needed; document dependencies. The owner supplied the original HTML.
- **Done.** Saved the original HTML under the name assembly reads. Added `assemble`, `standalone` and `release` scripts; left `build` as it was. Pinned `fflate` 0.8.2 and `esbuild` 0.28.2. Removed three unused packages. Replaced the template `README.md` with build documentation.
- **[VERIFIED 2026-12-21]** Assembly from the original HTML reproduced `palmera.html` byte for byte, including the recovered 334–336 script. Edits 1–333 alone reproduced the earlier `palmera.html`. A clean copy rebuilt everything with `npm ci` and `npm run release`. The hosted page started a new game with no page errors.
- **Found.** With `fflate` 0.8.3 the result differs by 7 bytes and a licence year.

### 4 · Stages 334–336 recovered

- **Asked.** Recover the edits missing from the latest build's sources, which the owner had forgotten to save along with the reference notes; report what cannot be identified reliably.
- **Done.** Compared the stage-333 `palmera.html` with the latest build: 57 changed places in eight slots. Wrote them as `edits/334-336-recovered.py`. Added a pass to the reference describing what the code does.
- **[VERIFIED 2026-12-21]** Replaying the script over the stage-333 text gives the latest `palmera.html` exactly. Stage 333 itself was not missing.
- **[INFERRED]** What each stage does, from identifier names carrying 334, 335 or 336.
- **[UNKNOWN]** Stage titles, estimates, tests, next step, and the three stages as separate scripts.

### 3 · Loose files adopted as the build environment

- **Asked.** Clarification: the loose files are still the build environment; the final build is the standalone HTML; use the reference to know what is going on; only update and reorganise.
- **Done.** Laid the repo's loose files out in the workspace root, unmodified. Brought `palmera.html` up to the latest build by exactly reversing `scripts/portable.mjs`. Went back to the repo's own `src/App.tsx`. Added the packaging step to `npm run build`.
- **[VERIFIED 2026-12-21]** Packaging the regenerated `palmera.html` reproduced the latest standalone byte for byte.
- **Found.** The repo's loose `palmera.html` stopped at stage 333; the standalone contained 334–336. The repo has no `package.json` or Vite config. The original HTML was not in the repo.

### 2 · Workspace pointed at the repo's latest build

- **Asked.** Update the workspace from `Mashcakes/old67544`; focus only on the game window; use the latest build.
- **Done.** Replaced the site with the latest standalone build shown full-window. Archived the earlier experiment.
- **Superseded** the same day by session 3, which adopted the repo's own way of hosting the game.

### 1 · "X1" expansion on the first attachment

- **Asked.** Expand an attached single-file HTML according to an attached brief, and report limits.
- **Done.** Added a wider character creator, five residents, trust dialogue, rostered shifts and parole appointment windows to that file, with a report page.
- **[VERIFIED 2026-12-21]** A handful of start-up checks passed. The larger test suite was written but did not finish.
- **Superseded.** The owner later said that attachment was a very old build. All of this is kept in `Older Builds/1 - very old build (first attachment) and X1 experiment/` and none of it is in the current game.
