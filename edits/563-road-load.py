# Stock top speed belongs to the trim, not to a low-speed acceleration
# constant. The same fitted limit feeds the workshop, cruise and road.
after(2105,part('roadLoad563.js'))
edit(1072,'c.s=num(v.s,0,-15,60);','c.s=num(v.s,0,-15,88);')
edit(2105,'ev=electric(c),speed=cl(v/d.max,0,1);','ev=electric(c),speed=cl(v/(d.city563||d.max),0,1);')
edit(2105,'(1+u.trans*.077)*pull508', 'delivery563(c,u)*pull508')
edit(2105,'feel502(c).max)*(1+u.trans*.044)', 'feel502(c).max)*(isOpenRide(c)?1+u.trans*.044:1)')
edit(2863,'tune=1+c.tune*.082+(c.mods?.engine||0)*.064-(c.service<25?.18:0);', 'tune=power563(c)*(c.service<25?.82:1);')
edit(2863,'limit=d.max*tune*(.65+.35*c.hp/100)','limit=ceiling563(c,tune)*(.65+.35*c.hp/100)')
edit(2863,'effort*force*dt*cl(1-old/(limit*1.28),.21,1)', 'effort*force*dt*pull563(c,old,limit)')
edit(2892,'-abs(c.s)*dt*.004,0,100);', '-abs(c.s)*dt*.004*wear563(c),0,100);')
edit(2105,'d.max*3.6*(1+data.trans*.044+c.tune*.082+(c.mods?.engine||0)*.064)','potential563(c)*3.6')
edit(2105,'Math.min(CAR[c.type].max*3.6,220)', 'Math.min(potential563(c)*3.6,220)')
edit(2105,'Math.min(220,CAR[c.type].max*3.6)', 'Math.min(220,potential563(c)*3.6)')
edit(2105,"'Transmission','Quicker starts & higher top speed'", "'Transmission',two?'Quicker starts & higher top speed':effect563(c)")
edit(2105,"if(u.gear==='park')return 'P';", "if(u.gear==='park')return stick508(c)?'HOLD':'P';")
edit(2105,"{auto:'Auto',park:stick508(c)?'Hold':'P'", "{auto:stick508(c)?'Assist':'Auto',park:stick508(c)?'Hold':'P'")
# An actual downshift moves the shaft and briefly opens the throttle on a
# rev-matched car. The old auto still softens both directions. No new loops.
edit(700,'wheel*electric540(c)[0]*(1+(d?.spin538||0))', 'wheel*electric540(c)[0]*reduction563(c)*(1+(d?.spin538||0))')
edit(700,'const effort=shift?load*.25:load,target=revs469(c,d,effort);', '''const match=shift&&d.coast>0&&d.from561>gear&&v>4&&(stick508(c)||twin508(c)||feel502(c).revs);
 const blip=match?sin(PI*cl(d.coast/d.shift508,0,1)):0;
 const effort=shift?load*.25+blip*.39:load,target=revs469(c,d,effort);''')
edit(700,'return {gear,shift,running,fire:rpm*e.cyl', 'return {gear,shift,blip,running,fire:rpm*e.cyl')
edit(700,'modes540(c)[3]*(a.shift?.64:1);', 'modes540(c)[3]*(a.shift?.64+.44*a.blip:1);')
edit(700,'const coast=cl(v/4,0,1),whine=coast*(a.reverse?.012:.0015+wear*.004+.001*back);', '''const coast=cl(v/4,0,1),meshed=stick508(c)||twin508(c);
 const whine=coast*(a.reverse?.012:.0015+wear*.004+.001*back+(meshed?.004*run:0));''')
edit(700,'84+a.wheel*(a.reverse?61:35)', '84+(meshed&&!a.reverse?a.rpm*8.5:a.wheel*(a.reverse?61:35))')
