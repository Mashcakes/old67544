# Release 57 · Beta OE 0.1A 57 · stages 604–610 · 2026-12-27

The session that made 604–608 ended before it shipped. They are recorded and shipped here with 609–610.

## Done
- **604 one apron.** One arriving ambulance at a time uses Mercy's bays. Two ambulances touching nose to tail no longer hold each other.
- **605 road dirt.** The "white squares" in the owner's screenshot were six tan dirt blocks standing off the lower side of a dusty car, hidden while that door was open. Removed. The sill now darkens with dirt instead.
- **606 own front door.** Strangers were registered at the player's address by distance alone, and left from it for work. Homes the player owns or rents are now excluded, and anyone registered at one moves. The shared building "Sunset Apartments" still has neighbours.
- **607 cheats and clock.** Time can be set or stepped backward; days already lived do not bill twice. Freeze money now lets you buy anything. Invincibility clears injuries, unlimited fuel fills an empty tank, no wear covers any car you drive, laundry stays clean, and a frozen clock holds during ambulance and ward time.
- **608 production truck.** TV and streamed sports: no viewer camera. The broadcaster cuts to replays from another mount between plays and to a close shot in the huddle. The title screen's sports are unchanged.
- **609 keep climbing.** Holding a direction carries on past a middle floor. Let go near a landing to stop on it, then go on or step in. Upper floors of a *rented* home refused the next flight; fixed. Controls unchanged.
- **610 not an emergency.** An ambulance can be called for minor problems or none. The crew comes without siren, checks you standing, and asks: ride or refuse. Repeat calls with nothing wrong go to a nurse. A minor ride ends in the waiting room, not a ward bed.

## Charges, and what they rest on
Transport is $1,640 for an emergency and $1,120 for a minor ride, before coverage, owed later rather than taken on the spot. Basis: average submitted charges of $1,637 and $1,121, attributed to CMS by <https://healthbillcentral.com/blog/ambulance-cost>, read as a search extract only. The federal surprise-billing law leaves out ground ambulances (<https://er.com/guides/ambulance-cost>, extract). **Assumption:** $190 for a visit without a ride. Residents still pay the old $72, and hospital prices were not rescaled.

## [VERIFIED]
- New checks pass: `apronChecks604`, `doorChecks606`, `cheatChecks607`, `truckChecks608`, `stairChecks609`, `callChecks610`.
- Regression: 77 of 80 passed. `sirenChecks593` and `cruiseChecks517` failed sharing the machine and passed alone. `strideChecks574` passed after its update.
- finishChecks595.py rc=0 PASS · three shifts, reload, timer, return, five phases, four ways home ; passChecks597.py 2 8 rc=0 Town 8 longest halt s, mean m/s, passes [20, 7.6, 0] PASS · five street types, gaps, signals, rain, player, red light, whole towns
- Ambulances after 604, before 610: 28 of 28 calls finished; longest wait 37 s.

## Checks changed, and why
`motionChecks527`, `strideChecks574`: a held key no longer stops at the second floor. `transportChecks`: the ambulance share is owed. `feedChecks568`, `leagueChecks`: no viewer camera. `lifeChecks543`: a cheat label changed.

## Limits
No hand play or blind test by a person. No real sound, phone, controller or slow-hardware frame rate. Sports were checked by picture and timing rules, not against a real broadcast.
