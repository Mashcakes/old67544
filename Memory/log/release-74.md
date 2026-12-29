# Release 74 · Beta OE 0.1A 74 · stage 647 · 2026-12-29

## The fault, measured before the fix
For a car not registered to you, Tessa's desk did engine parts, repair and service, but refused the gearbox, brakes, suspension, drivetrain, tires, steering and body work. The checks on ownership were older than build 73, which only put the gearbox one into words. With one kind of shop in the game there was nowhere else to go.

## Done
- **647 one policy.** The shop works on any car you bring, registered or not, for every job. One rule (`shop647`) is asked by every page. It refuses only cars with someone else in them or using them, police cars on duty, a moving car, a fire scene or while police are after you.
- **Same way of working.** Brakes, suspension, tires, steering and finish at the shop now get the same work order, hours and invoice as engine parts. They used to take a flat 20 minutes with no order. Prices did not change. Away from the shop, quick fits on your own car are as before.
- **Closed a hole:** the desk could take a stopped car with its driver still inside.
- **647 speed limit sign.** Desktop: from 29 x 36 to 42 x 47 px, digits 17 to 27 px, the word LIMIT 7.5 to 11 px. Phones: digits 13 to 21 px, landscape 11 to 18 px without the word. Red ring and digits when over.

## [VERIFIED]
- `benchChecks646.py`: sixteen jobs, each for a registered and an unregistered car, on foot, in the car and inside the shop, with real button presses; engine and gearbox at fifteen distances; occupied and patrol cars refused; modifications on an unregistered car survive a save.
- `dialChecks644.py`: 50 vehicles, eight screen sizes, no overlap. The sign was also measured with three digits and looked at in pictures at four sizes.
- **Needs readout:** measured in 91 states against build 73, identical.
- Regression, a selected 17 checks and not the whole list: 16 passed. `chassisChecks438` opened the desk by script with the car a mile away; the test now brings the car, and passes.

## Limits
- There is still one policy because there is one kind of shop. A stolen car can be worked on with no suspicion or consequence.
- Parts ordered for home are still only for cars registered to you.
- No hand play, no blind test by a person, no sound, phone or controller.
