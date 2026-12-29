# Release 73 · Beta OE 0.1A 73 · stage 646 · 2026-12-29

## The fault, reproduced before the fix
Two rules for "the car is here". Tessa's service desk (`getServiceCar`) took a car up to 13 m from you, or with you sitting in it. The gearbox page (`atWorkshop`) used the street rule: on foot and within 6.2 m. With the car 10 m from the door, other parts could be fitted and the gearbox said "Stand beside your parked car or use your home garage". A second fault sat beside it: with you still in the car, the other parts looked available, then failed after approval with "Finish your current activity first".

## Done
- **One shop rule** (`desk646`) for the desk, gearbox, tires, body work and handling pages. If you are in the car, you get out and hand over the keys when you approve the work.
- **True reasons.** If the gearbox cannot be done, the page says why: not registered to you, in use, moving, or not brought up to the shop.
- **Parts for home.** From a car's modifications page or the gearbox page: order the next part in ten systems at the parts share of Tessa's price, delivered home the next day. Fitting needs the car in your home garage or driveway, you beside it, enough Mechanical skill (1 to 6; the gearbox needs 6) and 0.5 to 6 hours. Unused parts can be returned.
- **Changed on purpose:** a gearbox can no longer be bought and swapped in 20 minutes at the curb. Away from the shop you order the kit and fit it at home. The other quick fits beside a parked car are as they were.

## [VERIFIED]
- `benchChecks646.py`, with real button presses: on foot, in the car and inside the shop at five distances, an engine part and the gearbox now always agree; ownership message; ordering, arrival, skill, place, fitting; nine other systems; the enclosed garage; refunds; save, load and damaged saves; every vehicle type; three screen sizes, also looked at in pictures.
- Regression, a selected 19 checks and not the whole list: 18 passed in the shared run, `cruiseChecks517` failed there and passed twice alone. `needsChecks645.py`: the needs readout is unchanged.

## Limits
- The skill levels, hours and parts share are game values, not taken from a 2026 source.
- Home fitting always succeeds; there are no mistakes, tools to buy or a friend to help. No car is seen on a lift.
- Homes without a driveway use their shared garage. That route was checked only through the same garage rule.
- The shop still works on cars that are not yours, except the gearbox. Ownership checks that differ by shop are planned.
- No hand play, no blind test by a person, no sound, phone or controller.
