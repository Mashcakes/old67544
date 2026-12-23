# Memory · start here

This folder is the project's memory: what the game is meant to be, what the owner has asked for, what has been built, how the build works, and where things stand right now. It replaces the single `REFERENCE.md`, whose full text is preserved in `log/`.

**You do not need to read the log.** Read `HANDOFF.md`, then only what your task needs.

**[VERIFIED 2026-12-19] Build 22.** Stages 451–461: phone and cloud photo storage, cab seats, seated appearance, positional footsteps, water and vehicle audio. See `log/release-22.md`. Next check: 462.

**[VERIFIED 2026-12-19] Build 21.** Stages 443–450: live needs, urgency, compact display and room controls. Checked the pending vehicle inspection framing. See `log/release-21.md`. Next check: 451.

**[VERIFIED 2026-12-19] Build 20.** Stages 433–442: Mercy access, wheel clearance, panel flex, modular repairs, vehicle sound and ambience. See `log/release-20.md`. Next check: 443.

**[VERIFIED 2026-12-19] Build 19.** Stages 425–432: dispatch, relief patrols, station intake, spectator status and EMS handoffs. See `log/release-19.md`. Next check: 433.

**[VERIFIED 2026-12-19] Build 18.** Stages 420–424: social audiences, household messages and appointments, pickup recovery and title patrols. See `log/release-18.md`. Next check: 425.

**[VERIFIED 2026-12-19] Build 17.** Stages 414–419: resident posts, Loop and Blockline, live sports restarts and title-town traffic response. See `log/release-17.md`. Next check: 420.

**[VERIFIED 2026-12-19] Build 16.** Stages 408–413: continuous live sports, spectator seats, venue signs and staff. `PLAN.md` starts with 414. The missing 400–407 work is not included.

**[VERIFIED 2026-12-19] Build 14.** Stages 393–399: City Hall, city.state, service maps, reports and device charging. `HANDOFF.md` gives play paths and `PLAN.md` the exact battery regression to resume at 400.

**[VERIFIED 2026-12-19] Build 13.** Stages 387–392: map and saves, driver projection, growing produce, upstairs and garage fittings. See `HANDOFF.md` for checks and `PLAN.md` for the cutoff.

**[VERIFIED 2026-12-19] Build 12.** Stages 380–386: room fixtures, visitors, movement, dispatch, collisions and sports. Start with `HANDOFF.md`; `PLAN.md` has the unshipped map survey and next test at 387.

**[VERIFIED 2026-12-19] Build 11.** Cloud, file sharing and device setup: see `HANDOFF.md` → 375–379. The next free stage is 380; `PLAN.md` has the interrupted handoff test.

**[VERIFIED 2026-12-19] Build 10.** Debug, utility districts, sanitation and freight: see `HANDOFF.md` → 371–374. The next free stage is 375. Follow `PLAN.md` for the driver minimap baseline and outstanding geography work.

**[VERIFIED 2026-12-19] Build 9.** Health, sports, street fixtures and desktop power: `HANDOFF.md` → 367–370. Build & Buy work remains open under 371 and 372 in `PLAN.md`.

**[VERIFIED 2026-12-19] Build 8.** Maps, Books, storefronts and local errands are at the top of `HANDOFF.md`. Follow 366b in `PLAN.md` for the first remaining test. Prior entries below retain their original scope.

**[VERIFIED 2026-12-19] Build 7.** The current paths and regression evidence are at the top of `HANDOFF.md`. For the partial street test see 356b in `PLAN.md` and the 355–360 log entry. The indexing commands in the build 6 note still apply.

**[VERIFIED 2026-12-19] Build 6 navigation.** The top of `HANDOFF.md` pairs each new request area with its in-game route and test. The first 349–354 table in `log/stages-299-onward.md` separates checked behavior and untested scenarios. Prior handoff text follows the current one intact. Historical records retain their original dates; follow build number and pass order rather than sorting by date. For this checkout run `npm run memory` **and then** `python3 -B Memory/tools/requests.py`: the index command here generates four indexes, not the older 82-ask ledger. `PROMPTS.md` is the original wording, not a completion claim.

## What to read, by purpose

| You want to… | Read | Length |
| --- | --- | --- |
| Pick up the work right now | `HANDOFF.md` | 1 page |
| Know what to do next | `PLAN.md` | 1–2 pages |
| Understand what the game is meant to be | `VISION.md` | 2 pages |
| Not break a standing rule | `DEMANDS.md` | 2 pages |
| See exactly what the owner asked, in their words | `PROMPTS.md` | long, searchable |
| Check whether something the owner once asked for was done | `REQUESTS.md` | long table; read one request's section |
| Understand why something was done the way it was | `DECISIONS.md` | 2 pages |
| Find the latest build or an older one | `BUILDS.md` | 1 page |
| Recover a file or resync with the repo | `Repo Archive/README.md` (in the workspace root) | 1 page |
| Find your way around the folders, build, or re-verify the environment | `ENVIRONMENT.md` (commands are in the root `README.md`) | 2 pages |
| Write or read a numbered edit | `EDITS.md` | 1–2 pages |
| Look up one stage or one past pass | `log/INDEX.md` or `log/STAGES.md`, then jump to the line it gives | index only |
| See every recorded "next step" in one place | `log/NEXT-STEPS.md` | index only |
| Find which script made a change | `log/EDIT-FILES.md` | index only |

## How sure is each statement

Every file in this folder marks its claims with one of four labels. When a label sits in a heading it covers everything under that heading.

| Label | Meaning |
| --- | --- |
| **[VERIFIED date]** | Checked in this workspace on that date. The text says how. |
| **[RECORDED]** | Written down earlier by the project's own notes or the owner. Not rechecked here. |
| **[INFERRED]** | Worked out from code, file names or context. Reasonable, but nobody confirmed it. |
| **[UNKNOWN]** | Not recorded anywhere we can read. Ask the owner rather than guess. |

A statement with no label in `HANDOFF.md`, `BUILDS.md` or `ENVIRONMENT.md` is a mistake; fix it.

## What is in the folder

```
Memory/
  README.md         this page
  HANDOFF.md        current state and the next step. Rewritten every session, kept short
  PLAN.md           immediate work, the queue, ideas not yet promised
  VISION.md         what the game is for, distilled from the owner's requests
  DEMANDS.md        standing rules and working agreements
  PROMPTS.md        the owner's requests, word for word, newest first
  REQUESTS.md       generated: each older ask beside the log's estimate and a search of the build
  sources/          files the owner supplied, untouched (the older prompt history)
  DECISIONS.md      decisions and the reasoning behind them
  BUILDS.md         register of builds: latest, older, very old
  ENVIRONMENT.md    workspace map, build chain, dependencies, how to re-verify
  EDITS.md          how the numbered-edit system works
  log/
    INDEX.md  STAGES.md  NEXT-STEPS.md  EDIT-FILES.md     generated indexes
    workspace-2026-12-21.md                               session log for the workspace setup
    stages-299-onward.md … stages-001-053-…md             the long-term log, word for word
    snapshots/                                            REFERENCE.md exactly as it came from the repo
  tools/index.py    rebuilds the four generated indexes (npm run memory)
  tools/requests.py rebuilds REQUESTS.md; its ASKS list is edited by hand (also run by npm run memory)
  tools/unpack.mjs  recovers palmera.html from a standalone build (used when a build moves to Older Builds/)
  (edits/projectChecks.py checks the project download in the debug menu; it lives with the other check scripts)
  tools/env_check.py    checks the working environment is complete and matches the latest build (npm run env:check)
  tools/repo_check.py   checks Repo Archive/ and compares it with the working files (npm run repo:check)
```

## Keeping it useful: what to update, and when

At the **start** of a session: read `HANDOFF.md` and `DEMANDS.md`. Paste the owner's new request at the top of `PROMPTS.md` before doing anything else.

At the **end** of a session, in this order:

1. **Log.** Add one entry at the top of `log/stages-299-onward.md`, under the marker line, using the template below. Never rewrite older entries; add a dated correction instead.
2. **Indexes.** Run `npm run memory`. It also rebuilds `REQUESTS.md`, so estimates you just logged show up there.
3. **Handoff.** Rewrite `HANDOFF.md` so it is true now. Keep it to one page. Move anything that no longer fits into the log entry.
4. **Plan.** Tick off, add or reorder items in `PLAN.md`.
5. **Decisions.** If you chose between real alternatives, add an entry to `DECISIONS.md` with the reason.
6. **Builds.** If a new build was produced or received, update `BUILDS.md` and follow its "when a new build arrives" steps.
7. If a standing rule or the direction changed, update `DEMANDS.md` or `VISION.md` and quote the prompt that changed it.

When `log/stages-299-onward.md` grows past about ten passes, rename it to its real range (for example `stages-299-380.md`), start a new `stages-381-onward.md` with the same header block, and run `npm run memory`.

### Template for a log entry

Keep the shape the project has always used, so the indexes can read it. The stage table needs the `N · Title` form in the first column and a percentage in the second.

```markdown
### Current pass · <short title>

**<first>–<last> <built / deployed> · estimated NN% of these stages** (not whole-game completion). <What was run: assembly, build, checks, deployment. Standalone size in bytes.>

| Stage | Est. | Delivered and checked | Remaining |
| --- | ---: | --- | --- |
| 337 · <Title> | 80% | <what changed, and exactly what was tested> | <what is not yet tested or done> |

**Exact next step · <id>.** <One concrete, reproducible step.>
```

Then change the previous entry's heading from "Current pass" to "Previous pass".
