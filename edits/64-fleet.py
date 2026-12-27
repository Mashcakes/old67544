# An off-shift car is hidden, not a vacancy. Count the same unit in both
# the minimum-fleet check and the per-street placement check on reload.
edit(2412,'let n=G.cars.filter(c=>c.patrol&&!c.removed).length;', '''const assigned=c=>c.patrol&&(!c.removed||c.offShift61);
 let n=G.cars.filter(assigned).length;''')
edit(2412,'G.cars.some(v=>v.patrol&&!v.removed&&dist(v,q)<50)', 'G.cars.some(v=>assigned(v)&&dist(v,q)<50)')