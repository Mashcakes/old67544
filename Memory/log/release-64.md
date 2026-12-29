# Release 64 · Beta OE 0.1A 64 · stage 630 · 2026-12-28

## Found
In simulated chases on build 63, two or three units were sent whatever the distance, never replaced, and stood up to 17 s behind ordinary cars. Drivers made way for the player's siren and for ambulances, **not for police**. Out of sight, every unit drove to one old position.

## Done
- **630 one radio.** Traffic makes way for police on a call. Units by seriousness: up to three for traffic offences, up to five for violent ones. A much nearer patrol relieves one left far behind. A patrol that sees the described car or person joins. Witnesses phone in where you *were*, 4.5 to 8 s late. Cars behind the first drive toward where the chase is heading. Units go round queues, and back out of deadlocks after 8 s.

## [VERIFIED]
- `radioChecks630.py`: three moving chases, four or five units at once, longest halt 22 s (allowed: 26). Late calls, relief and release behave as described.
- Regression: 101 of 101; `sirenChecks593`, `cruiseChecks517` and `callChecks610` only when run alone. `policeChecks627` also passes. `countyChecks` and `frameChecks` are not in that list and still fail, as on build 61.

## Limits
- Unit numbers and call timing are assumptions. No supervisor car, helicopter, spike strips or radio voices.
- Test chases move the car along streets at constant speed; nobody drove one by hand. Police lose sight of such a car most of the time (seen 1–9% of the chase).
- Units still wait behind city buses.
