# Release 85 · Version Beta AE 0.1B 85 · audit only

**[RECORDED]** [Request](../PROMPTS.md#build-85--audit-debug-coverage-and-reversible-hud-trial) · [Standing debug requirement](../DEMANDS.md#debug-coverage--build-85-onward) · [Earlier passes on hold](../PLAN.md#earlier-passes-on-hold). Build 84's source, note and standalone are preserved in folder 83. This is a HUD trial and audit follow-up, not a new version-letter pass.

**Rollback:** turn off **Settings → Play & HUD → Translucent HUD** or the same switch in **Debug → HUD & alerts**. It changes the surfaces immediately and persists in browser settings, independently of the saved life. Leave the handset's own notification theme and the map readouts alone.

## Changes and checks

**[VERIFIED]** Chromium with keyboard and emulated touch. `systemChecks689.py` exercised the debug menu in both layouts, including at 320×568. `consoleChecks371.py` opened all 41 sections on both. Percentages are **[INFERRED]** confidence in these specific changes, not game completion.

| Stage | Result | Checks | Estimate |
| --- | --- | --- | ---: |
| 685 | Inventory uses existing stacks, cash, items, wallet and storage. Repacking no longer assigns items to hands occupied by furniture. | `slotChecks651`, `thingChecks652`, `storageChecks550`. Also checked a two-hand load with no bag and recovering the same key without duplicating it. | 90% |
| 686 | Devices edits the chosen phone or computer, including power, accessories and car links. Camera and charging now distinguish left-behind handsets from Lost & Found. | `pairChecks672`, `powerChecks673`, active and spare phones, USB, SnapPack, notebook and reload. Checked console layouts for 30 models. | 88% |
| 687 | Cycle care uses each character's rhythm, day, supplies and daily coverage. Pregnancy and postpartum pause editing. | `lifeChecks543`, `careChecks582`, 28 day selections, a second resident, single-use daily coverage, paused controls and reload. | 88% |
| 688 | Car mods uses workshop parts, gearboxes, trim, drive settings and existing orders. Factory reset asks first. | `benchChecks646`, moving-car lock, stored EV, manual swap, delivery and mismatch, individual driving setup saved separately on another car. | 88% |
| 689 | Translucent controls keep borders and hit areas; unboxed text has a contrast edge. | `hudChecks682`, `needsChecks645`, `pocketChecks675`, `hudChecks615`, day/night and bright-background samples. Compared bounds, toggled from both menus and reloaded in solid mode. | 85% |

## Audit follow-up

- `hudChecks682`: 160 camera, guidance and projection combinations with no detected overlap or speedometer movement. 564 sign states at each of three widths. Phone preview and alarm text sampled at 6.59:1 or higher. Checked standing, score, toast gap and snooze.
- `lifeChecks677`: Free Life remains separate from Fines & reports and City record on desktop and both phone families. `cruiseChecks517`, `sirenChecks593`, `paceChecks674`, `stationChecks676` and `curbChecks` (novice, experienced, pull over and resume) passed.
- `npm run env:check -- --full`: 608 edits reassembled the same game. The public file `out-on-parole.html` is 22,505,463 bytes, identical to the latest standalone. No new save format or dependencies.

**[UNKNOWN]** Physical-device rendering and performance, long sessions, external player saves and every combination of changes from builds 52–81. Next audit check: compare stored phones and accessible bag capacity after switching between two household members with a full bag and reloading. Do not resume the earlier passes without a separate request.
