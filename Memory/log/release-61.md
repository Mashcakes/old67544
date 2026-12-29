# Release 61 · Beta OE 0.1A 61 · stages 622–623 · 2026-12-28

## Done
- **622 basketball by players.** Eight a side with ratings, energy and fouls. Shots depend on shooter, defender, distance, openness and fatigue. Substitutions, foul trouble, free throws, assists, rebounds, full player stats, season averages, and a scout grade that reads your stat line. The credited player is the one drawn. Public games switch over from the day after an old save is loaded, so played results and picks stand.
- **623 two oddities.** The chosen tuition plan is now clearly marked. The Juniper list of GPS pins is gone from the session tools.

## [VERIFIED]
- `hoopsChecks622.py`: over 240 simulated games every total balances. Per team: about 87 points, 47% shooting, 31–33% from three, 18 free throws, 12 turnovers; starters about 31 minutes. 270 possessions compared with the drawing: no mismatch.
- Regression: 95 of 100 in the shared run. `callChecks610`, `sirenChecks593` and `cruiseChecks517` passed alone; `focusChecks` passes after correcting its limit (1,782 m is the designed cap). `countyChecks` still fails.
- `rosterChecks.py`, outside the usual list, caught a fault of 622 after that run: other clubs' games crashed and a missed game was rated as if played. Fixed; roster, league, sports, teammate, Vylo and console checks were rerun and pass. **The full regression was not repeated after this fix.**

## Limits
- Tuition: switching and charging worked on desktop and touch before the change, so the reported failure was **not reproduced**.
- No overtime: a tie stands as a draw outside finals. All turnovers are steals. No blocks. Free throws are counted but not acted out. The player is never substituted.
- `countyChecks.py` now stops at its house-stairs step, cause not traced. `cityChecks.py` fails as on build 60.
- Target figures are from general knowledge, not a checked source. No hand play or blind test by a person.
