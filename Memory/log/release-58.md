# Release 58 · Beta OE 0.1A 58 · stages 611–612 · 2026-12-27

## Done
- **611 far traffic.** Cars more than 260 m from the player move in steps of up to 0.09 s instead of every picture. Same rules, routes and stops; nothing is removed.
- **612 teammates.** In pickup games, practice outside school, club trials and pro games, the player's teammates are now adult residents with homes and jobs. Who comes depends on shifts, injury and custody. Bonds grow with games, results and personality, and fade after two weeks apart. After a game: talk, get food, or give a ride. A close enough teammate offers a number and becomes the same person in Contacts. Teammates also befriend each other, including on days the player is absent, and then share an evening place. School teammates now bond with each other too. Opponents are still made up for each game.

## [VERIFIED]
- `mateChecks612.py` passed on desktop and touch. A screenshot, not a check, found HTML tags shown as text in the team list; fixed, and the check now looks for it.
- `passChecks597.py 2 8 14` passed: longest halts 12, 19 and 11 s.
- Ambulances, one third urgent, one third minor with a ride, one third refused: 44 of 44 finished. 24 calls ran on build 57 code, the rest on this build. One further run was cut off and is not counted.
- Simulation per 60 fps picture, median, last pair of runs on this machine: 1x 3.8 to 2.1 ms, 2x 3.6 to 2.7, 4x 9.1 to 5.8, 8x 12.6 to 9.9. Two earlier pairs gave 17 and 22 percent at 8x. Drawing adds 5 to 6 ms, so 8x sits near the 16.7 ms limit. GPU time not measured.
- Regression: 86 of 89 passed. The team list fix went in partway through. Failures rerun without other work: sirenChecks593 alone rc=0; responseChecks531 alone rc=0; cruiseChecks517 alone rc=0; cruiseChecks517 alone rc=0.

## Limits
No hand play or blind test by a person. No real sound, phone, controller or slow-hardware frame rate. Bond sizes are game tuning, not based on data.
