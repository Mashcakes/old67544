# The motor, instruments and sound must agree on displacement pattern,
# wheel radius, driven wheel speed, shifts and whether anything is firing.
def section540(slot, start, end, value):
    text=src[slot-1];a=text.index(start);b=text.index(end,a+len(start))
    line(slot,text[:a]+value+'\n'+text[b:])
section540(678,' const sport=sport44(c),old=!!d.used,large=','function pavement439(c)', ''' const e=plant469(c),sport=sport44(c),old=!!d.used;
 return {cycle,manual,ev,heavy,sport,old,cyl:ev||manual?0:e.cyl,r:radius469(c),idle:ev||manual?0:e.idle,open:isOpenRide(c),max:d.max}
}''')
section540(700,'// A pulse train is peaky;', 'function voice439(c,spec,d,T,load,rack){',part('manifold540.js'))
# One shaft, no false shifts at arbitrary road speeds, no gear-cut on
# selection while stopped. Remember a real change across a slow audio tick.
edit(700,' const rpm=wheel*8.74,effort=.38+.62*load;', ''' const rpm=manual?0:wheel*electric540(c)[0]*(1+(d?.spin538||0)),effort=.38+.62*load;''')
edit(700,'fire:81+rpm*3.7','fire:rpm*(ev?electric540(c)[1]:1)')
edit(700," const shift=!!(d&&d.coast>0&&d.gear!=='neutral'&&d.gear!=='park');", """ const changed=rack?.gear&&gear!==rack.gear;
 const shift=!!(running&&v>1&&!reverse&&d&&(d.coast>0||changed)&&d.gear!=='neutral'&&d.gear!=='park');""")
edit(700,'-step/(target>was?.07:.16)', '-step/(shift?(twin508(c)?.026:stick508(c)?.082:.048):target>was?.045:.097)')
section540(700,'function power470(rack,road,a,cab,cabin,t,reset){','// Coordinates relative to this vehicle',part('combustion540.js'))
section540(700,'function power461(rack,road,a,cab,cabin,t,reset){','// A short pair of non-regenerating',part('motor540.js'))
edit(719,'Object.assign(bank,{spec:s,c,speed:abs(c.s),load:0,at:t,geo:worldTime,ticks:-1});','Object.assign(bank,{spec:s,c,speed:abs(c.s),load:0,at:t,at540:t,geo:worldTime,ticks:-1,fit540:fit540(c)});')
section540(719,'  bank.exhaust=s.ev?tone439(bank,wave,-.086):pipe470(bank,c);','  bank.intake=tone439(bank,1.05', '''  if(s.ev){bank.exhaust=tone439(bank,wave,-.086);bank.block=tone439(bank,'sine',.073)}
  else build540(bank,c);''')
edit(719,' if(!rack||rack.c!==c){release439();motorRack439=rack=createMotor439(c,t)}',' if(!rack||rack.c!==c||rack.fit540!==fit540(c)){release439();motorRack439=rack=createMotor439(c,t)}')
edit(719,' rack.load=mix(rack.load,load,1-Math.exp(-dt*(load>rack.load?17:9)));', ''' if(reset){rack.gear=0;rack.boost470=0;rack.rev470=0;rack.load=load}
 rack.load=mix(rack.load,load,1-Math.exp(-dt*(load>rack.load?18:13)));''')
# An upshift unloads the engine and a downshift catches the new shaft
# speed. The little driveline clack is subdued inside a factory automatic.
edit(719,"  brush221(217,.036,.118,cab.front*.51,0,69,.82,rack.out);brush221(553,.069,.13,cab.front*.47,.017,0,.87,rack.out)","""  const force=(stick508(c)?.85:twin508(c)?.55:.31)*(.4+.6*rack.load)*(cabin?1:.66);
  brush221(183,.046*force,.096,cab.front*.51,0,63,.82,rack.out);brush221(518,.06*force,.096,cab.front*.47,.017,0,.87,rack.out)""")
