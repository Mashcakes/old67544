# 39 · the driver's request is upstream of every vehicle response. It reads
# speed, never writes it, and cannot command brakes, steering or an auto shift.
section(2105, '// Holding the key asks for an ordinary departure.', '// A dented car is drawn',part('foot508.js'))
edit(2105, ' d.brake508=0;\n fw=ease477(c,fw,dt,v,d,cruising);fw=pedal500(c,d,fw,dt);', ''' const foot=ease477(c,fw,dt,v,d,cruising);
 fw=pedal500(c,d,foot,dt);''')
edit(2105, 'brake,footBrake:d.brake508,', 'brake,')
edit(2105, 'CAR[c.type].max*3.6,limiterOn()?localLimit(c):220', 'CAR[c.type].max*3.6,220')
# A straight road doesn't change class for the nine metres either side of
# an intersection. The posted speed, patrol and both drivers read one sign.
edit(2423,' if(x<14&&z<14&&circle89(i,j))return 24;', ''' if(x<14&&z<14&&circle89(i,j))return 24;
 if(Math.max(x,z)<9&&Number.isFinite(c.a)){
  const north=abs(cos(c.a))>.7071;
  if((north?x:z)<8.76&&i<9&&j<9&&i>=EDGE+(north?0:1)&&j>=EDGE+(north?1:0)){
   const before=streetType89(north?i:i-1,north?j-1:j,north);
   if(before===streetType89(i,j,north)){
    const n=before==='front'||before==='green'?40:before==='avenue'?56:before==='local'?32:0;
    if(n)return n
   }
  }
 }''')
edit(2863, 'exiting499?4.85:9.8*controls.footBrake;', 'exiting499?4.85:0;')
# Never discard the first centimetres/second of a genuine launch at high
# refresh rates. The rest threshold is for slowing down, not taking off.
edit(2863,'if(abs(c.s)<.034)c.s=0;', 'if(abs(c.s)<.034&&abs(c.s)<=old)c.s=0;')
edit(1551,'With traffic on, Easy drive brakes for stop signs and red lights on straight approaches. Watch the road: you steer, yield to traffic and brake for obstacles.', 'Easy drive eases the accelerator toward the posted speed. You steer and brake, including at red lights, stop signs, sharp turns and sudden speed changes.')
# The mode panel, dial, keys and dashboard are unchanged. The selected
# mode belongs to the vehicle, not to the assist and not to its toggle.
section(678, '// Overall reductions in forward order.', 'function tach469(c)',part('driveline508.js'))
edit(678, "42:['V6',680,6800]", "42:['I4',880,6100,'h']")
edit(678, "49:['V6',680,6600]", "49:['I3',780,6200,'t']")
edit(678, 'const cylinders469={I4:4,', 'const cylinders469={I3:3,I4:4,')
edit(700, 'const firing470={', 'const firing470={\n I3:[[0,1],[240,.94],[480,1.02]],')
edit(2105, 'function shift502(c,pedal){const f=feel502(c);return f.hold?Math.max(f.hold,pedal):pedal*f.ease}', '')
edit(2105, 'const set502=c=>{const m=c?.build?.mode;return', "const set502=c=>{const m=c?.build?.mode;if(!m||m==='normal')return 'normal';return")
edit(2105, "function feel502(c){\n const id=mode502(c),eq=gear502(c),has=k=>eq.includes(k);", """const response508=new WeakMap();
function feel502(c){
 const id=mode502(c),mix=c.build?.mix502,prev=response508.get(c);
 if(prev&&prev.type===c.type&&prev.value.id===id&&prev.mix===mix)return prev.value;
 const eq=gear502(c),has=k=>eq.includes(k);""")
edit(2105,'return {id,T:v.T||.2,ease:v.ease||1,hold:v.hold||0,','const value={id,T:v.T||.2,ease:v.ease||1,hold:v.hold||0,')
edit(2105,'trail:(v.trail||0)*off,crawl:v.crawl||0}', 'trail:(v.trail||0)*off,crawl:v.crawl||0};\n response508.set(c,{type:c.type,mix,value});return value')
edit(2105, 'gearNum:1};hudTimer=0;rig(c)', 'gearNum:gearFor469(c,abs(c.s))};hudTimer=0;rig(c)')
edit(2105, 'if(next!==d.gearNum){d.gearNum=next;d.coast=electric(c)||low?0:.12}d.coast=Math.max(0,d.coast-dt);','const pull508=engage508(c,d,next,fw,dt);')
edit(2105, '(1+u.trans*.077)*(d.coast>0?.39:1)/(1+weight)', '(1+u.trans*.077)*pull508/(1+weight)')
edit(2863, 'const effort=fw>0?(fw-neutral)/(1-neutral):fw*.68;', 'const effort=fw>0?mapPedal508(c,(fw-neutral)/(1-neutral)):fw*.68;')
# Matched fuel, engine and gauges. Motor assist is a finite reserve, not
# perpetual free fuel. Only hybrids serialize the small normalized reserve.
edit(700, 'const asleep=e.hybrid&&v<5.5&&load<.32;', 'const asleep=e.hybrid&&gliding508(c,v,load);')
edit(719, 'const load=c.braking?0:Math.max(input,inferred);', 'const load=c.braking?0:pedal&&worldTime>=pedal.t&&worldTime-pedal.t<.13?input:inferred;')
edit(2105, "if(f.id==='ev'&&abs(c.s)<11&&(pedals439.get(c)?.open??0)<.6)return 0;", "if(plant469(c).hybrid&&gliding508(c,abs(c.s),pedals439.get(c)?.open??0))return 0;")
edit(1576, ' const was=c.fuel,load=carLoad(c,v,dt)*driveLoad(c);', ''' if(plant469(c).hybrid)recover508(c,v,old,dt);
 const was=c.fuel,load=carLoad(c,v,dt)*driveLoad(c);''')
edit(1072, 'if(v.bag385===true&&c.hp<100&&four295(c))c.bag385=true;', '''if(v.bag385===true&&c.hp<100&&four295(c))c.bag385=true;
if(plant469(c).hybrid&&Number.isFinite(v.cell508)){
 c.cell508=cl(v.cell508,0,1);c.charging508=c.cell508<=.12||c.cell508<.32&&v.charging508===true
}''')
edit(1095,'if(c.hp<100&&c.bag385)v.bag385=true;', '''if(c.hp<100&&c.bag385)v.bag385=true;
 if(Number.isFinite(c.cell508)&&plant469(c).hybrid){v.cell508=c.cell508;if(c.charging508)v.charging508=true}''')
