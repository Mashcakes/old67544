# Release 78 · Beta OE 0.1A 78 · stages 652–653 · 2026-12-29

## Found first
- Breaking in gave one button, "Take valuables", and a random $35 to $140. Nothing left the room.
- Bending: everything drawn with the torso turned as one stiff piece. Skirts, dresses and long coats stuck out behind like a tail, most in football stances (about 50 degrees) and when wiping floors. Bags, jerseys and helmets already followed the body.
- A worn bag was also drawn on somebody lying down, washing or exercising.

## Done
- **652 things.** Papers, keys, eyewear, bags, other people's wallets and furniture are single objects with a place. Real burglary, optional card payment, exact cash amounts, weight. Full list: [INVENTORY.md](../INVENTORY.md).
- **653 cloth.** Below the hip, cloth hangs straight, rests on the thighs and stops at the floor. The bag comes off to lie down, wash or exercise.

## [VERIFIED]
- `thingChecks652.py`: papers and keys moved, left, lost and reloaded; nine payment cases; bags put down and worn again with their layout; a break-in played from the door to the pawn shop's list, with a reload, a second visit and restocking after ten days; damaged saves; skirts measured standing, wiping and crouched; real taps at four sizes.
- 36 checks on this code, new and related, all pass: 35 in the shared run, `pursuitChecks.py` alone. They cover sports (seven files), shops, homes, cars, police stops, saves and the HUD; the needs readout check is among them.

## Limits
- Nobody played it by hand. Cloth was judged from pictures and measured on four outfits; other glitches in sports were not found, which does not mean there are none. Say which sport and outfit if it still happens.
- Weights, lifts and prices are game values chosen to be plausible.
- Keys are checked when you open the car door. Leaving a garage from its menu does not check.
- The owner of a burgled home reports a break-in only through witnesses at the time, not next morning.
