# Follow up 468/469/477/500/504/508. Ratios, shifting, sound and drag are common
# to all drivers. The help key is allowed to change ONLY the driver's inputs.
section(678,'// The same six ratios and final drives', '// Crankshaft speed in turns',part('transmissions508.js'))
edit(678,'if(s.hybrid)return cl(s.idle+', 'if(s.hybrid||belt508(c))return cl(s.idle+')
for slot in [678,700]:
    edit(slot,'cl(d?.gearNum||gearFor469(c,v,load),1,6)', 'cl(d?.gearNum||gearFor469(c,v,load),1,top508(c))')
edit(2105,"return 'D'+u.gearNum", "return top508(c)===1?'D':'D'+u.gearNum")
# No more post-integration writes to speed, sound, brake lights or the patrol timer.
section(1576,'// A speed limiter closes the throttle;', 'function energyTick(c,dt,old)', '''// Accelerator opening which balances rolling resistance on level ground.
const hold468=(c,v)=>cl(.082+.215*(v/Math.max(8,CAR[c.type].max))**2+(c.cargo?.015:0),.07,.38);''')
section(2105,'// Easy drive: the left Shift assist', 'function ahead477(c)', '''// Holding the key asks for an ordinary departure. Squeeze, then settle
// to a lighter foot once rolling. Weather and fatigue temper the launch.
const assist477=new WeakMap(),probe477={x:0,z:0,a:0,deck88:0,type:0};
function foot477(c,v){
 const tense=G.flags.biology?cl(((p.bio?.stress||0)-45)/55,0,1):0;
 const tired=G.flags.motives?cl((30-p.need.energy)/30,0,1):0;
 const ready=.456+.043*tense-.05*tired-(G.weather==='Rain'?.023:0);
 return cl(ready*(16/Math.max(9,CAR[c.type].acc))**.72-.088*cl(v/12,0,1),.24,.61)
}''')
section(2105,'function ease477(c,fw,dt,v)', '// A dented car is drawn',part('driver508.js'))
edit(2105, '// Easy drive is the driver\'s own light foot whatever the car is set to: the gearbox sees that foot, not the mode\'s shift programme.', '// The gearbox reads actual pedal travel through the selected mode, regardless of who pressed it.')
edit(2105, 'if(fw<=0||footPowered(c)||limiterOn()){d.pedal500=', 'if(fw<=0||footPowered(c)){d.pedal500=')
edit(2105, 'if(d.speed){if(limiterOn())d.speed=Math.min(d.speed,localLimit(c));if(fw<.07)fw=cl((d.speed/3.6-c.s)*2+.19,0,1)}', '''const cruising=!!d.speed&&fw<.07;
 if(cruising)fw=cl((d.speed/3.6-c.s)*.6+hold468(c,v),0,1);''')
edit(2105, 'fw=ease477(c,fw,dt,v);fw=pedal500(c,d,fw,dt);', '''d.brake508=0;
 fw=ease477(c,fw,dt,v,d,cruising);fw=pedal500(c,d,fw,dt);''')
edit(2105,'shift469(c,d,dt,pedals439.get(c)?.open??abs(fw))','shift469(c,d,dt,fw>0&&!brake&&!key[\' \']?fw:0)')
edit(2105,'listenPedal439(c,fw,d);',"listenPedal439(c,brake||key[' ']||fw*c.s<0?0:fw,d);")
edit(2105,"data.mode=v;if(v==='sport')p.limiter=false",'data.mode=v')
edit(1542,'left Shift is Easy drive and right Shift is Sport','left Shift is Easy drive and right Shift cycles drive modes')
edit(3030,'right <kbd>Shift</kbd> Sport','right <kbd>Shift</kbd> Drive mode')
edit(1549,"Left Shift or the speedometer toggles it; right Shift is the car's sport setting where it has one.","Use left Shift or the speedometer to toggle it. Right Shift cycles the car’s own drive modes without changing Easy drive.")
edit(1551,'Easy drive follows local signs, not traffic lights.', 'With traffic on, Easy drive brakes for stop signs and red lights on straight approaches. Watch the road: you steer, yield to traffic and brake for obstacles.')
edit(2105,'// The foot is quick to lift and takes a moment to press. Easy drive has its own foot (477).','// Same accelerator for stick, keys and casual driving. Lift-off is immediate.')
edit(2105,'return {throttle:fw,steer:lr*chassis.steer,park,brake,torque:', 'return {throttle:fw,steer:lr*chassis.steer,park,brake,footBrake:d.brake508,torque:')
section(2863,' c.braking=brake||controls.brake||!!opposite||exiting499;', ' let lock=(isOpenRide(c)?.47:.65)', ''' const pressure=brake?12.3:controls.brake||opposite?9.8:exiting499?4.85:9.8*controls.footBrake;
 c.braking=pressure>0;
 const neutral=fw>0&&!footPowered(c)?hold468(c,old):0;
 if(c.braking||fw===0||fw>0&&fw<neutral){
  const coast=controls.coast*(1.07+old*.042)+chassis.lift;
  const drag=c.braking?pressure*grip*controls.brakes:c.hp<=0?4:coast*(fw>0?1-fw/neutral:1);
  c.s=Math.sign(c.s)*Math.max(0,old-dt*drag)
 }else{
  const effort=fw>0?(fw-neutral)/(1-neutral):fw*.68;
  c.s+=effort*force*dt*cl(1-old/(limit*1.28),.21,1)*Math.min(1.08,grip)
 }
 c.s=cl(c.s,-(isOpenRide(c)?1.85:Math.min(8,limit*.28)),Math.max(limit,old-dt*4));if(abs(c.s)<.034)c.s=0;''')
