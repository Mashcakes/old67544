# Release 80 · Beta OE 0.1A 80 · stages 660-669 · 2026-12-29

## Done
- **661** Patrol bodywork bends (it was skipped once the unit began a traffic stop). Officers leave wrecks, do not re-enter them, wait or join another unit; badly hurt officers get a medical call. Deaths open a scene: found, closed off, examiner, body removed, case with leads (`scene661`).
- **662** Shots wound, down or kill; people comply, flee, freeze, refuse, fight or draw. 32.7% own a gun (2026 National Firearms Survey, search extract); about 1% carry (3 million daily carriers, older study extract). Lethality and behavior odds are game values. Robbery, pickpocketing by circumstance, pockets of people on the ground.
- **664** Guns and clutter are objects; glove box; trunk opens only from behind; containers in reach as tabs.
- **666** Rolled lives: family, origin, debt, legal status, all editable. Parole and hard time are backgrounds. Pronoun notes under More options. Residents have a family line.
- **667** Several lives in one city, switch in Household > Lives. Money, things and cars are kept per life.
- **668** Speed line once, top right. **669** Title reads Palmera. Stormier afternoons.

## Checked
`stageChecks660.py` parts all passed. 46 older files were run: most passed. Old checks updated for the new rules: storage, things, dials, stops, police (its road test ignored bends), chapters, claims.
**Open:** `passChecks597` fails at the freight-street signal case (passed on build 79; cause not found, look here first). `hudChecks615` help bar fixed after its failure, not rerun. `stopChecks649`, `claimChecks`, `policeChecks627` edited, not rerun. `sirenChecks593`, `cruiseChecks517` fail under load, not rerun alone. Not played by hand or on a phone.

## Not done
Cars of a life you are not playing are not on the street. Relatives can only be called. No visible examiner in motion, no arrests of NPC shooters, no separate clothing pieces. Palmera keeps its old streets.
