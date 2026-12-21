# Memory · start here

This folder is the project's memory: what the game is meant to be, what the owner has asked for, what has been built, how the build works, and where things stand right now. It replaces the single `REFERENCE.md`, whose full text is preserved in `log/`.

**You do not need to read the log.** Read `HANDOFF.md`, then only what your task needs.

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
