"""Test the real city HUD clicks separately from cruise, including small phones."""
import sys
from cityChecks349 import open_city, browser, pl, errors

BOOT='''const rr=rng(517);Math.random=()=>rr(0,1);
Object.assign(G.flags,{traffic:false,streetLife:false,autonomy:false,motives:false,biology:false,weather:false,rent:false});
opt.captureLook=false;G.h=13;G.weather='Clear';delete G.front72;trafficTick(.05);walkers=[];near136.length=0;
const c=G.cars.find(c=>c.own);G.cars=[c];Object.assign(c,lanePoint(roadLeg(-6,2,1),35),{s:0,type:0,hp:100,fuel:100});
sitIn(c);closeAll();c.s=13.2;camYaw=c.a;camMode=0;camHold=3;camPitch=.224;opt.tips=true;G.modern.miles=true;
window.state517=()=>{frame54(0);return [current()?.id||'',+(driving?.speed||0).toFixed(4),$('cruise517').getAttribute('aria-pressed'),!!limiterOn(),gl.getError()]};
window.model517=i=>{closeAll();c.type=i;c.s=16;p.limiter=false;ignition(c);updateHUD();const have=minimum517(c)>0,d=controlsFor(c);
handleKey('k');updateHUD();let v=!!d.speed;let show=!$('cruise517').hidden;openDrive(c);const h=$('panel').innerText.includes('Set current speed')||$('panel').innerText.includes('Cancel ·');
let r=[i,have,v,show,h,fit349(),current()?.id];closeAll();return r};
window.space517=cam=>{camMode=cam;let e=frame54(0);let ids=['speed','cruise517','tr','helpbar','mood','shortcuts','nav','touch-buttons','stick','state443','radio','radar-btn','alerts283','maneuver389','trip389','wanted','rate'];
 const r=k=>$(k)?.getBoundingClientRect(),bad=[];
 for(let a of ids.slice(0,2)){let u=r(a);if(!u.width||!u.height){bad.push([a,'hidden']);continue}
  for(let b of ids){if(b===a||!r(b)?.width||getComputedStyle($(b)).visibility==='hidden')continue;
   let v=r(b),w=Math.min(v.right,u.right)-Math.max(v.left,u.left),h=Math.min(v.bottom,u.bottom)-Math.max(v.top,u.top);if(w>1&&h>1)bad.push([a,b,Math.round(h)])}
  if($(a).scrollWidth>$(a).clientWidth+1||u.left<0||u.top<0||u.right>W+1||u.bottom>H+1||!$(a).contains(document.elementFromPoint(u.left+u.width/2,u.top+u.height/2)))bad.push([a,'off'])
 }return [e,bad]};state517()'''

def check(touch):
 pg,q=open_city(touch)
 def press(s):
  if s[0]!='#':pg.keyboard.press(s)
  elif touch:pg.locator(s).tap(timeout=5000)
  else:pg.locator(s).click(timeout=5000)
  return q('state517()')
 try:
  sizes=[(390,844),(320,568),(375,812),(568,320),(640,360),(844,390),(932,430),(818,542)] if touch else [(1280,768),(1440,900),(1024,640),(900,557),(815,510)]
  w,h=sizes[0];pg.set_viewport_size({'width':w,'height':h});pg.wait_for_timeout(160)
  assert q(BOOT)==['',0,'false',True,0]
  for active in [False,True]:
   if active:assert press('#cruise517')==['',47.52,'true',True,0]
   row=press('#status');assert row==['file',47.52 if active else 0,str(active).lower(),True,0] and 'City record' in pg.locator('#panel').inner_text().title().replace('Record','record'),row
   press('Escape')
  assert press('[')[1]==45.9107 and press(']')[1]==47.52
  assert press('k')==['',0,'false',True,0] and press('k')[1]==47.52
  bad=[]
  for linked in [False,True]:
   if linked:q('''let d=mapUnit160();d.mount=d.project389=true;d.charge=93;pinLocation(L.orchard);closeAll();frame54(0)''')
   for w,h in sizes:
    pg.set_viewport_size({'width':w,'height':h});pg.wait_for_timeout(149)
    for m in [0,1]:
     r=q(f'space517({m})')
     if r!=[0,[]]:bad.append([linked,w,h,m,r])
     if '--shots' in sys.argv and linked and w in (1280,390,320,568,844):pg.screenshot(path=f'.tmp/cruise517-{w}-{m}.jpg',quality=92)
  assert not bad,bad
  assert press('#speed')[1:4]==[47.52,'true',False]
  assert press('#cruise517')[1:4]==[0,'false',False]
  if touch:pg.set_viewport_size({'width':320,'height':568});pg.wait_for_timeout(150)
  r=q('''let s=CAR.map((a,i)=>model517(i));[s.length,s.filter(t=>t[1]).length,s.filter(t=>t[1]!==t[2]||t[1]!==t[3]||t[1]!==t[4]||t[5]!==0),[0,19,20,21,22,25,39,40,44,49].map(i=>s[i][1]),gl.getError()]''')
  assert r==[50,33,[],[True,True,False,False,False,False,False,False,True,True],0],r
  r=q('''model517(0);let c=car(),d=driving;const was=[moveVehicle,localLimit];moveVehicle=()=>null;localLimit=()=>56;let v=d.speed,k=[],b=0;
   try{for(let t=0;t<470;t++){if(t===145)switchCruise(c,1);if(t===308)switchCruise(c,-1);worldTime+=.05;drive(c,.05,t>14&&t<50?1:0,0);if([50,144,307,469].includes(t))k.push([+(c.s*3.6).toFixed(2),+d.speed.toFixed(2)]);if(c.braking)b++}drive(c,.05,-1,0)}finally{[moveVehicle,localLimit]=was}
   [v,k,b,d.speed,!!c.braking,gl.getError()]''');assert r[0]==57.6 and r[1][0][0]>64 and all(abs(a-b)<.1 for a,b in r[1][1:]) and r[2:]==[0,0,True,0],r
  r=q('''let c=car(),d=driving,ok=[];c.s=6;switchCruise(c);updateHUD();ok.push(!d.speed,$('cruise517').innerText.includes('25'));c.s=16;
   for(const k of ['hp','fuel','flooded','bag385']){let v=c[k];switchCruise(c);ok.push(!!d.speed);c[k]=k==='hp'||k==='fuel'?0:true;motionInput(c,.05,0,0);ok.push(!d.speed);c[k]=v}
   for(const k of ['neutral','park','reverse']){d.gear=k;switchCruise(c);ok.push(!d.speed)}d.gear='auto';c.s=16;d.off=false;switchCruise(c);ok.push(!!d.speed);c.type=22;motionInput(c,.05,0,0);ok.push(!d.speed);ok''');assert all(r),r
  q("model517(0);opt.bindings={k:'=', '@cityRecord':'k'};rebuildBindings();updateHUD();0")
  assert press('k')[:2]==['file',57.6];press('Escape');assert press('=')[:2]==['',0]
  q('''G.parole.free=false;G.mode='parole';updateHUD();0''');assert press('#status')[0]=='file' and 'CASELINK' in pg.locator('#panel').inner_text().upper()
  print('PASS ·', 'touch' if touch else 'desktop', len(sizes)*4,'views; city card off/on, CaseLink, switches, K, [ ], remap, 50 trims, set/override/recover & cutouts',flush=True)
 finally:pg.close()

if __name__=='__main__':
 try:
  for touch in (False,True):check(touch)
  assert not errors,errors
 finally:browser.close();pl.stop()
