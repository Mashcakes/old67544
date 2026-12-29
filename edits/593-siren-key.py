before(2423,part('siren593.js'))
edit(3039,"toast('Move closer to a marked location or object.')","atWheel()?press593():toast('Move closer to a marked location or object.')")
edit(3009,'staffPrompt411(standPrompts409(a))','staffPrompt411(standPrompts409(prompt593(a,c)))')
edit(2959,'worldTime+=dt;if(sliding512.size)','worldTime+=dt;if(hold593)tick593();if(sliding512.size)')
edit(2899,'  if(ride){bend=ride.point;goal=Math.min(goal,ride.cap)}','''  if(ride){bend=ride.point;goal=Math.min(goal,ride.cap)}
  const way593=clear593(c,link,D);if(way593){goal=Math.min(goal,way593.goal);bend=way593.bend||bend}''')
# The held tone and an ordinary car's horn use the same speaker voice.
edit(700," if(c===car()&&manual559(c))return manual559(c).tone||'';"," if(c===car()&&manual559(c))return manual559(c).over||manual559(c).tone||'';")
edit(700,"(selected.until>worldTime?'blast':selected.tone);","(selected.until>worldTime?'blast':selected.over||selected.tone)||!e.tour&&horn593(c)&&'horn593';")
edit(2105,"function tone559(c,type,t,d){","function tone559(c,type,t,d){\n if(type==='horn593')return pitch593(c);")
def swap593(old,new):
    hit=[n for n,row in enumerate(src) if old in row];assert len(hit)==1,(hit,old[:60])
    src[hit[0]]=src[hit[0]].replace(old,new)
swap593("['e','Interact'],['f','Enter / exit a vehicle']","['e','Interact / siren or horn at the wheel'],['f','Enter / exit a vehicle']")
swap593("['E','Interact with your surroundings']","['E','Interact with your surroundings · at the wheel, horn, or tap for the siren and hold for its second tone in a service vehicle']")
