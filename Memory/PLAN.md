# Plan

What to do next, in order. Update it at the end of every session. The full list of every next step ever written down is generated in `log/NEXT-STEPS.md`; this page is the short, current view.

## Release cutoff · build 22 · 451–461

**[VERIFIED 2026-12-19]** See `log/release-22.md` for the completed player cab, cloud photo, sound and label checks. **[INFERRED]** 79% of the eleven stages. The resident trip failed separately; it is not included among the passes.

**462 first · resident cab after reload.** Run `python3 -B edits/passengerChecks.py --sweep`. In `local()` use seed 464432, Kai at Palmera Library and cab 2 bound for the studio. Compare identical intervals before and after `reload54()`. At the first divergent step record `guide71.at`, lane clearance, blocking vehicle or walker, coach time and the signal phase. Confirm physical arrival and a rear-door exit within 56 m, no remaining hire, one private fare and unchanged player funds. Do not bypass obstacles or treat a timeout as arrival.

**Then:** compare the passenger's head and hair visually through the first moving frames on a slope; check same-family spare phones with offline copies after a reset; compare the tire mix on headphones and speakers in rain and at idle. Check the earlier HUD cases separately. Keep the existing stage reservations.

## Release cutoff · build 21 · 443–450

**[VERIFIED 2026-12-19]** The nine needs and all three Energy & health readings are on the ordinary HUD. Tested real changes from a snack, sink, bathroom, handwashing and sleep, plus household switching, touch, keyboard, navigation and the inspection follow-up. **[INFERRED]** 86% for this pass. See `log/release-21.md` for limits.

**451 first · visible world labels.** Use `open_city(True)` in `edits/cityChecks349.py`, enable needs, body rhythms, tips and bubbles, then `visitAt(L.park);closeAll();frame54(0)`. At 390 × 844 compare the projected Fairmount Park label with `#state443` and the shortcut buttons. Repeat at 320 × 568, after tapping Needs, and at the starting Civic Center car. A label partly behind an instrument must not leave a disconnected clickable fragment. Check both the drawn label and its hit area; preserve the exit, active calls and GPS. Don't force a layout read per marker.

**Follow-ups:** Try a long interrupted shift and a resident change while a warning is showing. Compare a full-screen match, broadcast and transit arrival with the first ordinary HUD frame afterward. Try large text and reduced motion on physical phones. Recheck the older coach, open-ride, sound, hospital, device and sports items separately, not as part of the HUD percentage.

## Release cutoff · build 20 · 433–442

**[VERIFIED 2026-12-19]** The two-crew Mercy check passed. `log/release-20.md` separates the vehicle and repair regressions from the direct audio measurements. **[INFERRED]** 81% for this scope, not a global score.

**443 first · mobile inspection framing.** Use the `service()` fixture in `edits/chassisChecks438.py` at 375 × 812 and 320 × 568. Compare the visible studio bounds to the full front wheels, plate and both arrows through all four tabs and rotation, before and after repair. Check the Camara and taller Rescue 350. A fitting panel does not prove its canvas is uncropped.

Then extend clearance tests to service bodies, coach and open rides; compare successive offset impacts and saved tire wear on grades. Repeat the mix checks with vehicle and city sliders isolated, multiple sirens and real headphone listening. Keep prior household, device, sport and responder checks open.

## Release cutoff · build 19 · 425–432

**[VERIFIED 2026-12-19]** The one-patrol test now covers two callers, failed dispatch, replacement officers, separate trips to Central and two case outcomes. Follow-up checks reached Mercy using two different approaches. See `log/release-19.md` for the distinction between automated checks and direct probes.

**433 first · two crews at Mercy.** Reuse `reel_page()` in `edits/radioChecks425.py`. Start both calls, block the final curb before the first arrival, then compare On patrol and a basketball cut at 30 and 60 Hz. Measure vehicle and cot positions, pedestrian clearance, crew identity, chart arrival and one visit per patient. Remove the obstruction while one crew is still waiting. Verify a real route resumes, not a jump to intake.

**Still open:** repeated relief failures, crowded station bays and the older pickup, device and household checks below. Reassess completion against each test before changing the estimate. Keep the reserved numbers unused.

## Release cutoff · build 18 · 420–424

**[VERIFIED 2026-12-19]** Completed the 420 audience regression, scoped city and personal notices, and checked missed specialist visits across residents. Checked sideline returns on the court and pitch, interrupted accelerated viewing at Westside, two concurrent title calls with separate patrols and a cut away during dispatch. See `log/release-18.md`.

**425 first · one available patrol.** Reuse the controlled title collision in `edits/cityChecks419.py` on two streets. With one cruiser assigned, take it out of service before officer contact. Cut to basketball, free another cruiser, return to On patrol and follow each case. Check that the queued call does not borrow an occupied cruiser, caller or statement. No custody without contact or duplicate hearing after the cut.

**Still open:** Pickup at obstructed corners, long plays and walking off at full time, expired posts on older devices, shared saves with missing recipient metadata, and the unrelated regressions below. Preserve the reserved stages.

## Release cutoff · build 17 · 414–419

**[VERIFIED 2026-12-19]** The Liberty missed-catch check from 414 now runs at 30/60 Hz in `edits/cityChecks419.py`. Loop, Blockline, sports restarts and title-town response are covered in `log/stages-299-onward.md`.

**420 first · audience at delivery.** Queue a reply to a friends-only post with two playable residents. Switch active member, revoke the recipient's trust before delivery, then save and reload. Check for stale badges, text previews, public search results and access through a saved link. Compare a still-authorized reader on desktop and phone.

**Still open:** Other pickup venues after accelerated watching, long plays and postgame departures, two overlapping title incidents, and the existing unrelated regressions below. The rolled-back stages remain reserved.

## Release cutoff · build 16 · spectator experience

**[INFERRED]** 85% of 408–413. Stable movement timing, row selection, open benches, live viewing, signs and venue staff are in this pass. The archived build 14 is the prior recoverable baseline. Do not mark 400–407 complete; their requested scope is retained in `PROMPTS.md`.

**414 first · interrupted pickup throw.** Use Liberty Ballpark at 18:15 on day 1 with clear weather. Compare the same throw walking versus sitting, at 1× and after leaving an accelerated feed. Have the intended receiver leave. Measure the ball path and actual player contact at 30/60 Hz, including looking away and changing row. A miss should land, settle, and require a player to reach it. Keep live score, replay seed and kickoff unchanged. Follow with Westside, basketball and soccer.

**Follow-ups:** Test a blocked exit, two intrusions, weather, a household switch during a warning and a ride arriving during a game. Keep guest services distinct from police. Carry forward the download case below, needs HUD, traffic stops in the title town, vehicle handling and controls, injury-aware animation, witness memory, recovery and accessible mobility. These are open checks, not release claims.

## Release cutoff · build 14

**[INFERRED]** 80% of the bounded City Hall and handset work (393–399). This is not a complete replica of any real utility or jurisdiction. All reports, appointments and power use are simulated inside Palmera.

**400 first · low-power download continuity.** Run `python3 -B edits/deviceChecks.py phone`. The old test looks for Charge to resume at less than 1% after reload. That phone now opens the charging sheet directly. Check the store at exactly 1% separately, then the dead-phone path during a home outage. Use ten minutes of SnapPack power, reopen the store and verify the three original downloads, reserved space, search focus, actual pack draw and reload. Do not bring back the instant daily refill.

**Still open:** isolate city notification text by resident as well as report records, verify browser draft recovery after a full shutdown, overlapping meter and feeder work, physical proof of street repairs, and the date of a battery session ending at midnight. Then resume the earlier collision comparison and remaining backlog below.

## Release cutoff · build 13

**[VERIFIED 2026-12-19]** 387–392 shipped together. **[INFERRED]** 80% of these six stages, not a whole-game estimate. No work beyond 392 in this release.

**Next free stage: 393.** Reproduce the existing `collisionChecks385.py` impact with a second vehicle contacting the opposite corner. Compare both cars’ panel, tire and airbag state, driver aid, patrol routing, statements, damage claim count and reload before touching physics. Deformation, more vehicle parts and multi-party incidents remain open.

Carry forward the interrupted cloud setup, app handoffs, specialist and debug coverage, sports catches and commentary, competing restroom queues, dance pose and partner movement, simultaneous police calls, country routes, transit and offscreen delivery continuity. No new claims of real-world law or medical accuracy.

## Previous focus · build 12, city simulation

**[INFERRED]** 60% across eight equally weighted areas, not whole-game completion. The numbers in earlier plans are historical. See `log/stages-299-onward.md` for evidence and limitations.

1. **387 first · saved coordinates before widening.** Make a build 12 save at the Grand Blvd bend with an owned parked car, an address pin, a custom waypoint and a second resident inside `addr931`. Use the existing 114.7 m survey and compare the isolated 132 m trial with `road(9)` held at 424.3. Preserve road-relative lateral offset and address IDs, never scale room coordinates. Verify two consecutive reloads, both expressway directions, active rides, delivery and EMS destinations before changing the live grid or boundaries.
2. **Street and rural survey.** Check lane seams, markings, stop bars, turn paths and crosswalks against collision and GPS at Grand, a crescent, a diagonal, the county line and an SR 26 merge. Reserve space for real working farms outside parks. Keep the parked driver projection test below.
3. **Follow-ups to 380–386.** Check furnished upstairs and garage moves, outdoor bathroom buildings, competing queues, dance partners and stairs. Repeat patrol dispatch through gridlock, unreachable interiors and simultaneous calls. Test multi-vehicle collisions, EMS handoff, athletic transfers and conversational memory. The interrupted phone setup case remains open.

## Previous focus · build 11, cloud and device handoff

**[INFERRED]** 85% of this bounded request. Stages 375–379 are in the latest log. The proposed numbers under previous builds are historical, not available edit numbers.

1. **380 first · interrupted setup.** Save a Cyami C12 Droid Link backup and a different Play Market list. Switch to the FruitPhone SE, visit Byte & Co. and select the Road G. Confirm that setup defaults to new. Explicitly pick the C12 copy, interrupt service before payment, reload, then repeat with a replaced copy and an expired Nimbus plan. Check cash, original local files, device ownership and queues before retrying. Successful purchases should charge once and queue only eligible downloads.
2. **Cloud follow-ups.** Compare old wallpaper and print references across trade-in, pawn and redemption. Recheck simultaneous edits in minimized windows, mobile data permission after reconnect and a near-full browser save. Keep whole-game backups distinct from phone restores. Review the generic profile chooser reached from Drive and the camera roll’s return path.
3. **Carried scope.** Driver projection, road geometry, rural supply, upper floors and garages remain open. Their reproduction steps below still apply. No change to those systems in this pass.

## Previous focus · build 10, debug tools and city operations

**[RECORDED]** Scope in `PROMPTS.md`, evidence in `log/stages-299-onward.md`. **[INFERRED]** 44% of this request: four partially completed areas, three surveyed only. The deployment cutoff ends this build at 374. The older 371/372 interior proposals below are backlog labels, not available edit numbers.

1. **375 first · driver minimap.** Reproduce at the wheel of the owned car outside Parole Office. Pair the FruitPhone while parked, set GPS to Orchard Farm Stand and resume. `glass287` shows the route in the app but `radar` is still circular in play. Reuse `linked287`, `course286`, `localLimit` and the existing pin for a heading-up projection. Test the first right turn, free camera, driving without a pin, low charge, disconnect, reload and DroidOS. Compare 375×812, 812×375 and desktop; keep touch controls clear and never engage steering just by pairing.
2. **376 · road geometry.** Start at the Grand Blvd turn on that route. Compare road, sidewalk, collision, lane guide, crossing and GPS positions in both directions. Check a crescent, a diagonal and an SR 26 merge before widening corridors. Preserve address IDs and parked saves.
3. **377 · rural supply.** Survey the strip behind Orchard Farm Stand and the northern boundary. Test an accessible planting and harvest cycle, weather, irrigation failures and a single sale into Cannery Freight without counting the same cases twice.
4. **371b–374b.** Inventory remaining systems without a safe debug editor. Test overlapping district repairs, moved-house collection, cold-room shortages and two counters competing for the last supplier kits. Keep the 366b shopper comparison and 356b moving pedestrian case open.

## Previous focus · build 9, care, sports, objects and interiors

**[RECORDED]** Request in `PROMPTS.md`. **[INFERRED]** 56% of this bounded pass: four implemented stages, two surveyed only. The prior backlog remains below.

1. **371 first · upstairs.** Reproduce on `addr931` → stairs → 2F → B. The baseline is 0/9 clear windows, with passable entry. Compare the reflected plan. Test one reversible, daylight-preserving drawing with a desk, attached device and a paper note. Verify stock, cost, access and device identity before and after undo, handover and reload. Use the existing floor-specific Plumbline ledger.
2. **372 · garage.** Survey one-, two- and three-car bays with and without an EV. Test storage and workbench placement outside car, door, charging and walking clearances; distinguish shared parking from owner alterations. Verify moves and resale.
3. **367b–370b.** Compare competing family appointments and care in progress, interrupted practice and season changes, simultaneous TV and field commentary at a scoring boundary and street views on slower devices. No change to opt-in voice defaults.

## Previous focus · build 8, Maps, Books and local commerce

**[RECORDED]** The requested changes are quoted in `PROMPTS.md`. **[INFERRED]** 84% of stages 361–366, not whole-game completion. The current log has separate estimates and evidence for each stage.

1. **366b first:** at a 24-hour grocer reserve the last water and one hot-case item at 23:59, reload past midnight and cancel before the posted truck. Check one refund and one shelf-stable return, no hot-food restock until receiving. Repeat with a scheduled shopper, then a rain delay. Compare two reloads against an uninterrupted run.
2. **361b / 362b:** walk a previewed trip with an actual transfer. Compare scheduled and actual arrival, signal delays, street-scale times and accelerated city time. Check duplicate turn instructions on curved approaches and the unpaired/offline desktop. Retain 356b for a moving pedestrian control.
3. **363b / 364b:** two readers on one handset at the end of a loan. Interrupt a page just before midnight, check both accounts, bookmarks and bag weight. Ideas: more independent plot structures and different book-club reactions to the same ending.
4. **365b / 366c:** stress-test checkout queues and relief staff in mirrored rooms. Compare new-world name collisions without changing existing residents, IDs or saved contacts. Confirm heat-dependent choices use actual simulated temperature.

## Previous focus · build 7, street deliveries, commerce, insurance and agreements

**[RECORDED]** Build 7 wording in `PROMPTS.md`. **[INFERRED]** About 80% of the bounded stages 355–360, not the whole game. The latest log table separates tested behavior from remaining work.

1. **356b:** replay the pedestrian stop on seed 104 against seed 108, recording crossing ownership, road block reason, retries and order balance. Use moving walkers and the live tracker as well as the isolated road guide. Do not route through a pedestrian to make a test pass.
2. **355b / 357b:** two deliveries at one curb during a rain rush; compare warehouse and corner-store replenishment after daily closing. Retain 352b below for merchant-side reconciliation.
3. **358b / 359b / 360b:** reconcile simultaneous receipts against one remaining limit. Compare an offline copy, a changed renewal and a subsequent lapse through household and device switches. Longer term ideas: competing quotes and a service estimate before repair, without changing previously signed terms.

## Previous focus · build 6, city work and ownership

**[RECORDED]** Scope and wording: `PROMPTS.md` → Build 6. **[INFERRED]** 82% of this bounded pass, not of the whole game. See the first table in `log/stages-299-onward.md` for evidence and remaining cases. `HANDOFF.md` maps each entry point to a check.

1. **352b first:** a leased salon parcel over midnight, with an interrupted pickup, a reload after collection, and a no-collection comparison. Reconcile the two ledgers independently.
2. **351b:** actually drive both legs with traffic, a blocked curb and low battery. Compare offered, elapsed and late minutes; confirm abandoning and reloading cannot pay twice.
3. **350b / 352c:** compare scheduled vs. arrived support staff through a holiday and illness. Try advance cover requests and track the cost of relief before promising hiring or dismissal controls.
4. **349b:** test moving mirrors, first person, multiple household members and emergency interruptions. Keep the mosaic mandatory, rules consistent across identities, and optional bias separate from legal and work outcomes.
5. **353b / 354b:** check the same locations on two devices, at the saved-stop limits, after leaving campus and after selling a converted shell. Consider a side-by-side mortgage comparison. The queued 311b query returned the correct private entrance in this pass; do not conflate that with permission to enter.

**[RECORDED]** The following queue stays intact. The owner redirected work to jobs, businesses, dressing and property; 344–348 keep their original reservations.

## 1. Prior request: police, vehicles, theft, furnishings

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
