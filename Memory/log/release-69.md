# Release 69 · Beta OE 0.1A 69 · stages 641–643 · 2026-12-28

## Done
- **641 basketball overtime.** A level game plays five more minutes, and again until somebody leads (up to eight times; after that a season final falls back to the old tiebreak). Same players, fouls, tiredness and calls. Your calls can force overtime or settle the game first; the clock keeps its place. Clock, box score, play by play and final card show OT, OT2 and so on. Finals are no longer drawn by lot. School practice may end level. Games already played in a save keep their score; an old save starts overtime the next day.
- **642 police line.** The text is one small line in the margin over the emergency lights, on a faint dark backing for contrast. Nothing moves when it comes or goes. On narrow screens the two parts take turns. Wording unchanged. On phones the top row sits up to 13 px lower, always, to make the room.
- **643 round the bus.** Cause: the free route search knew cars but not buses, so a unit drove up to the bus, stopped and reversed. It now steers out before contact.

## [VERIFIED]
- `overChecks641.py`: 700 games, none level; points, minutes and clock add up; regulation is identical to the same game without overtime; played live into overtime; calls move the end both ways; public games, old saves; five other sports unchanged. About 3% of games go to overtime.
- `busChecks643.py`: five towns. In the two that used to stick, the longest halt fell from 5.7 s to about 1 s.
- `knownChecks637.py` (now also: nothing moves, nothing is cut off, no notice on top), `hudChecks615.py` at six sizes. The second caught the needs box touching the speed row on a landscape phone; fixed.
- Regression, a selected 25 checks and not the whole list: all pass. `responseChecks531` and `cruiseChecks517` only when rerun alone. `hoopsChecks622` assumed 40 minutes and was corrected.
- Looked at in pictures: the police line at four sizes, overtime and the final card at three.

## Limits
- Overtime length (5 minutes) is general basketball knowledge, not checked against a source here. A public game with overtime still fills the same hours in town.
- Penalties, shootouts and overtime in the other sports are still a draw or a lot.
- Units still follow a moving bus and can slow behind it.
- No hand play, no blind test by a person, no sound, phone or controller.
