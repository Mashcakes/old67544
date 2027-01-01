# Demands · standing rules and working agreements

What the owner has asked for that applies to every session, not just one task. Each rule says where it comes from. If a new request changes a rule, edit it here and quote the request.

## Needs readout · build 72

**Leave it as it is.** All ten needs stay visible in every size, in their place under the minimap. The owner: "I liked how it worked before and did not ask to hide or simplify any needs."

## Debug coverage · build 85 onward

**[RECORDED]** “also add the new things we add and systems to the debug menu or cheat menu always so that everything remains cohesive”. With every added or changed system, include its relevant inspection and controls in the existing debug menu in the same build. Use the live model and its checks; verify editing and save/reload or session reset. This applies if the earlier passes are separately resumed; it does not authorize them. [Request](PROMPTS.md#build-85--audit-debug-coverage-and-reversible-hud-trial).

## A. How to work on the game

**[RECORDED]** from the owner's requests, quoted in full in `PROMPTS.md`.

1. **Use the written memory to decide what to do next and to record what was done.** The owner's words: "use your reference md to see what changes to make next and to keep track of things done, track your progress and completion est %, still needed to be done, ideas\plan and exact next step focus point".
2. **Work in small stages.** "break things into stages so you don't exceed tool size limit".
3. **Test and polish every stage.** "test and polish each stage and step persistently/thoroughly and properly".
4. **Write every request down.** "Make sure every prompt detail/request etc. gets added to the reference md so you can keep track of what the game should have and contains etc." That is now `PROMPTS.md`.
5. **Granular but focused.** "to make sure we improve things more granularly but more focused and improved/expanded etc."
7. **Look across the whole simulation each time.** The paragraph that closes nearly every older request begins: "Recursively/Realistically/immersively look at the references and all the procedural/logic/tests/simulations/emulations/uis/experiences/gameplay/details/generation/ai/interconnectedness/immersion/consequences/realism etc. and how they should be improved/expanded immersively/realistically." It is quoted in full in `PROMPTS.md`.
6. **Repeated reminders are reminders, not a restart.** Several requests end with "these are just reminders for if you missed writing something down in your reference md". Check them against the memory; do not begin again.

## B. Rules for the game's data and files

**[RECORDED]** from the first paragraph of the original `REFERENCE.md` and the pass notes.

1. **Never renumber** an existing address, person, wardrobe entry or vehicle model to insert another one.
2. **Saves are part of the game.** Existing manual slots, autosaves and imported saves must keep working. Slot names do not change.
3. **One simulation, two packages.** The hosted page and `out-on-parole.html` use the same `palmera.html`.
4. **The standalone file is always called `out-on-parole.html`** and must run from an empty folder with no network.
5. **Change the game only through numbered edits.** Run assembly, then the build, after editing them. Do not hand-edit `palmera.html` or the original HTML.
6. **Continue from the existing assembly; do not replace the game.**
7. **Keep the title as "Palmera City"**, without a USA suffix. The US setting shows in the city, culture and map.
8. **Do not change existing controls.** Add optional bindings in settings instead. **[RECORDED]** One exception, asked for in build 26: at the wheel, right Shift is Sport and left Shift is Easy drive ("controlled with right Shift rather than the limiter's left Shift").
9. **Real brands appear only as fictional clone names.**
10. **Easy drive is accelerator assistance, not a vehicle mode.** Build 39 supersedes the braking instruction in 38: “it's not supposed to make you stop at every red light at every stop” and “if it's an automatic the gears are supposed to stay automatic”. Keep the driving-mode UI. The player brakes and steers; only the character riding or driving a manual operates its clutch and selects its gears. Compare identical pedal traces with assistance off before shipping a change.
11. **[RECORDED] Build 40 · one world, separate actions.** “cruise controls button should have its own button can keep it K” and “cruise control is supposed to only be available with certain cars”. City records never operate the car. For the game HUD ask “what would you notice if it wasn't real life” in the context of the owner's explicit objection to disclosing witness knowledge. Preserve the underlying simulation and detail. See `VISION.md` and `PROMPTS.md`.
12. **[RECORDED] Build 41 · consequences without a score display.** “keep being wanted and police responses working while making the HUD and UI more immersive without stars.” Do not expose unseen events via notices, heat numbers or timers. Keep the reports, actual patrols, identification checks and court outcomes. “Work on them now only if they go hand in hand with the current stage” applies to the reminders; retain the existing order. Use applicable US references for the police and road passes, distinguishing federal constraints, state rules and fictional gameplay choices.

13. **[RECORDED] Build 42.** Keep the selected drive range separate from the actual gear, with engine sound appropriate to stock equipment and shift load. Keep the previous Easy drive and mode controls. Note the supplied Salt Creek queue, stair entry and exit, grip and weight on crutches, upper-floor Build/Buy, a lived-in backstory and hired household services including an interior designer. Continue the current pass. See `PROMPTS.md`, `VISION.md`, `PLAN.md`.

14. **[RECORDED] Build 43.** “you were the victim” and “when they come and arrest the person then they can get your statement”. Keep self-defense distinct from retaliation, other reports and police suspicion. Preserve the current priorities. Keep the reminders on vehicle behavior, automatic indicators, the County Line approaches, parked cars and backyards in `PLAN.md`. Full text and reference image description in `PROMPTS.md`.

15. **[RECORDED] Build 52 · reminders for vision, scope and plan.** “not as a reason to abandon or change the current focus”. State after this build in brackets; the staged plan is in `PLAN.md`.
    - “painted curbs sometimes sit beside the road rather than on the curb” [done, 592].
    - “stolen-vehicle reports should depend on when the owner or a witness realistically notices, based on their simulated life” [first version, 594].
    - “E should tap-toggle an appropriate service-vehicle siren, hold temporarily change the siren mode while on, or hold the horn while the siren is off” [done, 593].
    - “Horns, sirens, dispatch and usable radio or onboard computers should match the service vehicle, with accessible police dispatch” [not started beyond tones].
    - “parents, children, schools and meaningful relationships” for the player and NPCs [not started].
    - “actual gameplay for relationships, marriage, engagement and proposals, with initiative from both sides” [not started].
    - “realistic body sizes, biology, physicality and appearance and their consequences” [not started].
    - “Ground systems in real-life USA in 2026, researching where needed”; “interactive rather than mere cutscenes”.

Feature-by-feature "preserve and check" lists (stages 22–53) are long; they live in `log/stages-001-053-and-early-requests.md` under "What to preserve and check". Read the bullet for any system you are about to touch.

## C. Content boundaries the project set for itself

**[RECORDED]** in the implementation notes. These are the project's own limits on how the owner's "mature, realistic" direction is carried out.

- Mature stories are optional and non-graphic. Private routines stay clothed or behind the privacy filter.
- Respect mutual interest, consent, privacy and contact limits in relationships.
- Laws, prices, court procedure and enforcement are fictional Palmera rules, not real-world guidance.
- Simulated behaviour is not a psychological assessment of real people; numeric effects are game tuning.
- Betting is optional, age 21+, in-game funds only.
- All generated voice channels default to off (stage 299).

## D. Agreements for this workspace

**[RECORDED]** from the owner's requests on 2026-12-21, quoted in `PROMPTS.md`.

1. **Focus on the game window only.** The site shows the game and nothing else.
2. **The loose files are the build environment.** The final build is the standalone HTML, "like the download".
3. **Use the memory to know what is going on**, and continue where the project left off.
4. **Do only what was asked.** "Only update and reorganize the current workspace using the repo; don't make other changes."
5. **Report gaps instead of guessing.** "if they can't be identified reliably, report what's missing rather than guessing."
6. **Separate what is verified from what is uncertain.** Use the four labels in `Memory/README.md`.
7. **Require a tool only if it is actually needed**, and document every dependency and install step.
8. **Preserve the current game and existing work.** Supersede by moving to `Older Builds/`, never by deleting.
9. **Do not claim a file is a checkout of a repository** unless that was verified.
10. **Anyone should be able to tell** where the latest build, older builds and the working environment are.

## F. Version label

**[RECORDED]** from the request of 2026-12-21, quoted in `PROMPTS.md`.

1. The title screen shows, bottom right: `Version <Current Version><Fixed Value> <current version number> <current build number>`. The first was `Version BetaFE 0.1A 2`.
2. `FE` stayed fixed through build 6. **[RECORDED]** Build 7: “Change the fixed value next to Beta from FE to AE, with a space so it reads 'Beta AE'.” Keep the two components separate and include the space in all displayed labels.
3. **[RECORDED]** Build 23: “Change the fixed AE value to FE and update the version number or letter, whichever applies.” The fixed value is `FE` again, still with the space: `Version Beta FE 0.1A 23`.
4. The build number goes up with every shipped build: `npm run bump`.
5. **[RECORDED]** Build 32: “advance the beta letter after an entire pass or scope is complete, not after every build or only when the whole game is complete. Advance A through F; after F, increment the decimal number. The decimal runs through 42, then the primary number increments and the decimal resets to 0 (for example, 0.1–0.42, then 1.0–1.42). Reset the build number only when the primary number changes, such as 0.0 to 1.0. Do not change the fixed value.” `npm run pass:close` applies it; the scope ledger in `PLAN.md` says when.
6. **[RECORDED]** Build 32: “Provide a very short summary when the task is done, in chat rather than in the game or codebase.”
7. **[RECORDED]** Build 38 supersedes only the fixed value: “change the fixed version value from Fe to AE”. Use `Beta AE`, with the space. This does not advance the letter, reset the build counter or rename a historical release.

8. **[RECORDED]** Build 52: “first change the fixed version value from AE to OE”. Use `Beta OE`. The letter and number did not advance: no scope closed.

9. **[RECORDED]** Build 82: “change the fixed OE value to AE and update the version number/letter, whichever is applicable”. The separate phone and driving audit scope advances `0.1A` to `0.1B`. This does not relabel build 81 or close or [resume any earlier pass](PLAN.md#earlier-passes-on-hold).

## G. Standing decisions from the older prompt history

**[RECORDED]** Each was asked for by the owner (the request number refers to "Older N" in `PROMPTS.md`) and each has a stage in the log that says it was done. **Not rechecked in this workspace** unless marked; the stage and estimate are in `REQUESTS.md`. Treat them as rules when touching the same area, so a later change does not quietly undo one.

| Rule | From |
| --- | --- |
| Speed and memory work must not break, degrade or remove anything | Older 7 |
| All generated voices and dialogue are off by default. Work on them continues | Older 16 |
| No pinned quest or GPS panel. Road line, markers and waypoint overlay exist only as settings, off by default | Older 12, 13 |
| Quests exist only in parole and hard modes, and only through planning. Free life keeps ordinary planning | Older 12 |
| Jobs and quests show as reminders only if the player set them | Older 12 |
| Getting into an ordinary car has no slow animation and no model swap. Walking to the door is acceptable | Older 12, 13 |
| A viewer has no director controls. Those belong to the directing job only | Older 3 |
| Turning music or Roomtone voices off also silences them in films and TV | Older 3 |
| Automatic, grouped actions stay; the player can also do each step by hand | Older 7 |
| Choosing a gender in a clothing store hides unisex items | Older 8 |
| Saves export as `.bag` with `.identity` parts; import still accepts zip, the older clone zip, JSON and identity files | Older 9, 11 |
| In-game web addresses use the clone endings: .cap .job .hub .ass .state .uni .war .fax .geek, not .pcity | Older 10, 11 |
| Every generated picture comes from in-game objects and gameplay, never from real life | Older 6 |
| Dates are shown as month and day, in each device's own style, with weekday and year | Older 4, 6 |
| US public holidays appear under clone names with the same meaning; global ones (Christmas, birthdays, Halloween) keep their names | Older 14 |
| A laptop and a desktop are separate objects; buying one never replaces the other | Older 16 |
| Where two apps would do the same job, one app owns it and the others hand over to it | Older 17 |
| The privacy mosaic is a camera effect, not something worn; under it the clothing layer is off and a base model is on | Older 18, 19 |
| Treatment is not instant: no diagnosis, crutches and medicine straight from the phone | Older 3 |
| The parole app is not forced on a character who is not in a parole mode | Older 3 |
| The downloaded game is the whole game in one file and runs with nothing else. **[VERIFIED 2026-12-21]** for build 3 | Older 1 |

## E. What every session must leave behind

**[RECORDED]** as the shape of every pass in the log, and asked for again on 2026-12-21.

- What was done, per stage, with an estimate that is "not whole-game completion".
- Reassess estimates against the checks and unresolved cases every build. Build 19, `PROMPTS.md`: “don't always trust your own progress estimates and recalculate each with build.”
- **[RECORDED]** Build 25: “ambulances should come from their simulated patrol location or a hospital rather than appearing at the scene, and NPCs should not appear out of thin air.” Nothing is created or removed where the player could see it; it arrives and leaves by a door, a vehicle or the road.
- Exactly what was tested, and what was not.
- **[RECORDED]** Build 23: “Review the memory/reference MD system for changes that genuinely improve the workflow; do not remove or simplify it, or change it for the sake of change.” Add to it; do not restructure it.
- What remains.
- One exact next step, concrete enough to start from.

## Reminders recorded in build 54 · planned, not started

1. **Families.** NPCs form families, have children and carry on procedurally inside their own simulated lives.
2. **Games.** Replace generic memory games (the arcade still sells "Flashback memory game") with varied games that suit the device, OS and place. Arcades need real arcade genres such as a fighting game. Research first.
3. **Driveways.** No implausible parking across driveways; follow 2026 US practice.
4. **Character creator.** Clearer layout, no overlapping or glitching buttons. Randomize must keep the player's clothing and other choices. More fashion. Never infer clothing or occupation from sexual orientation alone.
5. **Starting lives.** Car, job, home, licence, insurance, family and background fit together, with exceptions. Cite figures; label assumptions.

**Figures found, read as search extracts only.** Uninsured motorists 15.4% in 2023 (Insurance Research Council: <https://insurance-research.org/uninsured-motorists/uninsured-and-underinsured-motorists-2017-2023>). Homeownership 36.6% under 35 and 79.1% at 65 and over, 2026 (Census HVS release of 28 October 2026: <https://www.census.gov/housing/hvs/files/currenthvspress.pdf>). Households without a vehicle and licensing rates: **not found yet**.


## Reminders recorded in build 55 · planned, not started

1. **Speed.** Frame rate at 2x to 8x, with speeding vehicles and elsewhere, without losing simulation depth or detail. Baseline in `Memory/log/release-55.md`.
2. **Screens left on.** Leaving a TV or device playing is different from powering it off. Later: shows, films, live TV and sports run on it as a cheap low-poly, low-detail, low-frame-rate picture with sound and subtitles.
3. **White squares on car side panels** that vanish when a door opens: find the cause and fix. Separately, rust and repaired panels on suitably old or damaged cars.
4. **A wider parody USA.** Palmera stands for a larger part of the country, with parody state names. City and surroundings first, then state, then country. **Do not start the expansion yet.**


## Reminders recorded in build 56 · planned, not started unless noted

1. **Calling an ambulance.** Allow calls short of an absolute emergency. Posture and the ability to call follow the person's condition; a bystander can call for someone who cannot. Response, charges and complications realistic for the USA in 2026. Today `assist201` offers it only below 48 health, or at injury 9 or illness 25.
2. **Music.** Stations, songs and genres that sound distinct. One connected artist life: label, DAW, devices, instruments and plugins with real ways to get them, quirks and career effects, tied to the music generator.
3. **Home recording.** Any-hour recording is done (603). Still to do: buying and placing studio equipment with a desktop or laptop.
4. **Voices.** Natural tone and emotion in NPC speech; vocals that fit the song and beat. Investigate speech that sounds like mumbling or reversed words. **Not investigated yet.**


## Reminders recorded in build 57

1. **Teammates are people.** Planned, not started. Sports players are NPCs with their own lives. Player and teammates can become friends by playing together, and NPC teammates can bond with each other, through believable moments: practice, a ride home, a bad loss, a group chat. USA, 2026.
2. **Stairs.** Done in 609: choose to stop or continue, no turning off, same controls. Still open: how it feels to a person playing.


## Reminders recorded in build 58 · planned, not started

1. **Juniper's Cut.** Better wooden poles, signs, and the bleached-out sign textures; then its other details.
2. **Justice buildings and services.** Police stations, banks, courts, parole offices, jails and prisons that suit the town and resemble their 2026 US counterparts. Neighborhood and crime profiles, staffing, budgets, patrol availability, service delivery and procedure affect each other. Research first. Keep documented patterns apart from assumptions. **No neighborhood's outcome is automatic.**
3. **Map borders.** Replace abrupt, empty edges with terrain and countryside, then farms with crops and animals, growing toward a parody state. City and surroundings first.
4. **One free mode, many backgrounds.** Parole and hard modes become backgrounds inside free mode: a parole background and a more serious conviction background. Wider careers, families and criminal histories; arrest, courts and house arrest by plausible 2026 US procedure. Randomized details must fit together and still vary. Cite statistics; label assumptions.


## Reminders recorded in build 59

1. **Expanding the map means the actual world.** Land you can walk, drive and live in, not backdrops or map drawings. Builds on reminder 3 of build 58. Planned; 613 only repaired the edges.
2. **HUD and menu identity.** Better looking, distinct and cohesive, fitting the world, without breaking things as an earlier attempt did. Any HUD style change carries through to every menu that shares it. Not over-engineered, not oversimplified, not unique for its own sake. **Pass 1 done in 615.** Rules: styles before structure; one change of structure at a time; `hudChecks615.py` and screenshots before shipping; phones and apps keep their own look.
   - *Pass 2, planned:* layout. Fewer separate boxes at top left, one place for notices, the driving panel, wanted and custody states.
   - *Pass 3, planned:* icons, and older panels that still use navy cards or small capitals.


## Reminders recorded in build 60

Sports as deep simulation; careers of equal depth; services that follow real US 2026 rules (Vylo done); leftover old UI styles. Details and order: `PLAN.md`.

## Reminders recorded in build 61

Top-right HUD, bag button and snake pattern, then slot-based inventory; university money and the wider economy; fuller session tools with teleport; meaningful life points. Details: `PLAN.md`.

## Reminders recorded in build 62

Police simulation and career by USA 2026 practice; residents with real relationships and children; larger, varied chapters and dorms; further HUD polish. Details: `PLAN.md`.

## Reminders recorded in builds 63 and 64

Racetracks, leisure and music events; every sport as simulation; consistent jobs, menus and websites; crash and injury simulation; car variety and culture; coherent police; handling from real counterparts, bikes included; crafting; crime with causes and consequences; locks, alarms and tracking kept abstract. Details: `PLAN.md`.

## Reminders recorded in build 65

One calm neon identity across HUD and menus, with emergency-light accents. Police information only as the character could know it: sight, hearing, a scanner or radio they have. No stars, no automatic reveal of searches or reports. Details: `PLAN.md`.
