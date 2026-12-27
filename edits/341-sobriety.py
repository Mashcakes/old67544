# Alcohol, impairment, and sobriety checks inside the traffic stop.
after(947,part('drinks341.js'))
edit(947,"function storeGoods(id,goods){","function storeGoods(id,goods){\n goods=stock341(id,goods);")
edit(1283,"if(d[3]){changeNeed(d[3]);if(k==='coffee')p.bio.caffeine+=4;","if(d[3]){changeNeed(d[3]);drink341(k);if(k==='coffee')p.bio.caffeine+=4;")
# The new body values are saved with the others (the save reader keeps only keys that exist in a new person).
edit(978,"caffeine:0,sore:0,","caffeine:0,bac341:0,gut341:0,peak341:0,rounds341:0,hang341:0,warned341:0,sore:0,")
# Alcohol clears with the city clock for everyone, awake, asleep, in a ward or in custody,
# and whichever simulation switches are off. So it sits before the loop's early exits.
edit(1217,"if(a.down||a.ward||detained(a))continue;","sober341(a,dt);\nif(a.down||a.ward||detained(a))continue;")
edit(1598,"Caffeine: ${b.caffeine.toFixed(1)}h","Caffeine: ${b.caffeine.toFixed(1)}h<br>Alcohol: ${alcoholText341(p)}")
edit(2863,"function drive(c,dt,fw,lr){","function drive(c,dt,fw,lr){\n if(c===car())lr=cl(lr+sway341(),-1,1);")
edit(2423,"const other=observedRule(c,dt,mine,sand);","const other=observedRule(c,dt,mine,sand)||weave341(c,dt,mine);")
# The stop itself.
before(2423,part('roadside341.js'))
edit(2423,"else if(s.phase==='check'&&s.elapsed>3.4)reviewStop(s)","else if(s.phase==='check'&&s.elapsed>3.4)(s.mine&&suspect341(s)?ask341:reviewStop)(s)")
edit(2423,"function stopActions(s){\n if(s.mine&&s.phase!=='signal'&&car()!==s.driver)return exchange?[]:[back338(s)];\n",
 "function stopActions(s){\n if(s.mine&&s.phase!=='signal'&&car()!==s.driver)return exchange?[]:[back338(s)];\n if(actions341[s.phase])return [...actions341[s.phase](s),...leave338(s)];\n")
edit(2423," return [s.o?s.event.reviewer:'Traffic stop · '+reason,text[s.phase],stopActions(s)]"," return [s.o?s.event.reviewer:'Traffic stop · '+reason,text[s.phase]??lines341[s.phase]?.(s),stopActions(s)]")
edit(2423,"const reason=faults296[s.event.kind]?.[0]||((s.event.kind==='Wipers required')?","const reason=faults296[s.event.kind]?.[0]||(s.event.kind==='Weaving'?'Weaving within the lane':(s.event.kind==='Wipers required')?")
edit(3033,"['x','Drive off'],['f','Door']","['r','Option 2'],['v','Option 3'],['x','Drive off'],['f','Door']")
