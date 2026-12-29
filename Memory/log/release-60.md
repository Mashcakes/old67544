# Release 60 · Beta OE 0.1A 60 · stages 616–621 · 2026-12-28

## Done
- **616 blocked ambulance.** With the player aboard, a parked car or a person in the lane stopped the van for good. The crew now back up and swing round, or ease past after 26 s. The single incident in release 59 was never repeated, so this is the **likely** cause, not a proven one.
- **617 Tule Flats.** First walkable, drivable land past the north fence: a looping county road, fields, hills on three sides, on the map, in GPS and in saves.
- **618 Second Mortgage Farm.** Stand, field shift, pick-your-own, goats, six beds to plant, water and harvest. Prices, wages and growing times are game tuning.
- **619 same ink.** Colours left over from the old HUD in notices, dashboard, match bars and many menus. Not finished: brand apps are exempt, some panels were not checked by eye.
- **620 Vylo by the book.** The "21+" notice was about *driving*, never booking. Now 18+ by bicycle, 19+ motorcycle, 21+ car, 25+ to start driving passengers; existing passenger drivers keep access. One application with a four-hour check. On parole: deliveries yes, new passenger driving no. Bicycles and motorcycles can deliver. QuickCart is now **Vylo Eats** for ordering and delivering. Weekly guarantee: 120% of minimum wage for trip time plus a rate per mile.
- **621 release timing.** In five sports a second press stops a marker on green for a shot or contest. Not baseball. Skipping it costs nothing.

## Sources, read 2026-12-28 as search summaries only (pages did not open)
- Delivery 18/19/21 and California passenger age 25: uberreferralcode.com, tryhired.co, accidentnetwork.com. The ages are company requirements, not law.
- $16.90 minimum wage in 2026, $17.40 in 2027: settlementinsight.com. $0.37 per mile in 2026, $0.38 in 2027: milealot.com, cagazette.com.
- **Assumptions:** four-hour check (real ones take longer), the parole rule, the 75-minute cap per trip.

## [VERIFIED]
- `eatsChecks620.py`, `farmChecks617.py`, `partnerChecks351.py` pass. `partnerChecks351.py` was updated for the new rules.
- Average basketball margin over 240 simulated games: 5.6 when always mistimed, 12.8 untimed, 25.4 always perfect.
- Regression: 97 of 99. Eight of those failed or ran out of time in the shared run and passed alone. `focusChecks.py` and `countyChecks.py` fail as they did on build 58.
- Text contrast across about 220 screens after 619: 33 low spots before and after.
- Draw time in ms at the diner, by the north fence, on the farm: [6.84, 1.9, 1.64]

## Limits
No hand play or blind test by a person. Bicycle orders were driven by script, not pedalled. On-foot delivery is not in. Resident couriers still appear only in cars.
