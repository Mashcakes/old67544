# A common ground-speed reference for sustained attention; arrival and general
# needs still use elapsed drive time. Don't bill a gentle driver for taking
# longer to cover the same block AND again for the mileage.
edit(2423," const stress90=G.flags.biology?", """ const needs313=G.flags.motives?cl(Math.max(0,44-p.need.water)*.003+Math.max(0,34-p.need.food)*.0026,0,.19):0;
 const strain313=G.flags.biology?cl((85-readiness())*.0024+handEffort120(p)*.23+legPain120(p)*.0012+(p.bio.ill?.058:0),0,.33):0;
 const grip313=cl((1-contact295(c).grip)*.52,0,.25);
 const stress90=G.flags.biology?""")
edit(2423,'const demands=1+stress90+tired+debt+weather+', 'const demands=1+needs313+strain313+grip313+stress90+tired+debt+weather+')
edit(2423,'const base=Math.min(range,hours*speed/clock);\n return {m,base,range,style,hours,clock,speed,', '''// Use one measure of work per block at every pace. Higher tiers have
 // strictly shorter budgets. A long stationary queue still costs attention.
 const reference313=SPAN/12.4*(1-route*.35)*(traffic?.96:1);
 const base=Math.min(range,hours*reference313/clock);
 return {m,base,range,style,hours,clock,speed,reference313,needs313,strain313,grip313,''')
edit(2423,'const left=Math.min(meters,time*v.speed/v.clock);','const left=Math.min(meters,time*v.reference313/v.clock);')
edit(2423,'const effort234=(v,seconds,meters)=>seconds*v.clock*(.2+.8*cl(meters/(seconds*2.4),0,1))/v.hours;', '''function effort234(v,seconds,meters){
 const moving=meters/v.reference313,queue=Math.max(0,seconds-meters/1.85);
 return (moving+.09*queue)*v.clock/v.hours
}''')
edit(2423,'// A stationary queue consumes a fifth of the normal clock, no mileage.', '// A stationary queue consumes attention slowly and adds no mileage.')
edit(2423,"v.tired>.07&&'Tired',v.condition<.938&&'Wear'", "v.tired>.07&&'Tired',v.needs313>.03&&'Low food or water',v.strain313>.055&&'Physical strain',v.grip313>.04&&'Low grip',v.condition<.938&&'Wear'")
edit(2423,"const factors=[v.weather&&G.weather,v.traffic&&'Busy roads',v.nightDrive&&'Night',v.tired", "const factors=[v.tired")
edit(2423,"v.route>.19&&'Many turns'].filter(Boolean)", "v.weather&&G.weather,v.traffic&&'Busy roads',v.nightDrive&&'Night',v.route>.19&&'Many turns'].filter(Boolean)")
edit(2423,"'Gentle starts and the most time before fatigue.'", "'Gentle starts. Longest focus range, later arrival.'")
edit(1551,'The map estimates your parking time from the actual turns, lights and limits.', 'The map estimates your parking time from the actual turns, lights and limits. Driver focus depends on blocks traveled, pace, waiting in traffic, grip, your condition and driving skill. Relaxed saves focus per block but takes longer, so hunger and sleep still follow the city clock.')
