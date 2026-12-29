# Release 71 · Beta OE 0.1A 71 · stage 645 · 2026-12-28

## Done
- **645 needs panel.** Folded, it was ten unlabelled ticks. It now shows the three lowest needs by name with a bar, at a constant height, and a need keeps its place until another is clearly lower. All ten are still announced to screen readers and one press away. "WC" is now "Toilet" and "Env." is "Room".
- **645 speedometer, second pass.** Build 70's panel was too busy, and its limit sign touched the fuel line; the check then did not compare text with text. Now: one dial per car (revs on sports cars, speed on the rest), larger numerals, the car's name gone, the sign on its own ground, fuel or battery labelled, the drive mode in words, and damage shown only below 80% condition. Cars and motorcycles you shift yourself keep a thin rev line.
- **645 mood text** is larger (15.5 and 13.5 px on a desktop) and mostly cream, tinted by the mood.

## [VERIFIED]
- `dialChecks644.py`: 50 vehicles at three speeds, now also no text, sign or bar over another; damage line; seven vehicles at eight sizes.
- `needsChecks645.py`: five sizes; the right three, steady place and height, stress counted the right way round, no cut words. It caught "Water" cut on a 320 px phone; fixed.
- `hudChecks615.py` on the final code: contrast and overlap at six sizes.
- Regression, a selected 19 checks and not the whole list: 16 passed in the shared run. `cruiseChecks517` failed there and passed twice alone. `countyChecks` still fails, as before. `commuteChecks` fails, **and fails the same way on build 70**; when it began is unknown.
- After that run only one style rule for the smallest phones changed.
- Looked at in pictures: five vehicles, outdoors and at home, one phone size, and the driver's seat.

## Limits
- From the driver's seat the speed is shown twice: on the dashboard and in the corner panel.
- Phones have no dial, only the number and a rev line.
- Readability was judged from pictures and measured sizes, not by a person playing.
- No hand play, no blind test by a person, no sound, phone or controller.
