# Reuse the verified listener. Air moving through an open home window,
# windshield rain and the sound of a powered appliance should not follow
# someone through a door, out to a beach or into a sports broadcast.
before(700,part('roomTone442.js'))
edit(700,'g.hum=tone439(g,.97,.062,.47);','prepare442(g);g.hum=tone439(g,.97,.062,.47);')
edit(700,'if(next||t>=g.scan)sources441(g,e,t);','if(next||t>=g.scan){sources441(g,e,t);tone442(g,e,t,next)}')
edit(700,'if(kit221)return kit221;', 'if(kit221)return kit221;')
edit(700,'if(pitch)src.start(t);else src.start(t,r(0,.74));src.stop(end+.012)', '''if(kit221.reflect442&&city441?.room442&&!city441.hush)env.connect(city441.room442);
 if(pitch)src.start(t);else src.start(t,r(0,.74));src.stop(end+.012)''')
edit(701,' if(cue221(k))return;', ''' if(ctx&&!opt.muted&&p?.lot&&reflect442.has(k)){
  const kit=kitFor221();kit.reflect442=true;
  try{if(cue221(k))return}finally{kit.reflect442=false}
 }else if(cue221(k))return;''')
edit(700,'a.gone||a.dead||a.down||a.ride||abs(a.x-p.x)>14','a.gone||a.inCare||a.dead||a.down||a.ride||abs(a.x-p.x)>14')
edit(700,'const gain=cl(1-dist(a,p)/14,0,1);peopleCount+=gain;', 'const gain=cl(1-dist(a,p)/14,0,1)*(inside||stadium||clearLine(a,p,.09)?1:.19);peopleCount+=gain;')
# Distant vehicles and room vents are under City; cabin ventilation is
# deliberately under the rider's Vehicles & roads fader.
edit(719,'bank.contact=tone439(bank,.85', 'if(!s.open)bank.vent=tone439(bank,1.1,.122,.932);\n bank.contact=tone439(bank,.85')
edit(719,' const rumble=road.rough?', ''' if(rack.vent)aim439(rack.vent,t,484+(cabin?131:0),a.running&&c.cargo?.air?(cabin?.089:.026):0);
 const rumble=road.rough?''')