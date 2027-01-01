# Release 86 · Version Beta AE 0.1B 86 · audit only

**[RECORDED]** [Request](../PROMPTS.md#build-86--map-badges-sports-and-movement-audit) · [debug coverage](../DEMANDS.md#debug-coverage--build-85-onward) · [build-81 passes still on hold](../PLAN.md#earlier-passes-on-hold). The previous build is preserved in folder 84. The hosted game and `out-on-parole.html` share the same assembly. No change to the save format or dependencies.

## Maps and handsets

**[VERIFIED] 690.** Daytime map sheets pair the ink with the badge background, not the inherited window theme. Fuel cards use the station's colors, dark price and name text, and the player's distance units. The selected row, other destinations, coast, sights and local activity each keep their own contrast. Fruit and Droid retain separate accents and shapes. The changes are scoped to Maps; night signage and the pump checkout remain separate.

**[VERIFIED] 691.** The storage reader previously validated a saved phone against the starter device list. Restoring purchased devices first keeps the right handset on the shelf across a reload. **Debug → Devices → Map appearance** changes the selected device, not all phones at once.

- `mapChecks690`: two household members, a full pack, switching, shelf, reload, blocked access, pickup and independent themes. Checked both phone families at 320 and 390 px and a desktop window. Lowest sampled light-mode contrast was 5.70:1. `stationChecks676` checked all nine stations in both palettes. `mapChecks362`, `powerChecks673`, `pairChecks672` and `lifeChecks677` covered navigation, charging, pairing, and the Free Life / Fines boundary.

## Movement and play

**[VERIFIED] 692.** Walk, jog and run use distance and measured coasting speed. The supporting foot stays on the ground while the trunk turns, the heel rises in recovery and the arms counter-swing. The jump pose follows takeoff, flight and landing. Compare the motions in the wardrobe or use **Debug → Identity & voice → Preview run**.

**[VERIFIED] 693.** Movement adds a cut to the player's assignment. The ring and the scoring check now read the same position. Acceleration, stopping, energy, surface and lateral movement matter. Basketball gathers, jumps, contests and follow-through use time relative to release. Soccer has a backswing and strike. Receivers reach for catches.

**[VERIFIED] 694.** Fixed 1×, 2×, 4× and 8× remain. Optional Auto pace speeds up quieter stretches of a played match, not the live broadcast, tactical calls, shots, pitches, base running or snaps. A second press on green is optional. Letting the meter expire keeps the call without a timing penalty. Baseball calls use half innings; fourth-down kicks belong to special teams. **Debug → Sports** shares the pace preference and adds a session-only wider timing window. The played-match controls honor the reversible **Translucent HUD** setting.

- `playChecks694`: keyboard and emulated touch. Walk, jog and sprint stance samples, a moving jump with one landing, preview controls, all six venues, direction and timing, expiry, pace switches, small screens and reload. Auto was checked at over 60,000 points across the six sampled fixtures.
- `motionChecks368`, `flightChecks567`, `pathChecks585`, `pocketChecks572`, `formationChecks587`, `footChecks586`, `cleatChecks565`, `motionChecks527`, `strideChecks574` and `interiorChecks383` covered movement and contact. `hoopsChecks622`, `eatsChecks620`, `overChecks641`, `leagueChecks`, `sportsChecks369` and `feedChecks568` checked the existing game books, controls and spectator feeds.
- `consoleChecks371`, `systemChecks689` and `hudChecks682` checked debug sections, saved data, the HUD switch and phone/driving layouts. Hosted download and offline one-file startup were exercised in Chromium.

**[UNKNOWN]** Physical phone performance, every old player save and every match or broadcast sequence. The timing and motion checks are sampled, not a claim of complete coverage. This release does not restart the earlier passes.
