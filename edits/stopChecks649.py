"""Traffic stops driven and talked through; units turn round; buses crash; dash lamps true; beams; brake-stands; notices clear of the minimap."""
from cityChecks349 import open_city,browser,pl,errors
import policeChecks627 as P,pursuitChecks648 as K,dialChecks644 as D,sys
def stops(q):
 r=q(r"""(()=>{const o={};const at=(ph)=>{resetKeys();const c=stop627(8),s=playerStop();if(!s)throw Error('no stop');let n=0;while(playerStop()&&s.phase!==ph&&n++<900){if(s.phase==='papers'&&ph!=='papers')handleKey('e');simulate(.05)}return s};const run=t=>{for(let i=0;i<t*20;i++)simulate(.05)};const names=()=>prompts().map(a=>a[1]);
  let s=at('papers');run(.2);hudTimer=0;updateHUD();const el=$('dialogue');o.ui=[!el.hidden,/License/.test(el.innerText),names().join(),$('street-caption').hidden];
  const click=re=>[...el.querySelectorAll('button')].find(b=>re.test(b.textContent)).click();click(/Ask why/);hudTimer=0;updateHUD();o.why=[/Why did you stop me/.test(el.innerText),/You were doing/.test(el.innerText),!names().includes('Ask why'),s.phase];
  click(/Decline questions/);click(/Hand over/);hudTimer=0;updateHUD();o.hand=[s.phase,/Here you go/.test(el.innerText)];
  let n=0;while(s.phase!=='receipt'&&n++<400)simulate(.05);hudTimer=0;updateHUD();click(/Ask about court/);click(/Accept|Receive/);run(9);hudTimer=0;updateHUD();o.done=[s.event.resolved,G.heat,el.hidden,!el.dataset.stop649,!!playerStop()];
  // A key still held from pulling over does nothing.
  s=at('papers');const c=()=>car();s.free649=false;key.w=true;run(1.5);o.held=[+c().s.toFixed(1),G.heat,!!playerStop()];key.w=false;run(.2);
  // Creep and stop: shouted at, still a stop, no leniency.
  key.w=true;run(.55);const rolled=!!s.roll649,moved=c().s>.2;key.w=false;key.s=true;let m=0;while(abs(c().s)>.05&&m++<60)simulate(.05);key.s=false;run(1.2);o.creep=[rolled,moved,G.heat,s.phase,!!s.strict649];n=0;while(s.phase!=='papers'&&n++<300)simulate(.05);o.back=[s.phase,/bad idea/.test((hudTimer=0,updateHUD(),el.innerText))];
  // Really drive away.
  key.w=true;run(3);o.flee=[G.heat>0,!playerStop(),c().s>4,police.length>0,G.officers.some(x=>x.mount338)||police.some(u=>u.duty==='respond')];resetKeys();
  // Reversing off is leaving too; brake alone is not.
  s=at('papers');run(.3);key[' ']=true;run(1);key[' ']=false;o.brake=[!!playerStop(),G.heat];key.s=true;run(3);o.reverse=[G.heat>0];resetKeys();return o})()""")
 for k,v in r.items():print('  ',k,v)
 assert r['ui'][:2]==[True,True] and 'Drive off' not in r['ui'][2] and 'Hand over documents' in r['ui'][2] and r['ui'][3] and r['why']==[True,True,True,'papers'] and r['hand']==['check',True] and r['done']==[True,0,True,True,False] and r['held']==[0,0,True] and r['creep'][:3]==[True,True,0] and r['creep'][4] and r['back']==['papers',True] and all(r['flee']) and r['brake']==[True,0] and r['reverse']==[True],r
UT=r"""((mode,seed,secs)=>{boot627(seed);for(const v of G.cars)if(v.ai&&!v.patrol)v.removed=true;const l=leg627([4,3,5],[3,4,5]),c=G.cars.find(c=>c.own);Object.assign(c,lanePoint(l,58,3.25),{s:0,ai:false,removed:false,stored:false,hp:100,fuel:100});sitIn(c);
 const u=makeCar(nextCarId(),8,0,0,l.a,'#253b5d');Object.assign(u,lanePoint(l,mode?84:40,-3.25),{a:l.a+PI,patrol:true,ai:true,d:(l.d+2)%4,ix:l.i,iz:l.j,cruise:11,s:10});G.cars.push(u);changeHeat(2,'Vehicle theft',{self:true});for(const b of G.local.bolos){b.person=p.id;b.carId=c.id}G.local.trail.person=p.id;G.local.trail.carId=c.id;joinPursuit(u);
 let at=58,L0=l,gap=0,n=0,hit=100;for(let k=0;k<secs*20&&G.heat;k++){at+=.7;if(at>SPAN){at-=SPAN;L0=roadLeg(L0.I,L0.J,L0.d)||roadLeg(L0.I,L0.J,(L0.d+1)%4)}Object.assign(c,lanePoint(L0,at,3.25),{a:L0.a,s:14,hp:100});Object.assign(p,coords(c),{hp:100});simulate(.05);G.accident=null;if(ui.length)closeAll();if(k>secs*20-100){gap=Math.max(gap,dist(u,p));n++}}return [Math.round(gap),u.hp>60,!!G.heat]})"""
def turns(q):
 for m in (1,0):
  for s in (3,8,21):
   r=q(UT+"(%d,%d,24)"%(m,s));print('   Turned round','oncoming' if m else 'facing away',s,'gap at the end',r);assert r[0]<45 and r[1] and r[2],(m,s,r)
def bus(q):
 r=q(r"""(()=>{const out={};let b=null;const find=()=>{boot627(5);G.flags.accidents=true;for(const v of G.cars)if(v.ai)v.removed=true;for(const s of places.filter(l=>l.id.startsWith('bus')).slice(0,16)){Object.assign(p,freeFoot(s),{lot:''});for(let i=0;i<600;i++){simulate(.05);if(ui.length)closeAll();const b=near136.find(x=>x.speed<.1&&dist(x,p)<60);if(b)return b}}};
  for(const [n,ty,v] of [['slow',0,2],['mid',0,12],['fast',0,22],['truck',4,16],['moto',20,14]]){const b=find(),c=G.cars.find(c=>c.own),D=4.75+CAR[ty].l/2+3;Object.assign(c,{type:ty,x:b.x-Math.sin(b.a)*D,z:b.z+Math.cos(b.a)*D,a:b.a,s:v,removed:false,stored:false,hp:100,fuel:100,build:readBuild()});sitIn(c);p.hp=100;p.limiter=false;let mn=0,k=G.cars.length;for(let i=0;i<30;i++){simulate(.05);if(ui.length)closeAll();mn=Math.min(mn,c.s)}out[n]=[Math.round(c.hp),Math.round(p.hp),+mn.toFixed(1),G.cars.length===k,!!car()]}
  return out})()""")
 print('Bus',r);assert r['slow'][0]>=97 and r['mid'][0]<94 and r['fast'][0]<r['mid'][0]-3 and r['fast'][1]<98 and r['truck'][0]<96 and all(v[2]>-1.5 and v[3] for v in r.values()),r
def dash(q):
 q(D.SET)
 r=q(r"""(()=>{const o={};const lamps=()=>{hudTimer=0;updateHUD();return lamps671(car()).map(k=>sign671(k)[2]).join()},arrows=()=>['left','right'].map(k=>!!document.querySelector('#speed [data-tell656='+k+'].on656'));
  ride644(0,{s:8});const c=car();rig(c).lamps='auto';G.h=12;G.weather='Clear';night=0;c.hp=c.service=100;c.fuel=80;delete c.rubber295;controlsFor(c).secure=true;c.hazards=false;setTurn(c,0);o.day=[lamps(),arrows()];
  manual533(c,1);o.right=[lamps()&&0,arrows()];setTurn(c,0);c.hazards=true;lamps();o.hazard=arrows();c.hazards=false;
  controlsFor(c).secure=false;c.fuel=6;c.service=10;set295(c)[1].air=.4;o.all=lamps();controlsFor(c).secure=true;c.fuel=80;c.service=100;delete c.rubber295;
  night=.9;o.low=lamps();handleKey('/');o.high=[lamps(),high650(c)];handleKey('/');o.dim=lamps();rig(c).lamps='off';o.off=[lamps(),(handleKey('/'),high650(c))];rig(c).lamps='auto';night=0;return o})()""")
 print('Dash',r)
 assert r['day']==['',[False,False]] and r['right'][1]==[False,True] and r['hazard']==[True,True] and all(w in r['all'] for w in ('seat belt','Low fuel','Check engine','Tire warning')) and r['low']=='' and r['high']==['',True] and r['dim']=='' and r['off']==['',False],r
def beams(pg,q):
 import io;from PIL import Image
 q(P.BOOT);q("boot627(5);G.flags.traffic=false;for(const v of G.cars)if(v.ai)v.removed=true;const l=leg627([4,3],[3,4]),c=G.cars.find(c=>c.own);Object.assign(c,lanePoint(l,20,3.25),{a:l.a,s:0,hp:100,fuel:100,removed:false,stored:false,type:0,panels290:null});sitIn(c);closeAll();$('hud').style.opacity=0;$('banner').style.display=$('toast').style.display='none';G.h=23.5;camMode=0;camYaw=c.a;camPitch=.16;camZoom=1.3;camHold=99;rate=0;0")
 out={}
 for n,js in (('off',"rig(car()).lamps='off';car().high650=false"),('low',"rig(car()).lamps='on'"),('high',"car().high650=true"),('one',"car().high650=false;car().hp=60;car().panels290=[30,0,0,0]")):
  q(js+";frame54(0);frame54(0);0");pg.wait_for_timeout(120);a=Image.open(io.BytesIO(pg.screenshot())).convert('L');w,h=a.size
  box=lambda x0,y0,x1,y1:(lambda b:sum(i*n for i,n in enumerate(b.histogram()))/(b.width*b.height))(a.crop((int(w*x0),int(h*y0),int(w*x1),int(h*y1))))
  out[n]=[round(box(.44,.38,.56,.44),1),round(box(.485,.335,.515,.36),1)]
  if '--shots' in sys.argv:pg.screenshot(path='/tmp/out/beam-%s.png'%n)
 print('Road brightness near, far',out,q('gl.getError()'));assert out['low'][0]>out['off'][0]+6 and out['high'][1]>out['low'][1]+3 and out['off'][0]<out['one'][0]<=out['low'][0] ,out
def burn(q):
 q(K.SKID)
 r=q(r"""(()=>{const o={};const T=(ty,easy,plan,s=0)=>{go648(ty,street648(),[['',.05]],{s});const c=car();c.s=s;p.limiter=easy;let mx=0,turn=0,a=c.a,life=0;for(const [k,t] of plan){for(const z of ['w','s','a','d',' '])key[z]=k.includes(z);for(let i=0;i<t*20;i++){simulate(.05);if(ui.length)closeAll();mx=Math.max(mx,vapor539.length);turn+=ad(a,c.a);a=c.a}}resetKeys();life=c.rubber295?Math.min(...c.rubber295.map(t=>t.life)):100;delete c.rubber295;return [mx,Math.round(abs(turn)*57.3),+c.s.toFixed(1),+life.toFixed(1)]};
  o.stand=T(30,false,[['w ',2.5]]);o.easy=T(30,true,[['w ',2.5]]);o.donut=T(30,false,[['wd ',5]]);o.family=T(1,false,[['w ',2]]);o.launch=T(30,false,[['w ',1.5],['w',1]]);o.half=T(30,false,[['d ',2.9]],22);o.halfEasy=T(30,true,[['d ',2.6]],19);o.truck=T(4,false,[['d ',2.6]],19);o.halfFWD=T(38,false,[['d ',2.6]],19);p.limiter=true;return o})()""")
 print('Burnout [smoke, turned°, speed, tire life]',r);assert r['stand'][0]>20 and r['stand'][2]<1 and r['stand'][3]<99.5 and r['easy'][0]>20 and r['donut'][1]>120 and r['launch'][2]>3 and 165<r['half'][1]<300 and 120<r['halfFWD'][1]<300 and 140<r['halfEasy'][1]<215,r
def toasts():
 bad=[]
 for t,S in ((False,[(1440,900),(1180,770),(1024,668),(960,600)]),(True,[(390,844),(320,568),(844,390),(667,375),(768,1024)])):
  pg,q=open_city(t);q(D.SET)
  for w,h in S:
   pg.set_viewport_size({'width':w,'height':h});pg.wait_for_timeout(110)
   for js in ("p.ride=0;if(p.lot)exitLot()","ride644(0,{s:0});G.pin={x:p.x+400,z:p.z+300,n:'Pin'}","p.ride=0;G.pin=null;enter349('home')"):
    for mini in (0,1):
     r=q("(()=>{closeAll();%s;closeAll();opt.mini463=!!%d;opt.compact443=false;$('banner').style.display='none';$('toast').replaceChildren();hudTimer=0;updateHUD();for(const s of ['You need to pull over. Pull to the right when it is safe and stop the car.','Traffic stop · 2 driving points added to your record. Pay or contest it at the courthouse.']){const m=document.createElement('div');m.className='toast urgent513';m.textContent=s;$('toast').append(m)}hudTimer=0;updateHUD();const R=e=>e.getBoundingClientRect(),T=[...$('toast').children].map(R),out=[];for(const id of ['radar-btn','state443','tr','status','rate']){const e=$(id),r=R(e),c=getComputedStyle(e);if(e.hidden||!r.width||c.display==='none'||c.visibility==='hidden')continue;if(T.some(x=>x.left<r.right-1&&x.right>r.left+1&&x.top<r.bottom-1&&x.bottom>r.top+1))out.push(id)}if(T.some(x=>x.left<0||x.right>innerWidth+1||x.top<0||x.bottom>innerHeight+1))out.push('edge');$('toast').replaceChildren();return out})()"%(js,mini))
     if r:bad.append((w,h,js[:12],mini,r))
  pg.close()
 print('Notice overlaps',bad);assert not bad,bad
if __name__=='__main__':
 try:
  pg,q=open_city();pg.set_default_timeout(280000);q(P.BOOT);(stops(q),turns(q),bus(q)) if '--late' not in sys.argv else 0;q("boot627(5);0");dash(q);burn(q);beams(pg,q);pg.close();toasts();assert not errors,errors;print('PASS · stops, turns, buses, lamps, beams, burnouts, notices')
 finally:browser.close();pl.stop()
