"""Chases hold while you are in sight; a corner still shakes them; call-off only out of sight; units leave rolling; notices stand; tire marks by place, car and weather; hybrid steps; mood box size."""
from cityChecks349 import open_city,browser,pl,errors
import policeChecks627 as P,sys
LINE=r"""((seed,kind,level,speed,secs,turnEvery)=>{boot627(seed);const row=[4,3,5,2].find(j=>[...Array(9)].every((_,i)=>{const l=roadLeg(i-1,j,1);return l&&!roadRun94(l)}))??4;let i=-1,j=row,d=1,at=40;const c=G.cars.find(c=>c.own);let l=roadLeg(i,j,d);
 Object.assign(c,lanePoint(l,at,3.25),{s:speed,ai:false,removed:false,stored:false,hp:100,fuel:100});sitIn(c);Object.assign(p,coords(c));for(const v of G.cars)if(v.ai&&!v.patrol)v.removed=true;
 const u=makeCar(nextCarId(),8,0,0,l.a,'#253b5d');Object.assign(u,lanePoint(l,at-22,3.25),{patrol:true,ai:true,d:l.d,ix:l.I,iz:l.J,cruise:11,s:speed});G.cars.push(u);
 changeHeat(level,kind,{self:true});let n=0,seen=0,view=0,endView=false,end='still on',legs=0,maxGap=0,stopIn=0;let q=null;
 for(let k=0;k<secs*20;k++){if(inFacility()){end='caught';break}if(!G.heat){end='ENDED';break}
  at+=speed*.05;if(at>SPAN-(turnEvery&&legs%turnEvery===turnEvery-1?2:0)){at-=SPAN;legs++;i=l.I;j=l.J;if(turnEvery&&legs%turnEvery===0)d=d===1?2:1;let nl=roadLeg(i,j,d);if(!nl){d=(d+2)%4;nl=roadLeg(i,j,d)}l=nl}
  const s=lanePoint(l,at,3.25);Object.assign(c,{x:s.x,z:s.z,a:l.a,s:speed,hp:100,fuel:100});Object.assign(p,coords(c),{a:l.a,hp:100});const pol=police.slice();simulate(.05);G.accident=null;if(ui.length)closeAll();
  n++;seen+=!!G.local.trail?.link521;const g=pol.filter(v=>!v.removed&&dist(v,p)<130&&clearLine(v,p,.2)&&cos(ad(v.a,angle(v,p)))>.4);endView=g.length>0;view+=endView;if(pol.length)maxGap=Math.max(maxGap,Math.min(...pol.map(v=>dist(v,p))));if(!G.heat&&pol.some(v=>abs(v.s)<.1&&!v.ai))stopIn=pol.filter(v=>v.stand&&abs(v.s)<.1).length}
 return [Math.round(n*.05),end,+(view/n).toFixed(2),+(seen/n).toFixed(2),endView,Math.round(maxGap),stopIn]})"""
def chases():
 pg,q=open_city();pg.set_default_timeout(290000);q(P.BOOT)
 # [seconds, end, share in view, share seen, in view at the end, widest gap, stopped dead]
 for a in ((3,'Fleeing a traffic stop',3,18,60,0),(3,'Fleeing a traffic stop',3,27,60,0),(3,'Vehicle theft',2,22,60,0),(8,'Vehicle theft',2,16,60,2),(8,'Assault',4,20,60,2)):
  r=q(LINE+'('+','.join(repr(v) for v in a)+')');print('  ',a,r);assert not (r[1]=='ENDED' and r[4]) and r[6]==0 and (r[0]>=59 or a[3]==27 and r[0]>=30),r
 r=q(r"""(()=>{const o={},base=(kind,level)=>{boot627(5);for(const v of G.cars)if(v.ai)v.removed=true;const l=leg627([4,3],[3,4]),c=G.cars.find(c=>c.own);Object.assign(c,lanePoint(l,30,3.25),{s:20,removed:false,stored:false,hp:100,fuel:100});sitIn(c);G.heat=level;G.search=40;G.local.bolos=[{id:900,kind,level,person:p.id,outfit:null,carId:c.id,vehicle:'x',color:c.col,until:now()+50,at:now(),x:c.x,z:c.z,area:'x'}];G.local.trail={...coords(c),lot:'',person:p.id,outfit:null,carId:c.id,color:c.col,id:900,lost:0,when:now(),link521:true};police=[];return {c,l}};
  // In plain sight the clock never runs out, near or far.
  {const {c,l}=base('Vehicle theft',2),u=makeCar(nextCarId(),8,0,0,l.a,'#253b5d');Object.assign(u,lanePoint(l,30,3.25));prepareUnit(u);police=[u];sight521.set(u,G.local.trail);Object.assign(c,lanePoint(l,115,3.25));updateSearch(.05);o.far=[Math.round(dist(u,c)),freshContact()];G.search=30;const s=30;let mn=s;for(let i=0;i<400;i++){Object.assign(u,lanePoint(l,30,3.25),{s:0,duty:'hold'});G.officers=[];updateSearch(.05);policy628(.05);if(freshContact()||policeNear<40)G.search=Math.min(22+G.heat*7,G.search+.0065);else G.search-=.05;mn=Math.min(mn,G.search)}o.clock=mn>=s;
   // Behind a building, or out of range, they do not see you.
   const b=blocks.concat(places).find(b=>dist(b,c)<90&&b.w)||null;Object.assign(c,lanePoint(roadLeg(l.I,l.J,(l.d+1)%4)||l,60,3.25));for(const v of [u])sight521.delete(v);updateSearch(.05);o.corner=!freshContact()}
  const off=(kind,speed,seen,secs)=>{const {c}=base(kind,3);let t=0;while(t<secs&&G.heat){c.s=speed;G.local.trail.link521=t<seen;policeNear=999;if(policy628(.05))break;t+=.05}return [+t.toFixed(0),!!G.heat,G.local.bolos.length,G.follow628?.length||0,G.local.bolos[0]?.hold628-now()<.2]};
  o.inSight=off('Fleeing a traffic stop',40,200,150);o.lostFast=off('Fleeing a traffic stop',40,50,150);o.calm=off('Fleeing a traffic stop',19,20,150);o.theft=off('Vehicle theft',40,50,150);o.violent=off('Assault with a firearm',40,20,150);
  G.follow628=[];const t=off('Vehicle theft',40,50,150);morning628(G.day);o.notice=G.local.bolos.some(b=>b.id===900);
  // A patrol in its lane drives on when released.
  {const {c,l}=base('Vehicle theft',2);c.s=0;p.ride=0;Object.assign(p,freeFoot(L.diner.entry));c.removed=true;const u=makeCar(nextCarId(),8,0,0,l.a,'#253b5d');Object.assign(u,lanePoint(l,50,3.25),{patrol:true,ai:true,d:l.d,ix:l.I,iz:l.J,s:12});G.cars.push(u);joinPursuit(u);u.s=12;clearHeat();G.local.bolos=[];let low=9;for(let i=0;i<60;i++){simulate(.05);if(ui.length)closeAll();if(i<30)low=Math.min(low,u.s)}o.leave=[+low.toFixed(1),onBeat(u),G.cars.filter(v=>v===u).length]}
  return o})()""")
 for k,v in r.items():print('  ',k,v)
 assert r['far'][0]>70 and r['far'][1] and r['clock'] and r['corner'] and r['inSight'][1] and not r['lostFast'][1] and 55<r['lostFast'][0]<70 and r['calm'][1] and not r['theft'][1] and r['theft'][2]==1 and r['violent'][1] and r['lostFast'][4] and r['notice'] and r['leave'][0]>3 and r['leave'][1] and r['leave'][2]==1,r
 pg.close()
SKID=r"""window.go648=(ty,from,plan,o={})=>{p.ride=0;resetKeys();G.flags.traffic=G.flags.streetLife=G.flags.motives=G.flags.weather=false;for(const c of G.cars)if(c.ai)c.removed=true;const c=G.cars.find(c=>c.own);G.weather=o.rain?'Rain':'Clear';G.h=12;if(G.air182)G.air182.street=o.wet||0;delete c.deck88;Object.assign(c,from,{type:ty,s:o.s||0,slip:0,steer:0,hp:100,fuel:100,removed:false,stored:false,tune:o.tune||0,mods:{engine:o.engine||0,tires:0,armor:0,audio:0,spoiler:false},driver:null,service:100,cell508:.64});c.build=readBuild({mode:o.mode||'normal'});delete c.rubber295;sitIn(c);closeAll();if(from.deck88)c.deck88=from.deck88;Object.assign(p,coords(c));p.limiter=o.easy!==false;camMode=0;rate=1;rubber539.length=vapor539.length=0;let v=0,dark=0,say=[];for(const [k,t] of plan){for(const z of ['w','s','a','d',' '])key[z]=k.includes(z);for(let i=0;i<t*(o.hz||20);i++){simulate(1/(o.hz||20));G.weather=o.rain?'Rain':'Clear';if(ui.length)closeAll();v=Math.max(v,vapor539.length);const g=gearText(c);if(say.at(-1)!==g)say.push(g)}}resetKeys();for(const m of rubber539)dark=Math.max(dark,m.dark);return [rubber539.length,+dark.toFixed(2),v,say.join('>'),+c.s.toFixed(1),+(rubber539[0]?.from.y??0).toFixed(2)]};window.street648=()=>{const l=[...Array(9)].flatMap((_,i)=>[...Array(9)].map((_,j)=>roadLeg(i,j,1))).filter(l=>l&&!frontage88.has(l.key)&&!roadRun94(l))[3];return lanePoint(l,14,3.25)};0"""
def tires():
 pg,q=open_city();pg.set_default_timeout(200000);q("closeAll();if(p.lot)exitLot();0");q(SKID)
 r=q(r"""(()=>{const S=street648(),o={};o.slide=go648(30,S,[['d ',1.3]],{s:22});o.hand=go648(0,S,[[' ',1.5]],{s:20});o.stopNew=go648(0,S,[['s',2]],{s:22});o.stopOld=go648(39,S,[['s',2]],{s:22});o.gentle=go648(0,S,[['w',2],['',2]],{s:10});o.launchV8=go648(35,S,[['w',2.2]],{easy:false});o.launchFront=go648(44,S,[['w',2.2]],{easy:false});o.launchEasy=go648(35,S,[['w',2.2]]);o.launchSedan=go648(37,S,[['w',2.2]],{easy:false});
  o.rain=go648(30,S,[['d ',1.3]],{s:22,rain:true});o.soaked=go648(30,S,[['d ',1.3]],{s:22,wet:.9});o.hz60=go648(30,S,[['d ',1.3]],{s:22,hz:60});o.hz144=go648(30,S,[['d ',1.3]],{s:22,hz:144});
  const e=expressPoint88(belt88[3],240);o.express=go648(30,{x:e.x,z:e.z,a:e.a,deck88:e.deck88},[[' ',1.2]],{s:22});const j=spine553[70];o.juniper=go648(30,off576?{x:j.x,z:j.z,a:j.a}:j,[[' ',1.1]],{s:18});const f=spine617[Math.floor(spine617.length/2)];o.farm=go648(30,{x:f.x,z:f.z,a:f.a},[[' ',1.1]],{s:18});
  const L0=publicLots.slice().sort((a,b)=>b.parking.half-a.parking.half)[0];o.lot=go648(30,{x:L0.x-L0.parking.half+5,z:L0.z,a:PI/2},[[' ',1]],{s:9});return o})()""".replace("off576?{x:j.x,z:j.z,a:j.a}:j","{x:j.x,z:j.z,a:j.a}"))
 for k,v in r.items():print('  ',k,v)
 for k in ('slide','hand','stopOld','launchV8','launchFront','hz60','hz144','express','juniper','farm','lot'):assert r[k][0]>6 and r[k][1]>.25,(k,r[k])
 assert r['stopNew'][0]>4 and r['stopNew'][1]<r['stopOld'][1] and r['gentle'][0]==0 and r['launchSedan'][0]==0 and r['launchEasy'][0]==0 and r['rain'][0]==0 and r['soaked'][0]==0 and r['slide'][2]>5 and r['express'][5]>5,r
 r=q(r"""(()=>{const S=street648(),o={};G.modern.miles=true;for(const [n,m] of [['stock',{}],['turbo kit',{tune:3,engine:3}],['sport',{tune:3,mode:'sport'}]])o[n]=go648(42,S,[['w',9]],m)[3];o.pedal=go648(42,S,[['w',9]],{easy:false})[3];o.calm=go648(42,S,[['',2]],{s:14})[3];o.aura=go648(32,S,[['w',6]])[3];o.camara=go648(0,S,[['w',9]])[3];o.electric=go648(27,S,[['w',4]])[3];
  // Every geared car, stock and fully tuned, works up through its gears; revs drop at each step of the XSE.
  const c=G.cars.find(c=>c.own),sweep=(ty,m)=>{Object.assign(c,{type:ty,s:0,tune:m,mods:{engine:m,tires:0,armor:0,audio:0,spoiler:false}});c.build=readBuild({trans:m});p.ride=c.id;ignition(c);const d=driving,top=ceiling563(c,power563(c)),g=[],rp=[];let v=0;for(let i=0;i<700;i++){worldTime+=.05;c.s=v;d.cap532=top;const k=powerDemand561(c,d,1,v);listenPedal439(c,k,d);const n=shift469(c,d,.05,k,false);engage508(c,d,n,k,.05);v=Math.min(top,v+CAR[ty].acc*.3*power563(c)*(1-(v/top)**2)*.05);const t=d.pulley561?.on648||d.gearNum;if(g.at(-1)!==t)g.push(t);rp.push(revs469(c,d,k)*60)}p.ride=0;let drops=0,hi=rp[20];for(const x of rp.slice(20)){hi=Math.max(hi,x);if(x<hi*.82){drops++;hi=x}}return [g,drops,Math.max(...rp)/plant469(c).red/60]};
  o.stuck=[];for(let ty=0;ty<CAR.length;ty++){const t={type:ty,build:{}};if(isOpenRide(t)&&!motorCycle(t)||electric(t)||top508(t)<2)continue;for(const m of [0,3])if(sweep(ty,m)[0].length<Math.min(4,top508(t)))o.stuck.push([CAR[ty].n,m])}o.xse=[0,3].map(m=>sweep(42,m));return o})()""")
 for k,v in r.items():print('  ',k,v)
 assert all('D3' in r[k] and 'D4' in r[k] for k in ('stock','turbo kit','sport','pedal')) and 'D2' not in r['calm'] and r['aura'] in ('D','P>D') and 'D3' in r['camara'] and 'D2' not in r['electric'] and not r['stuck'] and all(x[0][-1]>=5 and x[1]>=3 and x[2]<=.96 for x in r['xse']),r
 if '--shots' in sys.argv:
  from PIL import Image
  im=Image.new('RGB',(1500,980))
  for k,js in enumerate(("go648(30,street648(),[['d ',1.3]],{s:22})","go648(39,street648(),[['s',2]],{s:22})","go648(35,street648(),[['w',2.2]],{easy:false})","(()=>{const f=spine617[Math.floor(spine617.length/2)];go648(30,{x:f.x,z:f.z,a:f.a},[[' ',1.1]],{s:18})})()")):
   q(js+";$('banner').style.display=$('toast').style.display='none';rate=0;camYaw=car().a;camPitch=.42;camZoom=1.5;camHold=99;frame54(0);frame54(0);0");pg.wait_for_timeout(200);pg.screenshot(path='/tmp/k.png');im.paste(Image.open('/tmp/k.png').convert('RGB').resize((750,490)),((k%2)*750,(k//2)*490))
  im.save('/tmp/out/marks.png')
 pg.close()
def mood():
 pg,q=open_city()
 for w,h in ((1440,900),(1180,770)):
  pg.set_viewport_size({'width':w,'height':h});pg.wait_for_timeout(120);r=q("(()=>{closeAll();if(p.lot)exitLot();const k=mood;mood=()=>({...k(),e:'content',t:'I should find something to eat soon, and sit down.',second:null});hudTimer=0;updateHUD();mood=k;const r=$('mood').getBoundingClientRect();return [Math.round(r.width),Math.round(r.height)]})()");print('Mood box',w,r);assert r==[232,69],r
 pg.close()
if __name__=='__main__':
 try:
  if '--tires' not in sys.argv:chases()
  tires();mood();assert not errors,errors;print('PASS · chases, sight, call-off, leaving, marks, hybrid, mood')
 finally:browser.close();pl.stop()
