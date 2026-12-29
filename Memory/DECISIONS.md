# Decisions and the reasoning behind them

Why things are the way they are. Newest first. Add an entry whenever you choose between real alternatives; say what you rejected and what evidence you had. Older design decisions made while building the game are in the log; the pointers are at the bottom.

Each entry: **Decision** · **Why** · **Rejected** · **Evidence** · **Revisit if**.

## Build 52 · Who knows what, and when

- **Outside help over a spare vehicle.** Rejected: spawning a Mercy ambulance, as before build 47, or sending patients straight to the ward. A county crew keeps the shared fleet honest and still reaches people. Revisit if shortages last for hours.
- **Suspicion over proximity.** A stranger cannot tell whose car you are getting into. Rejected: lowering the old call chance, which keeps the wrong reason. Revisit when residents have diaries.
- **An owner's report is a bulletin, not a chase.** They saw an empty space, so there is no search until a patrol reads the plate.
- **Real time for tap and hold.** Counting game frames turned long presses into taps on a slow machine.
- **Add all pushes, then move.** Limiting speed would have hidden the crossing-players fault and made runners lag.

## Build 44 · What people can see and drivers can feel

- Separate a call for assistance from testimony about the start of an incident. After care, require fresh recognition rather than tracking a patient. Recheck disputed identifications at 541.
- Integrate tire direction separately from body yaw. An early version kept rotating after countersteer. Repeatable opposite-lock and release trials on North Quay now distinguish holding a slide from catching one.
- Share the crank speed and installed parts with the audio graph. Measure its rendered output rather than treating dashboard values as listening evidence. No new audio dependency or recorded-car claim.

## Build 43 · Defensive contact and road response

- Classify a breakaway at contact with the actual aggressor, not by an immunity timer or by clearing the player's record. Separate an existing boundary from safety distance. A second hit was reportable. Count intervening bystanders, not the bank employee behind the person being approached; that false obstruction broke both bank escort cases.
- The existing responder can ask after custody, not during the suspect search. A call and follow-up statement should not produce two cases. Revisit interrupted interviews, indoor response and partial observations.
- Filter short accelerator corrections but preserve sustained kickdown and real ratios. The .08 s trace exposed repeated shifts on types 45 and 48. Keep wheel grip, brake type and actual grade in the simulation, not in an animation. The GPS signal reads route progress and never drives the car.
- Widen only the constrained approaches, align the four driveway ends, and check a neighboring lane ahead of a parked vehicle. Never treat every stationary vehicle as empty. Recheck dense moving traffic, road borders and long queues before extending it. Measurements in `log/release-43.md`.

## Build 42 · Continuity through a change of state

- Follow the two people to the actual cruiser. Retain the officer across reloads, and drop a stale local maneuver after a road route has moved past it. The rain case failed to reach holding with that old maneuver; keep crowded curbs open for testing.
- Correct the automatic's throttle-release condition rather than rolling back the different transmissions. Use the same actual gear for engine voice and display. A wheel or Sport selection alone must not produce an aftermarket exhaust sound. Recheck by ear on real hardware.
- Use one stair profile and hand/handle joints, not an object-use pose or a detached aid. Keep an explicit route choice at a fork. On narrow screens the general queue limit hid the fourth action; the exception is confined to stair actions.
- Reuse the existing catalog and the floor's saved fixtures. Never swap the downstairs room into an upstairs editing session. Keep renovation drawings separate and test stale drawings.
- Check the junction exit before committing a coach, and avoid applying the schedule slowdown repeatedly to an already limited pull-away. The supplied picture identifies a route, not an elapsed delay. Test a blocked B2 explicitly instead of reducing fleet size or deleting vehicles. A rail platform isn't a shared bus bay.

## Build 41 · Evidence and encounters

- Preserve dispatch and court state separately from the HUD. A radio observation must not suppress another caller's completed identification, create two charges, or give the officer live coordinates behind an obstacle. Keep the vehicle beacon separate from face recognition. Recheck conflicting reports and old saves.
- Approach an open public address from the curb. Use the same walking limits, actual doorway and stationary people, not a shortcut through them. Continue tracking the officer after an indoor booking; the exit remains unresolved.
- Use nearby instructions, an explicit compliance action and filed records instead of a pursuit meter. A run pose alone is not a reason to tackle. Recheck against jurisdiction-specific sources before treating these simulation decisions as real policy.

## Build 40 · Contact and information

- Recheck reach at contact rather than snapping a recipient into a pose. The offset miss and through-the-back selection were reproducible; the player and recipient can now break contact. Repeat in crowds.
- Move the spring footprint, not the street or a route ID. The old rounded end extended inside Motor Ave. Keep surface tests and the visible water together.
- Dispatch a city record action instead of synthesizing K. Keep a dedicated cruise switch and a per-trim equipment list. Label the choices as simulation tuning pending complete trim references.
- Keep calls and reports in the simulation, not a live commentary. Recheck what the resident can see and hear after any change to the HUD. Record frame intervals and reuse short-lived points rather than deleting scenery. See `log/release-40.md`.

## Build 39 · Player brakes, vehicle responds

- **Replace the brake request from 38 with an accelerator request only.** The owner expressly rejected stopping at junctions. Anticipate a lower sign by releasing the pedal, not by changing speed directly or exempting the player from penalties. The selected mode and gearbox see the same input with or without assistance. Recheck by replaying the pedal positions, not by comparing full throttle against a lighter foot.
- **Use reductions and engine load, not a fixed gear per speed.** The sedan now settles in second near 20 mph, third near 25 and 30. A short-geared diesel or snow calibration may select differently. Preserve those differences. See `log/release-39.md` for the selected references and the limits of the measurements.
- **Separate a toppled frame from its rider.** A second contact with an upright collision box stopped the heavier vehicle. Resolve the impulse once, keep the same injured person and track the frame separately. Test that insurance, assistance and reload still refer to the same incident.

## Build 38 · Keep the facts that survive an interruption

- **Save the work order, rebuild the road.** Seed 371 lost prepaid work and drove with zero fuel on 37. Persist elapsed work, needs, fee, cancellation and destination rather than serialising a live route or quoting again at reload. Older ID-only saves cannot prove a refund amount. Recheck if the owner, car or clock changes mid-service.
- **Share one drivetrain.** The light foot now requests a pedal and brake, never writes speed, gears or the patrol timer. Separate reductions are game calibrations, not verified specifications for every trim. A skip must land above the downshift threshold; idle alone caused hunting. Revisit with identical input traces, not a new Easy-only shift rule.
- **Search is not proof.** A person or vehicle description can justify a search, not a personal debt. In 37 a rear-view refusal produced an unverified charge. Keep a filed observation and a driver link separate from registration. Judge refusal by movement, not a countdown while blocked. Keep the driver's lights independent of an airbag. Recheck after a broken sightline and a driver swap. See `log/charge-paths-510.md` and `log/release-38.md`.

## Build 37 · Easy drive, third attempt: change nothing about the car

**What went wrong three times.** Build 35 made the gearbox read Easy drive's pedal in a special way. Build 36 made Easy drive switch the mode to Normal. Under both, the real fault went unseen: the gear ratios themselves were too close, so any light foot reached sixth by 35 mph. The owner's complaint each time was about what the car did, and each time the answer changed Easy drive's rules instead of looking at the gearbox.

**Rules, replacing build 36's.**
1. Easy drive changes only the driver's inputs: how far the pedal goes and what speed is aimed for.
2. It never changes the drive mode, and a drive mode never changes it.
3. The gearbox has one behaviour per mode, the same for every driver.
4. On the instrument, Easy drive is a light. Its name is written only where no mode name is.
5. When something about how the car drives is reported, measure the car first (speeds, gears, revs in a table) and compare with a real one.

**Ratios.** One realistic six-speed set for all geared vehicles. **Cost accepted:** flat out, a car now uses three gears in 25 seconds where it used four, and engine notes at a cruise are lower. **Rejected:** per-vehicle gear counts in this build.

**Hazards.** The automatic switch-on was removed for the player only. NPC scenes were left because their stop logic depends on it.

**Scope.** The request has about eleven parts. Two were done; the rest are staged in `PLAN.md`, none touched lightly.

## Build 36 · the stored mode is never touched; measure before optimising

**Easy drive.** The owner's rule, replacing rule 4 of build 35: Easy drive is not a drive mode, but while it is on it takes the mode's place, on the car and on the instrument, and when it is off the previous mode is back and Easy drive is not mentioned. **How:** the stored mode is left alone and the mode in effect is Normal while Easy drive is on. Nothing is copied aside, so nothing can be lost by a save, a change of car or a pursuit ending Easy drive. **Rejected:** remembering the mode in a separate field. **Kept:** a switch in Drive controls, because a touch player has no left Shift.

**Performance.** The request said frame rate falls at speed. The measurement here did not show that, and showed memory collection rising instead. One change was made against that, proven to draw the same vertices, and reported as an allocation figure, not as a frame-rate gain. A wider change to `pt` was not made because its 446 callers could not be checked in this build.

**Traffic.** Types are remapped where they were random; the number of random draws is unchanged so the rest of a seeded city is the same. Fixed placements were left because they carry gameplay (beats, cab stands).

**Scope.** Crash physics was not started rather than touched lightly.

## Build 35 · what build 34 got wrong, and the rules that follow

**The mistake.** The owner described how real drive modes work so that the game's cars would behave like their counterparts. Build 34 read the description as a feature list and put as many of those modes as possible on as many cars as possible, renamed the default on some, made Individual a mode, and folded Easy drive into the scheme.

**Rules from now on.**
1. A vehicle has the modes its counterpart has, and no others. When unsure, fewer.
2. The default is called Normal.
3. A personal setup replaces Normal on the cars that have one. It is not a position on the dial.
4. Easy drive is not a drive mode. It is the character driving casually and lawfully, on its own key, in any mode.
5. A list of real-world options in a request is reference for behaviour unless the request says to add them.
6. Announce a mode by its name.

**Easy drive.** Gentler pull-away, and no speeding up for a stretch too short to be worth it. **Rejected:** ignoring the lower posted figure, which would put the player over the limit. **Not done:** correcting the limit map itself.

## Build 34 · a mode is a list of systems, and a vehicle is a list of what it has

**Drive modes.** Three tables: what each vehicle has (modes, equipment, names), what each kind of mode asks for, and where a model differs. A mode's effect is the intersection. **Why:** it makes "when equipped" a property of data, not of code, and makes "Sport is not one calibration" a row. Torque maps can only reduce output from the car's stated figure, so no mode can be a power cheat. **Rejected:** giving every modern car every mode; keeping Eco's 23% torque cut. **Changed on purpose:** the 1972 and 1999 cars lose a Sport mode they should never have had; trucks gain theirs; three powerful cars now hold a tenth back in their default mode, as their counterparts do. Right Shift steps through the list instead of toggling Sport.

**Descriptions.** A mode is announced by the systems it moves on that vehicle. Sentences about what a mode or a car does not do were removed, including mine from build 33.

**Kerbside.** The valet is simulated until they walk in at the desk, wherever the player is. **Rejected:** turning them into a street pedestrian by reusing the record meant for drivers whose car was taken.

**Scope.** Two of about seven requested things. Prison, bribes and crutches were not started rather than touched lightly.

## Build 33 · measure the press, take the power out, name the parts

**F.** The report was "sometimes needs multiple presses". Real key events showed no press was ever lost; the game either took seconds to act or refused and forgot. The fix is to carry the intention through: route round the car, brake then exit, walk then enter. **Rejected:** teleporting to the driver's seat; letting the player bail out of a moving car.

**Sport.** Power is the car's, not the button's. Sport changes pedal travel, steering quickness, and how much rotation and slide are allowed, and costs fuel through revs. **Cost accepted:** a car that was 21% stronger in Sport is not any more; Normal has a fifth of a second of pedal travel it did not have. **Rejected:** keeping a smaller bonus "for feel". Profiles are per mode name for now, and that is said.

**Parts.** Named after real kinds of part in the order people fit them, with parody makers. Effects were not changed in this stage so that nothing about balance moved under the new names.

## Build 32 · a ledger for the letter; one chore made real

**Naming.** The rules are a script with tests, not a habit. The letter moves when a scope in the ledger closes, and the ledger states each scope's exit before the work, so the letter cannot be moved by redefining "done" afterwards. **Rejected:** advancing the letter for this build, since no listed scope closed; advancing it for the naming change itself. The owner can overrule the ledger.

**Rubbish.** A bag is carried in the world and counted only on delivery, so nothing is held in a transient state a save could lose. **Rejected:** keeping the one-button chore as a shortcut. **Cost accepted:** the pick-up is still a panel button until the kitchen bin exists.

**Screens.** A coarse picture by kind of channel, redrawn four times a second, rather than rendering the programme: about a hundred flat cells per set.

**Washer.** The first version was looked at and was wrong (water hidden, suds still a row). It was fixed before shipping.

**Scope.** Five of about fifteen requested things. Inventory, cabinets, cups, dishes and stove cloths were not started rather than touched lightly.

## Build 31 · the door is the choice; fees by distance; treads before geometry

**Seat by door.** The nearest of the car's doors when the player presses to get in decides the seat, and the app's picker is removed for those rides. The front seat is allowed in a rideshare, because the request was any door. **Rejected:** keeping the picker as a preference; refusing the street-side door. Taxis keep the rear kerb-side seat.

**Vylo fees.** Real services charge by the clock. A game minute here is one real second, so a two-minute grace period would be two seconds. Cancel fees go by how far the driver has come, and the no-show rule runs on real seconds of play, which do not advance while the player sleeps or skips time. **Rejected:** copying the real minute figures.

**Stairs.** The request was that it looks and feels wrong. Momentum, turning, treads, pace, lean and footfalls were changed; the route was not. The cut at the half landing was left and is named as the main remaining fault, because removing it means drawing two floors' flights in one scene.

**Pictures.** Restored from a CDN mirror because the repository could not be reached, and said so. The clean-up step no longer deletes.

## Build 30 · reasons before routes, and a refund that follows the work

**Process fault.** A clean-up that deletes whatever is missing from a reference must first prove the reference is there. Mine did not, the network was down, and it deleted 85 pictures. The rule from now on: no deletion against a reference that failed to load.

**Deploy gate.** The host began refusing Python files. They were excluded from the upload with `.vercelignore` rather than renamed or wrapped to get past the check. **Cost accepted:** the published copy of the project is no longer complete.

**Household floors.** A member changes floor only for a reason the game can state (bed, toilet, shower, kitchen, company, living floor), then walks. **Why:** the build 29 log showed there was no floor behaviour at all, so the first thing missing was a reason, not an animation. **Rejected:** random wandering between floors; moving a member instantly when the player is not looking (an unseen trip still takes the walking time and still passes each half landing). The stair geometry and pace are the player's from stage 484, so there is one set of numbers. **Cost accepted:** a member upstairs alone is idle, because routines only run in the player's room; that is the next thing to fix there.

**Beds.** "Own bed" is the household in order against the beds from the ground up. It is a guess at intent and is recorded as one.

**Kerbside.** Cancelling costs what has been done: nothing before pickup, the roadside work after it, the delivery once the car is moving. The car is never left in a traffic lane: the valet finishes at a legal kerb. The old check that blessed a dead button was wrong and was rewritten.

## Build 29 · separate leagues, not closed doors; fix the cause the check found

**Football.** "Gender-separated football" is implemented as separate Men's and Women's competitions with no mixed bracket for tackle football. Every player still has a league to play in. **Why:** that is how the sport is organised in the country the game parodies, and a saved player of any gender keeps a career. **Rejected:** removing the Open bracket from every sport (co-ed flag football, soccer and softball-style leagues are real); barring women from tackle football.

**Cheer.** All-Girl and Co-ed are the two divisions competitive cheer has. A woman's squad is all women; a man cheers Co-ed, as men do. **Rejected:** all-women squads with men barred, which would end saved careers and is not how it works. If the owner wants a stricter rule, it is one line in `allGirl486`.

**Street door.** The fault was mine, from builds 25 and 27, and is recorded as such. The check for it reads the shipped source because the sound code is inside a closure the page cannot reach.

**Divert.** The intermittent check was treated as a report of a bug, not as noise. `walkIn431`, written for the title film, already staged a unit where it stood; it is now used in play too.

## Build 28 · a rail the player drives, and clear air only when it is clear

**Stairs.** Control was given to the player along the path the cutscene already used, rather than building a walkable hall. **Why:** every floor is a separate room with its own collision grid; the flight is already drawn; and the activity queue already supplies the pose and camera for a character outside the room's bounds. **Rejected:** widening the room grid to include the hall, which would move every saved object's coordinates; keeping the cutscene for button presses. `climb246` keeps its name, arguments and callback so its callers did not change. **Cost accepted:** the landing is still a cut between two rooms.

**Elevators and NPC stairs** were not faked. There are no elevators to convert, and NPCs do not travel between floors at all yet.

**View distance.** The extra range is added only when mist and rain are near zero, so bad weather keeps its old far edge exactly. The haze start is a function of the far edge, which leaves interiors and bad weather alone without a new uniform. **Rejected:** a fixed 520 m in all weather; removing the frame-pace limiter. **Cost accepted:** more to draw on clear days; measured here at about 45% more draw time at one street.

**Scope.** Two of about fifteen requested parts. Build & Buy upstairs was investigated and left, because the editor is bound to the ground floor's record and that is a stage of its own.

## Build 27 · megabytes stay megabytes, the remote is the switch, a person brings the car

**Cloud ladder.** Sizes and prices follow the two real ladders in ratio; the unit stays megabytes because the files are real. **Rejected:** relabelling megabytes as gigabytes; raising photo counts, which are bounded by the save file; printing restrictions on the cards that nothing enforces. Existing subscribers keep their tier number, so they gain.

**Surf.** One model for level, tone, direction and cover in place of a hard edge. **Rejected:** extra voices; a ray per frame (it is checked a few times a second).

**Television power.** Picking up the remote turns the set on, so opening a television still goes straight to the picture and existing flows are not one press longer. The off screen is shown when the set is switched off. **Rejected:** greeting every open with an off screen. **Cost accepted:** a set left on is free to run for now.

**Valet.** The car is driven by the same route and signal code the couriers and cabs use. The one placement by hand is taking a car out of home storage, and only when the player is more than 60 m away. **Rejected:** a visible tow truck in this pass; charging on handover (charging at order with a refund is harder to abuse).

**Scope.** Four of about fourteen requested parts. Vehicle security and geography were not started rather than touched lightly; both need their own audits first.

## Build 26 · a driver's foot, the maker's names, the shop's own prices

**Easy drive.** The assist shapes the throttle and reads the road ahead; the build 24 cap stays underneath and holds the assist's figure. **Why:** the complaint was three separate faults (full throttle to the limit, racing shifts that followed from it, and the junction reading). **Rejected:** changing `localLimit` at junctions, because tickets and traffic read it too; slowing the car's physics, because Normal and Sport need them as they are.

**Names.** "Limiter" became **Easy drive** on the instrument, in Drive controls, the guide and the bindings. The saved field is still `limiter`, so saves are untouched.

**Right Shift.** Both Shift keys used to toggle the limiter. Right Shift now means Sport at the wheel only; on foot both still sprint. Rule B.8 says not to change existing controls; this one was changed because the owner asked for exactly this key, and an optional binding was added beside it. Quoted in `PROMPTS.md`.

**Which cars have Sport.** A table by counterpart, plus any car modified to stage 2. Buses, the ambulance, bicycles and scooters never. **Why:** the menu offered Sport on everything. A saved car left in Sport without the setting is put back to Normal when it is started. **Rejected:** removing the Eco and Normal maps or the menu.

**Service desk.** Prices are the existing prices split into labour and parts, not raised by tax or fees. Work takes bay time through the same timed-activity path the handling parts already use. **Why:** the shop was the only place in the game where car work was instant. **Rejected:** a separate inspection fee; inventing brake and battery readings that nothing simulates.

**What "garage app" meant** was a judgement: the shop screen. The phone app is in the plan.

## Build 25 · drive from the base, reuse what has not changed, lead as a frequency

**Response origin.** Ambulances route from Mercy General and the engine from Fire Station 4; the short approach remains only as a fallback and for the title film. **Why:** both buildings already exist and the routes do too. **Rejected:** standby posts around the city, because no unit would be visibly waiting at them; making the parked Mercy ambulance the one that leaves, because that changes a saved vehicle and needs its own stage. **Cost accepted:** help takes as long as the drive, and fires burn longer. **Revisit** after play.

**Dented bodies.** Keep each folded point beside its inputs and compare on every use. **Why:** correctness does not depend on knowing every place a dent can change. **Rejected:** a lower-detail mesh for damaged cars, folding at half rate, or dropping the springing: each loses detail the owner asked to keep.

**Indoor rain.** A table by building type and the door's position. **Why:** rooms have a door record and no window records. **Rejected:** inventing window positions.

**First move.** “male partners usually initiating interactions with female partners” is implemented as how often a resident asks, never as what the player may do, and never past the existing consent, space and tension checks. Pairs that are not a man and a woman are unchanged. **Rejected:** blocking a female resident from ever asking, or a male player from being asked.

**Scope.** Four of about twelve requested items were built; the rest were planned rather than touched lightly.

## Build 24 · the limiter governs, levels are measured, orders come from firing

**Limiter.** It closes the throttle and only brakes for a large excess, at a service rate. **Why:** build 23 cut 8 m/s² with lamps at every lower zone and left the pedal record at 100% while holding the limit, which is what made cars look, sound and feel braked. The speeding clock is held while the assist is slowing, because a slower stop would otherwise be ticketed. **Rejected:** keeping the hard stop and only hiding the lamps.

**Gears.** One schedule scaled by each engine's redline, driven by the governed pedal. **Why:** a fixed 23.6 km/h step gave every vehicle the same ranges. Gear choice never changed thrust, only the shift dip, so handling is untouched. **Rejected:** per-model ratio tables; nothing else in the game reads ratios.

**Voices.** Each layout's wave is the Fourier series of its firing angles, played at the cycle frequency through a fixed silencer filter. **Why:** burble and lope then come from the engine's geometry, and tone stops sliding with revs. **Rejected:** hand-tuned harmonic lists per model; more noise layers.

**Levels.** Calibrated on A-weighted measurements of the rendered bus, against build 23 measured the same way. **Why:** gain numbers misled: the road beds were 20 dB under the engine unweighted yet read as hiss because they sat at 1.3 kHz. Peak engine level was kept; idle and cruise were lowered. Road level at 48 km/h was kept within 1 dB of build 23, lowered in town and raised 2.5 dB at 100. **Revisit after** the listening pass.

**Performance.** Only two changes with a measured effect and no behaviour change were taken. **Rejected for now:** caching `needsCrutches`, because checks read it in the same step a record changes.

## Build 23 · version label, the strip, bounded debug pages

**Label.** “Change the fixed AE value to FE and update the version number or letter, whichever applies.” Fixed value `FE`, space kept, build 22 → 23. **Why:** rule F.3 raises the build number every release; nothing recorded says when the letter in `0.1A` moves. **Rejected:** `0.1B`. **Revisit if** the owner says the letter was meant.

**Needs strip.** Default to one line and ten segments; tap cycles strip, labels, icons. **Why:** the request was to minimize by default and stay clear of the map; the build 21 decision to keep every need visible still holds, since all ten stay on screen in fixed order. Stress is drawn as remaining calm so ten full segments mean all is well. **Rejected:** hiding the meters behind a button; a tap that only toggles open and shut, which would have removed the existing labels-to-icons tap.

**Debug pages.** Current car, Spawners and Social media edit only through each system's own records and functions. Panel strain is not typed in because it must add up with condition. Likes go through `allowed417` and `react417`. Residents are moved, never created. **Rejected:** free-form editors over save fields; inventing followers.

**Road feel.** Driver stress and comfort read the same `contact295` figures the handling uses. **Why:** one source for how the car feels. **Rejected:** a separate "car quality" number.

**Archive.** Build 22 went to `Older Builds/23 - …/` with its recovered `palmera.html`. `Latest Build/` keeps the snapshot's folder name and file pattern. **Revisit if** the owner wants the `(standalone)` name back.

## Build 22 · separate local copies from hosted originals

Count unsynced originals and explicit offline copies against the handset, and hosted photos against the account. Do not remove the image from the save to free a local slot: that would also break linked posts. A failed upload keeps its original. See `log/release-22.md` for partial transfers and reload checks. Revisit if storage moves outside the game save.

## Build 21 · persistent needs instead of rotating warnings

Keep every daily need visible in a fixed order, even in compact mode. The heading reports urgency without moving the bars. A rotating pair would still make the player wait to see other values; a second clock would drift from My Life. Changes use current resident data, with trend history reset on switches. `log/release-21.md` records the room interaction and layout checks. Revisit the placement if world labels lose their tap targets.

## Build 20 · shared axle geometry and local damage

Keep collision footprints stable for routes and older saves. Instead of shrinking wheels to hide clipping, use the swept steering envelope to cut the openings. Persist localized panel and mount damage, not transient springs or audio nodes. Use a limited number of audible traffic sources rather than one voice per moving vehicle. See `log/release-20.md` for the clearance and sound checks. Revisit if impact deformation must also alter the collision footprint.

## Build 19 · follow the incident, not the camera

**[VERIFIED 2026-12-19]** A camera change is not an officer arriving, a patient reaching Mercy or a hearing. The title town now uses a shared queue, real responders and a separate elapsed clock. A replacement continues the existing case. At an obstructed curb, require a reachable walk instead of advancing on timeout. `radioChecks425.py` covers two reports, two trips and two distinct outcomes. Revisit access when two crews need the same curb. Keep temporary scene objects out of saved households.

## Build 18 · who owns a message

**[VERIFIED 2026-12-19]** The current handset user is not necessarily the recipient when time advances. Keep reactions tied to a post and both people, and service messages tied to the case or patient's ID. Resolve links on use. A legacy ticket with a matching reference can be restored to its owner; an ambiguous personal notice on a multi-resident save remains unassigned, not broadcast to everyone. Public bulletins and explicitly shared events are different. See `cityChecks424.py`. Revisit if legacy imports acquire recipient metadata.

## Build 17 · what a resident can know

**[VERIFIED 2026-12-19]** A public report lets residents discuss what the paper reported, not claim they saw it. Use recorded observers for eyewitness copy, real results for score cards and attendees for show recaps. Recheck audiences on delivery and resolve reposts through the original ID rather than copying their contents. The title camera is not a witness; on-scene evidence can lead to a citation or booking, not an automatic conviction. See `cityChecks419.py` and the 414–419 log. Revisit if audience controls or the witness ledger change.

## Build 16 · spectator continuity

**[VERIFIED 2026-12-19]** Derive street and seat play from the same fixture, not a separate replay on sitting down. Jogging must not switch to the accelerated city clock. Keep the physical save position in the aisle and the camera on the chosen row. Staff can guide spectators and report witnessed incidents but are not officers. Six-venue movement, pregame and seating probes are recorded in the 408–413 log. Recheck if travel clocks or venue footprints change.

## Build 11 · phone stores and shared storage

**[VERIFIED 2026-12-19]** Nimbus can share an archive, not a phone installation. Store the source model, OS and provider, recheck the selected copy on restore, and ask the destination store for fresh downloads. Do not infer a legacy list’s platform from the currently held phone. Keep local notes, camera originals and physical accessories with their devices. See the 375–379 log for evidence and the remaining trade-in cases.

## Build 9 · shared records and physical devices

**[VERIFIED 2026-12-19]** A specialist consultation is not authorization for a procedure. Health, reception and Calendar use one appointment. GameDay, the venue and broadcasts use the same match clock; training feeds the Fitness log and the pro offer creates an Agreements record. Desktop illumination follows the device and its actual use, not desk condition alone. Regression evidence and follow-ups are in the 367–370 log.

## Build 8 · where records belong

**[VERIFIED 2026-12-19]** Map appearance and recent places belong to a device, but favorites use the existing trip book. Sharing prepares a draft rather than sending on behalf of the player. Editions regenerate from the city seed and issue; save the reader’s progress, not another copy of the prose. The same retail stock serves local errands and orders; the operator’s service kits remain a distinct ledger. See the 361–366 log for checks and the remaining midnight reconciliation.

## Build 7 · on-street orders and signed terms

**[VERIFIED 2026-12-19]** A QuickCart order owns its courier state; the driver borrows the existing vehicle guide and sidewalk network. Fast-forward uses the earlier city clock instead of running a second checkout. The seeded street test passed on 108, not every seed. Revisit blocked crossings before changing the retry budget.

**[VERIFIED 2026-12-19]** Keep insurance declarations, incidents, paid receipts and settlement distinct. A later policy cannot backdate a loss. The Agreements viewer reads copies recorded by successful activities rather than charging again or inventing signatures for old saves. Health need and work context inform the UI, not a biological risk surcharge. Recheck personal versus household copies on device changes.

## Build 6 · shared records rather than parallel simulations

**[VERIFIED 2026-12-19]** The wardrobe reserves the existing outfit; the camera applies the mosaic. No extra inventory item and no uncensored toggle. Existing pronouns and optional observer behavior affect dialogue; neither gender nor presentation sets the fine or wage. `cityChecks349.py` checked restoration, visibility and equivalent enforcement. Revisit moving mirrors and interruptions, not gender-based fines.

**[VERIFIED 2026-12-19]** A counter lease is not a deed. An owned shop in direct operation substitutes its payout for passive income. Opening reserves labor and supplies; reading a forecast does not post a sale. The worker is tracked by permanent walker ID because generated names repeat. `deskChecks352.py` reconciled the seven-day balance. Revisit the live driver-to-merchant boundary in 352b.

**[VERIFIED 2026-12-19]** Properties retains the `Property` install key so a removed app stays removed. Named addresses keep the trip book’s IDs; custom coordinates never enter the city address table. This preserves Vylo favorites without granting keys to a private building. `propertyChecks353.py` and the recorded 354 browser run cover the transitions.

## 2026-12-21 · Build 5: stage 343 and 342b

### D28 · A patrol car at a stop can be taken only while its officer is out of it
- **Decision.** At someone else's traffic stop the unit is takeable from the moment its officer walks to the other car until he is back. The theft ends that stop, frees the other driver, and puts the officer on foot into the pursuit as a named witness. A crewed ambulance is a carjacking with a warning, not a refusal.
- **Why.** Same rule as D23: an armed officer is not pulled from a car by hand, but an empty car with its lights on is exactly what gets stolen. The officer saw it happen, so the driver is identified; a parked unit taken unseen names only the vehicle.
- **Also decided.** The "reports itself" rule moved from the door to the driving seat: any way of ending up at the wheel of a taken emergency vehicle triggers it once.
- **Left for 342c.** The officer's car at the player's own stop.

### D27 · The project download is a zip made by the build, checked in the browser, and not carried by the offline copy
- **Decision.** `npm run build` writes two zips and a record of them beside the game. The debug menu reads the record, shows it, fetches the chosen zip, compares size and SHA-256 and only then saves it. The standalone HTML does not contain the project and says where to get it.
- **Why.** The owner asked for an easy download of the build environment with the Memory, like the standalone download, efficient and space-aware. Building the zip once on the host costs nothing at play time. Checking the hash in the browser is how the menu can honestly say the file is what it claims. Putting 41 MB inside every 20 MB offline copy would triple it.
- **Space.** Text is compressed at the highest level; pictures, audio and fonts are stored, because compressing them again gains nothing. Half the full download is pictures the build never reads (check screenshots, source art), so a second zip leaves them out: 17.4 MB instead of 41.4.
- **Left out of both.** Anything a command recreates (`node_modules/`, `dist/`, the standalone), the superseded builds and the repo archive.
- **Same on the host.** The host does not upload `.gitignore` and rewrites `vercel.json`, so a local build keeps a copy of both in `scripts/host-dotfiles.json` and a host build packs the copy.
- **Rejected.** Building the zip in the browser from `/workspace/files/` (1,400 requests). A real `.bag` file in the game's own fiction (this is a developer tool, and a plain zip opens everywhere).
- **Numbering.** This took edit number 343; the planned police stages moved to 344–348.

## 2026-12-21 · The workspace is browsable from the preview window

### D26 · A `/workspace/` page, made by the build, instead of moving files
- **Decision.** `scripts/workspace-browser.mjs` lists the workspace at `/workspace/` and serves each file unchanged at `/workspace/files/<path>`. In the live preview it reads the disk; in the built site it is a copy written into `dist/workspace/` as the last step of `npm run build`. The same plugin makes `/out-on-parole.html` work in the live preview.
- **Why.** The owner clarified that the workspace should be accessible in the preview window. The preview shows the site, and the site showed only the game. The platform's own code view cannot be seen or changed from a session, so the one place that can be made to show the files, and checked, is the site.
- **Found by testing the live preview first.** **[VERIFIED 2026-12-21]** Plain paths did reach root files, but with no listing; HTML came back 251 bytes longer (Vite adds a script) and scripts came back rewritten; a missing path returned the game page with status 200; and the in-game download of the standalone returned that page shell instead of the game.
- **Not published.** The five superseded builds and `Repo Archive/` (168 MB) are named on the published page but not copied into the site. The live preview serves them. Dot-files cannot be served through the preview; the three that matter are printed on the page.
- **Costs.** `dist/` grows by about 77 MB. `vite.config.ts` and the `build` script each gained one line. The game, `palmera.html` and the folder structure are untouched.
- **Rejected.** A link or button inside the game (it would change the build). Copying the workspace into `public/` (it would put a copy of the environment inside the environment).

## 2026-12-21 · Root copy of the original HTML withdrawn

### D25 · The original HTML lives only in `Older Builds/pre build 0.1a/`
- **Decision.** Remove the copy D24 put in the root and put `scripts/assemble.py` back to lending the file for the length of a run. `npm run env:check` now reports a root copy as a fault.
- **Why.** The owner corrected it in the next request: "I didn't ask for the old build to be moved to the root." D24 guessed that "root files" included this one. It did not.
- **Lesson.** When the owner says the workspace lacks something that is on disk, the gap is in what they can see, not in the files. Verify, list what is there, and ask what their view shows. Do not move or copy files to guess at it.
- **Kept from D24.** `npm run env:check`, `ENVIRONMENT-MANIFEST.tsv` (now also listing `dist/`), and the note beside the standalone.
- **Evidence.** **[VERIFIED 2026-12-21]** The kept copy never changed (368,086 bytes, `8ed6f9029b191dd7`). With the root copy gone, `npm run release` left `palmera.html` unchanged and `npm run env:check -- --full` passed.

## 2026-12-21 · Working environment made complete in the root

### D24 · The original HTML is back in the root, as a second copy; correspondence is checked by a tool
- **Withdrawn the same day by D25**, at the owner's correction. The root copy is gone; the check tool stays.
- **Decision.** Put a copy of `1797255460527_aml1ovxpi.html` in the workspace root and leave the one in `Older Builds/pre build 0.1a/` where the owner asked for it. `scripts/assemble.py` no longer lends and removes the file; it compares the two and restores the root one if missing. Add `npm run env:check`, a manifest of every working-environment file, and a note beside the standalone.
- **Why.** The owner asked for the complete working environment, root files included, in the same folder as the reference. The original HTML was the one file the build read from outside that folder. With it in place the root rebuilds on its own, and the reference's own instruction, `python edits/assemble.py`, works again.
- **This overrides part of D14**, which rejected a second copy in the root. The owner's later request takes priority; the move the owner asked for in request 7 is not undone, because the file is still in `pre build 0.1a/`.
- **Not done, on purpose.** The working `edits/` folder was not split into `edits/JS_CSS/` as the repo now is, although 1,327 files in one folder may be more than some file browsers list. The owner said in request 8 to leave that folder in place; it is offered as a question in `HANDOFF.md`.
- **Evidence.** **[VERIFIED 2026-12-21]** A copy of the root alone, without `palmera.html`, rebuilt `palmera.html` and the standalone byte for byte. The check tool was also given a cut-off standalone and a missing `palmera.html` and failed on both.
- **[UNKNOWN]** Why the owner's view of the workspace showed the environment and the standalone as missing. Everything asked for was already present here except the original HTML in the root.

## 2026-12-21 · Build 4: stage 342

### D23 · "Stealable" does not mean an officer hands over the keys
- **Decision.** A patrol car or ambulance with nobody in it can be taken, and the theft is reported by the vehicle itself. A patrol car with an officer inside cannot be opened; trying is an offence and brings that officer out. A unit left on the street during a chase can be taken.
- **Why.** The owner asked for every vehicle to be drivable and stealable, and for realism. An armed officer being pulled from a locked car by hand is not realistic; a patrol car left running at the kerb being driven off is. Modern fleet vehicles report their position, which is why no witness is needed and why the search does not lapse while it is driven.
- **Rejected.** Letting the ordinary carjack animation remove an officer. Keeping the old flat refusal.
- **Found on the way.** **[VERIFIED 2026-12-21]** Getting into a pursuit unit used to leave the player in a car the game could not find. The probe that recorded today's behaviour before any change is what showed it.
- **Left for 342b.** Units flagged `response`, `booking` or `pilot`, and a crewed ambulance. Fire engines and tow trucks are not vehicles in this game at all; making them so is a question for the owner.

## 2026-12-21 · Older prompt history taken into the Memory

### D22 · A request is not a result: three columns kept apart
- **Decision.** The twenty older requests are quoted word for word in `PROMPTS.md`, and each of their 82 asks gets a row in a generated ledger, `REQUESTS.md`, with three separate columns: what was asked, what the log estimates, and whether a name belonging to the feature is found in today's build.
- **Why.** The owner asked to distinguish historical requests from verified completed work. The log's estimates are the project's own and were never rechecked here; a text search proves only that code exists. Folding them together would make old claims look verified.
- **Rejected.** Marking asks "done" from the log alone. Play-testing all 82 in this session: not possible in the time, and half-testing would be worse than saying untested.
- **How requests were matched to stages.** **[INFERRED]** by subject and by order: the file runs oldest to newest and the stages rise with it. The log never quotes these requests, so a match can be wrong; the ledger says so at the top.
- **What it settled.** Stages 334–336, recovered earlier from code alone, now have the owner's request behind them ("Older 19").
- **Kept for later.** Unresolved themes are in `PLAN.md` section 7, attached to a current stage where they touch one. Standing choices the owner made along the way are rules in `DEMANDS.md` section G.

## 2026-12-21 · Build 3: stage 341

### D21 · Alcohol follows the standard estimate, with Palmera's own penalties
- **Decision.** Blood alcohol uses the Widmark relation (14 g a drink; 68% of body mass for men, 55% for women; 0.015 cleared an hour). The limit is 0.08, and 0.02 under 21. Suspensions (14 days, 21 for refusing) and the 0.05 warning are invented for the game.
- **Why.** The owner asked for realism based on the USA. The physiology is well established and easy to check against; penalties differ by state and the game's clock is compressed (a points suspension here is two days), so those are scaled, and labelled fictional as the standing rules ask.
- **Evidence.** **[VERIFIED 2026-12-21]** Two drinks read 0.068 after an hour for the test character, the value the formula gives.

### D20 · The sobriety check is part of the existing stop, and an arrest uses the existing custody path
- **Decision.** Three extra phases inside the stop, after the documents. An arrest files the report, marks the driver as surrendering and lets the existing pursuit code take the driver out of the car and book them.
- **Why.** One stop, one officer, one set of prompts; and booking, charges, release and court already work from that path.
- **Rejected.** A separate DUI minigame, and a direct jump to booking that skips leaving the car.
- **Also decided.** Alcohol clears for everyone on every clock step, before the body loop's early exits, so time in custody, in a ward or with simulation switches off still sobers a person up.

## 2026-12-21 · Build 2: stages 337–340

### D19 · Which parts of a very large request went first
- **Decision.** Four small, checkable stages: the version label; the three things a driver can do to avoid a stop; tackles; the bus fault. Seven more stages are planned, not started.
- **Why.** The owner asked for focused stages, each tested and recorded accurately. Three of the explicit asks (driving away during a pullover, tackles, buses stopped by bicycles) could each be reproduced, changed and checked in one sitting. Sobriety tests could not: there is no alcohol in the game to test for.
- **Rejected.** Touching all eleven areas thinly. Nothing would have been tested properly.

### D18 · Leaving a stop reuses the existing pursuit, it does not add a second one
- **Decision.** Flight files an ordinary dispatch report from the stopping officer and hands that officer's car to the existing pursuit. Stepping out and driving off both need a second press.
- **Why.** Bulletins, identification, search, custody and court already work from that report, so the new charges flow through them unchanged. A stray key press should not start a felony pursuit.
- **Evidence.** **[VERIFIED 2026-12-21]** `witnessChecks.py` still passes; `pursuitChecks.py` covers each path, including getting back in and finishing the stop normally.
- **Changed on purpose.** Refusing to pull over for 20 seconds used to be "referred" at level 1 and the patrol let go. It is now level 2 and that patrol chases.

### D17 · Version label: data in one file, bumped by hand per shipped build
- **Decision.** The label's four parts live in `edits/version337.json`; `npm run bump` raises the build number. It is not raised automatically on every local rebuild.
- **Why.** The owner wants the number to change with every build. A rebuild to verify the same build must stay byte-identical, so "build" here means a build that is shipped.
- **Revisit if.** The owner wants every local rebuild numbered.

## 2026-12-21 · Workspace and build environment

### D16 · After the repo's "Organization" commit: reference clone replaced, working layout left alone
- **Decision.** Clone the updated repo (`111860e`) as the reference copy and remove the earlier clone folder. Leave the working `edits/` folder flat. Restore nothing, because nothing was missing or truncated.
- **Why.** The owner asked to keep the working environment and `edits/` in place. The repo's new `edits/JS_CSS/` layout does not assemble with the repo's own `assemble.py`, so copying that layout into the working folder would have broken the build.
- **Rejected.** Moving the working parts into `edits/JS_CSS/` and patching `part()`: it works (tested), but it changes a repo script and the working layout, and the owner has not asked for it. Keeping both clone folders: the new clone's history already contains the old commit.
- **Evidence.** **[VERIFIED 2026-12-21]** All 1,346 files of commit `9409781` read back from the new clone match the old manifest. `npm run repo:check`: 0 missing, 0 truncated, 0 damaged in the working `edits/`. The repo layout fails at `edits/city.css`; with the two-line `part()` fallback it assembles to an identical `palmera.html`.
- **Revisit when.** The owner chooses a layout.

### D15 · The repo archive is a real git clone, separate from the working environment
- **Decision.** `Repo Archive/old67544 @ 9409781/` was remade with `git clone`, so it carries the repo's history and can be compared with the repo using git. The working environment and `edits/` stay in the root.
- **Why.** The owner clarified that they wanted a separate clone as its own reference copy, and had not meant for the working `edits/` folder or environment to move. Nothing had been moved; the earlier archive was a plain copy of the files without the history.
- **Evidence.** **[VERIFIED 2026-12-21]** The clone is on commit `9409781` with a clean `git status`. All 1,310 repo files in the working `edits/` folder are identical to the clone's; the only extra file there is `334-336-recovered.py`.
- **This replaces** the "rejected" line of D13 about keeping history: the clone now holds it.

### D14 · The original HTML moved to `Older Builds/pre build 0.1a/`; assembly reaches it through a wrapper
- **Stands.** D24 briefly put a second copy in the root; D25 took it out again.
- **Decision.** Move the file as the owner asked, and add `scripts/assemble.py`, which copies it into the root for the length of an assembly run and removes it afterwards.
- **Why.** The repo's `edits/assemble.py` reads the file from the root. Changing that one path would make the workspace's copy differ from the repo's, and a resync from the repo would silently break assembly.
- **Rejected.** Editing `edits/assemble.py`. Leaving a second copy in the root. A symbolic link, which does not survive zip files or some systems.
- **Evidence.** **[VERIFIED 2026-12-21]** `npm run assemble` reproduced `palmera.html` byte for byte with the root copy gone, and `edits/assemble.py` is still identical to the repo's.
- **This overrides D11 for one file**, at the owner's request.

### D13 · A full, untouched copy of the repo is kept in `Repo Archive/`
- **Decision.** Keep every repo file in one folder that is never edited, with a manifest of hashes and a check script.
- **Why.** The owner asked to be able to see all repo files for recovery and resync. Most of them are also the working files, but working files change; a separate copy cannot drift.
- **Rejected.** Relying on the working files plus a list (three already differ, more will). A git bundle or zip (complete, but the files cannot be seen).
- **Evidence.** **[VERIFIED 2026-12-21]** 1,346 files compared byte for byte with a fresh clone. No file exists in the repo's history that is not in its newest commit, so nothing older needed archiving.
- **Cost.** About 70 MB duplicated. `.vercelignore` keeps it out of the site upload.

### D12 · `REFERENCE.md` became the `Memory/` folder, split without loss
- **Decision.** Move the whole reference, word for word, into six log files by stage range. Put short, purpose-built pages in front of it. Generate the indexes with a script.
- **Why.** The reference had grown to about 200,000 characters and had to be read from the top to find the current state. The owner asked for a long-term log that does not have to be read in full.
- **Rejected.** Rewriting or summarising the old passes: that would lose the exact wording of what was tested. Hand-written indexes: they go stale.
- **Evidence.** **[VERIFIED 2026-12-21]** The split was checked by rebuilding the original text from the pieces and comparing; it matched exactly. A copy as received from the repo is in `log/snapshots/`.
- **Revisit if.** The newest log file passes about ten passes; then start a new file (steps in `Memory/README.md`).

### D11 · Build-critical files stay in the workspace root
- **Decision.** Organise by naming and by a map, not by moving the working files into a subfolder.
- **Why.** `edits/assemble.py`, `scripts/portable.mjs`, `src/App.tsx` and `edits/check.py` all use paths relative to the root. Moving them means editing the repo's own source, which the owner asked not to change.
- **Rejected.** A `Working Environment/` folder holding everything.
- **Evidence.** **[VERIFIED 2026-12-21]** by reading those four files.

### D10 · `npm run build` unchanged; assembly is a separate command
- **Decision.** Keep `build` as `tsc -b && vite build && node scripts/portable.mjs`. Add `assemble`, `standalone` and `release` beside it.
- **Why.** The project's notes always ran assembly and the build as two steps. The hosting build runs `npm run build`, and it is **[UNKNOWN]** whether Python exists there; keeping Python out of `build` cannot break a deployment.
- **Rejected.** Putting assembly inside `build`.
- **Revisit if.** The hosted page is dropped; then `standalone` is the whole build.

### D9 · `fflate` 0.8.2 and `esbuild` 0.28.2 pinned exactly
- **Why.** `edits/260-palmzip.py` bundles `fflate` with `esbuild` during assembly and pastes the result, and the licence text, into the game.
- **Evidence.** **[VERIFIED 2026-12-21]** With `fflate` 0.8.3 the assembled file was 7 bytes longer and carried a different licence year. With 0.8.2 it was identical to the latest build's `palmera.html`.
- **Revisit if.** You upgrade either on purpose; expect `palmera.html` to change and record the new size.

### D8 · Removed three unused packages
- **Decision.** Dropped `framer-motion`, `lucide-react` and `react-router-dom`.
- **Why.** The owner asked to require a tool only if it is actually needed. **[VERIFIED 2026-12-21]** Nothing in `src/`, `scripts/`, `index.html` or the Vite config imports them.

### D7 · Stages 334–336 recovered as one edit script, not three
- **Decision.** `edits/334-336-recovered.py` holds the net difference between the stage-333 build and the latest build.
- **Why.** Later stages rewrote lines that earlier ones had added, so the state after 334 alone, or after 335 alone, no longer exists anywhere. Splitting would mean inventing it.
- **Rejected.** Three files split by the number in each identifier's name.
- **Evidence.** **[VERIFIED 2026-12-21]** Assembly from the original HTML with this script gives a `palmera.html` identical to the latest build's. Edits 1–333 alone give the earlier `palmera.html`.
- **Revisit if.** The owner still has the original three scripts; replace the recovered file with them and re-run assembly to confirm the result is unchanged.

### D6 · What 334–336 do was described from the code and labelled as such
- **Why.** No notes existed. The owner asked for gaps to be reported, not guessed.
- **Result.** The log entry lists what the code does and marks titles, estimates, tests and next step as not recorded.

### D5 · `palmera.html` brought up to the latest build by reversing `portable.mjs`
- **Decision.** Undo exactly what the packaging script does (swap each embedded asset back to its `/path`, restore three lines), instead of merging by hand.
- **Why.** The loose `palmera.html` in the repo stopped at stage 333 while the standalone was at 336. Continuing from the loose file would have silently dropped three stages.
- **Evidence.** **[VERIFIED 2026-12-21]** Running the unmodified `portable.mjs` on the reversed file reproduced the standalone byte for byte.

### D4 · The hosted page mounts the game in the page, as the repo's own `src/App.tsx` does
- **Decision.** Use the repo's `src/App.tsx` unchanged.
- **Why.** The owner said the loose files are the build environment. The repo's comment explains the design: mounting in the top document keeps keyboard, WebGL and fullscreen out of a second browsing context.
- **Rejected.** An earlier same-day version that showed the standalone file in a full-window frame. It was correct for the standalone (which copies its own page to offer the download) but was not the repo's environment.

### D3 · Superseded work is moved, never deleted
- **Decision.** The first-attachment experiment and the stage-333 `palmera.html` are in `Older Builds/`.
- **Why.** The owner asked to preserve existing work.

### D2 · The first attachment is not treated as part of the game's line
- **Why.** **[RECORDED]** The owner said on 2026-12-21 that it is "a very old build, not the latest build". **[VERIFIED 2026-12-21]** It is also not the file the edits are applied to: assembly's first check fails against it.
- **Result.** The "X1" expansion built on it is kept only as an archive. None of it is in the current game.

### D1 · No claim that any file here is a checkout of an outside repository
- **Why.** The owner asked for this explicitly on the first request. Throughout, sizes and hashes are given so identity can be checked, not asserted.

## Things deliberately left alone

- **[VERIFIED 2026-12-21]** `scripts/portable.mjs`, `edits/assemble.py`, `src/` and every numbered edit from the repo are unmodified. The one added script is `edits/334-336-recovered.py`.
- **[VERIFIED 2026-12-21]** `index.html` carries scripts added by the hosting platform. Only three `<head>` lines were matched to the repo's copy.
- **[RECORDED]** Faults noted in the log were not fixed during the workspace setup, because the owner asked for no other changes.

## Where older reasoning lives

**[RECORDED]**, not rechecked:

- Casting, call times and "the take" (stages 54–56): `log/stages-054-138.md`, section "Checks and decisions".
- Why each pass stopped where it did, and what its tests could not prove: the "Remaining" column of that pass. Find the pass in `log/INDEX.md`.
- Research the project cited for relationship themes: `log/stages-001-053-and-early-requests.md`, "Follow-up — individual characters, skills and emotions".
