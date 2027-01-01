# Release 84 · Version Beta AE 0.1B 84 · audit only

**[RECORDED]** [Request](../PROMPTS.md#build-84--audit-follow-up-and-free-life) · [earlier passes on hold](../PLAN.md#earlier-passes-on-hold). Build 83 was interrupted after packaging; folder 82 preserves its standalone and corresponding source. Build 84 continues that audit, not a new version-letter pass. The download is still `out-on-parole.html` (22,473,015 bytes).

## Free Life and the city record

**[VERIFIED] 683.** The file icon was part of the shared Free Life header. Goals also had a separate row below the fold. Neither action is registered anymore. Today, Goals, Perks, Week ahead and the purchase screen retain their existing device navigation. Searches for City records and City fines lead to Fines & reports on the phone or in its store. The guide no longer directs players to a missing file icon.

- `lifeChecks677.py` on desktop and both touch phone families: open from score and home, check tabs, set a reminder, find and install Fines & reports, open City record, check K on foot, earn score, open both planning tools, cancel and redeem a perk, reload, test a dead phone and CaseLink.
- Compared the original reports, account, record and CaseLink renderers with the archived game. They match. Separate desktop and touch probes used a $65 citation. The Fines badge was 1, a $25 installment left $40 in City record, and paying the balance cleared the badge and persisted after reload. Free Life showed no record controls even with a balance due.

**[VERIFIED] 684.** At 900×557, a full standing label needed 94 px with only 82 available. Narrower gaps and a 13 px label keep it in its row without resizing the card. On small screens, longer scores take the arrow's space. Nine or more digits abbreviate on the HUD only. Checked the full 10,000,000,000 in the app at 320×568.

## Earlier audit items retested

- **678–682:** `hudChecks682.py` passed 160 camera / projection / optional guidance combinations, including 568×320 and 640×360. At three sizes, 564 sign states each were checked for centering, vertical order and stable instrument positions. The test also checks the unboxed map shortcut, standing and score widths, desktop toast gap, notification colors, delivery and snooze. Lowest sampled phone preview / alarm text contrast: 6.59:1.
- **672–677:** `pairChecks672`, `powerChecks673`, `paceChecks674`, `pocketChecks675`, `stationChecks676`, `lifeChecks677`. Also `projectionChecks389`, `mapChecks362`, `cruiseChecks517`, `sirenChecks593`, `needsChecks645`, `hudChecks615`, `dialChecks644` and `dashChecks670 light lamps sizes`. These are scoped checks, not the paused build-81 queue.

**[UNKNOWN]** Physical phones, audio by ear, external player saves, every traffic or notification combination and long play sessions. Checks used Chromium with keyboard and emulated touch. No saved data migration.
