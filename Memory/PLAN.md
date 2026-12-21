# Plan

What to do next, in order. Update it at the end of every session. The full list of every next step ever written down is generated in `log/NEXT-STEPS.md`; this page is the short, current view.

## 1. The current request: police, vehicles, theft, furnishings

**[RECORDED]** The request is quoted in `PROMPTS.md`. It is worked as stages 337 onward. Estimates are per stage; about **22% of the whole request** is done. Detail for each row is in the top entry of `log/stages-299-onward.md`.

| Stage | What | Est. | Sure? |
| --- | --- | ---: | --- |
| 337 | Version label on the title screen | 100% | **[VERIFIED 2026-12-21]** |
| 338 | Leaving a traffic stop: drive off, step out, refuse to pull over | 85% | **[VERIFIED 2026-12-21]** by `pursuitChecks.py`; NPC drivers and touch not done |
| 339 | Foot pursuit: officers sprint and tackle | 60% | **[VERIFIED 2026-12-21]** for the player; NPC suspects not done |
| 340 | Coaches no longer held by bicycles, boards, scooters | 65% | **[VERIFIED 2026-12-21]** for unattended rides; ridden ones written, not run |
| 341 | Alcohol, impairment, sobriety checks and DUI | 70% | **[VERIFIED 2026-12-21]** for the player, by `pursuitChecks.py`; NPCs, on-premises service and impound not done |
| 342 | Every vehicle can be entered and taken, service vehicles included | 70% | **[VERIFIED 2026-12-21]** for parked and pursuit patrol cars, patrol cars at someone else's stop, ambulances and an officer's car; `response`, `booking` and `pilot` vehicles and a crewed ambulance are still refused; no fire engine or tow truck exists |
| 344 | Wanted level, warrants, investigations, dispatch | 0% | |
| 345 | More crimes, drugs, illegal activity, dangers | 0% | |
| 346 | Vehicle damage, parts, modifications, mass; soft-body if feasible | 0% | **[UNKNOWN]** whether soft-body can run acceptably; measure first |
| 347 | Locks, alarms, anti-theft, break-ins, for player and NPCs | 0% | |
| 348 | More varied furniture and appliances | 0% | |

**Next, in order:** 342c (the exact step is in `HANDOFF.md`), the rest of 342, then 344 starting with NPC drivers who flee. Stage 343 is the project download in the debug menu (85%); it is not part of this request. The stages below it were numbered 343–347 before 2026-12-21 and are now 344–348. After each stage finish what its "Remaining" column lists before starting the next, unless the owner redirects.

**Carried over from before this request**, still open: write down what was tested for 334–336; then 333b.

## 2. Queue the project already wrote down

**[RECORDED]** Each recent pass ends with a next step and usually says which older ones stay queued. Newest first:

| Id | Where it is written | One-line gist |
| --- | --- | --- |
| 333b | `log/stages-299-onward.md`, pass 328–333 | Two residents in the Willow shared bathroom; latches, water, reload |
| 327b | pass 320–327 | Meetups invitation end to end on a phone; linked alarm; then the 321 ramp-end sweep and 323 interruption cases |
| 319b | pass 312–319 | Outpatient prescription pickup for a non-household resident; then 315b archive handoff |
| 311b | pass 306–311 | Map search for `165 Liberty Ave`; then 306/307 household and power cases |
| 305b | pass 299–305 | Messages inbox layout and the `afterReply()` → `sentText()` fault; then Loop feed |
| 292b / 272b | pass 291–298 | Alarm plus shift reminder through sleep, snooze and reload |
| 284b, 279b, 269b, 259b | earlier passes | Taxi pickup seed, blocked bus departure, notebook hotspot/workbench, habitat check |

Read the exact wording in `log/NEXT-STEPS.md` before starting one. **[UNKNOWN]** whether any of these were finished without being written down.

## 3. Known faults written in the log but not closed

**[RECORDED]**, from the "Remaining" columns. Not rechecked.

- 305 · Messages: old `.thread-row` avatar rule hides previews; `afterReply()` calls a removed helper.
- 304 / 218 · `lensChecks.py` fails a pause-menu debug-label assertion that stage 157 made obsolete.
- 311 · Maps: a City search for 165 did not return the private home.
- 147 / 139 · Frame pacing and stutter: explicitly "not resolved"; software-WebGL timings only.
- 75 · `leagueChecks.timeline()` failed on football positions at play boundaries. **[UNKNOWN]** whether a later pass fixed it.

## 4. Larger work the log lists as not started

**[RECORDED]** as 0% in their passes, and not seen completed later: 115 public garages, 116 furnishings and shopping, 117 building circulation, 118 production careers, 137 commuters (**[INFERRED]** partly covered later by the local riders of 253–254), 138 transit work, 176 pharmacy, alcohol and outreach, 187 daily needs, 188 resident life, 205 city and ecology. **[VERIFIED 2026-12-21]** No edit script carries any of these numbers, which fits. Still check `log/STAGES.md` for a later row with the same number before assuming one is open; the work may have been done under another number.

## 5. Housekeeping for the environment

| Task | Sure? |
| --- | --- |
| Commit `package.json`, `package-lock.json`, the Vite and TypeScript config, `scripts/assemble.py`, `README.md`, `Memory/`, `edits/334-336-recovered.py` and `Older Builds/pre build 0.1a/` to the repo, so the repo builds on its own. Until then those files exist only in this workspace | **[VERIFIED 2026-12-21]** the repo lacks them |
| Decide the `edits/` layout: the repo moved parts to `edits/JS_CSS/` but its `assemble.py` still reads `edits/`. Either move the repo's parts back, or adopt `JS_CSS/` everywhere with the tested two-line change to `part()` | **[VERIFIED 2026-12-21]** the conflict and the fix; **[UNKNOWN]** which the owner wants |
| Decide whether the hosted page is still wanted now that the standalone file is the product. If not, `npm run standalone` is the whole build | **[UNKNOWN]** owner's call |
| When the next build is made, follow "when a new build arrives" in `BUILDS.md` | |

## 6. Ideas, not promised

Nothing here is agreed. Add ideas with a date and who raised them; move them up only when the owner asks.

- 2026-12-21, assistant: a progress bar for the project download, and a third zip that adds the superseded builds for anyone who wants the history (343).
- 2026-12-21, assistant: the officer left on foot when his car is taken flags down the next unit and rides with it (342).
- 2026-12-21, assistant: siren and lights the player can switch on in a taken patrol car, with traffic giving way and patrols noticing sooner (342).
- 2026-12-21, assistant: a taken ambulance or patrol car that is abandoned gets recovered by its service after a while, like the existing tow jobs (342, 347).
- 2026-12-21, assistant: after a DUI arrest the car could be towed to the existing impound instead of staying at the kerb (341).
- 2026-12-21, assistant: a friend or a Vylo ride home offered when the reading is over 0.05, as the realistic alternative to driving (341).
- 2026-12-21, assistant: drinks served at the club, the casino lounge and house parties, with residents who drink and a few who drive afterwards (341, 344).
- 2026-12-21, assistant: a cyclist ahead of a coach could give way after a few seconds instead of leading it for a block (left over from 340).
- 2026-12-21, assistant: NPC drivers who sometimes run from a stop would give the patrols something to chase without the player (fits 344).
- 2026-12-21, assistant: the stop officer could ask a driver who stepped out once to stay put, and treat a second exit as flight sooner (338).
- Older "later ideas" are in `log/stages-054-138.md` under "Prior focus · 57".

## 7. Unresolved items kept from the older prompt history

**[RECORDED]** asks and estimates; **[INFERRED]** grouping. Source: the twenty older requests in `PROMPTS.md`, set against the log in `REQUESTS.md`. Nothing here is scheduled. Each row is a candidate for one focused stage, to be taken when the owner asks or when it sits next to work already under way. The current request (section 1) keeps priority.

**Already next to the current request.** Take these with the stage named.

| Ask (older request) | Where it stands | Take it with |
| --- | --- | --- |
| Police systems, traffic stops, road blocks (14) | 296 Patrol 75%; 321 Police sight 80%; stops, tackles and sobriety added in 338–341 | 344 |
| Work out who is responsible for crimes and accidents, for player and NPCs; who calls police, lawyers, emergency services (3) | 219 at 55%: "duplicate calls, bystander reports and disputed impacts" still open | 344, 345 |
| Damage and destruction of things in the world (13) | 290 at 70%: opposite impacts, saved side damage; "structural collapse is not modeled" | 346 |
| Wheels and tyres (14, 15) | 295 at 80%: uneven wear in rain, rotations | 346 |
| Vehicle interiors: misplaced parts, things appearing with door animations (8) | 251 at 70%: passenger side, low roofs, tall vans | 346 |
| Buses that pass through vehicles; real riders on real routes (8) | 252 at 85%, 253 at 50% then 254 at 90%; light rides fixed in 340 | finish 340 |
| Garage size and cars match the house (3) | 216 at 80%: moving between capacities, charging | 347, when locks reach garages |
| Build and buy mode; cupboards, porches, lawns; light switches (3) | 217 at 65%: frontage spacing, seams, outages | 348 |
| Home interiors for 2026 USA; floors that match the exterior (7, 16) | 246 at 75%, 302 and 303 at 85%; "the rental apartment still uses its original single editable room" | 348 |
| Laundry machines, detergents, fabrics (3) | 218 at 75% | 348 |
| Bathrooms: fixtures and shared use (18) | 333 at 70%; the written next step 333b is still open | 348, or first if the owner prefers |

**Separate themes, weakest first.** By the log's own lowest estimate.

| Theme (older request) | Lowest | What the log says is missing |
| --- | ---: | --- |
| Social media and messages like the real apps (16) | 45% | 305: a styling fault hides message previews; `afterReply()` calls a removed helper; Loop keeps its old interface |
| Food-order app (2) | 45% | 214: comparison basket, simultaneous couriers, pickup near closing |
| Sound design by clothes, shoes, surfaces, UI, crowds (3) | 45% | 221: listening tests across surfaces and footwear; long-session repetition |
| Frame rate, stutter, leaks (7, 15) | 50% | 139 and 147 say outright "not resolved"; only software-rendering timings exist; 243 at 75% |
| Voices, radio, TV and music that sound natural (1, 2) | 55% | 211: seek and pause faults in Soundwave drafts; voices are off by default until they are good |
| Parole app when not on parole (3) | 55% | 219: uninstall and reinstall on both phone systems, release from supervision |
| Medical treatment (3) | 60% | 220: refusal, deferred pickup, return visits, long-term mobility, NPC recovery |
| Geography, ecosystems, animals (7) | 60% | 258, 259: animal sweep, growth in rain and drought; 205 never started |
| Desktop and OS depth, more clone apps and games (2, 4, 10) | 65% | 270: low memory, more apps and browser play; 231: short landscape, unfinished daily board |
| Public holidays: decorate and attend (14) | 65% | 298: decorations after moving, interrupted attendance, crowds |
| NPCs with full, varied lives (8) | 70% | 250, 323: after-midnight hours, competing for one fixture |
| Map and city on real geography (17) | 70% | 311: a search that misses a private address; label collisions; "the underlying grid is still visible" (152) |
| Mirrors and field of view (1, 2) | 70% | 213: off-centre eye lines, moving NPCs, software path |

**Asked, with no stage found for it.** **[VERIFIED 2026-12-21]** by reading the log.

- "Fix/improve/expand lightswitch simulation": the log records lighting zones and dimming under 217, never a switch on the wall.
- Calling lawyers: stage 219 records "legal paths" on the emergency dialer for the player; nothing in the log records an NPC calling a lawyer.
- More performance tests asked for again in Older 15: no stage in that pass took it.
- Older 20 ("Continue"): nothing in the log is tied to it.

## How to plan a stage

**[RECORDED]** The project's own method, from the workflow request and the log: break the request into small numbered stages; for each one reproduce the problem, change or add the numbered edit, assemble, test the affected path, inspect the result, and record what passed and what remains, with an estimate and one exact next step. Stop feature work when it is time to ship, and say so. A new specific request from the owner takes priority over the queue.
