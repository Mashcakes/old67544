# Keep one calibration for Auto, D, assisted driving and the road-trip wheel.
# The same resolved load feeds the converter, belt, tachometer and engine.
edit(678,'const top508=c=>reductions508[c.type]?.length-1||1;', '''const gears561=c=>reductions508[c.type];
const top508=c=>gears561(c)?.length-1||1;''')
edit(678,'*(reductions508[c.type]?.[g]||1);','*(gears561(c)?.[g]||1);')
section(678,'function range508(c,load,corner){','// Preserve full rated output',part('schedule561.js'))
section(678,' if(s.hybrid||belt508(c)){',' const reverse=c.s<-.12||d?.gear===', ''' if(s.hybrid||belt508(c)){
  if(s.hybrid&&gliding508(c,v,load))return 0;
  return d?.pulley561?.rpm||beltRevs561(c,v,load)
 }''')
edit(678,' const turn=reverse&&reverse508', ' let turn=reverse&&reverse508')
edit(678,' const launch=s.idle+load*', ''' if(!reverse&&d?.coast>0&&d.from561&&d.shift508>0){
  const old=coupled469(c,d.from561,v);
  turn=mix(turn,old,easeBody(d.coast/d.shift508))
 }
 const launch=s.idle+load*''')
edit(2105,' const next=shift469(c,d,dt,fw>0', ''' const effort=powerDemand561(c,d,fw,v);
 const next=shift469(c,d,dt,fw>0''')
edit(2105,"&&!key[' ']?fw:0,brake||fw<-.04", "&&!key[' ']?effort:0,brake||fw<-.04")
edit(2105,'const pull508=engage508(c,d,next,fw,dt);','const pull508=engage508(c,d,next,effort,dt);')
edit(2105,"listenPedal439(c,brake||key[' ']||fw*c.s<0?0:fw,d);", "listenPedal439(c,brake||key[' ']||fw*c.s<0?0:effort,d);")
edit(2105,'u.gear=g;u.gearNum=1;', 'u.gear=g;u.gearNum=1;u.pulley561=null;u.hold561=u.from561=0;')
edit(2423,'if(!service){d.gearNum=shift469(c,d,dt,.3);', '''if(!service){
  const demand=c.braking?0:cl(hold468(c,speed)+(speed-old)/Math.max(.001,dt)*.11,.06,.72);
  engage508(c,d,shift469(c,d,dt,demand,c.braking),demand,dt);listenPedal439(c,demand,d);''')
