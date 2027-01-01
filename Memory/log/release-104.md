# Beta AE 0.1B 104 · car-meet freeze on reload

[Request](../PROMPTS.md#build-104--vehicle-freezes-across-reloads). Stage 788 only. Folder 102 preserves build 103. Public standalone: `out-on-parole.html`. Earlier build-81 passes remain on hold.

**[VERIFIED]** With traffic and schedules enabled, build 103 stopped at the first afternoon car meet (seed 815). An NPC needed to reach an outdoor lot, but `target250` sent its nonexistent building entrance to `route253`. The exception in `dist` stopped the animation loop. Reopening a test save during that meet reproduced the freeze both on foot and behind the wheel. The supplied screenshot is context, not evidence of a particular broken model.

Stage 788 routes walkers to the same outdoor spot used for arrival, keeps valid meet trips through transit reloads, and stops an invalid coordinate from reaching the pathfinder. No save reset, schema change, slot migration or traffic removal.

**[VERIFIED]** `CHECK_TIMEOUT=78000 python3 -B edits/meetChecks788.py` reproduces the exception against 103 and passes on 104, including ten lots and two reloads. Additional isolated Chromium checks: 58 vehicle types driven and rendered, bus traffic, and Continue twice with a 103 test save in the hosted build and offline touch layout. The manual test slot remained byte-identical. No player save was supplied or edited.
