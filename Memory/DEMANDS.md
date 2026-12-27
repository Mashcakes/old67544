# Demands · standing rules and working agreements

What the owner has asked for that applies to every session, not just one task. Each rule says where it comes from. If a new request changes a rule, edit it here and quote the request.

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
