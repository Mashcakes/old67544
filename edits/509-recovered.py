# Net assembly recovery: stages 462–509, Beta FE 0.1A 37. No gameplay changes.
# Mashcakes/old67544 main at 5d1198b3b346906a4ded2f992e0a72e2b1a6791d
# includes the assembled game and loose parts, but no Python edits or tests.
# Keep the local chain through 461. Like 334–336, this is the combined delta,
# not a claim to have the original intermediate scripts. The remote stage
# ledger is preserved in Memory/log/EDIT-FILES.md. The next stage is 510.
# All 36 new parts are read from disk. The mode tables in 478 and 502 were
# superseded by 504; only their introductory comments survive in this build.
# The output at this version must match the supplied palmera.html, SHA-256
# a53ad1e4a35c1ae8e8331203d3f25c350ea221c411a107afe58c9db7074b4135.


# Slot 286
edit(286, r'''in-width:44px}}
</style>''',
     r'''in-width:44px}}
''' + part('fold463.css') + r'''
.limiter-row.sport478{color:#ff8f6b}
''' + part('desk479.css') + r'''
.tier293 .note480{margin:4px 0 0;font-size:11.5px;color:#a9b3c7;line-height:1.35}
''' + part('power482.css') + r'''
''' + part('track503.css') + r'''
.limiter-row .mode504{color:#d9e2f1}.limiter-row .mode504.hot{color:#ff8f6b}
.limiter-row .mode504.easy505{color:#9ee9c8}.limiter-row.off{color:#d9e2f1}
.limiter-row.easy508 i{background:#3fe08a;box-shadow:0 0 5px #3fe08a}
</style>''')

# Slot 516
edit(516, 's443" aria-label="Compact needs HUD" aria-describedby',
     's443" aria-label="Needs readout" aria-describedby')

# Slot 518
edit(518, 'ria-label="Toggle speed limiter" title="Toggle speed limiter (Shift)" hidden></b',
     'ria-label="Toggle Easy drive" title="Easy drive (left Shift) · Sport (right Shift)" hidden></b')

# Slot 674
edit(674, ',compact443:false,bubbles:true,inver',
     ',compact443:false,mini463:true,bubbles:true,inver')

# Slot 676
after(676, "if(typeof opt.mini463!=='boolean')opt.mini463=true;")

# Slot 678
edit(678, r''' const roll=trim*insulation*travel*(.027+speed*.078)*tread*(rough?1.38:1)*(1+.44*flat+.25*bend);
 const hiss=trim*(.019+.052*speed)*travel*(.32+wet*1.26)*(cabin?.36:1);
 return {v,surface,rough,wet,rain,speed,flat,bend,worn,side,braking,scrub,roll,hiss,wind:air*.054*speed*speed}
''',
     r''' const pace=cl(v/13.9,0,2.7)**1.5;
 const roll=trim*insulation*pace*.12*tread*(rough?1.38:1)*(1+.44*flat+.25*bend);
 const hiss=trim*pace*.017*(.3+wet*1.3)*(cabin?.36:1);
 return {v,surface,rough,wet,rain,speed,flat,bend,worn,side,braking,scrub,roll,hiss,wind:air*.064*speed**2.5}
''')
edit(678, r'''function voice439(c,spec,d,T,load){
 const {cycle,manual,ev,heavy,sport,old,cyl,r,idle}=spec;
 const running=!manual&&c.hp>0&&c.fuel>0&&!c.flooded&&!d?.off;
 const v=abs(c.s),reverse=c.s<-.12||d?.gear==='reverse';
 const drive=d?.gear!=='neutral'&&d?.gear!=='park';
 const gear=reverse?1:cl(d?.gearNum||1+Math.floor(v/(cycle?6:6.55)),1,6);
 const shift=!ev&&drive&&d?.coast>0;
 const ratio=ev?8.74:reverse?13.6:[0,13.68,9.27,6.82,5.28,4.08,3.21][gear];
 const wheel=v/(TAU*r),coupled=wheel*ratio*(cycle?1.68:heavy?.917:sport?1.16:1);
 const uneven=(.019+(old?.025:0)+cl(.47-c.hp*.005,0,.44)*.16)*(sin(T*14.7)+.42*sin(T*23.31));
 const base=idle*(1+uneven);
 const rpm=ev?wheel*ratio:cl(drive?Math.max(base,(coupled+load*7.2)*(shift?.954:1)):base,idle*.75,cycle?169:sport?116:heavy?79:93);
 const fire=ev?81+rpm*3.7:rpm*cyl*.5;
 const effort=(shift?.19:1)*(.38+.62*load),power=!running?0:ev?cl(v*.09,0,1):1;
 const gain=power*(ev?.008+.014*effort:cycle?.047+.062*effort:.033+.061*effort);
 return {gear,shift,running,fire,rpm,gain,wheel,effort,reverse}
}
''',
     r'''
''')
before(678, part('plant469.js'))
# Subsequent changes to plant469.js
edit(678, 'd.load469=mix(d.load469||0,cl(pedal,0,1',
     r'''const map=c.build?.mode;
 d.load469=mix(d.load469||0,isOpenRide(c)?cl(pedal,0,1):shift502(c,cl(pedal,0,1)''')
edit(678, '469=(s,load)=>(14+41*load*load)*s',
     '469=(s,load)=>(15+41*load*load)*s')
edit(678, '9.27,6.82,5.28,4.08,3.21',
     '8.2,5.6,4.1,3,2.45')

# Slot 700
edit(700, r'''T,depth?113:coast?207+wash*142:467,depth?.101:doors*low,depth?0:surfPan,lag);
 aim439(a.wash,T,rain>.13?2970:river&&!coast?1781:1491+wash*847,depth?0:doors*(rain*.029+river*.024+coast*(.014+.038*wash))''',
     r'''T,depth?113:coast?(207+wash*142)*surf481v.tone:467,depth?.101:doors*low,depth?0:surfPan,lag);
 aim439(a.wash,T,rain>.13?2970:river&&!coast?1781:1491+wash*847,depth?0:doors*(rain*.029+river*.024+coast*surf481v.hiss*(.014+.038*wash))''')
edit(700, ' const surfPan=coast?shorePan459(loc):river?Math.sign(r',
     ' const surfPan=coast?surf481v.pan:river?Math.sign(r')
edit(700, 'oors=!trip&&!room,coast=outdoors?coast459(loc):0,river=outdoors?ba',
     'oors=!trip&&!room,surf481v=trip||tour?{level:outdoors?coast459(loc):0,hiss:1,pan:shorePan459(loc),tone:1}:surf481(loc,room),coast=surf481v.level,river=outdoors?ba')
edit(700, r'''  const side=r(-.74,.74),tone=r(1739,3412),gain=glass*rain*r(.057,.127);
''',
     r'''  const side=wet?cl(wet.pan+r(-.34,.34),-.9,.9):r(-.74,.74),tone=r(1739,3412)*(wet?wet.drop:1),gain=(wet?wet.level:glass)*rain*r(.057,.127);
''')
edit(700, r''' aim439(g.glass442,t,e.cabin?1774:1211,glass*rain*(.105+.022*gust),-.14,.158);
''',
     r''' const wet=l&&glass?shelter475(e,glass):null;
 aim439(g.glass442,t,wet?wet.pitch:e.cabin?1774:1211,(wet?wet.level:glass)*rain*(.105+.022*gust),wet?wet.pan:-.14,.158);
''')
before(700, part('surf481.js') + r'''
''' + part('shelter475.js') + r'''
''' + part('voices470.js'))
# Subsequent changes to voices470.js
edit(700, r'''2:1)*(1+.7*load),t,.09);
 // The''',
     r'''2:1)*(1+.7*load)*(sporty478(c)?1.3:1),t,.09);
 // The''')
# Subsequent changes to shelter475.js
edit(700, r'''door=roomFurniture().find(f=>f.k==='door'),at=door&&furnPos(door);
 if(!at)return {kind,level:base,pitch,drop,pan:-.14,near:.5}''',
     'at=door')
# Subsequent changes to surf481.js
edit(700, "oor=roomFurniture().find(f=>f.k==='door'),d=door&&furnPos(door),near=d?cl(1-dist(d,p)/11,0,1):.4",
     '=door,near=cl(1-dist(d,p)/11,0,1)')

# Slot 719
edit(719, r'''39(rack.contact,t,rumble*.81+v*7,road.roll,cab.wheel);
''',
     r'''39(rack.contact,t,(rumble*.62+v*8.5)*(cabin?.56:1),road.roll*(1+.1*sin(t*1.9+c.id)+.06*sin(t*4.3)),cab.wheel);
''')
edit(719, ' if(!s.manual)power461(rack,road,a,cab,c',
     ' if(!s.manual)power470(rack,road,a,cab,c')
edit(719, '(c,s,d,t,rack.load),gain=opt.vehicle',
     '(c,s,d,t,rack.load,rack),gain=opt.vehicle')
edit(719, r'''rred=cl(change/4.8+road.speed*.18,0,1);
''',
     r'''rred=cl(change/4.8,0,1)*.8+hold468(c,v)*cl(v/3,0,1)*(input>.02||!pedal||worldTime-pedal.t>.13?1:0);
''')
edit(719, ' bank.contact=tone439(bank,.85,-.28,.79);bank.ro',
     ' bank.contact=bed471(bank,-.28,.79);bank.ro')
edit(719, r'''  const harmonics=s.ev?[0,1,.078,0,.032]:s.cycle?[0,1,.56,.17,.29,.05,.21,.03,.11,.05]:s.heavy?[0,1,.24,.32,.18,.07,.04,.037,.016]:s.sport?[0,1,.34,.23,.17,.11,.091,.07,.047,.032]:[0,1,.29,.214,.106,.086,.044,.032];
  const wave=ctx.createPeriodicWave(new Float32Array(harmonics.length),Float32Array.from(harmonics));
  bank.exhaust=tone439(bank,wave,-.086);
  bank.block=tone439(bank,s.ev?'sine':'triangle',.073);
  if(!s.ev)bank.head461=tone439(bank,1.46,0,1.973);
''',
     r'''  const wave=s.ev?ctx.createPeriodicWave(new Float32Array(5),Float32Array.from([0,1,.078,0,.032])):null;
  bank.exhaust=s.ev?tone439(bank,wave,-.086):pipe470(bank,c);
  bank.block=tone439(bank,'sine',.073);
  if(!s.ev){
   bank.head461=tone439(bank,1.46,0,1.973);
   const unit=plant469(c);
   if(unit.turbo)bank.spool470=tone439(bank,'sine',.05);
   if(unit.diesel){
    // Combustion knock: the clatter rises and falls once per firing.
    const knock=ctx.createOscillator(),depth=ctx.createGain();knock.type='sawtooth';knock.frequency.value=25;depth.gain.value=0;
    knock.connect(depth);depth.connect(bank.head461.gain);knock.start();bank.nodes.push(knock);
    bank.knock470={freq:knock.frequency,depth:depth.gain}
   }
  }
''')
edit(719, r'''ull;click80=-1}
function createM''',
     r'''ull;click80=-1}
// Body-borne tire rumble: the band moves with speed, and a fixed second
// stage takes off the hiss a single band-pass leaves in white noise.
function bed471(bank,pan,offset){
 const src=ctx.createBufferSource(),band=ctx.createBiquadFilter(),top=ctx.createBiquadFilter(),level=ctx.createGain();
 src.buffer=kitFor221().buffer;src.loop=true;band.type='bandpass';band.Q.value=1.25;band.frequency.value=300;
 top.type='lowpass';top.Q.value=.7;top.frequency.value=640;level.gain.value=0;
 src.connect(band);band.connect(top);top.connect(level);
 const stereo=ctx.createStereoPanner?.();
 if(stereo){stereo.pan.value=pan;level.connect(stereo);stereo.connect(bank.out)}else level.connect(bank.out);
 src.start(ctx.currentTime,offset);bank.nodes.push(src);
 return {src,freq:band.frequency,gain:level.gain,pan:stereo?.pan}
}
function createM''')
edit(719, r'''arget,t,lag=.044){g.setTargetAtTime(target,t,lag)}
''',
     r'''arget,t,lag=.044){
 const last=g.aim472;
 if(last!==undefined&&abs(target-last)<=1e-5+abs(last)*.003&&g.lag472===lag)return;
 g.aim472=target;g.lag472=lag;g.setTargetAtTime(target,t,lag)
}
''')

# Slot 790
edit(790, ",c=add(unit?8:pickSeed(rr,[0,1,2,5,6,10,12,15,19]),q.x,q.z,a,unit?'",
     ",c=add(unit?8:pick506(rr(0,1)),q.x,q.z,a,unit?'")
edit(790, r''':west&&j>6?12:pickSeed(rr,[0,1,3,5,6,14,15]);
''',
     r''':west&&j>6?12:pick506(rr(0,1));
''')
edit(790, '=add(patrol?8:pickSeed(r,[0,1,2,4,5,12,14]),v.x,v.z,a,patrol',
     '=add(patrol?8:pick506(r(0,1)),v.x,v.z,a,patrol')
edit(790, '   const c=add(pickSeed(r,[0,1,5,6,12]),v.x,v.z,a,pickSe',
     '   const c=add(pick506(r(0,1)),v.x,v.z,a,pickSe')
before(790, r'''const mix506=[[49,14],[6,7],[5,6],[31,6],[7,3],[33,1.5],[28,1],[47,1.5],[4,9.7],[29,6.5],[43,1],[40,.8],[0,7],[42,3],[1,7],[32,3.5],[2,2],[34,1.5],[14,1],[46,1.2],[37,.8],[38,.6],[44,.4],[3,4],[36,1.2],[27,1.3],[15,.5],[30,1.1],[16,.9],[19,.4],[35,.25],[13,.15],[45,.1],[10,.1],[48,.1],[39,.05],[41,.05],[12,3.8]];
const mixSum506=mix506.reduce((a,b)=>a+b[1],0);
function pick506(u){let t=cl(u,0,.999999)*mixSum506;for(const [type,w] of mix506){if(t<w)return type;t-=w}return 49}
''')

# Slot 820
edit(820, r'''['eco','normal','sport'],'normal')}}
''',
     r'''modeIds502,'normal'),mix502:int(d?.mix502,13,0,26)}}
''')

# Slot 891
edit(891, r'''89)
  }
 }else{
  // A lit set o''',
     r'''89)
  }
 }else{
  if(!show){pixels496(f,face);return}
  // A lit set o''')
edit(891, r'''active=show||music;
''',
     r'''active=show||music||power&&p.lot&&screenKeys82.includes(k)&&on482(f);
''')

# Slot 997
edit(997, 'add(Math.floor(rr(0,8)),x,z,k%2?PI/2:-PI',
     'add(pick506(rr(0,8)/8),x,z,k%2?PI/2:-PI')

# Slot 1002
edit(1002, '===0?15:k%7===0?9:Math.floor(rr(0,8)),road(ix)-sin(a)*',
     '===0?15:k%7===0?9:pick506(rr(0,8)/8),road(ix)-sin(a)*')

# Slot 1005
edit(1005, r'''===0?9:k%5===0?12:Math.floor(rr(0,8));
''',
     r'''===0?9:k%5===0?12:pick506(rr(0,8)/8);
''')

# Slot 1169
edit(1169, '||a.inCare||residentSteps.has(a)||a===routineGuest()||a.seated||dist',
     '||a.inCare||residentSteps.has(a)||stairs489.has(a)||a===routineGuest()||a.seated||dist')

# Slot 1411
after(1411, part('treads493.js'))
edit(1411, r'''onst subject=p,title=up?'Upstairs':'Downstairs',target=dest.level246?(dest.level246+1)+'F · '+dest.short:'1F · Main floor';
 livedStep('listen',title,1/60,0,null,{stairs67:true,direction246:step,title,seconds:1.63,category:'solo',parts:['To the stairs',title,target]},()=>{
  if(p!==subject||p.lot!==l.id||G.heat||up&&!hasAccess(l))return;
  doorway157();Sound.play('move');p.lot=dest.id;G.access={...G.access,id:p.lot};guests=[];residentSteps.clear();Object.assign(p,door);camYaw=p.a=0;walkTarget=null;jump=jumpV=0;
  syncPerspective();populateRoom();syncNPCs(true);hudTimer=0;saveTimer=38;
  if(dest!==end){if(!ui.length&&!p.q.length)climb246(id,arrive);return}
  if(arrive){if(!ui.length&&!p.q.length)arrive()}else toast(target)
 })
}
''',
     r'''loseAll();auto484={id,arrive,lot:p.lot};
 if(dist(p,door)<.62){const a=auto484;auto484=null;start484(a);return}
 walkTo314({x:door.x,z:door.z-.05});
 if(!walkTarget){auto484=null;toast('No clear path to the stairs.')}
}

''')
edit(1411, r''' const step=Math.sign(end.level246-l.level246),up=step>0;
 const dest=L[root.floors246[l.level246+step]];if(!dest)return;
 if(up''',
     ' if(end.level246>l.level246')
before(1411, part('housemates489.js') + r'''
''' + part('stairs484.js'))
# Subsequent changes to stairs484.js
edit(1411, r'''t*rise484:v.seg==='down'?-t*rise484:0;
 return {x,y,z:door.z+(on?1:v.t)*hall484,a:v.face,drop:0,bend:0,tilt:on&&v.moving?.05:0''',
     r'''lift493(t)*rise484:v.seg==='down'?-lift493(t)*rise484:0;
 const climbing493=on&&v.moving?(v.seg==='up')===(v.vel>0)?.11:-.045:0;
 return {x,y,z:door.z+(on?1:v.t)*hall484,a:v.face,drop:0,bend:0,tilt:climbing493''')
edit(1411, r''''?2.2:.9),0,100)}
 return true
}''',
     r''''?2.2:.9),0,100)
 }
 return true
}''')
edit(1411, r'''}
  }else if(v.t<=0){v.seg='in';v.t=1}
 }
 v.moving=abs(adv)>.05?run?1:.83:0;
 if(v.moving){v.clock+=dt*(run?1.5:1);''',
     r''';v.vel=-abs(v.vel)}else v.vel=0
  }else if(v.t<=0){v.seg='in';v.t=1;v.vel=0}
 }
 v.face+=ad(v.face,v.aim??v.face)*cl(dt*9,0,1);if(v.shown493!==v.seg+p.lot){v.shown493=v.seg+p.lot;hudTimer=0}
 v.moving=abs(v.vel)>.06?run?1:.83:0;
 if(v.moving){
  stride493(v,abs(v.vel)*dt,v.seg!=='in');strikePhase458(p,before493,v.clock*9,v.moving);
  ''')
edit(1411, r'''t+=adv*pace*dt/run484;
  if(abs(adv)>.05)v.face=adv''',
     r'''vel=ease493(v.vel,adv*pace,dt);v.t+=v.vel*dt/run484;
  if(abs(v.vel)>.05)v.aim=v.vel''')
edit(1411, r'''adv)>.05)v.face=adv>0?PI:0;
  if(v.t<=0&&adv<-.05){leave484(q);return false}''',
     r'''v.vel)>.05)v.aim=v.vel>0?PI:0;
  if(v.t<=0&&adv<-.05){leave484(q);return false}
  if(v.t<=0||v.t>=1&&v.vel>0)v.vel=0;''')
edit(1411, r'''5:v.seg==='down'?1.22:1.08)*(run?1.8:1)*(needsCrutches(p)?.5:1);
 let adv=0;
 if(v.seg==='in'){
  adv=dz;v.t+=adv*pace''',
     r'''4:v.seg==='down'?downPace493:upPace493)*(run?1.75:1)*(needsCrutches(p)?.5:1),before493=v.clock*9;
 let adv=0;
 if(v.seg==='in'){
  adv=dz;v.vel=ease493(v.vel,adv*pace,dt);v.t+=v.vel''')
# Subsequent changes to housemates489.js
edit(1411, 'face,v.clock*9,.83',
     'turn??v.face,v.clock*9,.83')
edit(1411, "t*rise484:v.seg==='down'?-t",
     "lift493(t)*rise484:v.seg==='down'?-lift493(t)")
edit(1411, r'''5:v.seg==='down'?1.22:1.08)*(needsCrutches(a)?.5:1);
 v.clock+=dt''',
     r'''4:v.seg==='down'?downPace493:upPace493)*(needsCrutches(a)?.5:1);
 stride493(v,pace*dt,v.seg!=='in');v.turn=(v.turn??v.face)+ad(v.turn??v.face,v.face)*cl(dt*9,0,1)''')

# Slot 1475
edit(1475, r'''[c.type].max,0,1):cl(.13+abs(c.s)/Math.max(1,driving?.gearNum||1)/9.4,0,1)))+'%');
''',
     r'''[c.type].max,0,1):tach469(c)))+'%');
''')
edit(1475, 'g||c.pilot||c.ai||G.house.some(id=>i',
     'g||c.pilot||c.ai||c.valet483||G.house.some(id=>i')
edit(1475, r'''dia director'],
 city:['City rec''',
     r'''dia director'],
 social466:['Social media','people','Loop, Blockline & audience','social media loop blockline post posts like likes reply replies follow follower following notice notification feed reaction audience listeners fans privacy saved hidden digest',social466],
 city:['City rec''')
edit(1475, r'''ps',device371],
 inventory:['Ite''',
     r'''ps',device371],
 spawn465:['Spawners','plus','Vehicles, residents & street scenes','spawn spawner place create add park summon bring vehicle car truck bike resident npc person pedestrian incident accident event street scene encounter',spawn465],
 inventory:['Ite''')
edit(1475, r'''n motorcycle'],
 device:['Device''',
     r'''n motorcycle'],
 drive464:['Current car','car','The vehicle you are in or beside','drive driving current nearby modify fuel charge tires tyre pressure tread flat leak body dent panel alignment paint repair upgrade engine armor audio spoiler odometer service',drive464],
 device:['Device''')
before(1475, part('social466.js') + r'''
''' + part('spawn465.js') + r'''
''' + part('drive464.js'))

# Slot 1536
edit(1536, r'''f(k==='compact443')hudTimer=0;
''',
     r'''f(k==='compact443'||k==='mini463')hudTimer=0;
''')
edit(1536, "compact443','Compact needs HUD','Use icons instead of labels",
     "mini463','Minimize needs HUD','Show one status line and a strip of ten levels beside the map. Tap Needs to open the full readout.'],['compact443','Compact needs HUD','Use icons instead of labels in the open readout")

# Slot 1542
edit(1542, r'''pedShortcut(k){
 if(k==='@needs4''',
     r'''pedShortcut(k){
 if(k==='@driveSport')return switchSport478();
 if(k==='@needs4''')
edit(1542, r'''eel()&&!ui.length)handleKey(id);key[id]=false
''',
     r'''eel()&&!ui.length){if(e.code==='ShiftRight')switchSport478();else handleKey(id)}key[id]=false
''')
edit(1542, 'Toggle compact needs HUD',
     'Cycle needs HUD view')
edit(1542, "ffort'],['@drivePark','Shift to ",
     "ffort'],['@driveSport','Sport mode · right Shift'],['@drivePark','Shift to ")
edit(1542, "hift','Sprint / speed limiter'],[' ','Jump / ",
     "hift','Sprint / Easy drive'],[' ','Jump / ")
edit(1542, 'toggle speed limiter in a car',
     'in a car, left Shift is Easy drive and right Shift is Sport')

# Slot 1549
edit(1549, 'The speed limiter starts on. Shift or tap the speedometer to toggle it',
     "Easy drive starts on: hold the throttle and the car keeps a relaxed, lawful pace. Left Shift or the speedometer toggles it; right Shift is the car's sport setting where it has one")

# Slot 1551
edit(1551, 'The speed limiter',
     'Easy drive')

# Slot 1576
edit(1576, r'''c)&&!lessonFor(c))roll295(c,dt,old);
''',
     r'''c)&&!lessonFor(c)){roll295(c,dt,old);strain467(c,dt)}
''')
edit(1576, r''' toast(p.limiter?'Limiter on · '+speedText(localLimit(car())):'Limiter off · '+speedText(localLimit(car()))+' posted',p.limiter?'var(--green)':'var(--gold)')
}
function limitSpeed(c,old,dt){
 if(!limiterOn())return;
 const limit=localLimit(c)/3.6;
 if(c.s>limit){if(old>limit+.01)c.braking=true;c.s=Math.min(c.s,Math.max(limit,old-8*dt))}
}
''',
     r''' const c505=car();toast((p.limiter?'':'Drive mode · ')+(p.limiter?'Easy drive':isOpenRide(c505)?(c505.build?.mode==='sport'&&sport478(c505)||'Normal'):label502(c505,set502(c505))),p.limiter?'var(--green)':'var(--gold)')
}
''' + part('governor468.js') + r'''

''')
before(1576, part('strain467.js'))
# Subsequent changes to governor468.js
edit(1576, 'limit=localLimit(c)/3.6',
     'eased=assist477.get(c),limit=Math.min(localLimit(c)/3.6,eased&&eased.t===worldTime?eased.target:Infinity)')

# Slot 1578
after(1578, part('screens496.js') + r'''
''' + part('power482.js'))

# Slot 1579
edit(1579, 'er=o=>canOpenPC()?deskSurface43(hand',
     'er=o=>canOpenPC()?asleep482(handUnit(true),o)||deskSurface43(hand')

# Slot 1580
edit(1580, '  u.data.off370=true;saveTimer=39;hudTi',
     "  u.data.off370=true;delete G.cool['seen482_'+u.id];saveTimer=39;hudTi")
edit(1580, '} MB drive <span>·</span> ${photos} photos</div',
     '.toLocaleString(\'en-US\')} MB drive <span>·</span> ${photos} photos</div><p class="note480">${!i?\'Drive, photos and device backups share this space. Uploads pause when it is full; nothing is deleted.\':i===3?\'More than the 24-archive limit can hold. For households that never want to see a full-storage warning.\':i===2?\'Room for every device in the household and a full photo library.\':\'Enough for one phone\\\'s backups and photos.\'}</p')
edit(1580, r'''r=int(v?.tier,0,0,2),until=tier?int(v?.until,0,0,100400):0;
  a[os]={tier:until?tier:0,until,year:!!v?.year,anchor:int(v?.anchor,0,0,until),next:int(v?.next,tier,0,2),nextYear:!!v?.ne''',
     r'''r=int(v?.tier,0,0,3),until=tier?int(v?.until,0,0,100400):0;
  a[os]={tier:until?tier:0,until,year:!!v?.year,anchor:int(v?.anchor,0,0,until),next:int(v?.next,tier,0,3),nextYear:!!v?.ne''')
edit(1580, r''',5,0,4],['Orchard+',25,3,6],['Orchard Family',80,7,9]],droid:[['Included',15,0,4],['Link One',40,4,7],['Link Max',100,8,9]]};
''',
     r''',5,0,4],['Orchard+ 50',50,1,6],['Orchard+ 200',200,3,9],['Orchard+ 2000',2000,10,10]],droid:[['Included',15,0,4],['Link One Basic',100,2,7],['Link One Standard',200,3,9],['Link One Premium',2000,10,10]]};
''')
edit(1580, '<button aria-label="Power off" ${action(back',
     '${btn(\'Leave on\',back,\'small\')}<button aria-label="Power off" ${action(()=>{power482(f,false);if(p.q[0]?.elapsed)back();else redraw()}')
edit(1580, r'''erChannel100(f,n);redraw()};
''',
     r'''erChannel100(f,n);power482(f,true);if(n<0)G.cool[setKey482(f)+'h']=1;else delete G.cool[setKey482(f)+'h'];redraw()};
 if(here<0)G.cool[setKey482(f)+'h']=1;else delete G.cool[setKey482(f)+'h'];
 const name482=f.k==='tube82'?'RetroTone':!smart?'Metro Digital':f.k==='vista82'?'VistaView':'Palm TV';
 if(!on482(f)||fault114(f.k))return offScreen482(o,f,name482);
''')
edit(1580, "s100(f))return;\n show('screen82'",
     "s100(f))return;\n power482(f,true);\n show('screen82'")
edit(1580, r'''r214(){street356()}
''',
     r'''r214(){street356();street483()}
''')

# Slot 1650
edit(1650, "btn('Sort & take out · 6 min',()=>chore373(),'fill primary',!room,'box')",
     "(carry498?btn('Put the '+bags498[carry498.key][0]+' back',()=>{putBack498();redraw(true)},'fill','','box'):streams373.filter(([k])=>w.inside[k]).map(([k,title,cap])=>btn('Carry out '+title.toLowerCase()+' · '+Math.min(4,w.inside[k])+' of '+w.inside[k],()=>take498(k),'fill'+(w.out[k]<cap?' primary':''),w.out[k]>=cap||!!p.q.length,'box')).join('')||'<p>Nothing to take out.</p>')+'<p>Pick a bag up here, carry it to the carts at the kerb and put it under the matching lid.</p>'")
before(1650, part('carry498.js'))

# Slot 1654
edit(1654, 'gest(a)&&romance&&(flirty||phase===1||!couple(r))){const m=makeOffe',
     'gest(a)&&romance&&move.date){const m=makeOffe')
edit(1654, r''' if(kissReady78(d)&&(flirty||couple(r)&&phase!==1)){
''',
     r''' const move=asks476(lead476(a),phase,flirty,couple(r));
 if(kissReady78(d)&&move.kiss){
''')
before(1654, part('lead476.js'))

# Slot 1741
after(1741, part('wash497.js'))
edit(1741, r''' for(let i=0;i<4;i++){
  const t=i*PI/2+(active?worldTime*4:0),x=.165*sin(t),y=.547+.15*cos(t);
  oval(x,y,.607,.124,.099,.043,piece97(a,v.ids[i%v.ids.length])?.colors[i%2]||'#cee0eb',6)
 }
 if(active&&v.mode!=='dry')for(let i=0;i<6;i++)oval(-.182+.068*i,.48+.025*sin(i+worldTime*4),.643,.037,.026,.019,'#d9f3fb',5)
''',
     r''' tumble497(f,a,v,active)
''')

# Slot 1826
edit(1826, ' const squad=choose386(choice);if(underContract',
     ' const squad=own486(id,choose386(choice));if(underContract')

# Slot 1889
edit(1889, r'''ayPose102(a,q);
 if(!other&&q.li''',
     r'''ayPose102(a,q);
 if(!other&&q.live?.manual484)return pose484(a,q);
 if(!other&&q.li''')
edit(1889, '44(q)+(active&&!(q.live?.counter',
     '44(q)+(active&&!q.live?.manual484&&!(q.live?.counter')
edit(1889, r'''n stepLabel(q){
 if(q.idle198&&q''',
     r'''n stepLabel(q){
 if(q.live?.manual484){const l=L[p.lot],v=q.live;return v.seg==='in'?'Stair hall · '+((l?.level246||0)+1)+'F':v.seg==='up'?'Stairs up':'Stairs down'}
 if(q.idle198&&q''')
edit(1889, r'''q)return false;
 const f=q.index''',
     r'''q)return false;
 if(q.live?.manual484)return climb484(q,dt);
 const f=q.index''')

# Slot 1963
edit(1963, r'''ug){flat(0,.109,.964,1.51,.849,mats217[c.rug]);for(const s of [-1,1])flat(0,.116,.977+s*.314,1.39,.033,'#eedfc3')}
''',
     r'''ug){flat(0,.109,.99,.9,.55,mats217[c.rug]);flat(0,.113,.99,.78,.43,tint(mats217[c.rug],1.13));for(const s of [-1,1])flat(0,.116,.99+s*.2,.8,.026,'#eedfc3')}
''')

# Slot 2086
before(2086, part('parts501.js') + r'''
''' + part('desk479.js'))

# Slot 2090
edit(2090, "if(spend(pr,n)){c.mods[k]++;skill('mechanic',.4);toast(n+' level '+(lv+1)+' fitted.','var(--green)');redraw(true)}},'small',lv>=3,'t",
     "job479(c,o,n+' · level '+(lv+1),pr,()=>{c.mods[k]++;skill('mechanic',.4)})},'small',lv>=3,'t")
edit(2090, 'Price(220+lv*170);return `<div class="listrow"><div><b>${n}</b> ${tag(\'Lv \'+lv+\'/3',
     'Price(220+lv*170);const up501=next501(c,k);if(up501)n=up501;return `<div class="listrow"><div><b>${lv>=3?esc(desc.split(\'.\')[0]):esc(n)}</b> ${tag(lv+\'/3 fitted')

# Slot 2091
edit(2091, "{if(spend(garagePrice(95),'Respray')){c.col=o.col;toast('New finish applied.');redraw(true)}},'fill',o.col===c.",
     "job479(c,o,'Respray',garagePrice(95),()=>{c.col=o.col}),'fill',o.col===c.")
edit(2091, "$70',()=>{if(spend(70,'Vehicle service')){c.service=100;c.hp=cl(c.hp+8,0,100);skill('mechanic',.25);toast('Serviced. Runs clean again.','var(--green)');redraw(true)}}",
     "'+quote479(70),()=>job479(c,o,electric(c)?'Scheduled service · coolant, brake fluid, cabin filter':'Scheduled service · oil, filter, fluids',70,()=>{c.service=100;c.hp=cl(c.hp+8,0,100);skill('mechanic',.25)})")
edit(2091, "if(spend(garagePrice(180),'Spoiler')){c.mods.spoiler=true;toast('Spoiler fitted.','var(--green)');redraw(true)}",
     "job479(c,o,'Rear spoiler',garagePrice(180),()=>{c.mods.spoiler=true})")
edit(2091, 'c.id,shop:true}))}<h3>Workshop m',
     'c.id,shop:true}))}${sheet501(c)}<h3>Workshop m')
edit(2091, "money(cost),()=>{if(!unsafe289(c)&&spend(cost,'Vehicle repair')){repair290(c,100,cost,'Tessa Respray');skill('mechanic',.3);redraw()}},'grow',c.hp>=100||unsafe289(c))}${btn('Tune engine '+money(tune),()=>{if(spend(tune,'Vehicle tuning')){c.tune++;skill('mechanic',.35);redraw()}}",
     "quote479(cost),()=>{if(!unsafe289(c))job479(c,o,'Collision repair',cost,()=>{repair290(c,100,cost,'Tessa Respray');skill('mechanic',.3)},G.cover&&c.own?'Your Harbor Mutual cover is already applied to this price.':'The invoice can be submitted to an insurer.')},'grow',c.hp>=100||unsafe289(c))}${btn((next501(c,'tune').split(' · ')[0]||'Tune stage '+(c.tune+1))+' · '+quote479(tune),()=>job479(c,o,next501(c,'tune')||'Engine tune · stage '+(c.tune+1),tune,()=>{c.tune++;skill('mechanic',.35)},c.tune===1&&!sportNames478[c.type]?'Stage 2 comes with a Tuner drive mode.':'')")
edit(2091, "l('Tessa Respray',d.n+' \\u00b7 '+money(G.cash),`",
     "l('Tessa Respray','Service desk \\u00b7 '+d.n+' \\u00b7 '+money(G.cash),`${receipt479(o)}${ticket479(c)}${report479(c)}<h3>Estimate</h3>")

# Slot 2093
edit(2093, r'''mmon(c,fee=20){
if(c?.removed&&!''',
     r'''mmon(c,fee=20){
if(valet483?.c===c)return show('kerbside490',{});
if(c?.removed&&!''')
before(2093, part('track503.js') + r'''
''' + part('kerbside490.js') + r'''
''' + part('valet483.js'))
# Subsequent changes to valet483.js
edit(2093, r'''.a=c.a+side*PI/2}
  if(age>=1.23''',
     r'''.a=c.a+side*PI/2}
  if(age>=1.23&&v.cancel490){c.door=0;return done483(false)}
  if(age>=1.23''')
edit(2093, '150&&v.retries<5){v.retries++;v.',
     '150&&v.retries<5&&!v.cancel490){v.retries++;v.')
edit(2093, r'''240||dist(p,w.x)>70&&w.age>2||walk356(w.x,w.to,dt))leaving483.splice(i,1)
 }''',
     r'''1800||walk356(w.x,w.to,dt))leaving483.splice(i,1)
 }
 tick503();''')
edit(2093, 'eeds,fee:q.total,retries:0,moved',
     'eeds,fee:q.total,extra:q.extra,retries:0,moved')
edit(2093, "toast(valet483.c===c?'Kerbside · '+stages483[valet483.stage]+' · '+Math.round(dist(c.stored?homeLot():c,outside()))+' m':",
     "valet483.c===c?show('kerbside490',{}):toast(")
# Subsequent changes to kerbside490.js
edit(2093, 'sc(plate62(c)),`<div class="box"',
     'sc(plate62(c)),`${live503()}<div class="box"')
edit(2093, "v=valet483;if(!v)return panel('Kerbside','No request in progress','<p>Order a valet from My vehicles.</p>'",
     r'''live503=()=>{const [head,sub]=status503(),who=valet483?.x.f||leaving483.find(w=>w.city===G)?.x.f;return `<section class="kerb503"><header><i>K</i>Kerbside</header><svg id="map503" data-stage="${valet483?.stage||(leaving483.length?'gone':'none')}" viewBox="0 0 320 200" role="img" aria-label="Live map">${map503()}</svg><div class="line503" id="line503"><b>${esc(head)}</b><small>${esc(sub)}</small></div>${who?`<div class="who503">${portrait({f:who})}<span>${esc(who.name)} · Kerbside valet · ${(4.6+((who.name.length*7)%4)/10).toFixed(1)} ★</span></div>`:''}</section>`};
 const v=valet483;if(!v)return panel('Kerbside',leaving483.length?'Delivered':'Vehicle delivery',live503()+(leaving483.length?'':'<p>Order a valet from a vehicle in My vehicles. A valet goes to the car, deals with what stops it moving, and drives it to a kerb near you.</p>')''')

# Slot 2095
before(2095, 'if(fee||!c.stored)return order483(c,fee);')

# Slot 2101
edit(2101, "'Retrieve here':'Deliver · $20',()=>{const home",
     "'Retrieve here':label483(c),()=>{const home")
edit(2101, "c.claim?'Recover · free':'Deliver · $20'",
     'label483(c,!!c.claim)')
edit(2101, "{fleetBody(c)}${bar('Condition',",
     "{fleetBody(c)}${health479(c)}${bar('Condition',")

# Slot 2103
edit(2103, '+stored.length,`${link385()}${ga',
     "+stored.length,`${tile('car','Kerbside',status503()[0]+' · vehicle delivery with live tracking',()=>show('kerbside490',{}))}${link385()}${ga")

# Slot 2105
after(2105, part('feel500.js'))
edit(2105, r''',locked=false){
 const lift=owne''',
     r''',locked=false){
 if(owner.type!=='taxi'&&!owner.street77&&!locked)return `<div class="seats454"><svg viewBox="0 0 34 40" aria-hidden="true"><rect x="3" y="1" width="28" height="38" rx="9" stroke="currentColor" opacity=".48" fill="none" stroke-width="1.5"/>${[0,1,2].map(i=>`<rect x="${i===2?7:18}" y="${i?25:13}" width="9" height="9" rx="2.4" fill="currentColor" opacity=".55"/>`).join('')}</svg><span><b>Any free seat</b><small>${owner.carId?'Walk to the door you want and get in':'Choose a door when the car pulls up'}</small></span></div>`;
 const lift=owne''')
edit(2105, r'''v){return type==='lift'?v===1?1:0:v===-1?-1:1}
''',
     r'''v){return type==='taxi'?v===-1?-1:1:v===0||v===1||v===-1?v:type==='lift'?0:1}
''')
edit(2105, r'''  if(full)mesh=divide436(g,mesh);
  if(cache.size<186)cache.set(key,mesh)
 }
 for(const [ps,k] of mesh){
  const world=[];for(const p of ps)world.push(pt(p[0]-dx,p[1],p[2]-dz));
''',
     r'''  if(full){const cut=cut474(g,mesh);if(cut)mesh=cut;else mesh.raw474=true}
  mesh.k507=[X,y,Z,w,h,d,tw,td,offX,offZ];
  if(cache.size<186||cache.has(key))cache.set(key,mesh)
 }else if(mesh.raw474){const cut=cut474(g,mesh);if(cut){cut.k507=mesh.k507;mesh=cut;cache.set(key,mesh)}}
 // The corners go straight into the vertex buffer, so their lists can be used again for the next panel.
 const reuse=glReady&&!plane122;
 for(let n=0;n<mesh.length;n++){
  const ps=mesh[n][0],k=mesh[n][1];let world;
  if(reuse){
   world=pool507[ps.length]||(pool507[ps.length]=Array.from({length:ps.length},()=>[0,0,0]));
   for(let i=0;i<ps.length;i++){const q=ps[i];out507=world[i];pt(q[0]-dx,q[1],q[2]-dz)}
   out507=null
  }else{world=[];for(const q of ps)world.push(pt(q[0]-dx,q[1],q[2]-dz))}
''')
edit(2105, r''' const key=[X,y,Z,w,h,d,tw,td,offX,offZ].join('|');let mesh=cache.get(key);
''',
     r''' const key=X*73.13+y*179.71+Z*283.19+w*419.33+h*547.93+d*661.79+tw*811.37+td*947.11+offX*1087.97+offZ*1223.39;let mesh=cache.get(key),same=mesh&&mesh.k507;
 if(same&&(same[0]!==X||same[1]!==y||same[2]!==Z||same[3]!==w||same[4]!==h||same[5]!==d||same[6]!==tw||same[7]!==td||same[8]!==offX||same[9]!==offZ))mesh=null;
''')
edit(2105, r''' return {c,g,simple,near,deck,scale,strain:field435(c),dx:0,dz:0,flip:false,on:false}
''',
     r''' return open474({c,g,simple,near,deck,scale,strain:field435(c),dx:0,dz:0,flip:false,on:false})
''')
edit(2105, r'''',null,side,true);return
''',
     r'''',null,side,true);
  if(enter&&exchange?.walk){const way=way499(c,side,dest);if(way){exchange.way499=way;p.path=null;toast('Walking round to the driver’s door')}}
  return
''')
edit(2105, r'''igh'?2.35:1.45:1}
}
function rideE''',
     r'''igh'?2.35:1.45:1)*(isOpenRide(c)?1:feel502(c).coast)}
}
function rideE''')
edit(2105, 'low?.7:1),coast:footPowered(c)?.',
     'low?.7:1),coast:(footPowered(c)?.')
edit(2105, "mode==='eco'?.77:mode==='sport'?1.21:1)*(1+u.trans*.077)*(d.coast>0?.39:1)/(1+weight),max:(tired?.43:mode==='eco'?.85:mode==='normal'&&low?.93:1",
     "isOpenRide(c)?(mode==='eco'?.77:1):torque502(c,v))*(1+u.trans*.077)*(d.coast>0?.39:1)/(1+weight),max:(tired?.43:isOpenRide(c)?(mode==='eco'?.85:mode==='normal'&&low?.93:1):feel502(c).max")
edit(2105, r''' const next=cl(1+Math.floor(v/(motorCycle(c)?6:6.55)),1,6);
''',
     r''' fw=ease477(c,fw,dt,v);fw=pedal500(c,d,fw,dt);
 const next=shift469(c,d,dt,pedals439.get(c)?.open??abs(fw));
''')
edit(2105, "t d=rig(c);return (d.mode==='eco'?.81:d.mode==='sport'?1.24:1)*(1-d.power*.077)",
     't d=rig(c);return thirst500(c)*(1-d.power*.077)')
edit(2105, " · lower consumption',normal:'Normal · balanced',sport:'Sport · faster response'},v=>actionNow(()=>data.mode=v))}${toggle('Speed limiter ·",
     "',normal:'Normal',...(sport478(c)?{sport:sport478(c)}:{})},v=>actionNow(()=>{data.mode=v;if(v==='sport')p.limiter=false})):modePanel504(c))}${toggle('Easy drive · left")
edit(2105, "es.'}</p>`:''}${select(low?'Ridi",
     "es.'}</p>`:''}${(low||isOpenRide(c)?select(low?'Ridi")
edit(2105, 'earText(c)} · ${data.mode}</span></div><d',
     'earText(c)} · ${low||isOpenRide(c)?data.mode:esc(label502(c,mode502(c)))}</span></div><d')
edit(2105, 'function ignition(c){driving={distance:',
     'function ignition(c){settle478(c);driving={distance:')
edit(2105, "ePrice(amt*(lv+1));return tile('tool'",
     "ePrice(amt*(lv+1)),up501=!isOpenRide(c)&&next501(c,k);if(up501){note=n+' · '+note;n=up501}return tile('tool'")
before(2105, part('doors491.js') + r'''
''' + '\n'.join(part('modes478.js').split('\n', 5)[0:5]) + r'''
''' + '\n'.join(part('modes502.js').split('\n', 5)[0:5]) + r'''
''' + part('modes504.js') + r'''

''' + part('easy477.js') + r'''
''' + part('fold474.js'))
# Subsequent changes to feel500.js
edit(2105, r''' thirst500(c){
 const m=c?.build''',
     r''' thirst500(c){
 if(c&&!isOpenRide(c))return thirst502(c);
 const m=c?.build''')
edit(2105, '(c)||limiterOn()&&!sporty478(c)){d.pedal500=Mat',
     '(c)||limiterOn()){d.pedal500=Mat')
edit(2105, r'''ortFeel500(c){
 const m=c?.build''',
     r'''ortFeel500(c){
 if(c&&!isOpenRide(c)){const f=feel502(c);return [f.T,f.follow,f.rack,f.yaw,f.slide]}
 const m=c?.build''')
# Subsequent changes to easy477.js
edit(2105, r'''||rig(c).mode==='sport'){assist477.delete(c);return fw}
 const m=assist477.get(c)||{pedal:0},target=ahead477(c),''',
     r'''){assist477.delete(c);return fw}
 const m=assist477.get(c)||{pedal:0};let target=ahead477(c);
 if(target>v+1.5&&!c.deck88&&!lessonFor(c))target=Math.max(far504(c,target),Math.min(v,target));
 const ''')
edit(2105, r'''rget
}
function ease477(c,fw,dt,''',
     r'''rget
}
function far504(c,target){
 const sn=sin(c.a),cs=cos(c.a);probe477.a=c.a;probe477.type=c.type;
 for(const s of [92,110,130,150,175]){probe477.x=c.x+sn*s;probe477.z=c.z-cs*s;const lim=localLimit(probe477)/3.6;if(lim<target-.2)return s<target*14?lim:target}
 return target
}
function ease477(c,fw,dt,''')
edit(2105, r'''R[c.type].acc),.24,.72)
}
function ahe''',
     r'''R[c.type].acc),.17,.6)
}
function ahe''')
edit(2105, r'''0;
 const base=.5+.1*tense+(trait('w''',
     r'''0;
 const base=.28+.08*tense+(trait('w''')
# Subsequent changes to modes504.js
edit(2105, r'''note502(c,id))}</p>`
}''',
     r'''easy?'Unhurried, lawful driving: a light foot, early gears and the posted limit held.':note502(c,id))}</p>`
}''')
edit(2105, r''')return '';
 let h=road.length>1?select('Drive mode · right '+keyHint('shift'),road.includes(id)?id:'normal',Object.fromEntries(road.map(k=>[k,label502(c,k)])),v=>actionNow(()=>setMode502(c,v)''',
     r'''&&!easy)return '';
 let h=road.length>1||easy?select('Drive mode · right '+keyHint('shift'),easy?'easy':road.includes(id)?id:'normal',{...(easy?{easy:'Easy drive'}:{}),...Object.fromEntries(road.map(k=>[k,label502(c,k)]))},v=>actionNow(()=>{if(v!=='easy')setMode502(c,v)}''')
edit(2105, r'''l504(c){
 const list=modes502(c)''',
     r'''l504(c){
 const easy=false,list=modes502(c)''')
edit(2105, '&c.build.mode!==mode502(c))c.build.m',
     '&c.build.mode!==set502(c))c.build.m')
edit(2105, "n id==='normal'?'':label502(c,id).",
     "n id==='normal'?(easy505(c)?'EASY DRIVE':''):label502(c,id).")
edit(2105, 'c===car()&&limiterOn()?pedal*Math.min(1,f.ease):',
     '')
edit(2105, r'''s(m)?m:'normal'};
const sharpest''',
     r'''s(m)?m:'normal'};
const easy505=c=>!!c&&c===car()&&limiterOn()&&!footPowered(c);
const mode502=set502;
const sharpest''')
edit(2105, r'''ormal')
}
const mode502=c=>{const m=''',
     r'''ormal')
}
const set502=c=>{const m=''')

# Slot 2179
edit(2179, r''' const k=choose386(d.squad386);
 return `<section class="register386"><strong>Trial program</strong>${picker386(k,v=>{if(!c.trial&&!c.offer&&!c.tour){d.squad386=v;saveTimer=38}})}<p>Applies to th''',
     r''' settle486();const k=own486(c.id,choose386(d.squad386));if(d.squad386!==k&&!c.trial&&!c.offer&&!c.tour)d.squad386=k;
 return `<section class="register386"><strong>Trial program</strong>${picker386(k,v=>{if(!c.trial&&!c.offer&&!c.tour){d.squad386=v;saveTimer=38}},c.id)}<p>Applies to th''')
edit(2179, "open to everyone.':k==='open'?'M",
     "open to everyone.':!mixed486(id)?'Tackle football fields a men’s and a women’s team. Flag football has a co-ed roster.':k==='open'?'M")
edit(2179, ",v=>o.squad386=v)}<p>${team?'Reg",
     ",v=>o.squad386=v,id)}<p>${team?'Reg")
edit(2179, ' const k=team?branch386(u.squad386):choose386(o.squad386),title=brackets38',
     ' settle486();const k=own486(id,team?branch386(u.squad386):choose386(o.squad386)),title=brackets38')
edit(2179, r'''on picker386(k,set){
 return `<div role="group" aria-label="Competition program">${entries386().map(v=>`<button ''',
     r'''on picker386(k,set,id=''){
 return `<div role="group" aria-label="Competition program">${entries486(id).map(v=>`<button ''')
edit(2179, 'ay,names,squad386:branch386(d.squad386',
     'ay,names,squad386:own486(id,branch386(d.squad386)')
edit(2179, " const faces=crew128.map(([name],i)=>m.school140&&studentList()[i]?.f&&studentList()[i]!==p?studentList()[i].f:profile({name,age:[23,26,22,25,29][i],gender:i===2||i===4?'man':'woman',hair",
     r''' const girls=allGirl486(),pool=studentList().filter(a=>a!==p&&a.f&&(!girls||a.f.gender==='woman'));
 const faces=crew128.map(([name],i)=>m.school140&&pool[i]?pool[i].f:profile({name:girls&&sisters486[i]?sisters486[i][0]:name,age:[23,26,22,25,29][i],gender:!girls&&(i===2||i===4)?'man':'woman',hair:girls&&sisters486[i]?sisters486[i][1]''')
edit(2179, 'lass="notice140"><h3>City squad<',
     'lass="notice140"><p>Squads compete in two divisions, All-Girl and Co-ed. You would cheer ${division486()}.</p><h3>City squad<')
edit(2179, r''' const squad386=school&&u?.team===id?branch386(u.squad386):'open';
''',
     r''' const squad386=own486(id,school&&u?.team===id?branch386(u.squad386):'open');
''')
edit(2179, "day,hour,squad386:['woman','man','open'][mod(day-1+index,3)],fixed75:day<G.l",
     "day,hour,squad386:mixed486(id)?['woman','man','open'][mod(day-1+index,3)]:['woman','man'][mod(day-1+index,2)],fixed75:day<G.l")
before(2179, part('divisions486.js'))

# Slot 2188
edit(2188, '}${driver}${ride}${seatRow454(j,',
     '}${driver}${ride}${vylo492(j)&&!inCar?`<div class="fareLine106"><b>Ride PIN</b><span>${pin492(j)} · your driver will ask for it</span></div>`:\'\'}${seatRow454(j,')
edit(2188, "ok for '+plate+'. Use the rear curbside door.'+(j.seat454===-1?' Slide behind me once you’re in.':''):incoming?'Meet me",
     "ok for '+plate+'. Any door, front or back.':incoming?'Meet me")
edit(2188, ' ${action(after)}>Cancel · refund ${money(j.fare)}</button><button ',
     " ${action(after)}>${cancelFee492(j)?'Cancel · '+money(cancelFee492(j))+' fee':'Cancel · full refund'}</button><button ")
before(2188, part('vylo492.js'))

# Slot 2269
edit(2269, 'e=smoothstep(farD*.28,farD*.99,length(d));',
     'e=smoothstep(farD*clamp(.28+(farD-250.)*.0012,.28,.6),farD*.99,length(d));')

# Slot 2300
edit(2300, r''',Z=trZ+x*trS+z*trC;
return[X,trY+y*trScale+(grade88?(X-grade88.x)*grade88.dx+(Z-grade88.z)*grade88.dz:0),Z]}''',
     r''',Z=trZ+x*trS+z*trC,Y=trY+y*trScale+(grade88?(X-grade88.x)*grade88.dx+(Z-grade88.z)*grade88.dz:0);
if(out507){const o=out507;out507=null;o[0]=X;o[1]=Y;o[2]=Z;return o}
return[X,Y,Z]}''')
edit(2300, '  const q=bend436(shell434,x,y,z);i',
     '  const q=bent474(shell434,x,y,z);i')
before(2300, r'''let out507=null;const pool507=[];
''')

# Slot 2336
edit(2336, r'''9<18.5?.77:0),158,355)
}
function horizon139(){return opt.autoRange139===false||watching||!playing||finder121()||liveMatch()||live128()?355:rangeLimit139}
''',
     r'''9<18.5?.77:0),158,520)
}
function horizon139(){return opt.autoRange139===false||watching||!playing||finder121()||liveMatch()||live128()?(opt.autoRange139===false&&playing&&!watching?520:355):rangeLimit139}
''')

# Slot 2423
edit(2423, r'''   if(g.length-q.at<.075||q.wait>4.8||q.age>25){
''',
     r'''   if(far&&remaining>60&&q.wait>12){v.edge473=q.age+3;q.wait=0}
   if(g.length-q.at<.075||q.wait>4.8&&(!far||remaining<=60)||q.age>25+(far?g.length/6:0)){
''')
edit(2423, '14);q.at+=Math.min',
     'far?19.5:14);q.at+=Math.min')
edit(2423, r'''space=Math.min(space,Math.max(0,hit.gap))}
   const top=Math.min(returning?10''',
     r'''{if(g.far473&&hit.what==='Traffic'&&!g.pass162&&q.pace>1.25)pass162(v.c,g,hit.other,12,q.pace);space=Math.min(space,Math.max(0,hit.gap))}}
   if(g.pass162&&q.at>g.pass162.end)g.pass162=null;
   const far=!!g.far473,remaining=g.length-q.at,top=Math.min(edging?4.5:returning?far?13:10:far?G.weather==='Rain'?16:19.5''')
edit(2423, r'''=g.length-q.at;
   if(!p.lot&&dist(v.c''',
     r'''=g.length-q.at;
   const edging=v.edge473>q.age;
   if(!edging&&!p.lot&&dist(v.c''')
edit(2423, r''' const back=assembleGuide(c,{n:null,end:{path:[here,...guideCurve(here,away,5.4)],here:away}});
''',
     r''' const back=path.far473&&route201(c,end,house)||assembleGuide(c,{n:null,end:{path:[here,...guideCurve(here,away,5.4)],here:away}});
 if(back&&path.far473)back.far473=true;
''')
edit(2423, ' const path=approach201(c,end)',
     r''' const house=!watching&&L[firePost288]&&curb201(c,L[firePost288].entry||L[firePost288],end.here);
 const path=from473(c,house,end)||approach201(c,end)''')
edit(2423, r'''ervice){d.gearNum=electric(c)?1:cl(1+Math.floor(abs(c.s)/6.55),1,6);
''',
     r'''ervice){d.gearNum=shift469(c,d,dt,.3);
''')
edit(2423, r'''45,reported:false};if(!lightRide(c))c.hazards=true}
''',
     r'''45,reported:false}}
''')
edit(2423, ' let cap=localLimit(c)/3.6;if(zone326',
     ' let cap=limit472(c)/3.6;if(zone326')
edit(2423, r'''ludes(k)?48:56}
function traffic''',
     r'''ludes(k)?48:56}
const limits472=new WeakMap();
function limit472(c){
 const m=limits472.get(c);
 if(m&&worldTime>=m.t&&worldTime-m.t<.2&&abs(c.x-m.x)+abs(c.z-m.z)<2&&m.deck===c.deck88)return m.v;
 const v=localLimit(c);limits472.set(c,{t:worldTime,x:c.x,z:c.z,deck:c.deck88,v});return v
}
function traffic''')
edit(2423, r'''!watching&&v.wait>14&&a!==p){v.q.chart319.divert=true;step201(v);continue}
''',
     r'''!watching&&v.wait>4&&hit.what==='Traffic'&&!g.pass162&&g.length-q.at>30)pass162(c,g,hit.other,12,Math.max(q.speed,2.2));
       if(!watching&&v.wait>14&&a!==p){
        if(q.speed<.15&&walkIn431(v)){step201(v);continue}
        v.edge488=q.age+3;v.wait=0
       }
''')
edit(2423, '     const hit=laneClearance(c,g,',
     r'''     const edging=v.edge488>q.age&&v.edge488-q.age<=3;if(edging)speed=Math.min(speed,4.5);
     const hit=edging?null:laneClearance(c,g,''')
edit(2423, "speed=q.phase===0?12.3:G.weather==='",
     "speed=q.phase===0?g.far473?G.weather==='Rain'?17:21:12.3:G.weather==='")
edit(2423, ' const inbound=approach201(c,stop',
     ' const inbound=from473(c,dock,stop)||approach201(c,stop')
edit(2423, r'''uide(c,route)
}
function approac''',
     r'''uide(c,route)
}
function from473(c,base,end){
 if(watching||!base||!end||dist(base.here,end.here)<70)return null;
 const g=route201(c,base,end);if(g)g.far473=true;return g
}
function approac''')

# Slot 2425
edit(2425, "=='riding')return;let amount=j.fare;closeTrip();saveTimer=38;if(amount)refund105(j,amount);toast(amount?'Pickup can",
     "=='riding')return;const fee492=cancelFee492(j);let amount=j.fare-fee492;closeTrip();saveTimer=38;if(amount)refund105(j,amount);toast(fee492?'Pickup canceled · '+money(fee492)+' cancellation fee'+(amount?' · refunded '+money(amount):''):amount?'Pickup can")
edit(2425, "ting')return[['f','Get in '+CAR[c.ty",
     "ting')return[['f',byDoor491(j)?'Get in · '+nearDoor491(c).name:'Get in '+CAR[c.ty")
edit(2425, "ing')return [['f','Get in '+CAR[c.ty",
     "ing')return [['f',byDoor491(j)?'Get in · '+nearDoor491(c).name:'Get in '+CAR[c.ty")

# Slot 2554
edit(2554, r'''lse,pose=null){
 const self349=a''',
     r'''lse,pose=null){
 if(carry498&&act!=='preview'&&!f.onScreen56&&p&&(p.f===f||faceActors.get(f)===p))bag498(x,z,a,y);
 const self349=a''')

# Slot 2649
edit(2649, 'n person197(a){if(drawResidentStep(a',
     'n person197(a){if(climber489(a))return;if(drawResidentStep(a')

# Slot 2719
edit(2719, r'''09*shower,179,355),horizon139()):128;
''',
     r'''09*shower,179,355)+165*cl(1-mist*2.5,0,1)*cl(1-shower*2.5,0,1)*(1-.1*cloud),horizon139()):128;
''')

# Slot 2764
edit(2764, r'''on drawWorld(){
 if(!glReady||st''',
     r'''on drawWorld(){
 cutting474.spent=0;
 if(!glReady||st''')

# Slot 2842
edit(2842, r''' }
 if(e.walk){
  if(e.approach2''',
     r''' }
 if(e.walk){
  if(e.way499?.length){
   const v=e.way499[0];runAnim=.7;e.delay+=dt;
   if(dist(p,v)>.25&&e.delay<3&&walkToward(p,v,dt,3.78,.2))return;
   e.way499.shift();e.delay=0;p.path=null;return
  }
  if(e.approach2''')
edit(2842, r'''ar&&curbSpot454(c,1);
 if(curb)side=1;
''',
     r'''ar&&curbSpot454(c,door491?door491.side:1);
 if(curb)side=door491?door491.side:1;
''')
edit(2842, r'''ch175?1:-1)||1;
 const rear=!whe''',
     r'''ch175?1:-1)||1;
 const door491=!wheel284&&kind==='board'&&byDoor491(G.rideJob)?nearDoor491(c):null;
 if(door491){G.rideJob.seat454=door491.seat;side=door491.side;saveTimer=38}
 if(kind==='board'&&!wheel284&&vylo492(G.rideJob))toast(String(G.rideJob.driver).split(' ')[0]+': “PIN?” · You: “'+pin492(G.rideJob)+'.”');
 const rear=!whe''')
edit(2842, r''' if(abs(c.s)>2.4){toast('Stop the vehicle before getting out.');return}
''',
     r''' if(abs(c.s)>2.4){
  if(voluntary===true&&atWheel()&&abs(c.s)<17){intent499={kind:'exit',c,until:worldTime+7,city:G};toast('Stopping to get out');return}
  toast('Stop the vehicle before getting out.');return
 }
''')
edit(2842, '(!c.own||!!c.pilot)&&!!(c.ai||c.stan',
     '(!c.own||!!c.pilot||!!c.valet483)&&!!(c.ai||c.stan')
before(2842, part('follow499.js'))

# Slot 2863
edit(2863, 'yawMax,0,.96)*.125,-.39,.39);c.slip=',
     'yawMax,0,.96)*.125*feel[4],-.39,.39);c.slip=')
edit(2863, 'Ride(c)?9.8:12.4)*Math.max(.46,grip)',
     'Ride(c)?9.8:12.4)*feel[3]*Math.max(.46,grip)')
edit(2863, r'''1+(old*.066)**2);c.steer=mix(c.steer||0,lr*lock*chassis.rack,1-Math.exp(-dt*chassis.follow));
''',
     r'''1+(old*.066)**2);const feel=sportFeel500(c);c.steer=mix(c.steer||0,lr*lock*chassis.rack*feel[2],1-Math.exp(-dt*chassis.follow*feel[1]));
''')
edit(2863, r''' if(wood127(c)){force*=.81;limit=Math.min(limit,11.51)}
 const sand=seaward(c)>sandLine&&!onPier(c);if(sand){c.s*=Math.exp(-dt*(.47+(seaDistance(c)>0?.42:0)));force*=.66;limit*=.6}if(c.hp<=0||c.fue''',
     r''' const ground502=isOpenRide(c)?null:feel502(c);if(wood127(c)){force*=mix(.81,1,ground502?.trail||0);limit=Math.min(limit,11.51+3.5*(ground502?.trail||0))}
 if(ground502?.crawl)limit=Math.min(limit,ground502.crawl);
 const sand=seaward(c)>sandLine&&!onPier(c);if(sand){const g=ground502?.sand||0;c.s*=Math.exp(-dt*(mix(.47,.2,g)+(seaDistance(c)>0?.42:0)));force*=mix(.66,.9,g);limit*=mix(.6,.85,g)}if(c.hp<=0||c.fue''')

# Slot 2899
edit(2899, '  const c=makeCar(id,[5,41,43,46,2,4,1,6][id%8],pt.x,pt.z,pt.a,pa',
     '  const c=makeCar(id,pick506((id*.6180339887)%1),pt.x,pt.z,pt.a,pa')

# Slot 2959
edit(2959, '=dt;hudTimer-=dt;if(parkAssist&&',
     '=dt;hudTimer-=dt;used482();housemates489(dt);wait492();carryTick498();follow499(dt);if(parkAssist&&')

# Slot 2964
edit(2964, r'''Math.hypot(fw,lr);
''',
     r'''Math.hypot(fw,lr);pad484.fw=fw;pad484.lr=lr;
''')

# Slot 2966
edit(2966, 'let acting=queueTi',
     'stairsTick484();let acting=queueTi')

# Slot 2972
edit(2972, 'alkTarget?.hike127)sprint=false;if(n',
     'alkTarget?.hike127||carry498)sprint=false;if(n')

# Slot 2985
edit(2985, '.size)tick356(dt);roadsideTick(dt);p',
     '.size)tick356(dt);valetTick483(dt);roadsideTick(dt);p')

# Slot 2992
edit(2992, 'function prompts(){',
     r'''function prompts(){const list=prompts498();return list||prompts0498()}
function prompts0498(){''')

# Slot 3011
edit(3011, r'''||g.name
  }
 }
 if(!worst&&!dec''',
     r'''||g.name
  }
 }
 if(!worst&&mini)caption='Steady';
 if(!worst&&!dec''')
edit(3011, "compact?'M4 6 8 2l4 4M4 10l4 4 4-4':'M4 2l4 4 4-4M4",
     "mini?'M4 6l4 4 4-4':compact?'M4 10l4-4 4 4':'M4 2l4 4 4-4M4")
edit(3011, r''' if(deck.compact!==compact){
  deck.compact=compact;wrap.classList.toggle('small443',compact);
  fold.setAttribute('aria-pressed',String(compact));fold.title=compact?'Show needs with labels':'Compact needs HUD''',
     r''' const mini=!!opt.mini463;
 if(deck.compact!==compact||deck.mini463!==mini){
  deck.compact=compact;deck.mini463=mini;wrap.classList.toggle('small443',compact&&!mini);wrap.classList.toggle('mini463',mini);fold.setAttribute('aria-expanded',String(!mini));
  fold.setAttribute('aria-pressed',String(compact));fold.title=mini?'Open the needs readout':compact?'Minimize needs':'Show needs as icons''')
edit(3011, ' clear446();opt.compact443=!opt.compact443;putSettings();read',
     ' clear446();if(opt.mini463)opt.mini463=opt.compact443=false;else if(!opt.compact443)opt.compact443=true;else{opt.mini463=true;opt.compact443=false}putSettings();read')

# Slot 3020
edit(3020, '`<div class="limiter-row ${limiterOn()?\'\':\'off\'}"><kbd>${keyHint(\'shift\')}</kbd><i></i>LIMITER ${limiterOn()?\'ON\':\'OFF\'}</div>`:\'\'}`);}',
     '(modeName478(c)?`<div class="limiter-row off${easy505(c)?\' easy508\':\'\'}"><i></i><span class="mode504${mode502(c)===\'normal\'&&!isOpenRide(c)?\' easy505\':sporty478(c)?\' hot\':\'\'}">${esc(modeName478(c))}</span></div>`:\'\'):\'\'}`);}')

# Slot 3030
edit(3030, "p the speedometer to toggle the limiter':'Drive <kbd>W A S D</kbd> · <kbd>Shift</kbd> Limiter · <kbd>Space</kbd",
     "p the speedometer for Easy drive':'Drive <kbd>W A S D</kbd> · left <kbd>Shift</kbd> Easy drive · right <kbd>Shift</kbd> Sport · <kbd>Space</kbd")

# Slot 3040
edit(3040, ")enterCar(c);else toast('Stand besid",
     ")enterCar(c);else if(!reach499())toast('Stand besid")
