# Log · Stages 299 onward (newest work; add new passes at the top)

Status of everything in this file: **[RECORDED]**. It is the project's own notes, moved here word for word from `REFERENCE.md` on 2026-12-21. Nothing in it was rechecked during the move. Newest pass first. "Current pass" and "Previous pass" in the headings are as they were written at the time.

Find a pass without reading this file: `Memory/log/INDEX.md`. Stage ledger: `Memory/log/STAGES.md`.

<!-- verbatim below this line -->
### Current pass · Build 52 · Audit repairs, kerbs, sirens and missing cars

**[VERIFIED 2026-12-27]** See `release-52.md`. Per-area estimates are **[INFERRED]**, worked out again from what was tested.

| Stage | Estimate | Verified here | Still open |
| --- | ---: | --- | --- |
| 588 · Crossing players | 90% | Six sports, re-calls, spacing. | Contested contact and fast playback. |
| 589 · County cover | 82% | Wait, drive, reload, handoff, exit, player call. | Two calls at once; very long shortages. |
| 590 · Crewed cab | 80% | Prompt, cancel, theft, requeue, locked states. | Medics who resist; dispatch reacting by radio. |
| 591 · Clear path | 78% | Driveway and boxed-in kerb cases. | A large sample of the final version. |
| 592 · Painted kerbs | 93% | Every strip, rules, overlaps, seven views. | Curved and frontage streets by eye. |
| 593 · Siren and horn | 80% | Keys, touch, sound, traffic, red light. | Junctions, NPC sirens, listening on speakers. |
| 594 · Missing cars | 72% | Bystanders, owner, save, patrol, return, recovery. | Real diaries, the player as owner, insurance. |

**[INFERRED]** 575/700 = 82% of these seven areas, not of the game.

**Exact next step · 595.** Sample 40 ambulance calls in fresh cities, then trace one injured resident and one walker from injury to discharge. See `../PLAN.md`.

### Resync · 2026-12-27 · repository commit `8a09beb`, no stage

GitHub could not be reached from the shell, so files came one at a time from the jsDelivr mirror pinned to the commit, using names from `EDIT-FILES.md`, `part()` calls and GitHub API listings. Git tree hashes match for `Memory/` (before these notes), `Older Builds/`, `art/`, `public/`, `scripts/` and `src/`, and blob hashes for the root files. `edits/` does not match: one helper `.py` was not identified. Assembly, packaging and unpacking are byte for byte. New Game started and ran on the hosted desktop page and the offline touch page. `campusChecks.py` and `version:test` passed. The other check scripts were not run, including `formationChecks587.py`, which release 51 records as failing.

### Previous pass · Build 51 · Juniper service, home layouts, audio, clothes, care and sports

**[VERIFIED 2026-12-19]** See `release-51.md` for test evidence and the failed court check. Per-area estimates are **[INFERRED]**.

| Stage | Estimate | Verified here | Still open |
| --- | ---: | --- | --- |
| 578 · City service map | 88% | Juniper search, pin, boundary and saved request. | Additional dispatch routes. |
| 579 · Floor layouts | 87% | Four floors, finishes, undo and reload; separate Plumbline. | More furnished owner moves. |
| 580 · Car radio | 85% | Local tuner vs paired app, loss of charge, stop and exit. | Second-device transfers. |
| 581 · Fitting rooms | 78% | Two booths, entry, privacy, cancellation, payment. | Interruptions and crowded shops. |
| 582 · Personal kit | 71% | Stock, tools, gel, water, daily sets and restore. | Longer household routines. |
| 583 · US sizing | 73% | Inches, cut-specific guides and alterations. | Separate garment lengths and footwear. |
| 584 · Sports perspectives | 89% | Title views distinct from seats and TV at six venues. | More seat occlusions. |
| 585 · Base paths | 78% | Runner speeds and continuity across pitches. | Contested bags. |
| 586 · Strides | 73% | Support feet, blades and line official at two rates. | Multi-player contacts and fast playback. |
| 587 · Formation changes | 48% | Initial football and diamond re-calls passed. | Basketball repeat speed failed. |

**Exact next check · 588.** Reproduce the court separation spike at beat .544 in `formationChecks587.py`. See `../PLAN.md`.

### Current pass · Build 50 · Screen and road follow-ups, stair movement and Juniper

**[VERIFIED 2026-12-19]** See `release-50.md` for evidence. Per-area estimates are **[INFERRED]**.

| Stage | Estimate | Verified here | Still open |
| --- | ---: | --- | --- |
| 571 · Prop coverage | 88% | Motel shots, endings, seek and delayed speech. | Other sets and devices. |
| 572 · Baseball contact | 85% | Glove and hand positions on return throws and changes of side. | Wider fielding and runner traffic. |
| 573 · Loaded grades | 75% | Two trims, equal Auto and D traces, empty and full, rendered sound. | More trims and refits. |
| 574 · Stair entry | 86% | Controlled, assisted, continuous and multi-floor routes. | Remodeled approaches and two-way traffic. |
| 575 · Stair surroundings | 68% | Joinery across both floor origins, daylight and night, cutaway. | Reverse-view fixtures, close walls. |
| 576 · Juniper road rules | 74% | Both lanes, parking, signals, rim contacts and saves. | City Hall pins, broader routing. |
| 577 · Juniper finishes | 63% | Road joins, signage, terrain, court, clearance and night views. | Distant detail, lighting and hardware profiling. |

**Exact next check · 578.** Reproduce the City Hall service-map rejection of Juniper Motor Court, then test pin validity at each gate and outside the rim. See `../PLAN.md`.

### Previous work · Build 48 · Home access and drivetrains

**[VERIFIED 2026-12-19]** Same standalone and save slots. See `release-48.md`. Estimates are **[INFERRED]**.

| Stage | Estimate | Verified here | Still open |
| --- | ---: | --- | --- |
| 560 · Thresholds | 88% | Deeds, curb and door, pointer and held inputs, reload. | Player-remodeled approaches. |
| 561 · Shift schedule | 86% | Auto and D, sustained acceleration, Easy input replay. | Loaded uphill kickdown. |
| 562 · Gearbox fitment | 70% | Thirteen donor sets, selectors and ratio summaries. | Broader refit and save combinations. |
| 563 · Road load | 60% | Speed limits by trim, stock and modified pulls, rendered sound. | More trim comparisons, hardware listening. |

**Next step · 564.** Compare hill and flat pedal traces before changing the calibration. The prior dispatch follow-up remains open in `../PLAN.md`.

### Earlier work · Build 44 · Partial accounts, follow-up, grip and sound

**[VERIFIED 2026-12-19]** Beta AE 0.1A 44. 475 numbered edits. Same `out-on-parole.html` (21,765,107 bytes). Archive 44 holds build 43. See `release-44.md`.

| Stage | Estimate | Verified here | Still open |
| --- | ---: | --- | --- |
| 536 · Partial accounts | 78% | Late witnesses, interrupted statement, one case. | Conflicting reports. |
| 537 · Return after care | 70% | Recognition after discharge, actual approach and boarding. | Crowds, multiple responders. |
| 538 · Axle balance | 76% | Mirrored slips, power, lift, countersteer, wet and dry grip. | Load and worn tires. |
| 539 · North Quay | 81% | Both bends, timed gates, input and camera checks. | Human stick feedback. |
| 540 · Engine voices | 65% | Rendered audio across 50 models and real gear transitions. | Hardware listening comparisons. |

**[INFERRED]** 74% of this group only. Next step: 541, disputed accounts in the same incident. See `../PLAN.md`.

### Previous pass · Build 43 · Defensive contact, statements and road behavior

**[VERIFIED 2026-12-19]** Beta AE 0.1A 43. 470 numbered edits, same `out-on-parole.html` (21,744,924 bytes). Archive 43 preserves 42. Measures and limits in `release-43.md`.

| Stage | Estimate | Verified here | Still open |
| --- | ---: | --- | --- |
| 530 · Defensive contact | 76% | A breakaway from the active aggressor stays with the original incident. Obstruction, retreat, cancellation and further aggression tested. | Conflicting accounts, multiple aggressors. |
| 531 · Victim statements | 72% | Nearby responder offers an optional interview after custody. Now, later, reload and duplicate guards. | Interrupted interview, indoor response. |
| 532 · Shifting and handling | 75% | 180 automatic traces, hold and kickdown, four models under steering and different brakes. | More surfaces and counterpart calibration. |
| 533 · Route indicators | 83% | Left and right, stopped, cancel, reverse, hazards. No automatic steering. | Rerouting and complex junctions. |
| 534 · Road and traffic clearance | 69% | Both County Line interchanges and four aprons. Early passing on clear lanes, no pass into a blocked one. | Multiple staggered vehicles, more districts. |
| 535 · Tire load | 63% | Bridge, ramp and raised pavement, different speeds, six marked residential sites. | Other grades, suspension travel, heading and cargo. |

**[INFERRED]** 73% of this group, not game completion. The force pass stays open.

**Exact next step · 536.** Interrupt the victim interview, change what a second witness saw and reload an active case with an unrelated bulletin. Verify role, evidence, care and escort without duplicate reports. See `../PLAN.md`.

### Previous pass · Build 42 · Escort, Drive, movement, home and bus queues

**[VERIFIED 2026-12-19]** Beta AE 0.1A 42. Same game, public `out-on-parole.html` (21,725,078 bytes), 464 numbered edits. Archive 42 preserves 41. Checks in `release-42.md`.

| Stage | Estimate | Verified here | Still open |
| --- | ---: | --- | --- |
| 525 · Police escort | 79% | Same pedestrian pair and unit through door, walk, boarding and reload. One case and hearing. | Groups, injuries, opposed access. |
| 526 · Drive range | 82% | Lift-off shifts in both automatic ranges, stock vs fitted sound paths, compatible transmission parts. | Human listening, hills and uncertain trims. |
| 527 · Stairs and crutches | 71% | One landing profile, coordinated stair poses, choice at a fork, hand and grip anchors, assisted pace. | Crowds, irregular landings, tip contacts, turns. |
| 528 · Build & Buy | 78% | Upstairs catalog, purchases, undo, redo, isolated rooms and reload. Renovation still accessible. | Long saves, existing work orders and more clutter. |
| 529 · Salt Creek | 60% | Four B2 coaches, clear-exit check, acceleration after a hold, stop spacing. | Owner's exact queue, live city, passengers, route diversity. |

**[INFERRED]** 74% of these five areas. Keep the current scope and beta letter.

**Exact next step · 530.** Compare retreat, interrupted contact and continued aggression with and without an intervening bystander in the existing adult contact scene. Follow through care and the case. See `../PLAN.md` for the full matrix and reminders.

### Previous pass · Build 41 · Aisles, witnesses and police contact

**[VERIFIED 2026-12-19]** Beta AE 0.1A 41. Folder 41 preserves build 40. 459 numbered edits, same simulation and public `out-on-parole.html` (21,709,905 bytes). See `release-41.md` for measurements and caveats.

| Stage | Est. | Delivered and checked | Remaining |
| --- | ---: | --- | --- |
| 520 · Occupied aisles | 78% | Diner and library, people and furniture, no pushing. Tested 140 diner gait/time-step pairs. | Opposing groups, privacy and other floor plans. |
| 521 · Witnesses and sight | 78% | Independent caller after partial patrol report, one case, interruption and reload. Loss of sight freezes the observed position; fleet location is separate. | Crowds, conflicting accounts and cross-household changes. |
| 522 · Address response | 70% | Both approaches to six public addresses; curb, walk, door and contact. No routine entry to a closed shop or home. | Escort out, shared entrances, in-service bus conflicts. |
| 523 · Street contact | 73% | Nearby orders and compliance on keyboard and touch; actual movement, warning and identification before a pursuit tackle. Ambient repeats limited. | Multiple voices, larger text, long encounters and legal review. |
| 524 · Case records | 66% | Records use filed descriptions and court status instead of an urgency score. Confirmed request for contact, no automatic braking. | Check old cases, contested records, more complicated simultaneous calls. |

**[INFERRED]** 73% of these five slices only (365 points out of 500). The force pass remains open; no letter change. Reminders recorded for transport, scale, physical handling and storage without moving them ahead of the current work.

**Exact next step · 525.** Repeat the diner detention at (5,3) through the exit and return to the original cruiser. Track both people and the officer's identity across a save while on foot, then confirm a single booking, medical handoff and court decision. See `../PLAN.md`.

### Current pass · Build 40 · Contact, Motor Ave, cruise, awareness and frame pacing

**[VERIFIED 2026-12-19]** Beta AE 0.1A 40. Folder 40 preserves 39. 454 edits, one game and the same `out-on-parole.html` (21,689,609 bytes). See `release-40.md` for controls, results and outstanding checks. **[INFERRED]** (71 + 88 + 82 + 72 + 57) / 5 = 74% of these five areas, not of the game. No scope closed.

| Stage | Est. | Delivered and checked | Remaining |
| --- | ---: | --- | --- |
| 515 · Short contact | 71% | Focus, short step, contact and reaction checked with mouse and touch. Holster, surrender, moving out of range and obstructions cancel contact. | Police decision and separation in a crowd. |
| 516 · Motor Ave | 88% | Spring, bank, map and channel now start beyond the sidewalk. 24,087 dry samples, eight moving passes. | Older saves at the spring and path access. |
| 517 · Cruise control | 82% | Separate record card and cruise switch. Tested 50 vehicle IDs, contextual K and 52 layouts. | Equipment references for other trims; physical controllers. |
| 518 · Perceptible notices | 72% | Sight and occlusion checks, no dispatch countdown, local street cues, 26 linked layouts. | Speech, large type, all remaining disclosure paths. |
| 519 · Frame pacing | 57% | Paired geometry checks, outdoor frame history, slower adjustment after sustained load. | Hardware frame times, longer trips and moving shadows. |

**Exact next step · 520.** Continue the force pass by replaying the diner approach from cell (10,1) to (0,0) past the counter, then with a witness in the aisle. Compare contact, separation, line of sight and the officer's decision with a clear path. Details in `PLAN.md`.

### Current pass · Build 39 · Accelerator control, rider impacts, notices and eating

**[VERIFIED 2026-12-19]** Beta AE 0.1A 39. Build 38 preserved in folder 39. Assembled the same simulation and packaged `out-on-parole.html` (21,666,644 bytes). See `release-39.md` for measured results and exceptions. **[INFERRED]** (85 + 72 + 71 + 76) / 4 = 76% of this pass only. The two 512 entries below are follow-ups, not new historical stages.

| Stage | Est. | Delivered and checked | Remaining |
| --- | ---: | --- | --- |
| 512 · Driver input follow-up | 85% | Accelerator only, shared vehicle and mode response, per-model reductions and clutch behavior. Matched 139 input replays and sampled two moving approaches. | Further trim verification, gradients, sustained hybrid use and human driving. |
| 512 · Rider contact and route retries | 72% | Mass-weighted contact, separated frame and rider, single medical case after reload. More time for a blocked courier to reroute. | Multi-party and deck impacts; repeat intermittent courier cases. |
| 513 · Notice priority | 71% | Measured ten simulated minutes at two widths; one active notice, repeat grouping and timely warnings. | Actual dialogue overlap and a human readability check. |
| 514 · Interruptible food | 76% | Walk, pause, reload and resume with one serving removed and nutrition by bite. Routine and retail checks passed. | More concurrent actions and resident switches. |

**Exact next step · 515.** Reproduce the offset unarmed miss in `PLAN.md`; compare reticle, target selection, contact, separation and witness state. No combat change is claimed here.

### Current pass · Build 38 · Review repairs, evidence and roadside decisions

**[VERIFIED 2026-12-19]** Beta AE 0.1A 38. Recovered build 37 preserved in folder 38. `npm run assemble`, packaging, `env:check -- --full`, browser probes and named checks in `release-38.md`. Standalone 21,647,734 bytes. **[INFERRED]** (76 + 64 + 78 + 58) / 4 = 69% of these work areas, not whole-game completion. `509` here is a follow-up, not a rewrite of the build 37 record. No scope closed.

| Stage | Est. | Delivered and checked | Remaining |
| --- | ---: | --- | --- |
| 509 · Review follow-ups through 509 | 76% | Paid service state, pickup clock, keyboard wake, price breakdown, F braking, mobile notices, contact return and pedal/gear separation. Seed 371 completed delivery after restore. Tested straight approaches and held speeds. | Full fee matrix, real devices and listening, more models, old saves and mixed routes. See review by build. |
| 510 · Evidence before a charge | 64% | Traced liability first. Separate visible vehicle, plate, clothing, face, filed testimony and personal decision. Rear view produced no personal bill; close front identification survived reload. | Multiple residents, ambiguous matches, glass variants, appeals and civil/NPC paths. |
| 511 · Refusing a stop | 78% | Travel, acceleration and compliance now matter; observed 5.2 s / 62 m, same patrol, no immediate personal fine. No displacement did not escalate. | Queues, ramps, unit changes, interrupted reloads and deliberate slow evasion. |
| 512 · Scene choices and custody | 58% | Airbag no longer switches on the player's hazards. Minor-impact departure decisions, visible witnesses and staff rounds. Collision check passed; station and county movement sampled. | Live departures, loss of sight, injuries, obstructed and crowded interior routes. |

**Exact next step · 513.** Count and time visible notices during the ten-minute route in `PLAN.md` on desktop and narrow touch before editing the HUD. Preserve urgent prompts. Continue with 514 and 515; reminders do not reorder them.

> Build 38 request and prior review request: full text in `Memory/PROMPTS.md`, under “Build 38 · request” and “After build 37 · review only”.

### Previous pass · Build 37 · Easy drive is the driver, not the car

**[VERIFIED 2026-12-23]** Stages 508–509 continue build 36. Assembly, `npm run build`, the mode check with new cases, one new check and six older ones were run; see `release-37.md`. Standalone 21,630,316 bytes. **[INFERRED]** 66% for this pass (132 / 2); the request as a whole is far larger, see below. **No scope closed, so the version letter stays A.** Not whole-game completion.

| Stage | Est. | Delivered and checked | Remaining |
| --- | ---: | --- | --- |
| 508 · Easy drive's own foot | 74% | **Cause of sixth gear at 35 mph:** the six ratios were so close that top gear was as short as a real fourth. They now have a six-speed automatic's spread. On a light foot the sedan shifts 1–2 at 13 mph, 2–3 at 21, 3–4 at 30, 4–5 at 43, 5–6 at 59; it holds 20 mph in third at 1,495 rpm, 35 mph in fourth at about 1,900 and 65 mph in sixth at 2,146; three shifts to reach 35. **Foot:** pulls away at 1.1 to 1.5 m/s², was 2.0. **Modes:** Easy drive no longer sets the mode aside or reads the gearbox differently; the car shifts as its own mode shifts for the pedal it is given. **Instrument:** EASY DRIVE written only with no mode selected; with a mode, the mode is written and its light is Easy drive's green; off is unchanged. Looked at in all four states. | The ratios are one set for every vehicle, scaled only by final drive; no 8- or 10-speed, CVT or manual. A sports car is in fifth at 35 mph. Electric and hybrid cars have no gears, as before. Easy drive still does not brake for a red light or a car ahead. The posted limits still alternate along some streets. Not driven by a person. |
| 509 · Hazards by hand | 58% | After a collision that injures someone the player's hazard lights are left as they were. | Only that one switch. Other drivers still always stop and light theirs; what leaving the scene costs was not examined. |

**Not started from this request, in the order planned:** evidence before a charge; how quickly a refused stop becomes a pursuit; drivers who do not stop after a collision; force, weapons and police use of force; gangs, detectives and illicit trade; toast and HUD declutter; a combat presentation; actions that take time (eating); inventory and map overhauls. See `PLAN.md`.

**Exact next step · 510.** Evidence before a charge: list every place a fine or charge is given to the player, and for each one what identifies the player (a witness who saw the face, a plate read, a camera, an officer present). Start from `logDispatch` and `injuryReport`. Write the list before changing any of them.

### Previous pass · Build 36 · Easy drive in place of the mode, traffic mix, panel memory

**[VERIFIED 2026-12-23]** Stages 505–507 continue build 35. Assembly, `npm run build`, the mode check with new cases and eight older checks were run; see `release-36.md`. Standalone 21,630,417 bytes. **[INFERRED]** 62% for this pass (186 / 3). **No scope closed, so the version letter stays A.** Not whole-game completion.

| Stage | Est. | Delivered and checked | Remaining |
| --- | ---: | --- | --- |
| 505 · Easy drive in place of the mode | 78% | Switching Easy drive on sets the car's drive mode aside: the car is in its standard calibration and the instrument reads EASY DRIVE where a mode is shown. Switching it off brings back the mode that was set, by name, and Easy drive is not shown or named. The mode key pressed during Easy drive ends it and returns to the car's mode. In Normal with Easy drive off the line is absent. Terrain and towing settings are set aside and returned the same way, including across a save. | Drive controls keeps an "Easy drive" switch so that it can be turned on without a keyboard; that is the one place it is named while off. Easy drive still does not brake for a red light or a car ahead. |
| 506 · Traffic mix | 55% | Random civilian picks for moving and kerbside cars in a new city come from one weighted table (about two in five crossovers and SUVs, a little under one in five pickups, a little over a quarter sedans and hatchbacks, then minivans, vans, electric and sports cars, old model years thin) instead of a uniform pick over eight models. Among 200 moving vehicles the two half-ton pickups went from 5.5% to 14%, the compact crossover from 0.5% to 7.5%, the full-size SUV from 10.5% to 3.5%. | Weights are from memory of the American fleet, not a source. New games only; a saved city keeps its cars. Fixed placements were not touched: patrol cars are still 10.5% of moving traffic, taxis 5.5%, vans 8.5%. No trims, fleets, rental cars, trailers or regional differences. |
| 507 · Panel memory | 52% | Measured first: in this environment a frame costs the same at 180 km/h as parked (about 10.7 ms); what rises with speed is memory collection. Body panels now look their shape up by number and reuse their corner lists. Allocation per frame fell from 3.7 to 3.3 MB parked and from 4.7 to 4.0 MB at 180 km/h. The vertex output for all 43 vehicles in four states, 1,090,554 vertices, is identical before and after. | No frame-rate gain could be shown here: draw time moved within the noise of the measurement. The graphics card's share cannot be measured in this environment at all. The frame still allocates about 4 MB; `pt` alone is 0.7 MB of it. Periodic spikes in the simulation step (traffic planning, achievements) were seen and not addressed. |

**Exact next step · 508.** Falls and belts, from this request: read what happens today when a bicycle or motorcycle hits something and when a car is struck with the driver unbelted, and write it down, before changing anything.

### Previous pass · Build 35 · Drive modes corrected, Easy drive on its own

**[VERIFIED 2026-12-23]** Stage 504 corrects 502 from build 34. Assembly, `npm run build`, the rewritten mode check, two changed checks and four older ones were run; see `release-35.md`. Standalone 21,628,646 bytes. **[INFERRED]** 68% for this pass. **No scope closed, so the version letter stays A.** Not whole-game completion.

| Stage | Est. | Delivered and checked | Remaining |
| --- | ---: | --- | --- |
| 504 · Modes corrected; Easy drive | 68% | **Lists** redone car by car against the counterpart's own selector: the family sedan has Eco, Normal, Sport; the muscle car a Sport button; the supercar its three-position switches; the trail utility its five-position terrain dial; eleven vehicles have no selector. **The default is called Normal on every vehicle.** **A personal setup** (Individual, Custom, My Mode) exists on the eight cars whose counterparts have one, is a switch that replaces Normal, and is not on the dial. **Right Shift** turns the road settings only; terrain and Tow/Haul are chosen in Drive controls and switch back to Normal. The instrument shows the mode's name and nothing in Normal; the announcement is "Drive mode · Sport". **Easy drive** is separate from modes again: either can be on with the other, neither cancels the other, and it shows as its own item. It pulls away at about 2.0 m/s² where it did 2.6, and no longer speeds up for a stretch too short to hold the higher pace for about fourteen seconds. | Lists are from memory of each counterpart, not checked against a handbook. The posted limits themselves alternate 20 and 30 mph along one straight street; Easy drive now rides that out, but the map was not corrected. At a steady 32 km/h the gearbox can sit in third at about 1,830 rpm after pulling away. Easy drive does not brake for a red light or a car ahead. Not driven by a person. |

**Exact next step · 505.** Crutches, carried from build 34: look at the gait from the side on both body types, then give it a three-beat rhythm with the hands on the grips.

### Previous pass · Build 34 · Drive modes by vehicle, Kerbside live

**[VERIFIED 2026-12-23]** Stages 502–503 continue build 33. Assembly, `npm run build`, one new check script, two changed and six older ones were run; see `release-34.md`. Standalone 21,625,255 bytes. **[INFERRED]** 70% for this pass (140 / 2). **No scope closed, so the version letter stays A.** Not whole-game completion.

| Stage | Est. | Delivered and checked | Remaining |
| --- | ---: | --- | --- |
| 502 · Drive modes by vehicle | 74% | Sixteen kinds of mode. Each of 43 vehicles has its counterpart's list under that maker's names (the trail utility has eight terrain modes; the 1972 fastback has one). A mode moves only what the vehicle is fitted with: steering, adaptive dampers, staged stability control, four-wheel drive, low range. Sport differs by model. Torque maps only ever hold output back, on the models that have them. Snow softens and steadies; Tow/Haul holds gears and adds engine braking; Sand, Mud and Baja recover pace on soft ground; Rock Crawl is low range; Range trims power and adds regeneration; EV runs a hybrid without fuel at low speed; Eco trims climate load. Individual combines pedal, steering and stability. Right Shift steps through the list. Descriptions say what a mode moves and nothing else. | Equipment and lists were set from memory of each counterpart, not checked against a source model by model. Dampers change handling only, not ride comfort. No ignition, boost or valve-timing model: a "map" is an output and response figure. Hybrid EV mode has no battery to run down. Snow mode has no snow to drive on. Not driven by a person. |
| 503 · Kerbside live | 66% | The Kerbside screen has a live map: the car, the valet on foot, the route left and the kerb, moving while it is open, with distance and minutes. After the handover the valet walks back to the Kerbside desk at Coastline Motors by pavements and crossings however far it is, and can be followed on the map or in the street. | It is a screen opened from My vehicles, not an app icon on the phone. The valet's trip to the car is still a wait with nothing on the map. At the desk the valet goes in and is no longer simulated. No tow truck. |

**Exact next step · 504.** Crutches, from this request: look at the gait from the side on both body types, then give it a three-beat rhythm (crutches forward, swing through, plant) with the hands on the grips, and no bending at the waist that leaves the crutches behind.

### Previous pass · Build 33 · F follows through, drive modes, named parts

**[VERIFIED 2026-12-23]** Stages 499–501 continue build 32. Assembly, `npm run build`, two new check scripts, three extended and seven older ones were run; see `release-33.md`. Standalone 21,611,377 bytes. **[INFERRED]** 71% for this pass (213 / 3). **No scope closed, so the version letter stays A.** Not whole-game completion.

| Stage | Est. | Delivered and checked | Remaining |
| --- | ---: | --- | --- |
| 499 · F follows through | 68% | Three cases where one press was not enough were found by pressing F with real key events: on the kerb side of your own car, while still rolling, and a couple of steps too far away. Now the character walks straight round the nearer end of the car, the car brakes to a stop and you get out, or the character walks over and gets in. Walking off or touching the throttle cancels. | "Unresponsive controls" was asked in general; only F at a vehicle was examined. Other keys, other F contexts (doors, garages, ride prompts), touch and gamepad were not. Brake lamps do not light during the automatic stop. The walk round the car takes as long as walking does. |
| 500 · Drive modes | 72% | Sport no longer adds 21% torque or a flat 24% fuel use. It sharpens the pedal, quickens the steering and lets the car rotate and slide further before it is reined in, by fourteen named modes from PWR to Track; fuel rises only with the revs it holds. 0–100 km/h and top speed are the same in Normal and Sport. Normal's pedal now takes a fifth of a second to floor. | Profiles are by mode name, not tuned car by car against each counterpart. No dampers, launch control or selectable stability. Eco still cuts torque. Not driven by a person, so whether it feels different enough is unknown. |
| 501 · Named parts | 66% | Every upgrade level is a real kind of part from a parody maker (intake, exhaust, headers; pads, rotors, big brake kit; springs, coilovers, sway bars; and so on), with electric variants. The service desk orders them by name and the car carries a build sheet. | Names and a list: each part's effect is still its level's old number. No stance, wheels-and-fitment, wraps, body kits or dyno sheet. The 31 makers are in the game only as names on parts. |

**Exact next step · 502.** The kitchen bin as an object, carried from build 32: placed in the room, fills as packaging is thrown away, and is where a bag is tied and picked up.

### Previous pass · Build 32 · Naming process, door mat, screens, washer, carrying rubbish

**[VERIFIED 2026-12-23]** Stages 494–498 continue build 31. Assembly, `npm run build`, one new check script, one rewritten and six older ones were run; see `release-32.md`. Standalone 21,602,752 bytes. **[INFERRED]** 71% for this pass (355 / 5). **No scope closed in this build, so the version letter stays A.** Not whole-game completion.

| Stage | Est. | Delivered and checked | Remaining |
| --- | ---: | --- | --- |
| 494 · Naming process | 85% | The rules are code: `scripts/version.mjs` with `npm run bump` (next build), `npm run pass:close` (a pass or scope has closed) and `npm run version:test`. Letter A to F, then the decimal, to 42, then the primary; build resets only with the primary; the fixed value is never touched. A scope ledger in `PLAN.md` says what must be true for each open scope to close. | No scope has closed yet under the ledger, so the letter has not moved. The owner may judge a scope closed sooner than the ledger does. |
| 495 · Door mat | 80% | 1.5 m by 0.85 m, under the door frame and to the lip of the porch; now 0.9 m by 0.55 m, clear of both. Looked at before and after. | Only the front-door mat was found to overlap anything. Indoor rugs can still be placed under furniture by design. |
| 496 · Screens left on | 72% | A set left on draws a coarse picture of its channel four times a second: a news studio with a ticker, letterboxed films that cut, brighter series, or the smart set's home screen. Looked at on four kinds of set. | It is a representation, not the programme: the same studio for every bulletin. Computers and phones left on are not drawn. No sound from a set left on. |
| 497 · Washer cycle | 70% | The row of dots in front of the door is gone. The drum fills, sloshes with suds on a tilting water line, reverses, rinses lower and clearer, and spins dry with the load at the rim. Looked at in six phases. | "Expand laundry depth, variety and realism" was asked: only the picture changed. No detergent choice, dryer lint, shrinkage, colour runs, hand-wash-only labels or laundromat queue. |
| 498 · Carrying rubbish | 62% | "Sort & take out" was a four-second animation. Now a bag is picked up at home, carried in the hand at a walk, refused at the wrong lid, and counted only when it is in the right cart. | Of the four chores named, one. Mowing, cleaning and working a shift are still timed animations. The bag is picked up from a panel, not from a bin in the kitchen. Household members do not carry bags. |

**Exact next step · 499.** A kitchen bin as an object: placed in the room, fills as packaging is thrown away, and is where a bag is tied and picked up, replacing the panel button.

### Previous pass · Build 31 · Seat by door, Vylo pickup rules, stair feel

**[VERIFIED 2026-12-23]** Stages 491–493 continue build 30. The 85 reference pictures were restored before any other work. Assembly, `npm run build`, two new check scripts, two extended and five older ones were run; see `release-31.md`. Standalone 21,593,047 bytes. **[INFERRED]** 70% for this pass (211 / 3). Not whole-game completion.

| Stage | Est. | Delivered and checked | Remaining |
| --- | ---: | --- | --- |
| 491 · Seat by door | 76% | In a rideshare car or a friend's lift the seat is the one behind the door the player walks to: front passenger, rear right or rear left. That door opens, on the street side too, and nobody slides across the bench. The prompt names the seat; the app no longer asks and reports the seat once the rider is in. Taxis are unchanged. | The doors are not marked on the ground. Getting out is still on the kerb side. A second rider or luggage does not take a seat. The front seat of a rideshare has no different conversation. Looked at once, from one angle. |
| 492 · Vylo pickup rules | 62% | A four-digit ride PIN in the app that the driver asks for at the door. Cancelling is free at first, $3 once the driver is most of the way, $5 at the kerb. A driver kept waiting says so at three minutes and leaves at five with a $5 no-show fee and the rest refunded. | "Realistic based on device, OS and environment counterparts" was asked of the whole app; this is three rules. Not done: the PIN as something the player can get wrong, sharing a trip, a safety sheet, scheduled rides, split fares, ratings of the rider, surge shown as a multiplier, the app's look against each phone OS. Fees are by distance, not the clock, because a game minute is a real second. |
| 493 · Stair feel | 66% | Eight treads a flight with the body rising tread by tread and the stride in time with them, two steps a second up and a little quicker down, speed that builds and fades, turns that take a moment, a forward lean going up, a footfall per tread, a stop at the hall corner. Household members climb the same way. A floor takes 7.7 s at a walk instead of 4.9. | Still a rail of three straight segments, and the floor still changes as a cut at the half landing: that is the largest thing wrong with it and it is not fixed. No hand on the rail, no two-at-a-time when running, no stumble. The lean was checked from a top-down view only. Not walked by a person. |

**Exact next step · 494.** Build & Buy on every floor, as recorded for 491 in build 30: before any change, list every read and write of `G.room` inside the build screens and write the list into `release-32.md`.

### Previous pass · Build 30 · Household on the stairs, Kerbside cancel

**[VERIFIED 2026-12-23]** Stages 489–490 continue build 29, chosen from `PLAN.md`. Assembly, `npm run build`, one new check script and one extended one pass; of eight older ones run, seven pass and one fails for a reason that predates this build; see `release-30.md`. Standalone 21,587,472 bytes. **[INFERRED]** 71% for this pass (142 / 2). Not whole-game completion.

| Stage | Est. | Delivered and checked | Remaining |
| --- | ---: | --- | --- |
| 489 · Household on the stairs | 66% | The log asked for in build 29 showed household members were put on the ground floor when they moved in and never left it. Each now decides about every half minute which floor they have a reason to be on (their own bed at night, the nearest toilet or shower, the kitchen, the player's company, the living floor by day), walks to the door, and takes the same doorway, flights and half landings as the player at the same pace. Seen leaving, seen arriving, and drawn on the flight with their name tag. A floor change only ever happens at a half landing. | Visitors and guests still do not use stairs. Upstairs, with the player elsewhere, a member does nothing: their routines only run in the player's room. "Their own bed" is a rule of thumb, not something the player assigns. They do not queue, pass each other or talk on the stairs. Not watched by a person. |
| 490 · Kerbside cancel | 76% | The button on a car being fetched did nothing; it now opens a status sheet with each step, the distance, a map pin and Cancel. Cancelling before pickup refunds in full; after roadside work keeps that charge; once the car is moving there is no refund and the valet pulls over at the next legal kerb and locks up. | Still ordered from My vehicles, not a phone app. No tow truck. The valet's trip to the car is still a wait. |

**Exact next step · 491.** Build & Buy on every floor, from the build 28 list. First step, before any change: list every read and write of `G.room` inside the build screens (`openBuild`, `V.build`, placement, undo, stock) and write the list into `release-31.md`.

### Previous pass · Build 29 · Sports by gender, interior audit, no divert jump

**[VERIFIED 2026-12-23]** Stages 486–488 continue build 28, chosen from `PLAN.md`. Assembly, `npm run build`, two new check scripts, one extended and twelve older ones were run; see `release-29.md`. Standalone 21,579,146 bytes. **[INFERRED]** 76% for this pass (228 / 3). Not whole-game completion.

| Stage | Est. | Delivered and checked | Remaining |
| --- | ---: | --- | --- |
| 486 · Sports by gender | 72% | Stage 386 had already given every sport Women's, Men's and Open rosters. Tackle football no longer has an Open bracket: public games alternate Women's and Men's and everyone on the field is of that league's gender; the player enters the bracket for their gender, and a saved Open football registration is settled. Cheer squads follow the two real divisions: a woman is on an All-Girl squad of six women; anyone else is on a Co-ed squad. Nobody is locked out. | Flag football and the other five sports keep Open by choice. Pick-up games in the park are still mixed. Cheer has no choice of division. The cheer panel says which division; nothing else in the interface explains it. Residents' own sports careers were not looked at. |
| 487 · Interior audit | 78% | A probe walked all 1,069 rooms, 196 distinct layouts: no overlapping footprints, nothing outside the grid, the entrance clear, every object reachable, no spawn inside furniture. It found a fault of my own: indoor rain (475) and surf (481) were placed by an interior door, usually the washroom's, and 26 layouts have none. Both now use the street entrance. The audit is kept as a check. | The audit does not look at what is drawn: clipping, floating or misaligned models, wall and window placement, lighting. Rooms edited by the player are not covered. |
| 488 · No divert jump | 78% | An ambulance held up for 14 seconds was moved straight to the scene, a rule from when units started 58 m away; since 473 that could be hundreds of metres. It now pulls out round the vehicle in front, and after 14 seconds either stages where it stands if the crew can walk in, or edges through at a crawl. Forced hold-up test added; the failing leg passed in 18 runs after the fix. | Edging through passes through the blocking vehicle for a moment. The player's own "Take detour" still skips time and moves the unit. The fire engine and the valet have their own rules and were not changed. |

**Exact next step · 489.** NPCs on the stairs, from the build 28 list. No system moves an NPC between floors today: household members are skipped by `syncNPCs`, and visitors are placed in the player's room. First step: log, for one evening in a three-floor home with two household members, which room each is in every minute and what set it.

### Previous pass · Build 28 · Walked stairs, clear air

**[VERIFIED 2026-12-23]** Stages 484–485 continue build 27. Assembly, `npm run build`, two new check scripts and eleven older ones were run, one of which failed once in three runs; see `release-28.md`. Standalone 21,577,043 bytes. **[INFERRED]** 71% for this pass (142 / 2). The request had about fifteen parts; two were built. Not whole-game completion.

| Stage | Est. | Delivered and checked | Remaining |
| --- | ---: | --- | --- |
| 484 · Walked stairs | 68% | The 1.6-second climbing cutscene is gone. The player pushes into a floor's door, walks the doorway, picks the flight up or down in the hall, and climbs or descends with the stick, at a walk or a run, stopping or turning back on any step. Holding the direction carries on up through every floor. Upstairs and Downstairs buttons walk the same route and still run their callback; touching the stick takes over. | The player is on a rail: three straight segments, not free movement in a hall. The floor still changes as a cut at the half landing. Household members and visitors still change floors without walking. No elevators exist. The follow camera on the stairs was looked at once, not tuned. Touch was not tried. |
| 485 · Clear air | 74% | Far edge on a clear day 355 → 519 m; haze begins at 311 m instead of 99 m. Rain and mist keep their old far edge. The frame-pace limiter still pulls the edge in on a slow machine and can now let it out to 520. | Draw cost at the test street rose from 4.8 to 7.0 ms on the software renderer here; real hardware unknown. Night, the expressway deck and the coast were not looked at. Nothing was done for CPU or memory. |

**Exact next step · 486.** Sports by gender, deferred from builds 25, 26 and 27: write down who may try out and who is generated on each roster in `clubs141` and `cheer140`, then change football and cheer as the build 25 request describes. If the owner would rather the build 28 list continue first, the next item there is NPCs on the stairs.

### Previous pass · Build 27 · Cloud ladder, surf, screen power, Kerbside valet

**[VERIFIED 2026-12-23]** Stages 480–483 continue build 26. Assembly, `npm run build`, four new check scripts and fifteen older ones were run, two of which fail for reasons recorded in `release-27.md`. Standalone 21,572,471 bytes. **[INFERRED]** 66% for this pass (264 / 4). The request had about fourteen parts; four were built, and that is why the plan below is long. Not whole-game completion.

| Stage | Est. | Delivered and checked | Remaining |
| --- | ---: | --- | --- |
| 480 · Cloud ladder | 60% | Four tiers per platform shaped like the services they parody: 5 / 50 / 200 / 2,000 MB for $0 / 1 / 3 / 10 on FruitCloud, 15 / 100 / 200 / 2,000 MB for $0 / 2 / 3 / 10 on Link One; yearly is ten months; photo room 4 to 10 by tier; a line on each card saying what the tier is for. Existing subscribers keep their tier number and pay less for more. | No new restriction is enforced: sharing, backup size and upload rules are as they were. Photo counts stay small because photos live in the save file. Device backups do not yet count against the quota the card says they share. Nimbus unchanged. |
| 481 · Surf | 68% | The sea carries inland and fades by about 260 m, loses its hiss first, drops by more than half behind a building, comes from the side the water is on, and is faint through the door of a seafront room. Inland rooms and streets are silent. | Not heard. One line-of-sight ray, east or south only. The river, pools, fountains, wind and gulls are untouched. Open windows and cars by the beach use the old door figure. |
| 482 · Screen power | 66% | A television is off until the remote is picked up, stays on and lit in the room after it is put down, shows a dark screen with a standby light when switched off, keeps that across a save, and goes to standby after four hours without input, except the tube set. A computer display sleeps after ten idle minutes and wakes on a key. | A set left on uses no electricity and makes no sound. The computer's 3D monitor does not go dark. Phones, tablets, consoles, radios and stereos untouched. No user setting for the timers. |
| 483 · Kerbside valet | 70% | "Deliver" is now a named valet who goes to the car, adds fuel, inflates a flat or has a wreck made roadworthy, then drives it through traffic and signals to a legal kerb near the player, gets out, hands over the key and walks away. 705 m in 99–127 s with no position jump over 0.64 m. From home storage, across a reload, unattended handover, and refund when it fails. | No phone app; it is ordered from My vehicles. The valet's own trip to the car is a wait, not a visible journey. No tow truck: a wreck is repaired where it stands. The player cannot cancel. Pauses while the player is indoors. A stored car at a home with no driveway is placed on the kerb unseen. |

**Exact next step · 484.** Sports by gender, deferred from builds 25 and 26: write down who may try out and who is generated on each roster in `clubs141` and `cheer140`, then change football and cheer as the build 25 request describes.

### Previous pass · Build 26 · Easy drive, Sport on right Shift, service desk

**[VERIFIED 2026-12-23]** Stages 477–479 continue build 25. Assembly, `npm run build`, two new check scripts and fourteen older ones were run; see `release-26.md`. Standalone 21,556,106 bytes. **[INFERRED]** 71% for this pass (213 / 3). Not whole-game completion.

| Stage | Est. | Delivered and checked | Remaining |
| --- | ---: | --- | --- |
| 477 · Easy drive | 75% | Left Shift is a relaxed, lawful pace: peak 2.7 m/s² and 2,818 rpm against 5.8 and 5,489 with it off, no lamps, never over the limit in a minute of city driving. A 12 m junction gap no longer lets the car surge. A lower zone ahead is met by lifting off 84 m out. The foot varies with stress, fatigue and skill and is equalised across cars. | Curves, the expressway deck, rain, motorcycles and cruise control were not driven. The look-ahead is a straight line. Traffic lights are not anticipated. |
| 478 · Drive modes | 70% | Right Shift is the car's sport setting where it has one: 27 models by counterpart name, a tuner map after a stage 2 modification, Tow/Haul wording on trucks. Exclusive with Easy drive. Sport holds gears and opens the exhaust; Eco shifts earlier. Sprint on foot unchanged. | Touch has no one-tap Sport. No launch control, no traction setting, no mode memory per car beyond the existing field. Sport's handling is the existing torque figure. Not driven by a person. |
| 479 · Service desk | 68% | Repair order, nine-line inspection read from the car's own state, every job priced as labour and parts to the dollar at unchanged prices, bay time on the city clock, one charge on completion, invoice. Owner's list shows the same inspection in a line. Desktop and 390 px touch. | No service history, appointment, drop-off and pickup, loaner or waiting room. Brakes and battery health are not simulated, so not listed. Tires and body sections still open their own pages. A phone app for the car was not built. |

**Exact next step · 480.** Sports by gender, carried from build 25: in `clubs141` and `cheer140`, write down who may try out and who is generated on each roster and sideline, then change football and cheer as the build 25 request describes.

### Previous pass · Build 25 · Response origin, dented bodies, indoor rain, first move

**[VERIFIED 2026-12-23]** Stages 473–476 continue build 24. Assembly, `npm run build`, four new check scripts and twelve older ones were run; see `release-25.md`. Standalone 21,541,796 bytes. **[INFERRED]** 66% for this pass (265 / 4). The request had about a dozen parts; this pass covers four, and that is counted against the estimate rather than left out of it. Not whole-game completion.

| Stage | Est. | Delivered and checked | Remaining |
| --- | ---: | --- | --- |
| 473 · Response origin | 75% | Mercy EMS leaves the Mercy General curb and Engine 4 leaves and returns to Fire Station 4 by road, with no position jump over about 1 m a step. Reload en route, a call next door and a network with no route are covered. | The parked ambulance at Mercy stays in its bay while another answers. The title film keeps the short approach. The player's own wait as a patient was not played. Tow trucks, couriers and cabs not audited. |
| 474 · Dented bodies | 70% | 32,700 body points a frame reused, identical to the fold equations in five views. Panel cutting on a first dent spread over frames. Settled frame 12.8 against 14.8 ms; worst first frame about 100 → 50–65 ms. | The second or so of springing after a hit still folds every point. Real hardware. Pile-ups of more than six close cars. |
| 475 · Indoor rain | 65% | By building: sheds drum low and loud, shopfronts patter, quiet halls a fifth of that. Placed by the door from where the player stands and looks; louder near it. | Not heard. No window positions, only the door. Thunder, awnings, upper floors, other indoor sounds by room. |
| 476 · First move | 55% | A male resident asks for a kiss or a date on most days, a female resident mostly waits for a male player; other pairs unchanged; flirting always opens both. | One rule in one function. Messages, calls and plans outside a conversation, and the player's own partner in the household, are untouched. Sports rosters not started. |

**Exact next step · 477.** Sports by gender, as asked. In `clubs141` and `cheer140`, list for each league and squad which genders can try out and who is generated on the roster and sideline; write the table into `release-26.md` before changing anything, then make football rosters men's, add the women's flag league if absent, and keep cheer squads as the request describes.

### Previous pass · Build 24 · Limiter, gears, engine voices and road noise

**[VERIFIED 2026-12-23]** Stages 468–472 continue build 23. Assembly, `npm run build`, `soundChecks470.py` and eleven older checks were run; see `release-24.md`. Standalone 21,535,745 bytes. **[INFERRED]** 70% for this pass (350 / 5). Sound is measured, not heard: that caps 470 and 471 however good the numbers look. Not whole-game completion.

| Stage | Est. | Delivered and checked | Remaining |
| --- | ---: | --- | --- |
| 468 · Limiter governor | 80% | Holding the limit reads 14–19% throttle, no lamps. A lower zone is entered at 2.4–4.6 m/s² with lamps instead of 8; a small excess is lift-off only. No speeding clock while slowing. | Cruise control with the limiter, bikes and electric cars, a patrol actually watching a zone entry, wet roads. |
| 469 · Shift schedule | 75% | Gears follow pedal and each engine's rev range. 32 km/h D3 1,820 rpm, 48 km/h D5 1,634 rpm, flat out 1-2-3-4, kickdown, no hunting on a 24-point grid, bus under 2,500 rpm. Dial reads the same crank speed. | Sport and motorcycle ranges in play, road-trip path, shift feel by ear. |
| 470 · Engine voices | 65% | Firing-order waves for eight layouts, 37 models mapped to counterparts, idle 25 dB under flat out (was 22 with the limiter cruise 2 dB under flat out), tone over noise in five states, diesel knock, turbo, hybrid sleep. | A listening pass on speakers and headphones. Passing traffic and electric cars keep the old voices. |
| 471 · Road noise | 70% | About 9 dB a doubling: −78 / −64 / −53 dBA at 20 / 48 / 100 km/h (was −68 / −63 / −55), centroid 430 Hz (was 1,300), under the engine in town and level with it at 100. | Wet, dirt, flats and bent mounts after the change; passing traffic's tire noise; by ear. |
| 472 · Steady work | 60% | Voice automation calls per tick 35 → 1.2–1.4. Traffic limit lookups 92 → 17 a step, about 0.18 ms of a 4.6 ms step. Heap flat over three loops. | No frame-rate gain shown on real hardware. Rendering not profiled: the test GPU is software. Walker and index costs untouched. |

**Exact next step · 473.** Listen. In the game, Debug → Current car and Spawners: Camara, Vandal R/T, Iron 900, Sprinter and Aura H; idle, 30 mph at the limiter, flat out to 60, lift off. Write down what sounds wrong against `log/release-24.md` → Mix table before changing any constant.

### Previous pass · Build 23 · Minimized needs, debug pages and road feel

**[VERIFIED 2026-12-23]** Stages 462–467 continue build 22 from repository snapshot `b898a1e`. Assembly, `npm run build`, the two new check scripts and ten older ones were run; see `release-23.md`. Standalone 21,523,550 bytes. **[INFERRED]** 73% for this pass (440 / 6, rounded). Recalculated from what was actually tested, not from code volume; not whole-game completion.

| Stage | Est. | Delivered and checked | Remaining |
| --- | ---: | --- | --- |
| 462 · Resident cab after reload | 60% | `passengerChecks.py --sweep` passed once and `local()` once more on the build 22 source, then `local()` six times after 463–467. Trip ends near step 2,130 of 3,200. The check now prints the last positions if it fails. | The build 22 failure was not reproduced, so its cause is unknown. Other seeds and pickup points. |
| 463 · Minimized needs readout | 85% | One status line and a ten-segment strip by default; tap cycles strip, labels, icons. Clear of the minimap at five sizes in all three views. | Room view, linked navigation, physical phones, large text. Toast offset in portrait still assumes the tall readout. |
| 464 · Debug · Current car | 80% | Condition, fuel, upgrades, four tire records, body reset, paint. Service and hired vehicles read only. | Bikes, electric models, edits while moving, touch layout. |
| 465 · Debug · Spawners | 70% | Parked and registered vehicles survive reload; a known resident; scenes through the street-life owner; removal. | Service bodies driven, crowded streets, the resident's return to schedule, touch. |
| 466 · Debug · Social media | 75% | Audience-checked likes and notices, due reactions, follow cap, sweep keeps own and saved posts. | Blockline boards, two playable residents, desktop view after a sweep. |
| 467 · Road feel | 70% | Tire and mount condition raise driver stress and lower comfort; healthy car 0; switches, passenger and standstill. | A real route, park assist, bent mounts, balance against other stress sources. |

**Exact next step · 468.** In `edits/foldChecks463.py` add a room case and a linked-navigation case: `enterLot('home')` and a GPS route, at 390 × 844 and 320 × 568, strip view. Assert `#state443` clears `#radar-btn`, `#map448` and `#maneuver389`, then lower `--after447` for the strip only if the toast still clears it.

### Previous pass · Build 22 · Phone storage, cab seats and local sound

**[VERIFIED 2026-12-19]** Stages 451–461 continue build 21. See `release-22.md` for evidence and the incomplete resident trip. **[INFERRED]** 79% for this pass (865 / 11, rounded). Estimates reflect tested scenarios, not code volume or whole-game completion.

| Stage | Est. | Delivered and checked | Remaining |
| --- | ---: | --- | --- |
| 451 · World labels | 80% | Screened marker rectangles against both needs layouts and navigation. | Dense labels and physical taps. |
| 452 · Photo slots | 95% | Successful upload frees a local slot. Full cloud, offline, partial sync and reload checked. | Spare-phone migration. |
| 453 · Photo library | 90% | Separate counts and offline copy controls tested on both phone families. | Cross-device resets. |
| 454 · Back seats | 85% | Seat choice, curbside boarding, player dispatch and fares. | Obstructed rear doors. |
| 455 · Passenger view | 80% | Shared seat position for cabin and phone, tested camera and hail paths. | Steep approaches. |
| 456 · Seated appearance | 70% | Detailed nearby hair, headroom and seated motion. | Passenger cut visibility at all angles and transitions. |
| 457 · Curb wait | 50% | Resident waits outside the turn path and boards. | Resident ride did not finish after reload. |
| 458 · Foot contacts | 80% | Phase-driven positional contacts, footwear and bare feet. | Crowds, assistive devices and rapid direction changes. |
| 459 · Water sources | 80% | Separate coast, river and fixture signals; timed sink check. | More interiors and transit transfers. |
| 460 · Tire mix | 80% | Dedicated slider and slip-sensitive tire levels. | Wet stops on physical speakers. |
| 461 · Cabin sources | 75% | Directional engine, exhaust and accessory cues; audio routing checks. | Listening tests across vehicle classes. |

**Next: 462** · trace Kai's cab after reload using `passengerChecks.py` as described in `../PLAN.md`.

### Previous pass · Build 21 · Needs during play

**[VERIFIED 2026-12-19]** Stages 443–450 continued build 20. See `release-21.md`. **[INFERRED]** 86% for this pass only (690 / 8, rounded). Recalculated from the eight estimates below. Repeated checks of state and rendered geometry carry more confidence than a single successful scene. Neither this average nor the viewport count is a whole-game completion estimate.

| Stage | Est. | Delivered and checked | Remaining |
| --- | ---: | --- | --- |
| 443 · Live needs | 95% | All nine NEEDS entries plus stress and existing vitals. Compared percentages with Life and checked an offline new game. | Outlier save imports and larger text. |
| 444 · Need signals | 85% | Low, very low, urgent, multiple emergencies, change indicators and optional shortcut. Real snack, water, sleep and bathroom checks. | Long shifts, fast-forward and simultaneous critical health. |
| 445 · Display fit | 85% | Both layouts tested over 72 viewport sizes, including driving with phone navigation. | Physical notches and browser zoom. |
| 446 · Meter glance | 85% | Tap or hover for the full name and feeling. Switching residents cleared previous trends; checked reload and toggle persistence. | Screen-reader and controller trials. |
| 447 · Activity HUD | 80% | Checked dialogue, shift captions and an incoming greeting against the instrument. | Long multi-choice conversations and dedicated-view exits. |
| 448 · Room instruments | 90% | Moved narrow indoor map access beside clock controls. Checked Map, seated TV, live viewing and resumed activities. | Crowded shared housing. |
| 449 · Room tap clearance | 80% | Checked projection and fridge taps on short and tall phones. Fixed the stress label at 568 × 320 and 640 × 360. | Other floor plans, hand-rotated views and floating labels. |
| 450 · Inspection framing | 90% | Prior plan item: measured Camara and Rescue 350 pixels against both arrows and the canvas at 18 angles on two phone sizes, before and after repair. | Wider fleet and non-WebGL rendering. |

**Exact next step · 451.** At Fairmount Park, reproduce a world nameplate partly behind Needs at 390 × 844. Compare both layouts and 320 × 568. Keep drawn text, arrow and tap area together without moving an essential exit or GPS cue. See `../PLAN.md`.

### Previous pass · Build 20 · Wheel clearance, impact repair and sound

**[VERIFIED 2026-12-19]** 433–442 built on 432. Standalone size: 21,442,982 bytes. See `release-20.md` for the test evidence and limits. **[INFERRED]** 81% of these ten stages only, recalculated as 810 / 10. Reproducible multi-model tests carry more confidence than individual samples. Audio measurements do not establish perceptual quality.

| Stage | Est. | Delivered and checked | Remaining |
| --- | ---: | --- | --- |
| 433 · Mercy receiving curb | 85% | Two ambulances waited for access, resumed and delivered separate patients. Checked 30 and 60 Hz, chart identity, cot clearance and admissions. | Repeat both feeds at both rates with sustained pedestrian traffic. |
| 434 · Wheel clearance | 90% | Body openings and running gear share axle geometry. Tested inside steering angle, forward and reverse roll, and 42 enclosed models. | Dedicated coach, emergency variants and open rides. |
| 435 · Impact location | 85% | One contact patch informs both vehicles. Confirmed opposite corners, correct lamps, distinct second strikes, tire and mount damage, reload and old panel data. | Multi-car pileups and glancing scrapes. |
| 436 · Panel flex | 75% | Damped shell over rigid vehicle bounds. Sampled elastic response, settling, persistent creases and damaged bumper geometry. | Severe sequential folds, not structural collapse. |
| 437 · Body & suspension | 85% | Rotating vehicle inspection, itemized panel and alignment work. Tested cancellation, costs, full workshop service and separate leaking tire on desktop and touch. | Check narrow screen framing and interrupted repair jobs. |
| 438 · Liners and tire contact | 85% | Checked cabin underside clearance, flat contact, display scale, distant model and doors across 336 body configurations. | Continuous full steering sweep on uneven terrain. |
| 439 · Vehicle audio | 80% | Engine load, transmission, tire grip, weather and cabin mix. All 50 model inputs finite; measured drive and pause output. | Long-drive and low-end device listening tests. |
| 440 · Mechanical cues | 75% | Belt, ignition, gear, horn, impact, lens and airbag cues observed in a controlled drive. | Meter simultaneous strikes, work tools and individual wiper cycles. |
| 441 · Passing traffic | 80% | Two moving emitters and one response siren. Verified approach, departure, stereo reversal and pursuit end. | Dense junctions, tunnels and occlusion around corners. |
| 442 · Room ambience | 70% | Powered fan, open window, rain and room reflections. Metered a home outage and visited eight interiors. | Speaker and earbud comparisons, longer room transitions. |

**Exact next step · 443.** At 375 × 812 and 320 × 568, open Vehicles → Body & suspension for a damaged Toyoda Camara. Check the front tires, plate, rotate buttons and full model at each angle before and after refitting. Repeat with the Forde Rescue 350. Keep this separate from actual tire/body intersection tests.

### Previous pass · Build 19 · From the roadside to Central Station and Mercy

**[VERIFIED 2026-12-19]** 425–432 built on 424. Offline file: 21,381,597 bytes. Continued the one-patrol regression in the separate title town. Checks and boundaries: `release-19.md`. **[INFERRED]** 81% of this response sequence, not of the game. Recalculated as the rounded mean of the eight estimates below. Repeatable end-to-end checks count more than a controlled example; one working route is not evidence for every street.

| Stage | Est. | Delivered and checked | Remaining |
| --- | ---: | --- | --- |
| 425 · Dispatch queue | 90% | Prioritize urgency, wait and available travel time. In the two-street test a disabled unit stayed put, two callers stayed distinct and relief crossed a basketball cut. | Long queues and simultaneous priority ties. |
| 426 · Custody relief | 80% | Require corroboration and officer contact. Tested driver-only report without penalty, failed boarding with on-foot supervision and a fuel loss in transit. The new car carried the same person and case. | Repeat failures during one handoff and inaccessible doors. |
| 427 · Central Station intake | 85% | Two trips used separate curb stops. Both officers and passengers walked to intake before booking. Checked one dismissal and one conviction, with repeated updates and no duplicate charges. | All curb spaces occupied at once. |
| 428 · Cruiser doors | 80% | Front officer and rear passenger use separate hinges and seated poses. Checked boarding reversal, exiting, returning and the stationary disabled cruiser. | Tight roadside clearance, more viewing angles. |
| 429 · Witness and care continuity | 80% | A helper stays with the incident, moves aside and can speak to police. Care advances on elapsed town time, not lighting changes. Observed one hospital admission, recovery progress and discharge after a feed change. | Longer observation of returning residents. |
| 430 · On patrol view | 85% | Optional unit, area and current action follow the scene without personal data. Checked desktop and mobile spectator views. Moved the status below the controls on narrow screens after locating a 600 px overlap. | Physical devices with notches and larger text. |
| 431 · Ambulance access | 75% | Check scene occupants even off camera. Measured the detour and a blocked approach that ended in a walk from a safe stop, without skipping straight to arrival. | Two crews approaching the same obstruction. |
| 432 · Crew handoff | 75% | Crews leave the cab, assess, lift, roll and load through opening doors. Followed the patient through Mercy intake with clear and obstructed access at 20 and 30 Hz respectively. | Dense foot traffic, sharp turns and simultaneous cot routes. |

**Exact next step · 433.** Start from `radioChecks425.reel_page()`. With two active EMS calls, obstruct the last usable curb at Mercy before the first van arrives. Compare the same approach on On patrol and basketball. Check crew separation, continuous patient motion, a reachable walk and exactly one admission per patient. Do not substitute elapsed time for arrival.

### Previous pass · Build 18 · Household privacy, loose balls and patrol continuity

**[VERIFIED 2026-12-19]** 420–424 built on 419. Offline file: 21,348,444 bytes. `cityChecks424.py`, `cityChecks419.py`, the existing sports, diary, service, City Hall, safety and specialist checks, and direct Chromium probes. See `release-18.md`. **[INFERRED]** About 85% of these five fixes, not of the entire game.

| Stage | Est. | Delivered and checked | Remaining |
| --- | ---: | --- | --- |
| 420 · Audience at delivery | 90% | Queue intent rather than reply text. Recheck both people at delivery; derive badges and previews from surviving reactions. Switched residents, withdrew access, reloaded and compared saved, search, phone Messages and desktop Activity. Only the still-authorized resident replied. | Long threads and simultaneous edits on paused devices. |
| 421 · Personal lines | 85% | Scoped messages, appointment alerts, service receipts, calendar and reminders. Checked shared read-only events, Family tasks, private entries, owner-only 311 completion and opening the ticket from Messages. | No reliable recipient for some old shared saves; keep ambiguous private mail unassigned. |
| 422 · Pickup handoff | 85% | Finish abandoned throws without moving the ball to a new receiver. Loose balls rebound off obstacles and players return to the line for a restart. Checked Liberty at 30 and 60 Hz, court inbound, soccer throw-in, and leaving 8× viewing at Westside. Six-sport fixture, score and motion checks passed. | Crowded corners, full-time exits and a receiver leaving while a ball is against a fence. |
| 423 · On patrol | 85% | Keep active calls running across title broadcasts. Separate helpers and cruisers; animate stepping out, walking and boarding. Two controlled injury calls reached distinct transports. In another run the call progressed during basketball and the camera returned to the same responding unit. | Disable a cruiser midway through a call, then compare replacement response and hearing results. |
| 424 · Addressed receipts | 85% | Health and individual court notices use the intended line. Reproduced a visible specialist booking and missing history after switching; booking, reminder, missed appointment and one history entry now stayed with the original patient over two reloads. | Longer household rotations, changed phone and closed cases. |

**Exact next step · 425.** Start with `cityChecks419.py`’s controlled crash. Give two calls one available unit, disable it before officer contact, then free a replacement while watching a title sports feed. Check for duplicate dispatch, statements, booking or court action. A report alone is not a verdict.

### Previous pass · Build 17 · Local conversations, sports restarts and roadside response

**[VERIFIED 2026-12-19]** 414–419 built on 413. Offline file: 21,336,411 bytes. `cityChecks419.py`, `motionChecks368.py` (114,360 samples), `leagueChecks.py`, `sportsChecks369.py` and direct Chromium checks. See `release-17.md`. **[INFERRED]** About 80% of this focused pass, not whole-game completion or a claim of full real-world coverage.

| Stage | Est. | Delivered and checked | Remaining |
| --- | ---: | --- | --- |
| 414 · Pickup ball ownership | 85% | Fixed pass endpoint, misses, bounce, rolling friction and physical collection. Removed a receiver at Liberty while seated at 30 and 60 Hz, looked away and checked ground contact before recovery. Also checked on foot. | Obstructed or unattended balls near the fence; other sites after accelerated viewing. |
| 415 · Dead balls and restarts | 80% | Baseline inbounds and rebounds, keeper returns and goal kicks, board deflections and face-offs, fouls and fielding returns, carried or relayed football spots. Six sports checked for continuous possession boundaries, score parity, live, replay and title playback. | Not a full rulebook. Check long sprint speeds and full-time exits. |
| 416 · Title-town traffic | 80% | Moved the beach group off the through lane. Drivers brake, witnesses can call, help or confront, and officers check evidence. Controlled minor and serious impacts, medical dispatch, no available patrol, citation and booking. Advanced the separate town clock through a hearing. | Multiple simultaneous collisions and long pursuits with camera cuts. |
| 417 · Resident sources and audiences | 80% | Daily Palm reports versus witnesses, posted prices, released media, set attendance, scores and completed visits. Tested private venue exclusion, mutual trust changes, reload, organic replies and saved posts. | More varied conversations and cross-household delivery checks. |
| 418 · Loop | 85% | Phone, desktop and web use shared post IDs. Checked search, activity, saved posts, repost, draft, profile, hide/undo, reply, Messages link and story expiry. | Longer threads and accessibility at extreme text sizes. |
| 419 · Blockline | 80% | District board, questions, following, market comparison and public pages. Checked installation, reload, web posting, price links, desktop and narrow phone layouts. | More place-specific answers and midnight inventory turnover. |

**Exact next step · 420.** In a two-person household, queue a reply to a friends-only post, switch residents and withdraw access before delivery. Check badges, phone, desktop, search, Messages and reload against the original audience. Then resume the other open 414–419 checks in `PLAN.md`.

### Previous pass · Build 16 · Live sports and spectator seating

**[VERIFIED 2026-12-19]** Recovered build 14 plus stages 408–413. The earlier turn's 400–407 are not in this assembly. `out-on-parole.html`: 21,246,131 bytes. Chromium: `leagueChecks.py`, `sportsChecks369.py`, `motionChecks368.py` (114,360 samples on the final run) and direct desktop/touch checks. **[INFERRED]** 85% of these six spectator stages, not whole-game completion. Staff rules are fictional Palmera venue policies.

| Stage | Est. | Delivered and checked | Remaining |
| --- | ---: | --- | --- |
| 408 · Live clock | 95% | Walking, sprinting and stopping tracked three seconds of match time over three seconds of simulation in all six sports. Checked kickoff, late joins, game-speed controls and title feeds. | Stress overlapping scheduled travel. |
| 409 · Aisles and spectator access | 90% | Venue and GameDay links, row diagram, pin, arrivals and perimeter walks. Tested six venues with no phone power. | Crowded or obstructed routes. |
| 410 · View from the row | 90% | Seat camera, pan, zoom, follow, row change, cheering, clean view, stand up and confirm skip. Tested touch and desktop, including 320 px portrait and short landscape. | Sightlines behind moving crowds. |
| 411 · Guest services and security | 75% | Venue-specific posts, directions, field warnings and walk-outs. Checked first and repeat entry, saved exclusion and staff calling dispatch for a separate witnessed incident. No automatic arrest for crossing a line. | Simultaneous intrusions and staff handoffs. |
| 412 · Gates and signs | 80% | Court, rink, park and stadium signs on existing structures, step picking and gate identification. Tested four Westgate pitch exits. | More obstructed-angle and lighting checks. |
| 413 · Open seating | 80% | Sit between games, rest, optionally wait, keep the row at kickoff, return to a walkable aisle after reload. Tested six live transitions and both waiting paths. | Off-hours catch and retrieval continuity. |

**Exact next step · 414.** At Liberty Ballpark 15 city minutes before first pitch, follow an informal throw from the front bench. Remove the receiver mid-flight, turn away and back, then compare contact, resting position and pickup against the same interval from the top row before changing the ball solver.

### Previous pass · Build 14 · City Hall and phone charging

**[VERIFIED 2026-12-19]** Chromium sessions used the existing simulation. **[INFERRED]** Estimates below are scoped to this request only, averaging 80%. These are fictional game services; nothing goes to a real agency.

| Stage | Est. | Implemented / observed | Remaining |
| --- | --- | --- | --- |
| 393 | 85% | City Hall on handset and computer, browser and counter. Directory, appointment, Calendar, change/cancel and in-person check-in exercised. | Simultaneous household bookings and queue priority. |
| 394 | 80% | Service map tied to station catchments, addresses and closures. Charging location and district outage paths exercised. | Check simultaneous meter work and feeder damage. |
| 395 | 75% | 311 receipt, assignment and completion times, notes, photos, sanitation and utility links. Observed timed lighting messages. | Physical street crews and repairs aren't modeled by the receipt. |
| 396 | 80% | Non-emergency intake, matching witnessed incidents, safety blocks, terminal help phone, reload and separate residents’ reports tested. | Check household notice privacy outside the portal. |
| 397 | 90% | 456 adapter/limit scenarios across 19 phones. Finite pack, sleep, outage, ignition, save and old daily-use import tested. | More simultaneous loads and thermal tests. |
| 398 | 80% | Tested all ten public counters, wall cutoff, unplug, spare handset, pack refill, computer and notebook transfer with 20% reserve. | Old download check expects the removed instant top-up. See PLAN. |
| 399 | 70% | Inspected native battery graph, selected four-hour range, automatic charging toggle, reload, noon/midnight minute carry and charging-only cloud backup. | Midnight date rollover and both OS layouts under long labels. |

### Previous pass · Build 13 · Larger streets, driving, farming and housing

**[VERIFIED 2026-12-19]** `npm run env:check -- --full` reproduced the assembled HTML and matched the 21,092,219-byte portable file. Tests below used the game in Chromium. **[INFERRED]** Estimates average 80% for these six stages only.

| Stage | Est. | Checked | Remaining |
| --- | ---: | --- | --- |
| 387 · Save survey | 85% | Grand bend, paid bay, pins, room coordinates, 16 expressway directions, ride, crash and rescue, two reloads | More active deliveries and legacy saves |
| 388 · Corridors | 75% | 132 m blocks, 1,322 road links, 284 avenue links, 96,506 samples, entrances, parking, border and farm route | Wider rural network, traffic at merges and crossings |
| 389 · Driver projection | 90% | Parked pairing, turn card, Maps, heading lock, power, cable, reload and touch controls on both OS families | Longer routes, interrupted calls and mixed navigation modes |
| 390 · Growers | 75% | Walk to all three beds, cancel, sow, irrigate, compost, weather, crop loss, inventory, dock limit and one paid sale | Larger farming and distribution simulation |
| 391 · Upstairs | 85% | 432 upper floors, 420 proposals across 34 plan/window combinations, undo, cost, canceled work, desk, sticky, sleeping monitor and storage after reload | Further custom drawings and household occupancy |
| 392 · Garage | 70% | Fixed rear pads, occupied bays, shared lock, charging interlock, cabinet transfers, fitting, workbench use, finish and address persistence | No unrestricted placement in vehicle paths; more equipment and service workflows |

**Next:** `Memory/PLAN.md` → 393. Existing patrol and collision regressions passed on the larger map. The remainder of the broad request is not complete.

### Current pass · Build 12 · Interiors, patrols, collisions and teams

**[VERIFIED 2026-12-19]** Version Beta AE 0.1A 12. `npm run env:check -- --full` matched all 368 numbered edits, hosted source and the 21,035,417-byte standalone. Folder 13 preserves build 11. **[INFERRED]** 60% average of these eight areas, not test coverage. The city and procedures are fictional, not a statement of law.

| Stage | Est. | Delivered and checked | Remaining |
| --- | ---: | --- | --- |
| 380 · Placement | 75% | `interiorChecks383.py` inspected 1,054 rooms and 25,771 public-side pieces, including 207 waiting units and 71 workbenches. Placement, paths, controls, blocked worktop and use of seats passed. | Player remodels, upper floors, exterior props and garages need separate surveys. |
| 381 · Restrooms | 75% | Same survey: 577 new partitioned rooms. Diner latch, handwashing, reload and interrupted water service tested. | Full outdoor buildings and concurrent queues; not a code-compliance check. |
| 382 · Nightlife | 75% | Walkable dance pads, visitor turns, staff exclusion and a six-minute player song tested at the club. | Couples, door congestion and all variants. |
| 383 · Movement | 65% | Distance-based stride, stationary feet, turns and short avoidance steps. Foot contact and guest displacement checked. | Stairs, other poses, streaming and all offscreen handoffs not exhaustively verified. |
| 384 · Patrol | 70% | `patrolChecks384.py`: existing units with civilian traffic off, no creation when disabled, assignments and foot return across reload, investigation and station transport. Controlled 34 m / 147 m / 147 m rain runs: 3.55 / 10.75 / 12.85 simulation seconds. | Blocked paths, multiple concurrent calls and long-range continuity. Other services are separate systems. |
| 385 · Impacts | 65% | `collisionChecks385.py`: mass, momentum, belt, frontal airbag, partial versus full repairs, statements, parked contact note, ambulance and reload. Insurance and utility tests also passed. | Constrained vehicle axes, one latest incident, not a full deformation or multi-party model. |
| 386 · Teams and introductions | 55% | Women’s, men’s and open programs, rosters, player-selected pronouns and teammate conversation options. Touch probe: joined Open basketball, inspected roster, simulated a varsity game and reloaded. `sportsChecks369.py` passed all six sports, training, broadcasts and contracts. | Broader roster and dialogue branch tests, midseason transfers and nonleague events. |
| 387 · Map scale baseline only | 0% | Separate runtime comparison of 114.7 m and 132 m blocks, sampled lanes and entrance clearance. **No map enlargement in this release.** | Migrate existing positions first; then align borders, city, rural plots, lane guidance, junctions and stops. |

**Next:** `Memory/PLAN.md` → 387. Protect old saves before changing any geometry.

### Current pass · Build 11 · Cloud accounts and phone setup

**[VERIFIED 2026-12-19]** Version Beta AE 0.1A 11. **[INFERRED]** 85% of the five equally weighted cloud stages, not whole-game completion or test coverage. No remote provider or real-world billing. See `release-11.md` for package verification.

| Stage | Est. | Delivered and checked | Remaining |
| --- | ---: | --- | --- |
| 375 · Platform backups | 95% | `platformChecks375.py`: 19 handsets × 19 sources × two providers. Same-family restores only, no computer installs, wrong provider, expired lists or untyped legacy lists. Stored native profiles survive migration. | Additional historical saves; a legacy list without OS provenance requires a fresh backup. |
| 376 · Native account apps | 90% | `cloudChecks376.py`: 140 layout checks, data permission, canceled and interrupted uploads, charging/Wi-Fi night backup once through reload, selection and preferences. `deviceChecks.py` covered queue reservations and battery holds. | More suspended-window and real touch-device tests. |
| 377 · Drive and storage plans | 85% | `driveChecks377.py`, `vaultChecks.py`, `profileChecks.py`: search, list/grid, paid terms, lapse, offline notebook, hotspot, duplicate file, quota abort and reviewed .bag restores. | Whole-game export still uses the game’s profile chooser. Browser storage is not a server. |
| 378 · Photos and notes | 80% | `syncChecks378.py` and `exchangeChecks.py`: shutter, local and synced capacity, favorites, wallpaper, shared print only, deletion, distinct Air device notes, clips, desktop and Jotpad. | Pawn lifecycle, simultaneous edits and near-limit saves. Older photos without device metadata use the saved active handset. |
| 379 · Tech counter | 75% | `platformChecks375.py` and `deviceChecks.py replace` passed after the counter edit. Touch probes checked default new setup across platforms, compatible choices, same-OS queue, keep, local note warning, cancel and confirmed trade-in. | Interrupt a selected older restore during service. The choice list was inspected; not every choice was purchased. |

**Exact next focus: 380.** `PLAN.md` → Byte & Co. Road G setup with a C12 backup, service interruption, stale source and renewal boundary. Earlier city and interiors backlog retained.

### Previous pass · Build 10 · Debug tools, public works and local supply

**[VERIFIED 2026-12-19]** Version Beta AE 0.1A 10. **[INFERRED]** About 44% of the current request (equal weight for the four areas below and the three unimplemented areas). Estimates are not game completion or test coverage. Prices and charges are fictional game values.

| Stage | Est. | Delivered and checked | Remaining |
| --- | ---: | --- | --- |
| 371 · Debug directory | 75% | `consoleChecks371.py`: 22 sections on keyboard and touch. Bounds, single-number undo, biology, license status, registration, lease inventory, batteries, outage controls and session reset after reload. | Audit missing subsystems; not every editor action or saved-state combination was tested. |
| 372 · Utility districts | 80% | `worksChecks372.py`: 12 yards, intercom and confirmed vandalism, collision review, interrupted laundry, one prepaid order through a repair, browser reporting and restoration. Gate inspection no longer exposes network demand. | Overlapping scheduled and emergency repairs, interrupted shifts, additional outage districts. |
| 373 · Sanitation | 80% | `sanitationChecks373.py`: 280 cart placements, kitchen waste, sorting, collection calendar, holiday delays, extra stop and refund, overflow and compost voucher redemption. | Test address changes during collection and extend business refuse handling. No citywide fleet simulation claimed. |
| 374 · Freight and prices | 75% | `freightChecks374.py`, `deskChecks352.py`, `retailChecks357.py`: 254 distances, 11 supply lines, 37 grocery stops, dock shifts, till reservations, one refund, rain and outage delays, 23:59 hot-food vs water cancellation after reloads, seven-day settlement and hot-weather shopper choice. | Wholesale trips use route distances and timed manifests, not physical trucks. Compare competing orders and the interrupted NPC purchase case. |

**Next focus: 375.** The connected dashboard and in-play radar were compared on desktop and portrait/landscape touch. The radar still uses the ordinary circle. Driver projection, road widening and rural/farm expansion are outstanding, with reproductions in `PLAN.md`. No work on those features after the deployment cutoff.

### Previous pass · Build 9 · Patient services, sport and object placement

**367–370 assembled · estimated 56% of this request** (not whole-game completion). **[VERIFIED 2026-12-19]** `Version Beta AE 0.1A 9`. The staged estimates below are **[INFERRED]**, including the two unimplemented areas as zero. The request and release paths are recorded in `Memory/PROMPTS.md` and `Memory/BUILDS.md`.

| Stage | Est. | Delivered and checked | Remaining |
| --- | ---: | --- | --- |
| 367 · Mercy Health | 85% | General care before electives. Rehabilitation, counseling, plastic surgery, skin and speech share one specialist list. `mercyChecks367.py` passed phone and PC appointments, calendar, duplicate guard, reception, preview, history, missed visit and battery tests. | Concurrent household reservations, interruptions and full recovery cycles. |
| 368 · Ball and player motion | 80% | World-space release and reception, field orientation, grounded snaps, pitch transitions and park possession. `motionChecks368.py` checked 114,360 field samples across six sports plus a departing pedestrian. | More play-boundary checks under manual control and slow rendering. Samples do not prove every animation. |
| 369 · GameDay and careers | 85% | Shared fixtures, coaches, officials, captions and opt-in commentary, varsity divisions and Premier contracts. `sportsChecks369.py` covered schedule, charge interruption, drill and Fitness log, 8,316 calls, standings and contract closure. | Full natural seasons and simultaneous broadcast comparisons. Promotions tested with supplied scores, not a full season played by hand. |
| 370 · Street geometry and desktop power | 86% | `streetChecks370.py` checked 562 sign bounds including 453 retail plates, 24 rendering samples, four park benches and collision, desktop search and shutdown, reload, four OS families and two devices on one desk. | More low-light sight lines, cutaways and device handoffs. |

**[VERIFIED 2026-12-19] Survey only, not shipped features:** 201 multi-floor parcels with 272 upper levels. No initial grid/path failures; 64 levels reported no clear panes. Observed the current upstairs editor and shared two-bay garage. No new layouts, purchase logic or garage tools were added before the deployment cutoff.

**Exact next step · 371.** Reproduce the 0/9 clear windows in the `addr931Up` family plan, compare its mirror, and check a reversible alternate against room access, workstation identity, stock and the Plumbline invoice after reload. Garage clearances follow as 372. See `PLAN.md` for scope and test controls.

### Previous pass · Build 8 · Maps, reading and neighborhood stores

**361–366 assembled · estimated 84% of these stages** (not whole-game completion). **[VERIFIED 2026-12-19]** `Version Beta AE 0.1A 8` · `palmera.html` 5,748,045 bytes, `out-on-parole.html` 20,789,298 bytes. See `Memory/PROMPTS.md` → Build 8. Estimates are **[INFERRED]**. Names, prices, city policies and sample transactions are fictional. Calendar and arithmetic facts are calculated locally. No external service is needed for the simulation.

| Stage | Est. | Delivered and checked | Remaining |
| --- | ---: | --- | --- |
| 361 · Maps on handsets and computers | 88% | Device appearance, history controls, address expansion, open-now and category filters, visible-area search, place sheets and desktop windows. `mapChecks362.py` tested Fruit and Droid, 320px, private address lookup, battery and desktop resume. Separate keyboard and two-touch pinch probes. | Real hardware, long interrupted searches, account changes and fully offline desktop journeys. |
| 362 · Directions and handoff | 82% | Road, sidewalk and scheduled transit comparisons, route steps, closing and shift warnings, walking GPS, Messages drafts, notes and paired desktop transfer. Map checks included 44 sampled routes, departure handoff, unsent draft, cancel/link/send and saved walking preference. | Actual connections and late transfers, curved road instruction grouping, ETA calibration. A preview is not a ticket or completed trip. |
| 363 · Weekly editions and circulation | 84% | Ten seeded three-page editions per game week: six story structures plus four worked guides. `readingChecks364.py` sampled 800 generated editions for structure, variety and answers, checked a title after reload, cap, overdue and cross-branch return, waitlist, early claim refusal, renewal guard and automatic digital return. | More plot structures and factual subjects. Samples are variations, not 800 independently authored works. Two readers sharing devices. |
| 364 · Leafline reading experience | 86% | Cover plates, personal recommendations, catalog, samples, settings, bookmarks, notes, ratings, comprehension, timed pages and 15-minute reading activity. Checked Jotpad, streak, charge, once-only reward, purchase cancellation, bag space, desktop window, long-range calendar and malformed saves. | Interruptions across closing time or expiry, seated route contention and broader readability testing. |
| 365 · Storefronts and merchandise | 88% | `branchChecks365.py` and `retailChecks357.py`: 448 distinct branch names across 85 banners, 97 former aliases, 32 generated grocers under 12 banners and eight formats, 18 additional products, illustrated packs, unit prices and carrying volume. Checked 241 modified rooms, 38 layout/mirror pairs and 299 station routes, alias to QuickCart and 320px store purchase through reload. | Crowded-room tests, more local departments and equipment; older addresses and landmark identities retained. |
| 366 · Errands and receiving | 76% | Local purchase budgets, stock substitutions and misses, shopping and reading conversations, branch trucks, weather delays and counter allocation. Browser probes: repeated arrival charged once, shopper and book memory survived reload, hot stock cleared at midnight, depleted shelf replenished at the scheduled time, Express pickup modifier survived a future plan change and reload. | Automate the multi-day combined case below; do not assume earlier traffic issue 356b is fixed. Audit heat conditions and repeat names. No simulation of a physical freight fleet. |

**Exact next step · 366b.** At a 24-hour convenience branch set water and hot-case stock to one each. Reserve both at 23:59, save, cross midnight and cancel twice before the displayed truck. Verify one refund, water back once, no hot food until receiving, then compare the same balances after another reload. Repeat in rain with a scheduled shopper, recording substitutes and next-day demand.

### Previous pass · Build 7 · Beta AE, deliveries, local shopping, insurance and contracts

**355–360 assembled · estimated 80% of these stages** (not whole-game completion). **[VERIFIED 2026-12-19]** `Version Beta AE 0.1A 7` is in both the 5,619,620-byte `palmera.html` and 20,660,873-byte `out-on-parole.html`. Prior artifacts remain unchanged in folder 8. Exact request in `Memory/PROMPTS.md` → Build 7. The six estimates are **[INFERRED]** and the remaining column is deliberately open.

| Stage | Est. | Delivered and checked | Remaining |
| --- | ---: | --- | --- |
| 355 · Walking and crossings | 78% | Separate commute and ambient reservations, cap displaced steps, use displacement for footfalls and pass near pedestrians. `trafficChecks356.py` exercised crossing handover and 150 sidewalk sweeps. | Dense door queues and off-screen obstructions across schedule changes. |
| 356 · QuickCart driver | 72% | Named courier takes a bag from the shop, uses the road guide and signals, unloads at the curb, walks to the entrance and returns. ETA, quiet drop, reload, cancellation and cash/shelf handoff. Seed 108 passed the street sequence. One random run did not reach history in the time budget. | A seed sweep 101–112 delivered 11 orders; 104 stopped at a pedestrian and canceled. The isolated guide loop did not continuously tick walkers. Reproduce with the full city loop before assigning cause. |
| 357 · Branches and grocery economy | 85% | `retailChecks357.py`: 448 distinct named branches, 32 generated grocers, eight formats, three layouts, 24 new items, 60 QuickCart sources. Tested exterior/interior rendering, member prices, actual purchase, consumption, NPC stock, closing and rain effects, ID and prepaid delivery after reload. | Shared curb queues, depletion across closing, store-specific supplier lead times. |
| 358 · Harbor Mutual | 85% | `coverageChecks358.py` passed: coverage at loss, collision, home appliance fire, equipment failure, paid-use exclusion, medical cap, receipt, late review, limit, renewal, lapse, cancellation and single payment across reloads. | Compare simultaneous claims, partial repair invoices, long-running policy histories and transfers. No liability or real-world insurer integration. |
| 359 · Insurance on devices | 84% | `insuranceChecks359.py` passed mobile signing, proof, claim settlement, contacts, scheduled callback, low battery, alternate OS at 320px, desktop minimize/resume/maximize and seven in-game web pages. | Longer offline sessions, missed callbacks and handoffs between two PCs. |
| 360 · Agreements | 76% | Signed copies for insurance and related work, driving, property, counter, membership, supplier and network transactions. Opened the empty archive, populated it with three contracts, and read a counter copy with signer, OS, costs and dates. Existing job, Vylo, counter and property checks passed. | Test expiry, amended copies, search, copying, signer privacy and service cancellation across multiple devices. No backfilled signatures. |

**Scope and calibration.** These are fictional 2026 Palmera businesses and compressed game terms, not US legal requirements, named real providers or live prices. Health plan concepts follow HealthCare.gov’s overview of premiums, deductibles, coinsurance and out-of-pocket maximums. Numbers, deadlines, exemptions and eligibility are game tuning. Existing IDs, keys, saves and the public filename remain in use. The earlier 352b cross-ledger test remains queued.

**Exact next step · 356b.** Reproduce `trafficChecks356.py` on seeds 104 and 108 with the market order and reload after 270 steps. Compare `trafficTick` alone against `simulate` with walking and traffic enabled. Record crossing owner, `g.notice`, position, waiting time and retry count near Granite Street. Require finite steps, no pedestrian overlap, and one delivery or exactly one refund. Do not equate cancellation with successful delivery.

### Previous pass · Build 6 · dressing, work, business and property

**349–354 built · estimated 82% of these six stages** (unweighted, not whole-game completion). **[VERIFIED 2026-12-19]** `npm run assemble`, `npm run build`, `npm run env:check -- --full` and `filmChecks.py --release` passed. The release tests covered hosted and offline downloads, continuing a save, visits, billing and replay. `Version BetaFE 0.1A 6` · `out-on-parole.html` 20,562,496 bytes · `palmera.html` 5,521,243 bytes. This is a new entry on the supplied build-5 history; dates in earlier records are retained as received. See `Memory/PROMPTS.md` → Build 6 for the exact request.

| Stage | Est. | Delivered and checked | Remaining |
| --- | ---: | --- | --- |
| 349 · Base model and private change | 82% | Adults may fold the current outfit at a private home, keep the camera mosaic and dress again. Folded clothing no longer gives warmth or collects wear. Visitors, trust, optional observer bias, pronouns, job restrictions and a witnessed outdoor warning affect play. `cityChecks349.py`: private change, mask, visitor, inventory and reload, four identity settings, officer visibility break, ten-minute grace and one civil fine. | Moving mirrors, software rendering, interruption by care, longer weather and multi-resident cases. No claim that Palmera’s $75 rule is national law. |
| 350 · Neighborhood jobs | 82% | Nine additional ladders: salon support, dispatch, fulfillment, retail, shelter, motel, laundry, bodega and banking. Workpad, role-based questions, floor stations, handoff, resident shifts and pay. `localChecks350.py`: 53 career entries, real salon hiring and missing-document guard, interrupted shift restore, all nine four-hour shifts graded, named resident attendance, promotion, once-only pay and autonomous payroll. | More ticket variants, shift swaps and holidays, compare resident arrivals and time missed. Salon support does not give a stylist credential. |
| 351 · Vylo partners | 80% | Passenger, meal and parcel offers with demand, car and driver checks, two curbs, ticket verification, itinerary, visible passenger, earnings, mileage, fees, ratings and tips. `partnerChecks351.py` passed on desktop and touch: expiry, wrong ticket, moving car, GPS, reload, damage, delay, cancellation and malformed import. | Test real driving through rush traffic; the harness positioned cars at the curbs. Recheck blocked pickups, mid-trip loss of service, long weeks and year rollover. |
| 352 · Operating a counter | 80% | One prepaid seven-day lease or directly managed owned shops. Demand responds to weather, events, price, quality and reputation. Real off-duty workers or agency cover, owner handoff, repairs, ads, inventory, payroll and books. `deskChecks352.py`: 254 candidate sites across 11 sectors, salon approval, labor by ID, locked shift, pickup, seven closes, cash conservation after buyback and expenses, holds, passive payout handback and malformed data. | Pickup accounting and driving were tested separately. Combine them next. Shift capacity is booked at opening; individual walk-in purchases, ongoing employment contracts and staff turnover remain ideas. |
| 353 · Properties on phone and computer | 85% | Shared portfolio, mortgage, rent, value, purchase, sale and conversion paths; business desk, saved places, Jotpad and budget filtering. `propertyChecks353.py`: saved and sorted listings, cancel and sign actual financing, rent and reload, disabled battery, app removal, narrow alternate OS, PC minimize, resume, maximize and Workpad. Also opened Build & Buy and a listing note. | Compare units, sell converted lots with loans, repeat on a disconnected notebook and with simultaneous device changes. |
| 354 · Saved and property map layers | 83% | City address favorites, editable labels, four lists, separate bounded dropped pins, owner and counter views and handoff to Properties or Vylo. Chromium touch and desktop: saved personal pin, reload, delete via Properties, address lookup, restricted entry, GPS, label in Vylo, salon search and lease review, malformed and duplicate filtering. | Automate the browser sequence below in a permanent map test; check full lists (500 addresses, 32 pins), transit, campus departure and older devices. |

**Reproduce 354 / earlier 311b.** In a fresh free life, Maps → Saved → Save here → name `Workshop`, list Work. Reload, open Properties → Saved → Workshop and remove it. City search `165 Liberty Ave` returned the private `addr64`; save as `Home visit`, list Errands. Set GPS from that list: target equals the entrance and remains the same after reload. Vylo → Saved shows the label. Maps → Properties → Counter leases → search `salon`: 21 of 254 sites, first opens Business desk. Invalid coordinates and repeated points dropped, unknown IDs discarded, labels limited to 32 characters. No address or access rights created.

**Calibration and limits.** [VERIFIED 2026-12-19] The IRS standard mileage table lists 72.5¢ per business mile January–June and 76¢ July–December 2026 (`https://www.irs.gov/tax-professionals/standard-mileage-rates`). Earnings uses this only as a reference, not as cash or a tax assessment. Future years hold the second rate as game tuning. Permits, wages, staffing burden, city law, civil consequences, simulated bank underwriting and app policies are Palmera mechanics, not a claim about every US jurisdiction. No whole-game regression or physical-device certification is implied.

**Exact next step · 352b.** Use a leased salon in the working seed and accept a parcel sourced there. Save just before collection, collect once, save again, then deliver after midnight. Reopen both saves separately. Assert one stock unit consumed, one $6 pickup margin on the collection day, one driver receipt on completion, no repeated shift wages or closing payout. Run again canceling before collection: no merchant order or pay. Only then repeat on day seven with inventory buyback.

### Previous pass · Project download in the debug menu; patrol cars at traffic stops

**343 built and deployed · estimated 85% of this stage; 342 raised from 55% to 70%** (not whole-game completion). About **22% of the police, vehicles and theft request** is done. `npm run assemble`, script parsing and `npm run build` passed with the existing chunk-size warning. `projectChecks.py` (new, 26 checks), `pursuitChecks.py` (now 68 checks), `witnessChecks.py` and `filmChecks.py --release` passed on this build, the last on both hosted and standalone. `garageChecks.py` and `dispatchChecks.py` were not rerun. Standalone: `out-on-parole.html`, 20,450,331 bytes, labelled `Version BetaFE 0.1A 5`. Feature work stopped here to ship.

**Numbering.** 343 was the next free edit number and is now the project download. The stages the plan had pencilled in as 343–347 (wanted level, crimes, vehicle damage, locks, furniture) are renumbered 344–348 in `PLAN.md`. Older entries below still use the old numbers for them.

| Stage | Est. | Delivered and checked | Remaining |
| --- | ---: | --- | --- |
| 343 · Project download | 85% | **In the game.** The debug menu has a Project section: a tile on its first page and a tab in a running game. It shows the build label, file count, unpacked and download size, what each folder holds and what is left out, and offers two zips: everything (1,414 files, 41.4 MB) and build essentials (1,323 files, 17.4 MB, without 91 pictures the build never reads). Each download is checked for size and SHA-256 before it is saved; a cut-off reply or a page shell is refused. The offline copy of the game says the project is downloaded from the hosted game and asks the network for nothing. **In the build.** `scripts/project-zip.mjs` runs in `npm run build`. Text is compressed hard, pictures, audio and fonts are stored. Same sources give the same zip byte for byte. Left out: `node_modules/`, `dist/`, the standalone, superseded builds, the repo archive, caches, platform files. **Checked.** The files saved through the menu were opened: counts, sizes and hashes equal the menu's claims; every entry is byte-identical to the workspace file; every working-environment file in the manifest is in the full zip; the essentials zip differs only by the pictures. The essentials zip was unzipped into an empty folder: `npm ci` and `npm run release` rebuilt `palmera.html` and the standalone byte for byte. Desktop and 390-wide layouts checked. | No progress bar during the 41 MB download, only a "Downloading" line. Saving a file this size from a phone browser was not tried. The superseded builds and the repo archive are not offered. `npm run env:check` fails in an unzipped copy until the standalone is copied into the latest build folder; the note in the zip says so. |
| 342 · Service vehicles (continued) | 70% | **342b.** A patrol car working someone else's traffic stop can be taken while its officer is at the other driver's window: the stop ends as `Stop abandoned · patrol car taken`, the other driver goes free, the officer is left on foot, names the player and gives chase, and the theft is reported with both the officer and the fleet tracker as sources. With the officer still inside, the door stays shut and trying it is the attempted-carjacking offence, as for a beat car. A crewed ambulance is now a carjacking with a warning first, and the vehicle reports itself afterwards. However the player comes to be driving a taken emergency vehicle, it reports itself once. Checked each, and that the officer's car at the player's own stop is still refused. | The officer's car at the player's own stop; units flagged `booking` or `pilot`; an ambulance on a call (`response`). The officer left on foot does not get a lift from the next unit that arrives. No fire engine or tow truck exists. No siren or lights for the player. NPCs never take a vehicle. Not play-tested by hand. |
| 340 · Buses and light rides (note) | 65% | No change. | **New observation:** the check "bicycle left in the lane" failed once in four runs this session (the coach waited 28 seconds and the bicycle did not move), then passed three times, alone and after the service checks. Cause not found; treat as an open fault in 340, not as a test quirk. |

**Exact next step · 342c.** The player's own traffic stop: after stepping out (338), the officer's car is standing with its door open and is still refused. Allow it, as flight plus theft of an emergency vehicle in one event, and check what `afoot338` and `flee338` do when the unit they refer to is the car the player is now in. Then the ambulance on a call. Before either, rerun `pursuitChecks.py bus` ten times and find why the bicycle check sometimes fails. After 342: 344, starting with NPC drivers who run from a stop.

### Previous pass · Taking patrol cars and ambulances

**342 built and deployed · estimated 55% of this stage** (not whole-game completion). With five stages still not started, about **20% of the police, vehicles and theft request** is done. `npm run assemble`, script parsing and `npm run build` passed with the existing chunk-size warning. `pursuitChecks.py` (now 63 checks), `witnessChecks.py`, `garageChecks.py` and `filmChecks.py --release` passed on this build, the last on both hosted and standalone. Standalone: `out-on-parole.html`, 20,443,875 bytes, labelled `Version BetaFE 0.1A 4`. Feature work stopped here to ship.

**What was there before, recorded first with a probe:** a parked patrol car or ambulance could be driven off and was logged as an ordinary "Unowned vehicle", which only counts if an eyewitness phones it in. A patrol car with its officer inside answered “This vehicle is in public service.” Getting into a pursuit unit whose officer was on foot ran the door animation and then left the player seated in a car the game could not find: the unit was in the pursuit list, and the player's car is only looked up among ordinary cars. Taxis and vans could already be carjacked; a coach has its own takeover.

| Stage | Est. | Delivered and checked | Remaining |
| --- | ---: | --- | --- |
| 342 · Service vehicles | 55% | **Theft of an emergency vehicle.** Taking a patrol car or ambulance is its own offence at 3★ and is reported by the vehicle itself, with no witness needed. The bulletin names the vehicle, not the driver. While it is driven, dispatch always knows where it is and the search cannot lapse; on foot the driver can be lost again. Driving it after a search has ended raises it again (`Stolen emergency vehicle located`). The flag is saved with the car. **Pursuit units.** A unit left on the street while its officer chases on foot can now be taken and driven; it leaves the pursuit list, and its officer carries on with the nearest other unit. This fixes the stranded-player fault. **Officer inside.** The player is asked first; the door does not open, the attempt is `Attempted carjacking of a patrol car` at 3★ with the driver identified, and that officer gets out and detains. Checked each of these, that an ordinary parked car and a taxi carjacking behave as before, and save and reload. | Vehicles marked `response`, `booking` or `pilot` are still refused: a unit at someone else's traffic stop, a custody transport, a car whose driver is walking back. An ambulance with its crew inside is still refused. There is no fire engine or tow truck to take: neither exists as a drivable vehicle. No siren or lights for the player. NPCs never take a vehicle. Not play-tested by hand. |

**Exact next step · 342b.** Open the `response` case next, because it is the commonest: a patrol car standing at an NPC's traffic stop while its officer is at the other driver's window. Check first what `roadsideTick` does when that unit disappears from under it (the stop should end and the officer should react, not freeze). Then the ambulance with crew, as a carjacking with its own charge, and decide with the owner whether fire engines and tow trucks should become real vehicles. After 342: 343, starting with NPC drivers who run from a stop.

### Previous pass · Alcohol, impairment and roadside sobriety checks

**341 built and deployed · estimated 70% of this stage** (not whole-game completion); 338 raised from 80% to 85%. With the six stages still not started, about **16% of the police, vehicles and theft request** is done. `npm run assemble`, script parsing and `npm run build` passed with the existing chunk-size warning. `pursuitChecks.py` (now 51 checks), `witnessChecks.py` and `filmChecks.py --release` passed on this build, the last on both hosted and standalone. `dispatchChecks.py` was not rerun; nothing in this pass touches coaches. Standalone: `out-on-parole.html`, 20,441,337 bytes, labelled `Version BetaFE 0.1A 3`. Feature work stopped here to ship.

| Stage | Est. | Delivered and checked | Remaining |
| --- | ---: | --- | --- |
| 341 · Alcohol, impairment and sobriety checks | 70% | **Model.** Three drinks (lager, wine, whiskey; fictional brands) sold at the bodega, market, fuel forecourt, diner and harbor store to characters aged 21 or over who are not already visibly drunk. Each standard drink raises blood alcohol by an amount set by body mass and sex, absorbed over about half an hour (an hour and 15% less on a full stomach), and the body clears 0.015 an hour, awake, asleep, in a ward or in custody. Checked: one drink for the test character is 0.041; two drinks read 0.075, 0.068 and 0.038 at 30 minutes, 1 hour and 3 hours, matching the formula; the value survives save and reload and does not touch another household member; a heavy evening is capped at 0.36, makes the character ill above 0.25 and leaves a hangover; a light one does not. Health shows the reading and when it clears. **Driving.** Steering drifts from 0.03 upward. A patrol that watches an impaired driver for about three seconds stops them for `Weaving`; checked end to end. **Roadside.** In a stop, after the documents, an officer who suspects drinking (always from 0.05, six times in ten between 0.02 and 0.05) asks whether the driver has been drinking, offers the three standard field tests and asks for a breath sample; each can be answered, declined or refused, and the driver can still drive off or step out. At or over 0.08, or 0.02 under age 21, the driver is arrested for `Driving under the influence` through the existing custody path and the licence is suspended 14 days. From 0.05 an adult is warned not to drive again; a second reading of 0.05 or more within six hours is an arrest. Refusing the sample suspends the licence 21 days, with an arrest only if the tests were failed, the driver was weaving, admitted drinking, or is plainly drunk. A sober driver is never asked. All of these paths were checked. | NPCs never drink or drive impaired. No bar, club or party serves drinks on the premises; they are bought and used from the bag. Walking is not affected. The car is left where it stopped, not impounded. The touch buttons for the second and third answers were added, not tried on a touch screen. Not play-tested by hand. Court and sentencing use the existing level only. |
| 338 · Leaving a traffic stop (continued) | 85% | The first offence is now cited before the pursuit starts, so fleeing adds a charge and does not replace one. Checked. | As before: NPC drivers, touch, court weighting, hand play-test. |
| 342 · Service vehicles | 0% | Read `enterCar` again: an occupied patrol car or ambulance (types 8 and 11) is refused outright, as is any vehicle flagged `booking`, `response` or `pilot`; a coach already has its own takeover (`spare278`). | See next step. |

**Exact next step · 342a.** Before changing anything, list what `enterCar` does today for each service vehicle, in a check: a parked patrol car with its officer inside; a pursuit unit left empty while its officer is on foot; an ambulance; a tow truck; a fire engine; a taxi with its driver; a coach. For each record whether the door opens, what is said, and what the patrol and dispatch code then does with a unit the player is sitting in. Then open them one kind at a time, starting with the empty pursuit unit, with a charge and a response for each, and make sure the unit's own driving code lets go of a vehicle the player holds. After 342: 343, starting with NPC drivers who run from a stop.

### Previous pass · Police stops, foot pursuit, buses and the version label

**337–340 built and deployed · estimated 76% of these four stages** (305 points; not whole-game completion). This is the first pass of a much larger request, quoted in `Memory/PROMPTS.md`; counting the seven stages below that are planned and not started, about **10% of that request** is done. `npm run assemble`, script parsing and `npm run build` passed with the existing chunk-size warning. `pursuitChecks.py` (new, 31 checks), `witnessChecks.py`, `dispatchChecks.py` and `filmChecks.py --release` passed, the last on both the hosted and standalone builds. Standalone: `out-on-parole.html`, 20,433,031 bytes, labelled `Version BetaFE 0.1A 2`. Feature work stopped here to ship.

| Stage | Est. | Delivered and checked | Remaining |
| --- | ---: | --- | --- |
| 337 · Version label | 100% | Bottom right of the title screen: `Version BetaFE 0.1A 2`. The four parts are in `edits/version337.json`; `npm run bump` adds one to the build number. Checked the text, the corner position and no overlap with the title buttons at 1280 × 720, 390 × 780 and 780 × 360, and in the standalone file. Hidden while spectating the city. | Nothing known. Bump once per shipped build. |
| 338 · Leaving a traffic stop | 80% | Before: once stopped the car was frozen, the door would not open, and refusing to pull over for 20 s was only "referred". Now, while stopped, **Drive off** (X) and **Step out** (F) are offered, each on a second press. Driving off is `Fleeing a traffic stop` at 3★: the officer at the window runs back to the patrol car and that unit gives chase; the bulletin names the driver if documents had been asked for. Stepping out gets “Stay in the vehicle”; getting back in resumes the stop and it ends with the normal paperwork; walking more than 7.5 m away, entering a building or another car, or staying out 7 s is flight at 2★ and the officer chases on foot. Refusing to pull over for 20 s is `Failure to yield` at 2★, chased by the same patrol. Checked each path, that the car is free again, and save and reload during the pursuit. `witnessChecks.py` still passes. | NPC drivers never flee a stop. The original citation is not also issued when the driver flees. The two new touch buttons were added but not tried on a touch screen. Court and sentencing treat the new charges by the existing level only. Not play-tested in traffic or rain. |
| 339 · Foot pursuit and tackles | 60% | Before: officers jogged at one speed and could only detain someone standing still, so a runner was never caught on foot. Now an officer sprints for about ten seconds when the suspect moves away, then tires, and lunges within 2.7 m. The chance rises with the suspect's fatigue and closeness and falls for a sprinting, fit suspect; measured 48% at full stamina sprinting from 2.4 m, 81% when exhausted, 76% from 1 m. A hit holds the player, adds `Resisting arrest` and a small injury, and custody follows; a miss leaves the officer getting up for 1.7 s. Not tackled when standing still or walking toward the officer. Checked the whole sequence from stepping out of a stop to booking, and that the hold always clears. | Officers do not tackle NPC suspects. The player has no falling animation; the officer only reaches. Indoors there is no tackle. Viewed in 3D only through the automated run, not by eye. |
| 340 · Buses and light rides | 65% | Reproduced first: a bicycle, skateboard or e-scooter left in a coach's path, or at its edge, held the coach for the whole 35 s test. Now a coach held by a light ride waits a moment, then a rider pulls to the kerb (1.2 s) or an unattended one is moved clear (2.6 s), away from the coach's swept path and never into a wall or another vehicle. The owner gets one message a day. The player's own ride under them is never moved; they get a warning. After the fix all six cases pass in 12–17 s with the coach held 2.6 s. `dispatchChecks.py` still passes. | The rider case and the player warning were written but only the unattended case was run. A coach still follows a slow cyclist for a whole block instead of the cyclist giving way. |
| 341 · Sobriety checks and DUI | 0% | Looked only. The game has no alcohol or impairment model at all: no drinks that intoxicate, no blood-alcohol value. | Needs that model first, then a roadside sequence in the existing stop: questions, field tests, breath test, arrest or release, licence consequences. |
| 342 · Service vehicles | 0% | Looked only. `enterCar` refuses any vehicle marked `booking`, `response` or `pilot` with “This vehicle is in service.” | Let patrol cars, ambulances, fire engines, tow trucks, taxis and coaches be entered and taken, each with its own response and charge. |
| 343 · Wanted level, warrants, investigations, dispatch | 0% | Existing bulletins, reviews and `warrant112` kept as they are. | Investigations that build over days, warrants served at home or work, dispatch that assigns by distance and unit type, NPC drivers who flee. |
| 344 · More crimes, drugs and dangers | 0% | Not started. | Keep it fictional and non-graphic, as the standing rules say. |
| 345 · Vehicle damage, parts, mass | 0% | Not started. Existing localized panel, lamp and engine damage (stage 290) kept. | Per-model mass and parts; deformation. A true soft-body simulation may not be feasible in this engine: test cost before promising it. |
| 346 · Locks, alarms, break-ins | 0% | Not started. | Homes, vehicles, items; for the player and for NPCs. |
| 347 · Furniture and appliances | 0% | Not started. | |

**Exact next step · 341a.** Add the impairment model before any roadside test, because there is nothing to test yet. In a new `edits/341-*.py`: give each person a blood-alcohol value in `bio` that rises with a served drink and falls at a fixed hourly rate with the city clock, including across sleep, time skips and reload. Find where drinks are served today (`drinkHere`, the juice bar, club and party code) and add alcoholic choices only for age 21 and over. Show the value in Health. Test: two drinks, value at 0, 1 and 3 hours, reload in between, a second household member unaffected. Only then add the roadside sequence to `reviewStop`. After 341: 342, starting from the three flags in `enterCar`.

### Previous pass · Stages 334–336 · recovered from the latest build, notes incomplete

**334–336 are in the latest build. The notes for this pass were never written.** Everything below was read back out of the code on 2026-12-21 by comparing the stage-333 `palmera.html` with the latest build: 57 changed places across slots 790, 1169, 1535, 1551, 1741, 1889, 2554 and 2743. No estimates, checks or deployment record exist for these stages. Nothing was retested during recovery.

*Added 2026-12-21, later the same day:* the owner has since supplied the request these stages answered ("Older 19" in `Memory/PROMPTS.md`): "Implement a state transition for the player model where the 'clothing layer' is disabled and the 'base model' is enabled during the mosaic sequence". It agrees with the description below. Titles, estimates and tests are still not recorded.

Stages are attributed only by the number an identifier carries. Later stages rewrote lines of earlier ones, so the three stages cannot be separated into individual edits and their titles are not known.

| Stage | Est. | Found in the code | Checked / remaining |
| --- | ---: | --- | --- |
| 334 | not recorded | One cue table, `layers334`, now times the privacy filter for bathing, clothes changes and bathroom visits (`cue334`, `baseAt334`, `changed334`). While the filter is fully on, the mesh draws a featureless body core (`core334`, `base334`) instead of swapping to the lounge or spa outfit; `folded245`, `changeLayers245` and the `spa123` / `dry304` flags are gone. A laid-out outfit (`laid334`) and the incoming copy's finish and stains (`try334`) show in the last pose. Heel height follows the pose (`heel334`) in the mesh and the first-person eye height. Bath labels and the bath clock use the table's `off` / `on` marks. | Not recorded. |
| 335 | not recorded | `setAside335(a)` is true while an actor's clothes are set aside. During that time clothing adds no warmth, the outfit dries instead of chilling the body, and it collects no soil, stains or staleness (body climate, hygiene and laundry). `sample335` samples the middle of the metered interval during `advance()`. | Not recorded. |
| 336 | not recorded | `setChange336` starts every outfit change. A salon restyle that also changes the outfit gets a 4.25 s standing change appended (`cut336`, `segment336`, `from336`). `handoff336` draws the folded old and new outfits, shoes, the bath bench and the lowered bag (`bagBase336`); `foldArms336` / `hand336` pose the arms. | Not recorded. |
| Unnumbered | — | City guide sentence about the camera filter and set-aside clothes. The shared public washroom view now draws the action in first person as well (`bodyEye108`). Jewelry stays visible on a toilet visit. Small label and pose changes for outfit changes (`Unfold outfit`, a `styleUp` tilt). One comment. | Not recorded. |

**Exact next step · not recorded for 334–336.** The last written next step is 333b, under the previous pass below. Assembly from the original HTML now reproduces the current `palmera.html`, so the numbered edits can be extended again. Before new feature work, write down what was actually checked for 334–336.

### Previous pass · Camera privacy and shared bathrooms

**328–333 deployed · estimated 80% of these six stages** (480 points; not whole-game completion). `python edits/assemble.py`, script parsing and `npm run build` passed with the existing chunk-size warning. Vercel deployment succeeded. `filmChecks.py --release` passed on the hosted and standalone builds. Same file: `out-on-parole.html`, 20,416,955 bytes. No feature changes after the deployment reminder.

| Stage | Est. | Delivered and checked | Remaining |
| --- | ---: | --- | --- |
| 328 · Camera privacy | 85% | Pixelate the rendered scene after occlusion and mirrors, before HUD, rather than painting a pattern onto clothes. Retained clothed models. Inspected seated, shower, tub and first-person views. | Repeat the moving mirror and software comparison with the new fixtures; check cell edges during camera changes. |
| 329 · Layouts | 85% | Separate starter bathroom sink, working basin mirror, Laurel suite and Willow share. Placement, inspection and approach checks passed on all plans in both orientations from the entrance. Landing and Mercy layout tests passed. | Retest from existing player positions after switching plans; one diagnostic swapped the furniture directly under the actor and returned no routes. |
| 330 · Fixtures | 80% | Basin, hinged lid, shower curtain, tub fill, bubbles, drainage and animated water. Compared idle and active scenes, including a mirror at 375 × 812. | Review first-person wall-facing views, fixture rotations and curtain clearance. |
| 331 · Water | 80% | Shared hot supply, heating, humidity and metered flow windows. Measured a 5 L flush and 2.2 L handwash, then a 19 L quick rinse. Climate tests passed. | Compare normal, skipped, cancelled and interrupted cycles at midnight with hot supply nearly depleted. |
| 332 · Controls | 80% | Cycle and temperature selection, fan, supplies, cleaning and upkeep. Mobile fixture panels fit; routine, linen and drum tests passed, including outage and reload. | Verify residue and fan timer through a renovation, storage and reload. |
| 333 · Shared use | 70% | Observed Nia reach the toilet, keep the latch through the handwash, exit and release the room to the player. Tested face washing, cleanser, teeth, getting ready, drinking and a partial bottle refill. | Recheck simultaneous claims in Willow share, the occupied threshold, interruption and water loss during the toilet-to-basin handoff. |

**Exact next step · 333b.** Install Willow share via Build & Buy, not by replacing `G.room.fs` in isolation. Starting from the entrance, send Nia to one toilet and the player to the opposite shower. Repeat after mirroring the plan. Confirm independent latches, reachable paths, one wash per flush, exact water deltas and no stale reservation after cancel or reload. Then revisit 328 mirror coverage and the outstanding 327b invitation checks.

### Previous pass · Resident routines, patrol visibility, the bay and Meetups

**320–327 deployed · estimated 78% of these eight stages** (620 points, rounded; not whole-game completion). Assembly, script parsing and `npm run build` succeeded with the existing chunk-size warning. Vercel deployment succeeded. `filmChecks.py --release` passed for the hosted and standalone builds, including download, continue, billing and replay. Portable file: `out-on-parole.html`, 20,376,178 bytes. No feature changes after the deployment reminder.

| Stage | Est. | Delivered and checked | Remaining |
| --- | ---: | --- | --- |
| 320 · Outpatient care / 319b | 80% | Nia waited at the clinic without a ward stay. Reload, small steps and a skip produced one $50 pickup, $118 total, no debt and no change to player cash. The PC archive check from 315b and the final transport rerun passed. | Repeat transport against a blocked curb: an earlier run reached its assertion before admission. Compare surgical and rehab bills across identical saves. |
| 321 · Police sight | 80% | Patrol observation, speeding, witnesses, stops and pursuit distinguish road levels. In the controlled highway run the unit below made no stop or report; moving it onto the same deck produced a stop. Witness and lane checks ran. | Separate same-deck misses near ramp ends from real obstructions. Verify loss of sight, rain and exit handoff in both directions. |
| 322 · Resident belongings | 75% | Resident kits, worn items, visible bags, phone availability and sharing food or water use the existing actors and messages. Neighbor, reply and commute checks passed. | Compare individual bag contents, battery, clothing copies and purchases across work, rain, household promotion and reload. |
| 323 · Object routines | 70% | Residents approach fixtures and interrupt actions when the station or situation changes. Street visitors use activity-specific poses. Save continuity and the class-to-union walk passed. | Directly interrupt a snack, charge and seated break with another resident competing for the same fixture; verify one effect only on completion. |
| 324 · Coastal shelf | 85% | Shore-relative depth, current, return paths, underwater camera and reef clearance. `coastlineChecks.py` covered 608 stations and a saved descent followed by a second dive without a free refill. | Compare changing tide at the river mouth, pier piles and diagonal corner with the visible wave line. |
| 325 · Bay response | 85% | Offshore patrols, warnings, lifeguard response and a wading handoff. Verified 24 returns, two rescue reload points and no second shark injury. | Follow an obstructed landing with a stranded car and retest a night rescue during a weather transition. |
| 326 · Inland boundary | 80% | Continuous slopes, orchards, wildlife, roadworks and signed detours. Four work zones passed speed, shift, weather and saved GPS checks. The boundary is not new drivable territory. | Check slope joins at dusk and follow the suggested detours in active traffic. |
| 327 · Meetups | 65% | The old Plans package now displays as Meetups, distinct from Planner. Pause showed both; the phone opened Meetups with nearby venues and Planner opened its timeline at 375 × 812 with no page error. | Invitation submission, linked desktop access, RSVP changes and alarm rescheduling need end-to-end verification. |

**Exact next step · 327b.** On a 375 × 812 phone, open Meetups from Pause, invite a known available friend to a free venue, then inspect `G.plans`, Messages and `dailySlots` for one accepted invitation. Set a linked alarm, delay by an hour, reload, then cancel. Check that only the new time appears and that no obsolete alarm rings. Repeat on a linked WinBox and a low-battery Droid. Follow with the 321 ramp-end sweep and 323 interruption cases; retain the older 306/307 and Loop checks.

### Previous pass · City limits, reach, staffed response and device apps

**312–319 deployed · estimated 80% of this pass** (640 points across eight stages, not whole-game completion). Assembly, script parse and `npm run build` passed with the existing chunk-size warning. Vercel deployment succeeded. `filmChecks.py --release` passed for the hosted build and standalone download, including continue, billing and replay. Same portable file: `out-on-parole.html`, 20,309,342 bytes. Feature work stopped at the deployment reminder.

| Stage | Est. | Delivered and checked | Remaining |
| --- | ---: | --- | --- |
| 312 · City limits / 311b | 80% | Constrained map panning, shortened pavement at the shore, and varied the inland boundary with ridges, fields and road ends. At 365 × 797, City and All addresses found 165 Liberty Ave. GPS landed on the front door before and after reload without granting a key. | Inspect both corners at night and follow the preview in traffic. This is scenery and boundary repair, not additional drivable territory. |
| 313 · Driver focus | 85% | Shared distance reference across paces, separate queue cost, grip, physical strain and needs. Focus checks passed for all five paces, skill, conditions, rest, reload, preview and calendar handoff. | Compare Relaxed and City with the same busy route, long stops and low grip. |
| 314 · Indoor movement | 80% | Floor taps and NPC paths use room-specific clearance and reachable endpoints. Mercy checks covered fixtures and paths at 1,038 addresses. | Repeat with two moving residents and furniture moved during approach; test door corners at high speed. |
| 315 · Furniture and devices | 80% | Walk to mounted PCs and appliance controls, sleep from the bed seat, use a packed notebook while seated, then recharge or mount it. Tested lap use, battery changes and walking to the desk. Kitchen, routine, drum and linen checks passed. | `vaultChecks.py` passed the phone cases but its PC case reads `current().arg` before the walk finishes. Retest the actual archive handoff and interrupted walks. |
| 316 · EMS | 85% | Staffed response, stretcher transfer, ambulance interior and timed player pickups. Transport checks passed for crew identity, interrupted loading, save/load, one patient admission and one payment. Tested concurrent resident and walker calls. | Sweep busy approaches with a blocked curb and compare partner movement around barriers. |
| 317 · Calendar | 85% | Device-specific month/week, calendars, search and editor sheets. Diary checks passed for phone and PC, leap month, drafts, repeats, midnight, saved alerts, conflicts and cancellation. | Retest per-device hidden feeds, unpowered phone, shared desk calendar and simultaneous alarms. |
| 318 · Reminders / Tasks | 80% | Native list views, custom lists, sorting, subtasks by occurrence and Planner handoff on the shared diary. Checked compact phone and desktop layouts. | Verify edited recurring subtasks and reopening Done across a household switch, including duplicate alert checks. |
| 319 · Care records | 65% | Field and admission readings, patient reports, a blocked-route option, ward decisions and condition-dependent recovery. Transport and Mercy checks passed after assembly, including 400 discharges and legacy routes. | Test NPC outpatient collection, surgery versus rehab billing, release readings and blocked-route timing directly. Health app history and linked follow-up reminders are not finished. |

**Exact next step · 319b.** Start a non-household resident with an outpatient prescription. Record `pack220`, `filled220`, `progress`, `chart319.rx`, `debt` and `receipts` before readiness, reload, then cross the ready time both normally and by skipping. Verify pickup occurs once without a ward stay, no charge to the player, one correctly itemized bill and normal recovery afterward. Then revisit 315b: in `vaultChecks.py` wait for the Harbor approach to complete, assert `here315(placed300(handUnit(true)))` before checking the archive window, and separately cancel midway to prove no remote access. Keep the earlier 306/307 and Loop cases queued.

### Previous pass · Linked reminders, Planner and the Palmera street survey

**306–311 deployed · estimated 80% of this pass** (480 points over six stages, not whole-game completion). Assembly, script parsing and `npm run build` succeeded, with the existing chunk-size warning only. Vercel deployment succeeded. `python -u edits/filmChecks.py --release` passed, including hosted and standalone download, continue, billing and replay. Same portable file: `out-on-parole.html`, 20,235,575 bytes. Feature work stopped at the deployment reminder.

| Stage | Est. | Delivered and checked | Remaining |
| --- | ---: | --- | --- |
| 306 · Calendar → Clock | 85% | A reminder can ring on its linked handset, using Clock sound, snooze and wake controls. On a Droid in Focus, bed at 23:45 ended at 06:30 for Tuesday’s shift; a five-minute snooze survived reload, with one Calendar receipt and the park pin intact. | Repeat with a flat phone, a household switch and a standalone alarm at the same minute. |
| 307 · Recurrence | 80% | Routine presets, business and month-end rules, and reminders tied to actual roster dates. Checked scheduled shifts and a fortnightly payday entry. Diary, Focus and continuity checks passed. | Test changes of workplace, shift swaps, a one-date override and leave over a holiday. |
| 308 · Planner | 80% | Phone and desktop timelines, free time, travel estimates, settings and reservations tied to existing tasks and commitments. Calendar, Clock, Maps and Reminders retain their own actions. Checked Find time for the lunch market. | Repeat the task test using the To plan tab with its count badge, not an exact text match. Compare travel estimates either side of rush hour. |
| 309 · Streets | 85% | Nine collectors across 16 blocks, 37 new curved segments, five circles, seven pedestrian or local access streets and nine alleys. Checked 17,484 collector samples, all 118 curve routes, 1,038 doors, garage and destination migration and reload. | Test live turning and yielding at the new diagonal approaches with traffic and pedestrians. |
| 310 · Geography | 80% | Distinct bay contours, inland skyline, two shore walks and two pedestrian markets. Completed all four activities; dates survived reload. Shore, habitat, corridor and frontage checks passed. | Compare weekly programs in rain, after closing and during overlapping holidays. |
| 311 · Maps | 70% | Shared road geometry, zoom-aware labels, map layers, grouped markers, street and address lookup. Checked all layers, Alameda Drive, the Forge Plaza card and 320–1435 px widths. | A City search for 165 did not return the private home. Check visibility against All addresses, dense label collisions and map size during filtering. |

**Exact next step · 311b.** At 365 × 797 search City and All addresses for `165 Liberty Ave` (`addr64`). Compare the public address and front-door coordinates without granting entry. Verify the result, route preview, GPS and reload against the moved parcel. Then finish the 306/307 household and power cases above. The 305b receipt and avatar edits are present; keep the three meetup replies and Loop work queued.

### Previous pass · Quiet defaults, physical devices, homes, privacy and Messages

**Stages 299–305 deployed · estimated 80% of these seven stages** (560 points, not whole-game completion). `python edits/assemble.py`, script parsing and `npm run build` passed with the existing bundle-size warning. Vercel deployment succeeded. `filmChecks.py --release` passed including hosted and standalone download/continue/billing/replay checks. Portable filename unchanged: `out-on-parole.html`, 20,159,769 bytes. Stopped feature work at the requested release cutoff.

| Stage | Est. | Delivered and checked | Remaining |
| --- | ---: | --- | --- |
| 299 · Quiet defaults | 95% | All 12 generated voice channels off on a fresh profile; explicit opt-ins retained. Audio and profile checks passed. | Keep speech, singing and timing work queued; compare a legacy settings import with a full reset. |
| 300 · Workstations | 85% | Buying a computer no longer replaces the installed one. Towers and notebooks have distinct locations, desk slots, disks and power. Checked desk sharing, removal, charging, reload and an interrupted hotspot download that resumed on Reed, not Harbor. Device, vault, exchange and board checks passed. | Retest retail checkout, workbench jobs and moving between residences with a queued project. |
| 301 · Spare phones | 85% | Active line vs. stored or packed phones. Verified a 3 L notebook and 1 L spare stayed in the original resident’s full bag through two reloads and a household switch. Shade checks passed. | Exercise Lost & Found, trade-in and bag changes while a spare has a pending alarm. |
| 302 · Layouts | 85% | Four new Flex homes with finish zones, mirrored plans and Build & Buy previews. All eight orientations passed placement and path probes. | Walk the routes with two residents, a crib and a second occupied workstation. |
| 303 · Interior finishes | 85% | Coordinated cabinet, hardware, door and trim options, pocket doors and fixture detail. Inspected kitchen and door views. | Verify cutaways at corners, occupied doorways, renovation undo and purchased finishes after moving. |
| 304 · Privacy | 80% | Fading screen-space material on opaque clothing, no freestanding mask. Checked shower, tub, towel, footwear and cancellation without outfit changes; 14 body frames had no WebGL errors. Routine and linen checks passed. | Compare mirror and software rendering. `lensChecks.py` passed camera samples but failed its separate pause-menu debug-label assertion. |
| 305 · Messages | 45% | Phone inbox, drafts, attachments, pins, muting, delayed texts and paired PC relay. Tested composing, sending a park pin, pairing and reloading. Diary and reply checks passed, but not the two issues below. | The old `.thread-row` avatar rule also styles the new text span, obscuring previews. `afterReply()` still calls the removed `sentText()` helper. Loop retains its previous interface. |

**Exact next step · 305b.** Reproduce the inbox at 321 px, 390 px and in WinBox. Scope the legacy avatar rule to the avatar, then restore the follow-up write path with owner/peer IDs without scheduling a second reply. Exercise all three meetup replies, a saved muted thread and one post-shift response. Require readable rows and one receipt per send after reload. Then 306: connect the existing Loop feed to device chrome, connectivity and public-post sharing; do not forward friends-only or expired stories. Keep 292b / 272b queued below.
