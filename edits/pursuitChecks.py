"""Stages 337-342: version label, leaving a traffic stop, tackles, buses and light rides, alcohol and sobriety checks.
Run after assembly and `npm run build`:   python3 -u edits/pursuitChecks.py [title|stop|tackle|bus|dui|service]
"""
import sys, json
from check import *
only=set(sys.argv[1:])
want=lambda n:not only or n in only
page=openGame((1280,720),debug=True);q=lambda js:sim(page,js)
results={}
def test(n,js,expect=None):
 a=q('(()=>{try{'+js+'}catch(e){return "ERR "+e.stack}})()');print(n,json.dumps(a),flush=True);results[n]=a
 if type(a)==str and a.startswith('ERR'):errors.append(n+': '+a)
 if expect is not None and not expect(a):errors.append(n+': unexpected '+json.dumps(a))
 return a
BOOT='''window.boot=()=>{const sample=rng(421);Math.random=()=>sample(0,1);startWorld(newState(profile({gender:'woman',shades:false}),'free',{...opt.flags,traffic:false,streetLife:false,approaches:false,motives:false,rent:false,accidents:false},false,421));rate=0;G.h=13;G.weather='Clear';delete G.front72;G.cars=G.cars.slice(0,1);walkers=[];let c=G.cars[0];Object.assign(c,{x:road(-1),z:road(-1)+5,a:0,s:0,hp:100,fuel:100});Object.assign(p,coords(c));p.x-=6;camYaw=0;roll339=null;down339=null;return c};
window.steps=(n,stop=()=>false)=>{for(let i=0;i<n&&!stop();i++)simulate(.05)};
window.unitAt=(x,z,a=0)=>{let b=makeCar(nextCarId(),8,x,z,a,'#283d62');Object.assign(b,{stand:true,patrol:true});G.cars.push(b);driverOf(b);return b};
// a stop that has reached the window: car stopped, officer asking for documents
window.stopped=()=>{let c=boot();sitIn(c);let u=unitAt(c.x,c.z+13,0);c.s=22;speedNotice(c,u,'Excess speed');rate=0;let s=playerStop();if(!s)return null;c.s=0;steps(700,()=>s.phase==='papers');return s};
window.press=k=>{const a=prompts().find(a=>a[0]===k);if(a)a[2]();else handleKey(k);rate=0;return !!a};0'''
def title():
 for size in ((1280,720),(390,780),(780,360)):
  pg=openGame(size)
  r=pg.evaluate("""()=>{const b=id=>{const r=document.getElementById(id).getBoundingClientRect();return[Math.round(r.left),Math.round(r.top),Math.round(r.right),Math.round(r.bottom)]};const v=b('version337'),t=b('tools');
   return {text:document.getElementById('version337').textContent,box:v,tools:t,overlap:!(v[2]<=t[0]||v[0]>=t[2]||v[3]<=t[1]||v[1]>=t[3]),w:innerWidth,h:innerHeight}}""")
  print('title',size,json.dumps(r),flush=True)
  v=json.load(open('edits/version337.json'));ok=r['text']==f"Version {v['stage']} {v['fixed']} {v['number']} {v['build']}" and not r['overlap'] and r['w']-r['box'][2]<=14 and r['h']-r['box'][3]<=8 and r['box'][0]>r['w']*.45
  if not ok:errors.append('title '+str(size)+' '+json.dumps(r))
  if size[0]==1280:snap(pg,'title337',300,True)
  pg.click('text=New Game');pg.wait_for_timeout(500)
  hidden=pg.evaluate("()=>{const e=document.getElementById('version337');return !e.offsetParent||getComputedStyle(document.getElementById('cover')).display==='none'||e.getBoundingClientRect().width===0||document.getElementById('cover').classList.contains('hidden')}")
  pg.close()
def stop():
 q(BOOT)
 test('stop reaches the window',"let s=stopped();return s&&[s.phase,!!s.o,s.event.kind,G.heat,prompts().map(a=>a[1])]",lambda a:a and a[0]=='papers' and a[1] and a[3]==0 and a[4]==['Hand over documents','Ask why','Decline questions','Step out'])
 test('car is held while stopped',"let c=car();c.s=9;steps(3);return [Math.round(c.s),!!playerStop()]",lambda a:a==[0,True])
 test('the old drive-off key is only the horn',"press('x');return [!!playerStop(),G.heat]",lambda a:a==[True,0])
 test('drive off starts a pursuit',"let s=playerStop(),u=s.unit,o=s.o;simulate(.05);key.w=true;for(let i=0;i<80&&playerStop();i++)simulate(.05);key.w=false;let e=G.local.log.at(-1);return [!!playerStop(),G.heat,e.kind,e.reported,police.includes(u),!G.cars.includes(u),G.officers.includes(o),u.duty,G.warrant.identified,G.warrant.kinds]",
  lambda a:a[:8]==[False,3,'Fleeing a traffic stop',True,True,True,True,'deployed'] and a[8] is True)
 test('the first offence is still cited',"const f=G.fines.at(-1);return [G.fines.length,f?.ticket?.kind,f?.name]",lambda a:a[0]==1 and a[1]=='moving' and a[2]=='Excess speed')
 test('car is free again at full throttle',"let c=car(),z=c.z,top=0;p.limiter=false;for(let i=0;i<40;i++){key.w=true;simulate(.05);top=Math.max(top,c.s)}key.w=false;return [top>5,Math.abs(c.z-z)>3,G.heat]",lambda a:a==[True,True,3])
 test('officer returns to the patrol car, which gives chase',"let u=police[0],c=car(),n=0;while(n++<300&&!(u.duty==='respond'&&u.s>2&&!G.officers.some(o=>o.unit===u.id))){c.s=9;c.z-=.45;Object.assign(p,coords(c));simulate(.05)}return [G.officers.some(o=>o.unit===u.id),u.duty,u.vacant,u.s>2,G.heat,n<300]",lambda a:a==[False,'respond',False,True,3,True])
 test('step out: first press only warns',"let s=stopped();handleKey('f');rate=0;return [!!car(),!!playerStop(),prompts().map(a=>a[1])]",lambda a:a==[True,True,['Hand over documents','Ask why','Decline questions','Step out']])
 test('step out: ordered back, stop held',"handleKey('f');rate=0;steps(60,()=>!car()&&!exchange);let s=playerStop();steps(40);return [!!car(),!!s,s.phase,s.told338,G.heat,prompts().map(a=>a[1])]",lambda a:a==[False,True,'papers',True,0,['Get back in']])
 test('get back in: stop resumes and ends with paperwork',"let s=playerStop();press('f');steps(120,()=>car()===s.driver&&!exchange);let back=car()===s.driver;press('e');steps(200,()=>s.phase==='receipt');let ph=s.phase;press('e');return [back,ph,s.event.resolved,s.event.status,G.heat,G.fines.length+residentCard().warnings>0]",lambda a:a[0] and a[1]=='receipt' and a[2] and a[4]==0 and a[5])
 test('step out and walk off: pursuit on foot',"let s=stopped(),u=s.unit,o=s.o;handleKey('f');handleKey('f');rate=0;steps(60,()=>!car()&&!exchange);p.x-=9;steps(4);let e=G.local.log.at(-1);return [!!playerStop(),G.heat,e.kind,police.includes(u),G.officers.includes(o),G.warrant.identified]",lambda a:a==[False,2,'Fleeing a traffic stop',True,True,True])
 test('no progress is not a refusal',"let c=boot();sitIn(c);let u=unitAt(c.x,c.z+13,0);c.s=22;speedNotice(c,u);rate=0;const s=playerStop();for(let i=0;i<440;i++){c.s=12;c.z=road(-1)+5;simulate(.05)}return [playerStop()===s,s.delay,G.heat,G.fines.length]",lambda a:a==[True,0,0,0])
 test('refusal within one block: same patrol, no personal ticket',"let c=boot();sitIn(c);let u=unitAt(c.x,c.z+13,0);c.s=22;speedNotice(c,u,'Excess speed');rate=0;const z=c.z;let n=0;while(playerStop()&&n++<160){c.s=12;simulate(.05)}let e=G.local.log.at(-1);return [n/20,Math.abs(z-c.z),e.kind,G.heat,police.includes(u),G.warrant.identified,G.fines.length]",lambda a:2.5<a[0]<6 and 58<a[1]<65 and a[2:]==['Failure to yield',2,True,False,0])
 test('save and reload during the pursuit',"saveGame('pursuit338',true);let g=readState(store.json('pursuit338'));startWorld(g,true);rate=0;steps(5);return [G.heat,G.local.bolos.some(b=>b.kind==='Failure to yield'),streetStops.length]",lambda a:a==[2,True,0])
def tackle():
 q(BOOT)
 SET="let c=boot();changeHeat(2,'Test pursuit',{self:true});steps(3);let u=unitAt(p.x,p.z+9,0);G.cars.splice(G.cars.indexOf(u),1);prepareUnit(u);police=[u];let o={unit:u.id,x:p.x,z:p.z+2.1,side:1,a:PI,ph:0,motion:0,f:driverOf(u),lot:'',order:0,emerging:0,goal:{x:p.x,z:p.z+2.1},hp:100};G.officers=[o];u.duty='deployed';u.vacant=true;p.a=0;p.bio.stamina=100;"
 test('standing still: detained, not tackled',SET+"runAnim=0;let t=tackle339(o,dist(o,p));return [t,!!down339,G.heat>0]",lambda a:a==[0,False,True])
 test('walking toward the officer: not tackled',SET+"runAnim=.9;p.a=PI;roll339=0;return tackle339(o,dist(o,p))",lambda a:a==0)
 test('running away, lunge misses',SET+"runAnim=.9;roll339=.999;let t=tackle339(o,dist(o,p));let again=tackle339(o,dist(o,p));return [t,again,!!down339,o.fall339>worldTime,o.lunge339>worldTime]",lambda a:a==[1,1,False,True,True])
 test('running away, tackled',SET+"runAnim=.9;roll339=0;let inj=p.bio.injury,arr=G.stat.arrests;let t=tackle339(o,dist(o,p));let e=G.local.log.at(-1);let held=!!down339;steps(60,()=>inFacility()||G.stat.arrests>arr);let frozen=held339();steps(3);return [t,held,e.kind,p.bio.injury>inj,G.stat.arrests-arr,inFacility(),frozen,!!down339]",lambda a:a[:5]==[2,True,'Resisting arrest',True,1] and a[6] is False and a[7] is False)
 test('whole sequence: step out, walk off, chased, tackled, booked',"let s=stopped();handleKey('f');handleKey('f');rate=0;steps(60,()=>!car()&&!exchange);p.x-=9;steps(4);let arr=G.stat.arrests,heat=G.heat;roll339=0;let n=0,seen=false;while(n++<400&&G.stat.arrests===arr){key.w=true;simulate(.05);seen=seen||!!down339}key.w=false;return [heat,seen,G.stat.arrests-arr,n<400,G.local.log.some(e=>e.kind==='Resisting arrest'),inFacility(),held339()]",lambda a:a==[2,True,1,True,True,True,False])
 test('chance follows fatigue and distance',"let f=(st,d,run)=>{"+SET.replace("let c=boot();","boot();")+"p.bio.stamina=st;runAnim=run;o.z=p.z+d;let hits=0;for(let i=0;i<=20;i++){roll339=i/20+.001;o.lunge339=0;o.fall339=0;down339=null;runAnim=run;if(tackle339(o,d)===2)hits++}down339=null;return hits};return [f(100,2.4,.95),f(20,2.4,.95),f(100,1,.95),f(100,2.4,.7)]",lambda a:a[1]>a[0] and a[2]>a[0] and a[3]>a[0] and min(a)>=2 and max(a)<=19)
 test('officers sprint after a runner, then tire',SET+"o.z=p.z+12;runAnim=.95;let fast=chase339(o,12,.05);for(let i=0;i<260;i++)chase339(o,12,.05);let tired=chase339(o,12,.05);runAnim=0;let jog=chase339(o,12,.05);return [fast>5.8,tired,jog]",lambda a:a==[True,4.14,4.14])
def bus():
 q(BOOT)
 test('bus setup',"""boot();window.busTest=(kind,side)=>{boot();const stopId=Object.keys(L).find(k=>L[k].bus||/^bus\\d+$/.test(k));Object.assign(p,freeFoot(L.bus1||L[stopId]));let b=null;steps(1200,()=>{b=near136.find(v=>v.speed>5&&v.age>0&&leg134(v).length-v.metres>70&&dist(v,p)<160);return !!b});if(!b)return 'no bus';
  const l=leg134(b),at=roadSample(l.path,b.metres+26),cs=Math.cos(at.a),sn=Math.sin(at.a),ride=makeCar(nextCarId(),kind,at.x+cs*side,at.z+sn*side,at.a,'#4aa');G.cars.push(ride);
  const id=token134(b),m0=b.metres;let held=0,t=0,gone=false;
  steps(700,()=>{const v=near136.find(v=>token134(v)===id);t+=.05;if(!v){gone=true;return true}if(v.speed<.42&&v.why252==='Traffic')held+=.05;return leg134(v)!==l||v.metres>m0+60});
  const v=near136.find(v=>token134(v)===id);
  return {passed:gone||!!v&&(leg134(v)!==l||v.metres>m0+40),held:+held.toFixed(1),seconds:+t.toFixed(1),moved:+Math.hypot(ride.x-(at.x+cs*side),ride.z-(at.z+sn*side)).toFixed(2),overlap:!!v&&!!overlap(boundsFor(ride),v.shell)}};return typeof busTest""",lambda a:a=='function')
 for kind,name in ((22,'bicycle'),(24,'skateboard'),(25,'e-scooter')):
  for side,where in ((0,'in the lane'),(1.25,'at the lane edge')):
   test(f'{name} left {where}',f"return busTest({kind},{side})",lambda a:type(a)==dict and a['passed'] and a['held']<8 and not a['overlap'])
def dui():
 q(BOOT)
 # the default test character is a woman of average height: one standard drink is about 0.041
 test('one drink',"boot();p.f.age=27;p.need.food=30;const per=perDrink341(p.f);G.inv.lager=3;useItem('lager');return [+per.toFixed(4),+p.bio.gut341.toFixed(4),bac341(),G.inv.lager,+mass341(p.f).toFixed(1),p.f.height,p.f.gender]",lambda a:.03<a[0]<.05 and abs(a[1]-a[0])<1e-6 and a[2]==0 and a[3]==2)
 test('two drinks over three hours',"useItem('lager');const per=perDrink341(p.f);let r=[];advance(.5);r.push(bac341());advance(.5);r.push(bac341());advance(2);r.push(bac341());return [r.map(v=>+v.toFixed(3)),+(2*per-.015*1).toFixed(3),+(2*per-.015*3).toFixed(3),alcoholText341()]",lambda a:a[0][0]>.03 and abs(a[0][1]-a[1])<.012 and abs(a[0][2]-a[2])<.004 and a[0][2]<a[0][1])
 test('survives save and reload; other household member unaffected',"const v=bac341();saveGame('dui341',true);startWorld(readState(store.json('dui341')),true);rate=0;const other=Object.values(G.people).find(a=>a!==p&&a.bio);return [Math.abs(bac341()-v)<1e-9,bac341()>0,bac341(other)]",lambda a:a==[True,True,0])
 test('clears to zero, then no hangover after a light evening',"advance(4);return [bac341(),p.bio.gut341||0,p.bio.hang341||0,alcoholText341()]",lambda a:a==[0,0,0,'None'])
 test('heavy evening: capped, sick, then hangover',"boot();p.f.age=30;p.need.food=30;G.inv.whiskey=9;for(let i=0;i<9;i++)useItem('whiskey');advance(1.5);const peak=bac341(),hp=p.hp;advance(1);const sick=p.hp<hp;let n=0;while(bac341()>0&&n++<80)advance(.5);return [+peak.toFixed(2),peak<=.36,sick,bac341(),p.bio.hang341>4,alcoholText341().startsWith('None · hangover')]",lambda a:a[0]>.25 and a[1:]==[True,True,0,True,True])
 test('shops: adults only, and not when visibly drunk',"boot();p.f.age=20;const minor=shopList('bodega').includes('lager');p.f.age=21;const adult=['bodega','market','forecourt','diner'].map(k=>shopList(k).includes('lager'));p.bio.bac341=.16;const drunk=shopList('bodega').includes('lager');p.bio.bac341=0;return [minor,adult,drunk,shopList('market').includes('whiskey'),shopList('cafe').includes('lager')]",lambda a:a==[False,[True,True,True,True],False,True,False])
 test('steering drifts only when impaired',"boot();const f=v=>{p.bio.bac341=v;let m=0;for(let i=0;i<200;i++){worldTime+=.05;m=Math.max(m,Math.abs(sway341()))}return +m.toFixed(2)};const r=[f(0),f(.02),f(.06),f(.1),f(.2)];p.bio.bac341=0;return r",lambda a:a[0]==0 and a[1]==0 and 0<a[2]<a[3]<a[4]<=.5)
 test('a watching patrol sees weaving',"let c=boot();sitIn(c);const f=v=>{p.bio.bac341=v;c.weave341=0;c.s=12;let out='';for(let i=0;i<120&&!out;i++)out=weave341(c,.05,true);return out};const r=[f(0),f(.04),f(.09)];c.s=2;r.push(weave341(c,.05,true));p.bio.bac341=0;return r",lambda a:a==['','','Weaving',''])
 test('weaving past a patrol leads to a stop',"let c=boot();sitIn(c);G.flags.traffic=true;let u=unitAt(c.x,c.z+11,0);p.bio.bac341=.11;let n=0;while(!playerStop()&&n++<160){c.s=5;simulate(.05)}rate=0;const s=playerStop();p.bio.bac341=0;return [!!s,s?.event.kind,s&&stopCaption(s)[0],n<160]",lambda a:a[0] and a[1]=='Weaving' and 'Weaving' in a[2])
 DRUNK="window.drunkStop=(v,age=27)=>{const s=stopped();p.f.age=age;p.bio.bac341=v;p.bio.gut341=0;p.bio.rounds341=v>0?3:0;p.bio.warned341=0;press('e');steps(200,()=>s.phase!=='check');rate=0;return s};0"
 q(DRUNK)
 test('sober driver: no questions, straight to the paperwork',"const s=drunkStop(0);return [s.phase,!!s.dui341,G.heat]",lambda a:a==['receipt',False,0])
 test('0.10: asked, tested, sampled',"roll341=.5;const s=drunkStop(.1);const a=[s.phase,prompts().map(x=>x[1]),stopCaption(s)[1]];press('e');a.push(s.phase,s.dui341.admitted);press('e');a.push(s.phase,s.dui341.clues);return a",lambda a:a[0]=='ask341' and a[1][:3]==['Answer honestly','Say no','Decline to answer'] and 'Drive off' not in a[1] and 'drink' in a[2] and a[3:5]==['field341',True] and a[5]=='breath341' and a[6]['failed'] is True)
 test('0.10: over the limit, arrested and suspended',"const s=playerStop(),arr=G.stat.arrests,day=G.day;press('e');const now1=[G.surrender,G.heat,!!playerStop(),residentCard().suspended-day,s.event.dui341,s.event.reading341];steps(400,()=>G.stat.arrests>arr);rate=0;return [now1,G.stat.arrests-arr,inFacility(),G.local.log.some(e=>e.kind==='Driving under the influence')]",lambda a:a[0][:4]==[True,2,False,14] and a[0][4]=='Over the limit · arrested' and .09<a[0][5]<.11 and a[1:]==[1,True,True])
 test('0.06 adult: warned, not arrested, stop finishes normally',"roll341=.5;const s=drunkStop(.06);press('r');press('r');const mid=s.phase;press('e');return [mid,s.phase,s.event.dui341,G.heat,p.bio.warned341>0,residentCard().suspended>G.day]",lambda a:a==['breath341','receipt','Impaired · warned',0,True,False])
 test('0.06 again after the warning: arrested',"roll341=.5;const s=stopped();p.bio.bac341=.06;p.bio.warned341=5;press('e');steps(200,()=>s.phase!=='check');rate=0;press('v');press('r');press('e');return [s.event.dui341,G.surrender,G.heat]",lambda a:a==['Over the limit · arrested',True,2])
 test('0.03 at age 20: zero tolerance',"roll341=.1;const s=drunkStop(.03,20);const ph=s.phase;press('e');press('e');press('e');return [ph,s.event.dui341,G.surrender,residentCard().suspended-G.day]",lambda a:a==['ask341','Over the limit · arrested',True,14])
 test('0.03 adult, officer notices nothing 4 times in 10',"roll341=.9;const s=drunkStop(.03);return [s.phase,!!s.dui341]",lambda a:a==['receipt',False])
 test('refusing the sample with failed field tests: arrested, longer suspension',"roll341=.5;const s=drunkStop(.12);press('r');press('e');const failed=s.dui341.clues.failed;press('r');return [failed,s.event.dui341,G.surrender,residentCard().suspended-G.day]",lambda a:a==[True,'Refused · arrested',True,21])
 test('refusing everything at 0.03: suspended, not arrested',"roll341=.1;const s=drunkStop(.03);press('v');press('r');press('r');return [s.event.dui341,!!G.surrender,G.heat,residentCard().suspended-G.day,s.phase]",lambda a:a==['Refused · released',False,0,21,'receipt'])
 test('can still drive off during the questions',"roll341=.5;const s=drunkStop(.1);simulate(.05);key.w=true;for(let i=0;i<80&&playerStop();i++)simulate(.05);key.w=false;return [!!playerStop(),G.heat,G.local.log.at(-1).kind]",lambda a:a==[False,3,'Fleeing a traffic stop'])
 test('health page shows the reading',"boot();p.bio.bac341=.07;show('health',{tab:'plan'});const page=$('panel').innerText;closeAll();const body=[alcoholText341()];p.bio.bac341=0;return [body[0],typeof page]",lambda a:a[0].startswith('0.070 · Impaired'))
def service():
 q(BOOT)
 q("""window.world342=()=>{startWorld(newState(profile({gender:'woman'}),'free',{...opt.flags,accidents:false,approaches:false}));rate=0;roll339=null;down339=null;steps(30)};
 window.beside342=(c,side=-1)=>{c.s=0;Object.assign(p,freeFoot(sideSpot(c,side,1.2)));p.lot='';$('toast').innerHTML=''};
 window.take342=(pick,after=90)=>{world342();const c=G.cars.find(pick);if(!c)return null;beside342(c);const n=G.local.log.length;enterCar(c);const panel=ui.length?$('panel').innerText.replace(/\\s+/g,' ').slice(0,60):'';
  if(ui.length){const b=[...$('panel').querySelectorAll('button')].find(b=>/Carjack|Try the door/.test(b.innerText));if(b)b.click()}
  steps(after);rate=0;return {c,n,panel}};0""")
 test('ordinary parked car: an odd-looking theft is called in, otherwise the owner will notice',"const r=take342(c=>c.type<8&&!c.ai&&!c.own&&!c.stand);const e=G.local.log.slice(r.n).filter(x=>x.carId===r.c.id&&/Unowned|Stolen/.test(x.kind));return [car()===r.c,!!r.c.hot342,r.c.stolen,r.c.theft594?.told===0,e.every(x=>x.kind==='Unowned vehicle')]",lambda a:a==[True,False,True,True,True])
 test('parked patrol car: emergency-vehicle theft, reported by the car itself',"const r=take342(c=>c.type===8&&!c.ai&&!c.patrol);const e=G.local.log.slice(r.n)[0];return [car()===r.c,r.c.hot342,e.kind,e.reported,e.statements[0].name,G.heat,G.local.bolos.some(b=>b.carId===r.c.id),G.warrant.identified]",lambda a:a==[True,True,'Theft of an emergency vehicle',True,'Fleet tracker',3,True,False])
 test('dispatch always knows where it is',"const c=car();Object.assign(c,lanePoint(roadLeg(-6,2,1),55));Object.assign(p,coords(c));G.local.trail.lost=5;steps(3);const t=G.local.trail;const near=[Math.abs(t.x-c.x)<1,Math.abs(t.z-c.z)<1,t.lost<.03];G.search=1;steps(60);rate=0;return [near,G.heat,G.search>=20,!!doorSide(c,1)]",lambda a:a==[[True,True,True],3,True,True])
 test('on foot it can be shaken off again',"const c=car();c.s=0;leaveCar(true);steps(40,()=>!car()&&!exchange);p.x+=60;const t={...G.local.trail};steps(5);rate=0;return [!car(),Math.abs(G.local.trail.x-p.x)>20||G.local.trail.lost>0]",lambda a:a==[True,True])
 test('parked ambulance: same offence',"const r=take342(c=>c.type===11&&!c.ai);const e=G.local.log.slice(r.n)[0];return [car()===r.c,r.c.hot342,e.kind,G.heat]",lambda a:a==[True,True,'Theft of an emergency vehicle',3])
 test('driving it again after the search lapsed raises it again',"const c=car();clearHeat();c.again342=0;c.s=9;const n=G.local.log.length;steps(4);rate=0;return [G.heat,G.local.log.slice(n).map(e=>e.kind)]",lambda a:a==[3,['Stolen emergency vehicle located']])
 test('officer inside: asked first, door stays shut',"const r=take342(c=>c.type===8&&c.ai&&c.patrol,4);const e=G.local.log.slice(r.n)[0];return [r.panel,!!car(),e?.kind,e?.reported,G.heat,police.includes(r.c),G.warrant.identified]",lambda a:a[0].upper().startswith('TRY TO TAKE A PATROL CAR') and a[1:]==[False,'Attempted carjacking of a patrol car',True,3,True,True])
 test('that officer gets out and detains',"const u=police[0];steps(300,()=>G.officers.length>0);const out=G.officers.length>0;const arr=G.stat.arrests;steps(400,()=>G.stat.arrests>arr);rate=0;return [out,G.stat.arrests-arr,inFacility()]",lambda a:a==[True,1,True])
 test('crewed ambulance: asked, then carjacked as its own offence',"world342();const w=walkers.find(w=>!w.dead&&!w.lot);hurtCivilian(w,60);dispatch201(w,'injury');const v=[...runs201.values()][0],c=v.c;steps(600,()=>v.q.at>25);v.q.speed=0;beside342(c);const n=G.local.log.length;enterCar(c);const title=ui.length?$('panel').innerText.replace(/\\s+/g,' ').slice(0,22).toUpperCase():'';const b=[...$('panel').querySelectorAll('button')].find(b=>/Carjack/.test(b.innerText));if(b)b.click();steps(200,()=>car()===c);steps(30);rate=0;return [title,car()===c,c.hot342,G.local.log.slice(n).map(e=>e.kind).sort(),G.heat]",lambda a:a[0]=='CARJACK THE AMBULANCE?' and a[1:3]==[True,True] and 'Theft of an emergency vehicle' in a[3] and a[4]==3)
 q("""window.npcStop342=()=>{boot();const d=makeCar(nextCarId(),2,p.x+8,p.z+30,0,'#777');d.ai=true;G.cars.push(d);const u=unitAt(d.x,d.z+12,0);speedNotice(d,u,'Excess speed');const s=streetStops.find(v=>v.unit===u);
  window.hold342=(n,stop)=>{for(let i=0;i<n&&!stop();i++){d.s=Math.min(d.s,2);simulate(.05)}rate=0};return {d,u,s}};0""")
 test('unit at an NPC stop, officer still inside: door stays shut',"const {u,s}=npcStop342();if(!s)return 'no stop';hold342(40,()=>false);beside342(u);enterCar(u);const title=ui.length?$('panel').innerText.replace(/\\s+/g,' ').slice(0,24).toUpperCase():$('toast').innerText;closeAll();return [s.phase,!!s.o,title,!!car(),streetStops.includes(s)]",lambda a:a==['signal',False,'TRY TO TAKE A PATROL CAR',False,True])
 test('unit at an NPC stop, officer at the window: it can be taken',"const {d,u,s}=npcStop342();hold342(900,()=>s.phase==='papers');const o=s.o,n=G.local.log.length;beside342(u);enterCar(u);hold342(120,()=>car()===u);const got=car()===u;steps(30);rate=0;const e=G.local.log.slice(n).find(x=>x.kind==='Theft of an emergency vehicle');return [got,streetStops.includes(s),s.event.status,u.response,u.hot342,G.officers.includes(o),!!e,e?.statements.map(x=>x.name),G.heat,G.warrant?.identified,d.indicating]",lambda a:a[:7]==[True,False,'Stop abandoned \u00b7 patrol car taken',False,True,True,True] and len(a[7])==2 and a[7][1]=='Fleet tracker' and a[8:]==[3,True,False])
 test('and driven away, with the officer giving chase on foot',"const u=car(),o=G.officers[0],d0=dist(o,p);let top=0;for(let i=0;i<50;i++){key.w=true;simulate(.05);top=Math.max(top,u.s)}key.w=false;rate=0;return [top>4,G.cars.includes(u),police.includes(u),o.motion>0||dist(o,p)!==d0]",lambda a:a==[True,True,False,True])
 test('the stopped driver is free to go',"const d=G.cars.find(c=>c.ai&&c.type===2);return [streetStops.some(s=>s.driver===d),d.indicating]",lambda a:a==[False,False])
 test('my own stop: the officer\'s car is still refused',"const s=stopped();press('e');steps(200,()=>s.phase!=='check');rate=0;return [atStop342(s.unit),s.mine]",lambda a:a==[False,True])
 test('pursuit unit left on the street can be taken',"boot();changeHeat(2,'Probe',{self:true});let u=unitAt(p.x,p.z+12,0);G.cars.splice(G.cars.indexOf(u),1);prepareUnit(u);police=[u];let n=0;while(n++<400&&!G.officers.length)simulate(.05);const o=G.officers[0];if(!o)return 'no officer';beside342(u,-o.side);const log=G.local.log.length;enterCar(u);steps(90,()=>car()===u);const got=car()===u;let top=0;p.limiter=false;for(let i=0;i<40;i++){key.w=true;simulate(.05);top=Math.max(top,u.s)}key.w=false;rate=0;return [got,police.includes(u),G.cars.includes(u),u.hot342,u.pursuit,G.local.log.slice(log).map(e=>e.kind),top>4,G.heat>=3]",lambda a:a==[True,False,True,True,False,['Theft of an emergency vehicle'],True,True])
 test('taxi with its driver: carjacking as before',"const r=take342(c=>c.type===9&&c.stand,160);return [r.panel.slice(0,7).toUpperCase(),car()===r.c,G.local.log.slice(r.n).map(e=>e.kind)[0],!!r.c.hot342]",lambda a:a==['CARJACK',True,'Carjacking',False])
 test('the stolen flag survives save and reload',"const r=take342(c=>c.type===8&&!c.ai&&!c.patrol);saveGame('svc342',true);startWorld(readState(store.json('svc342')),true);rate=0;const c=car();return [!!c,c?.type,c?.hot342,c?.stolen]",lambda a:a==[True,8,True,True])
try:
 if want('title'):title()
 if want('service'):service()
 if want('dui'):dui()
 if want('stop'):stop()
 if want('tackle'):tackle()
 if want('bus'):bus()
 print('ERRORS' if errors else 'ALL PASSED',json.dumps(errors,indent=1) if errors else '',flush=True)
finally:
 json.dump(results,open('/tmp/pursuitChecks.json','w'),indent=1);browser.close();pl.stop()
sys.exit(1 if errors else 0)
