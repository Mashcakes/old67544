# Handoff · Beta AE 0.1A 22 · 451–461

**[VERIFIED 2026-12-19]** Build 21 is in archive folder 22. No new dependencies. See `log/release-22.md` for the checks and a failed resident trip.

- **Camera roll → Photo sync:** an upload frees the phone slot on success. With no connection or no cloud space, the original stays on the phone. **Keep on phone** and **Remove download** change offline availability without deleting the original. The library is part of the game save.
- **Vylo:** choose a rear seat before boarding. City cabs use the back seat. The boarding pose, seat view and phone camera share the passenger position. Seated hair now uses the detailed style at close range.
- **Settings → Audio & voices → Tire noise:** lower rolling, spray and skid sounds without muting the engine. Foot contacts use the walking phase and footwear. Surf follows the coast; sink sounds follow the water flow.

**[INFERRED]** 79% of these stages. **462 next:** reproduce the unfinished resident cab ride after reload. Player fare checks passed separately.

---

## Preserved handoff · Beta AE 0.1A 21 · 443–450

**[VERIFIED 2026-12-19]** Build 20 is preserved in folder 21. The hosted and offline game still share the simulation, save keys and controls. No new dependencies. Test evidence and limitations: `log/release-21.md`.

- **In play:** the HUD shows Hunger, Hydration, Energy, Hygiene, Bladder, Social, Fun, Comfort and Environment, plus Health, Stamina, Stress and equipped Armor. The values come from the current resident. High stress is bad; high hunger and bladder readings mean well fed and comfortable.
- **Needs:** tap the heading to swap labels and compact icons. Tap or hover over an individual meter to read how the resident feels, without opening Life. Low needs change color, critical ones also get a striped track. On wider displays arrows mark recent changes. No extra needs timer or resource consumption.
- **Settings → Play & HUD → Compact needs HUD** stores the display choice. **Controls → Shortcuts** offers an unassigned toggle. On a narrow room view, **City map** is next to the clock controls, leaving the furniture accessible.
- The previous inspection follow-up was completed at **450**. At narrow widths the turntable now reserves space for its arrows.

**[INFERRED]** 86% of this eight-stage pass. **451 next:** check the Fairmount Park nameplate and vehicle labels against the new instrument, starting at 390 × 844. See `PLAN.md`.

---

## Preserved handoff · Beta AE 0.1A 20 · 433–442

**[VERIFIED 2026-12-19]** Folder 20 preserves build 19. The hosted game and offline `out-on-parole.html` share the same source. Controls, save slots and dependencies are unchanged. See `log/release-20.md` for tested scenarios and limits.

- **Vehicles → Body & suspension:** rotate the actual model or choose a side. Inspect panels, lamps, mounts and tires. Stand by a parked owned vehicle to refit a section or align a mount. Body work does not fix a leaking tire. Tessa handles full collision service.
- **Settings → Audio & voices:** Vehicles & roads controls the player's engine, tires, cabin and impacts. City & rooms controls passing traffic, local sirens, appliances and weather.
- **Title → On patrol:** the Mercy receiving curb checks now cover two simultaneous crews and a cleared obstruction.

**[INFERRED]** 81% for this bounded pass. **443 next:** verify narrow-screen inspection framing; see `PLAN.md`.

---

## Preserved handoff · Beta AE 0.1A 19 · 425–432

**[VERIFIED 2026-12-19]** Continued the single available patrol test from build 18, preserved in archive folder 19. The same game still runs on the site and in `out-on-parole.html`. No new dependencies, save slots or controls. See `log/release-19.md` and `log/stages-299-onward.md`.

- **Title → On patrol → eye:** follow the current unit. With speech bubbles enabled, the small radio display shows its area and action. Nothing forces a crash or a particular verdict.
- **At an incident:** callers, patrols, evidence and passengers stay with their cases across camera changes. If a car fails, responders can hand over on foot. Intake and the later hearing are separate.
- **Mercy EMS:** look for bystanders clearing space, a walk from a blocked curb, stretcher handling and the return trip. The title town is not a saved household.

**[INFERRED]** 81% of this bounded pass. **433 next:** two crews at a blocked receiving curb; see `PLAN.md` for the comparison.

---

## Preserved handoff · Beta AE 0.1A 18 · 420–424

**[VERIFIED 2026-12-19]** Continued build 17, archived in folder 18. The hosted game and `out-on-parole.html` still use one assembly. No new dependencies, controls or save slots. See `log/release-18.md` and `log/stages-299-onward.md`.

- **Loop → Activity / Saved posts:** changing residents or withdrawing access now affects queued reactions, badges and previews. Messages resolves shared links against the current audience.
- **Messages → Palmera 311:** open the reference to view the current request. Personal mail, specialist reminders and appointment history stay with the intended resident. **Calendar → Add event** offers household sharing; other members can read it but not edit it. Family reminders are shared.
- **Sit here before a game:** missed throws fall and roll. Look for sideline retrievals and returns on the court and soccer pitch. An absent receiver cannot take the ball away during a broadcast.
- **Title → On patrol:** active calls continue through sports cuts. Witnesses, units and custody trips are assigned by incident, not by camera. The title town is separate from saved households.

**[INFERRED]** About 85% of this bounded pass. Next free stage **425**: verify replacement patrol under contention, as described in `PLAN.md`.

---

## Preserved handoff · Beta AE 0.1A 17 · 414–419

**[VERIFIED 2026-12-19]** The hosted game and `out-on-parole.html` still share `palmera.html`. Build 16 is preserved in folder 17. No new dependencies. See `log/release-17.md` and `log/stages-299-onward.md` for checks and limits.

- **Loop → City buzz** shows event posts with their sources. Use Search, Profile → Privacy, Saved posts, Activity or the composer. Replies and visibility depend on the resident and post. A private outing requires trust with both participants.
- **Phone store → Blockline**, desktop Applications or **Internet → Blockline** opens district conversations. Check Prices for current specials and tap a shop for its map. These are local simulated accounts, not connected to an external service.
- **Liberty Ballpark → Sit here** before play to follow loose pickup balls. During a game, watch the handoff into the next possession. The same sequence plays in GameDay and title feeds.
- **Title → On patrol** can follow actual dispatches. A witness call, investigation, transport and hearing are separate. No incident is guaranteed or forced to play on camera.

**[INFERRED]** About 80% of these six stages. Next free edit **420**, cross-household privacy regression in `PLAN.md`.

---

## Preserved handoff · Beta AE 0.1A 16 · 408–413

**[VERIFIED 2026-12-19]** The restored source ended at 399. Archive folder 16 holds build 14, not the rolled-back work numbered 400–407. The current public file is still `out-on-parole.html`. See `log/stages-299-onward.md` for test results and limits.

- Walk around a live venue: play stays at 1× unless deliberately accelerated. **Find seats** routes around the playing area. Use **Watch from stands** at the aisle or **GameDay → Choose seats**. No charged phone needed at the venue.
- Choose a row. Drag to look, track the ball, cheer, hide the scoreboard or stand up. **Bleachers → Sit here** rests in place between games. **Wait for start** advances time deliberately.
- Ask an attendant for directions. Leave the playing area when warned. Repeated refusal can cost this resident stand access until the end of this fixture.

**[INFERRED]** 85% of this spectator scope. Next free edit **414**, see `PLAN.md` for the pickup regression. No unrelated systems restored by this pass.

---

## Preserved handoff · Beta AE 0.1A 14 · 393–399

**[VERIFIED 2026-12-19]** The game and `out-on-parole.html` still share `palmera.html`. Build 13 is preserved in folder 15. Release cutoff at 399. See `PLAN.md` for the remaining regression, and the newest entry in `log/stages-299-onward.md` for scope and limits.

| Play path | Checks in `edits/` or direct Chromium probes |
| --- | --- |
| Phone store → City Hall, Applications → City Hall, Internet → city.state, or the City Hall terminal | `hallChecks393.py` · office search, appointments, Calendar, reschedule, check-in |
| Service map → Power / Water / 311 → report → My requests | `serviceChecks395.py` · map and work-order scenarios; outage interruption verified from Charging |
| Police reports → recent incident or non-emergency form / help phone | `safetyChecks396.py` · statement, intake, block summary, resident switch and reload |
| Settings → Battery → Charging options, or Objects → Charge phone | `cellChecks397.py`, `cloudChecks376.py`, `shadeChecks.py --droid` and direct tests of ten counters, notebook reserve, interrupted wall charge, history and spares |

**[INFERRED]** About 80% of these seven stages, not whole-game completion. Next unused stage: **400**.

---

## Preserved handoff · Beta AE 0.1A 13 · 387–392

**[VERIFIED 2026-12-19]** Build 13 ends at 392. The public file remains `out-on-parole.html`. All 374 numbered edits reassembled and the offline file round-tripped byte for byte. Folder 14 holds build 12. See `log/stages-299-onward.md` for test results and limitations.

| Play path | Passing checks in `edits/` |
| --- | --- |
| Load a previous save → Grand Blvd → Orchard Hill | `surveyChecks387.py`, `corridorChecks388.py` |
| Park → Driver mode → Pair phone → Maps → Resume | `projectionChecks389.py` on FruitOS and DroidOS |
| Orchard Farm Stand → Growers’ rows → Cannery Freight | `growerChecks390.py` |
| 2F → Build & Buy → Layouts → work order | `upstairsChecks391.py` |
| Owned garage → Build & Buy → Fit workbench → Use | `garageChecks392.py`, `garageChecks.py` |

**[INFERRED]** 80% of the six bounded stages below, not of the full request. Next free edit **393**; see `PLAN.md` for unresolved items.

---

## Preserved handoff · Beta AE 0.1A 12 · 380–386

**[VERIFIED 2026-12-19]** 368 numbered edits. Full reassembly and standalone pack/unpack matched byte for byte. Build 11 is preserved in folder 13. See `PROMPTS.md` and `log/stages-299-onward.md` for the scope, measurements and limits.

| Play path | Evidence in `edits/` |
| --- | --- |
| Motor office → Waiting seats; diner → Restroom; club at 20:00 → Dance floor → One song | `interiorChecks383.py`: fixture survey, use, privacy, outage, NPCs, dance and foot contact |
| Reported incident → surrender → patrol approach → Central Station | `patrolChecks384.py`: roster, route time, rain, reload and booking |
| Stop near a collision → check driver → request help or exchange details → traffic desk | `collisionChecks385.py`, `coverageChecks358.py`, `worksChecks372.py`: damage, statements, claims, repair, ambulance and utilities |
| Westgate → Athletics → competition program → lineup; GameDay → My team | Touch registration and match probe; `sportsChecks369.py` for fixtures, training, play and contracts |

**[INFERRED]** 60% of the current request. Next unused stage **387**, saved-coordinate migration. The 132 m block trial did not change the shipped map. No jurisdiction-specific legal accuracy claim. See `PLAN.md`.

---

## Preserved handoff · Beta AE 0.1A 11 · 375–379

**[VERIFIED 2026-12-19]** 361 numbered edits. The assembled game and `out-on-parole.html` round-trip exactly. Folder 12 preserves build 10. The request is in `PROMPTS.md`; the stage ledger and limits are in `log/stages-299-onward.md`.

| In-game path | Evidence in `edits/` |
| --- | --- |
| Phone → FruitCloud or Droid Link → Phone backup / Nimbus | `platformChecks375.py`, `cloudChecks376.py`: provider and OS checks, downloads, power and layout |
| Drive → Device / account / Nimbus; Storage plans | `driveChecks377.py`, `vaultChecks.py`, `profileChecks.py`: real archive round trips, desktop connections and billing |
| Account → Photos / Notes / Keep → Jotpad or Satchel | `syncChecks378.py`, `exchangeChecks.py`: per-device sync, shared print, notes and reload |
| Tech store → Change phone → Apps & data | `platformChecks375.py`, `deviceChecks.py replace`, targeted counter probes: clean switch, same-OS restore and local data warning |

**[INFERRED]** 85% of this cloud request. Next unused edit **380**: interrupt setup after selecting an older destination-OS backup. See `PLAN.md`. This is an in-game simulation, not a remote backup service.

---

## Preserved handoff · Beta AE 0.1A 10 · 371–374

**[VERIFIED 2026-12-19]** 356 numbered edits. `palmera.html` and `out-on-parole.html` round-trip exactly. Build 9 is archived in folder 11. The original request is in `PROMPTS.md` and the evidence and limits are at the top of `log/stages-299-onward.md`.

| Entry point | Passing checks in `edits/` |
| --- | --- |
| Shift+F12 or hold the Pause heading on touch → existing gate → Find a system | `consoleChecks371.py` · 22 sections, bounds, undo, reset and save |
| Municipal gate on foot; Contacts → Services → Palm Current → Network | `worksChecks372.py` · gate, report, utility loss, recovery, held order and vehicle impact |
| Home → Trash & recycling; Palm Current → Waste; Public Works Depot | `sanitationChecks373.py` · sorting, collection, reminders, refunds and compost |
| Business desk → Plan; Cannery Freight or Harbor Logistics → Freight desk; QuickCart | `freightChecks374.py`, `deskChecks352.py`, `retailChecks357.py` · inventory, payment, delays, retail demand and settlement |

**[INFERRED]** 44% of this request. Next unused edit: **375**. See `PLAN.md` for the parked pairing → first Orchard Farm Stand turn test. No new in-play driver projection, widened streets or farm plots in build 10.

---

## Preserved handoff · Beta AE 0.1A 9 · 367–370

**[VERIFIED 2026-12-19]** The assembled city is 5,797,282 bytes. The offline build is `out-on-parole.html` (20,838,535 bytes). Folder 10 holds build 8. See `PROMPTS.md` → Build 9 for the wording and the latest `log/stages-299-onward.md` table for evidence and limits.

| Entry point | Passing checks in `edits/` |
| --- | --- |
| Health → Specialists, Calendar → appointment, Mercy General → reception | `mercyChecks367.py`: booking, check-in, plastic surgery preview, speech, missed visit and records |
| Field, TV or GameDay → match | `motionChecks368.py`: six field types and a loose-ball handover |
| GameDay → My team → training, Sports career; Agreements → sports contract | `sportsChecks369.py`: drill, schedule, captions, battery interruption, varsity movement and professional promotion |
| Park and storefronts; Applications → search or Shut down | `streetChecks370.py`: geometry and clearance, search, screen state, device isolation and reload |

**[INFERRED]** About 56% of the six requested work areas, not the game. **Next free edit and exact focus: 371.** On `addr931Up`, compare the zero-clear-window floor with its mirror. Test a reversible layout through the existing Plumbline drawing, quote, installation and reload before extending garage layouts. No Build & Buy changes in this release.

---

## Preserved handoff · Beta AE 0.1A 8 · 361–366

**[VERIFIED 2026-12-19]** `Version Beta AE 0.1A 8` · hosted source `palmera.html` (5,748,045 bytes), offline `dist/out-on-parole.html` (20,789,298 bytes). Folder 9 preserves build 7. Next unused edit: **367**. The newest request is in `PROMPTS.md`; the detailed results are at the top of `log/stages-299-onward.md`.

| In-game path | Evidence [VERIFIED 2026-12-19] |
| --- | --- |
| Phone → Fruit Maps / Googie Maps → Groceries or Libraries → Directions. Computer → Applications → Maps | `mapChecks362.py`: filters, addresses, drafts, transit, walking GPS across reload, two phone systems and paired desktop. |
| Phone or computer → Books; library → Library desk; bag → Library books | `readingChecks364.py`: 800 editions sampled, reading time, recall, Jotpad, checkout, holds, calendar and returns. |
| Maps → grocery branch → QuickCart or walk in | `branchChecks365.py`, `retailChecks357.py`: aliases, layouts, station routes, stock, pack volumes and purchasing. |
| Local conversation → Grocery tips / Reading anything?; Business desk → Plan → Sales floor | Browser probes checked a remembered purchase, a saved recommendation, midnight stock, truck arrival and a locked Express shift after changing tomorrow’s plan. |

**[INFERRED]** About 84% of this bounded pass, not of the game. **Exact next focus 366b:** reproduce a last-item sale, pre-receiving cancellation and reload at a 24-hour branch; reconcile the shopper, stock, refund and posted truck time. See `PLAN.md` for the controls, map and reading follow-ups. Keep 356b open.

---

## Preserved handoff · Beta AE 0.1A 7 · 355–360

**[VERIFIED 2026-12-19]** The existing city now displays `Version Beta AE 0.1A 7`. `palmera.html` is 5,619,620 bytes. The offline copy in `Latest Build (standalone)/` matches `dist/out-on-parole.html` (20,660,873 bytes). Build 6, its source and its original note are preserved in folder 8. Work only in numbered edits. The next free number is 361; the previous backlog is still in `PLAN.md`.

| Entry | Evidence and limitations [VERIFIED 2026-12-19] |
| --- | --- |
| 355–356 · QuickCart → Orders → track a delivery outside | `trafficChecks356.py`: sidewalk sweeps; seeded 108 passed the loaded drive, return and payment cases. Random traffic is not an all-clear: see 356b below. |
| 357 · Maps → Services → Food & pharmacy, or QuickCart | `retailChecks357.py`: branch/catalog coverage, membership, purchase and reload, stock and weather. |
| 358–359 · Insurance, Contacts → Services, or Rover → `harbor.cap` | `coverageChecks358.py` and `insuranceChecks359.py`: financial, repair, care, claims, handset and desktop checks. |
| 360 · Phone → All apps → Agreements; computer → Applications → Agreements; Insurance → Agreements | Viewed empty and populated files, opened a signed counter lease. `localChecks350.py`, `deskChecks352.py`, `partnerChecks351.py` and `propertyChecks353.py` passed. These are transaction regressions, not an audit of every signature. |

**[INFERRED] Scope:** about 80% of this pass only. **Exact next focus 356b:** compare market → Sunset Apartments on seeds 104 and 108 with walkers advanced throughout. Check why 104 recorded a pedestrian stop and canceled after reload. Keep the no-clipping rule and verify exactly one refund or delivery. Full reproduction, remaining work and ideas: first entry in `log/stages-299-onward.md`.

---

## Preserved handoff · BetaFE 0.1A 6 · 349–354

**[VERIFIED 2026-12-19]** The active environment is the clean `2a71a32` tree plus this pass. `npm run env:check -- --full` reassembled all 336 scripts and verified both directions of the offline packaging. `palmera.html`: 5,521,243 bytes. `Latest Build (standalone)/BetaFE 0.1A 6.html` and `dist/out-on-parole.html`: identical, 20,562,496 bytes, SHA-256 `9d52cc93ae56e1d4dd75afb256c7a037fe99404cdb924b5b782c738af7efb1d7`. Build 5, its hosted source and its note are in `Older Builds/7 - BetaFE 0.1A 5 (stages to 343)/`.

**[VERIFIED 2026-12-19] Where to play and reproduce**

| Stage | Entry point | Regression evidence (`python3 -B edits/…`) |
| --- | --- | --- |
| 349 | Adult at home → My wardrobe → Base model · Mosaic; Get dressed restores the same look | `cityChecks349.py` |
| 350 | Work & careers → Explore local shifts; computer → Workpad | `localChecks350.py` |
| 351 | Vylo → Drive or Work → Side jobs; check Earnings and the itinerary | `partnerChecks351.py` |
| 352 | Properties → Business → select a shop → Review lease / Run this business | `deskChecks352.py` |
| 353 | Phone → Properties; install from the phone store if absent. Computer → Applications → Properties | `propertyChecks353.py` |
| 354 | Maps → Saved / Properties. City → 165 Liberty Ave → Save stop → Edit saved | Browser scenario and exact assertions in the 349–354 log entry |

**[VERIFIED 2026-12-19]** These paths passed the scoped checks, as did `filmChecks.py --release` on both packages. Simulated curb arrivals do not prove the whole drive in traffic. The older project’s dates, tests and archive references below are historical, not current test results. The optional separate `Repo Archive/` and older folders 1–6 are not in this checkout. No older code or settings were imported.

**[INFERRED] Scope:** about 82% of these six stages only. `PLAN.md` keeps the earlier 342c and 344–348 queue. **Next: 352b.** Run a live parcel pickup from the leased salon across closing, reload on both sides of midnight and reconcile the order, stock, till, worker and driver to one settlement each. See `log/stages-299-onward.md` for the invariant and the no-collection control. Next unused number: 355. For a future release increment `build` once in `edits/version337.json`; this checkout has no `npm run bump` alias.

---

## Preserved prior handoff · state on 2026-12-21, after build 5

One page. Rewrite it at the end of every session. History belongs in `log/`.

## Where things are

| What | Where | Sure? |
| --- | --- | --- |
| **Latest build** (one playable file) | `Latest Build (standalone)/BetaFE 0.1A 5.html` | **[VERIFIED 2026-12-21]** 20,450,331 bytes, stages to 343, labelled `Version BetaFE 0.1A 5`. Built here; identical to `dist/out-on-parole.html` |
| **Current working environment** | The workspace root: `edits/` → `palmera.html` → `dist/out-on-parole.html`. Assembly starts from the original HTML in `Older Builds/pre build 0.1a/`, which the owner wants kept there and not in the root. Every file is listed in `ENVIRONMENT-MANIFEST.tsv` | **[VERIFIED 2026-12-21]** `npm run release` rebuilds the latest build byte for byte; `npm run env:check` repeats the comparison |
| **Older builds** | `Older Builds/`. Build 4 is folder 6, build 3 folder 5, build 2 folder 4; "asstra beta a4-1" (stages to 336) is folder 3 | **[VERIFIED 2026-12-21]** unchanged, see `BUILDS.md` |
| **The project as a download** | In the game: debug menu, Project. Built by `scripts/project-zip.mjs` into `dist/` | **[VERIFIED 2026-12-21]** `projectChecks.py`; an unzipped copy rebuilt the game byte for byte |
| **A separate clone of the repo**, for reference only | `Repo Archive/` | **[VERIFIED 2026-12-21]** commit `111860e`, no local changes. It is not the working environment |
| **Memory** | `Memory/` (this folder) | |

## The game

- **[VERIFIED 2026-12-21]** This session added stage 343, a Project section in the debug menu that downloads the build environment and the Memory notes as a checked zip, and continued 342: a patrol car at someone else's traffic stop can be taken while its officer is out, and a crewed ambulance can be carjacked. Earlier builds the same day: 4 (342, taking patrol cars and ambulances), 3 (341, alcohol and sobriety checks), 2 (337–340). Detail is in the top entries of `log/stages-299-onward.md`.
- **[VERIFIED 2026-12-21]** Checks that passed on this build: `projectChecks.py` (26), `pursuitChecks.py` (68), `witnessChecks.py`, and `filmChecks.py --release` on the hosted and standalone builds. `garageChecks.py` passed on build 4 and `dispatchChecks.py` on build 2; neither was rerun. One bus check failed once in four runs; see the log entry.
- **[RECORDED]** The owner's current request is large (police, vehicles, theft, furnishings). About 22% of it is done; 342 is at about 70% and five further stages, now numbered 344–348, are not started.
- **[RECORDED]** The owner's request behind stages 334–336 has now been supplied ("Older 19" in `PROMPTS.md`): switch the clothing layer off and a base model on during the mosaic. That matches what the code was seen to do. Their titles and what was tested are still **[UNKNOWN]**.
- **[RECORDED]** Twenty older requests (stages 204–336) were added to the Memory on 2026-12-21. `REQUESTS.md` sets each of their 82 asks beside the log's estimate and a search of the build; `PLAN.md` section 7 keeps what is unresolved. None of it was play-tested.

## Version label

- **[RECORDED]** Format: `Version <Current Version><Fixed Value> <current version number> <current build number>`. `FE` stays fixed until the owner says otherwise. The build number goes up with every build.
- **[VERIFIED 2026-12-21]** This build shows `Version BetaFE 0.1A 5`. **Before shipping the next build run `npm run bump`** (it makes the number 6), then `npm run release`.

## Repo and working folder

- **[VERIFIED 2026-12-21]** The repo keeps its `.js` and `.css` parts in `edits/JS_CSS/`; the working folder keeps them directly in `edits/`, where assembly looks. The repo's own layout does not assemble as committed. Do not move the working parts until the owner decides (`Repo Archive/README.md`, "Conflicts").
- **[VERIFIED 2026-12-21]** The repo does not have stages 334–343, the config files, `Memory/` or the original HTML. They exist only here.

## Open questions for the owner

1. Should the working `edits/` folder adopt the repo's `edits/JS_CSS/` layout, or stay as it is?
2. Is a true soft-body simulation required, or is per-part deformation and damage enough? Soft-body physics for a whole city of vehicles may not run acceptably in this engine; it should be measured before it is promised.
3. Should drugs and new crimes follow the project's existing limits (fictional, non-graphic, optional)? The plan assumes yes.
4. What were stages 334, 335 and 336 called, and what did you test? (Their purpose is now known from your older request.)
7. Do you have the requests for stages 85–203? They are the last gap in `PROMPTS.md`.
8. In `PLAN.md` section 7, which unresolved themes matter most to you? They are ordered by the log's estimates, not by your priorities.
10. **Partly answered.** The owner wants the full workspace accessible in the preview window and code space. The preview window now has it: the page at `/workspace/`, and since build 5 the game's debug menu downloads the project as a zip. The page lists and serves the standalone, the working environment, the output and `Memory/` (`scripts/workspace-browser.mjs`). **[UNKNOWN]** whether the owner has opened it, and what the platform's own code view shows; that view cannot be seen or changed from inside a session. If they still report files missing, ask whether `/workspace/` opens for them. Do not move or copy workspace files to guess at it.
5. What should the build file be called? They are named after their labels, for example `BetaFE 0.1A 5.html`.
9. Should fire engines and tow trucks become real vehicles that can be driven and taken? Today neither exists as one, so they cannot be made stealable without building them first.
6. Should bars, clubs and parties serve drinks on the premises, and should NPCs drink and sometimes drive impaired? Both are the natural next part of 341 and neither is built.

## Exact next step

**342c.** First rerun `python3 -u edits/pursuitChecks.py bus` ten times and find why "bicycle left in the lane" sometimes fails. Then the player's own traffic stop: after stepping out, the officer's car is standing there and is still refused. Allow taking it, as flight plus theft of an emergency vehicle in one event, and check what `afoot338` and `flee338` do when the unit is the car the player is in. Then the ambulance on a call. Full wording is at the end of the top log entry.

## Starting a session

1. Read this page and `DEMANDS.md`.
2. Paste the new request at the top of `PROMPTS.md`.
3. `npm install`, then `npm run release`. Confirm `palmera.html` did not change before you edit anything.
4. Add the next numbered edit in `edits/` (see `EDITS.md`); the next free number is **344** (342 is still open and continues in `edits/342-service.py`). Never edit `palmera.html` or the original HTML by hand. Never edit anything in `Repo Archive/`.
5. Before shipping: `npm run bump`, `npm run release`, run the checks, then follow "when a new build arrives" in `BUILDS.md`.
6. Finish with the end-of-session list in `Memory/README.md`.
