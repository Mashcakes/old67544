"""Real key presses in the live loop: tap, hold, release, menus, and traffic that hears it."""
from cityChecks349 import open_city,browser,pl,errors
SET='''window.at593=(type,n=-6)=>{closeAll();if(p.lot)exitLot();if(p.ride)leaveCar();p.ride=0;G.flags.traffic=false;trafficTick(.05);clearHeat();
 const l=lanePoint(roadLeg(n,2,1),45),c=Object.assign(makeCar(nextCarId(),type,l.x,l.z,l.a,'#eee'),{loan:true,s:0});G.cars=G.cars.filter(v=>dist(v,c)>50);G.cars.push(c);sitIn(c);closeAll();rate=1;return ready559(c)};
window.s593=()=>{const w=driving?.warning559;return [w?.bar||0,w?.tone||'',w?.over||'',(w?.until||0)>worldTime,horn593(car()),!!hold593]};
window.log593=[];const o593=honk593;honk593=c=>{log593.push(+worldTime.toFixed(1));return o593(c)};0'''
def keys(touch):
 pg,q=open_city(touch);pg.set_default_timeout(60000);q(SET)
 hold=lambda k,ms:(pg.keyboard.down(k),pg.wait_for_timeout(ms))
 try:
  for kind,name in [(8,'patrol'),(11,'EMS')]:
   assert q(f'at593({kind})') is True,name
   pr=q("prompts().find(a=>a[0]==='q')?.[1]");assert pr and pr.startswith('Siren'),pr
   if touch:
    pg.wait_for_timeout(500);pg.locator('#prompts [data-key=q]').tap();pg.wait_for_timeout(500);a=q('s593()');assert a[:2]==[2,'wail'],a
    pg.wait_for_timeout(500);pg.locator('#prompts [data-key=q]').tap();pg.wait_for_timeout(500);b=q('s593()');assert b[:2]==[2,''],b
    print(name,'touch tap on/off',a,b);continue
   hold('q',700);h=q('s593()');pg.keyboard.up('q');pg.wait_for_timeout(500);h2=q('s593()')
   assert h[1]=='' and h[3] and h2[1]=='' and not h2[3] and not h2[5],(h,h2)
   hold('q',60);pg.keyboard.up('q');pg.wait_for_timeout(400);a=q('s593()');assert a[:3]==[2,'wail',''],a
   hold('q',900);b=q('s593()');pg.keyboard.up('q');pg.wait_for_timeout(400);c=q('s593()');assert b[1:3]==['wail','yelp'] and c[1:3]==['wail',''],(b,c)
   hold('q',600);pg.keyboard.press('Escape');pg.wait_for_timeout(300);q('closeAll()');pg.keyboard.up('q');pg.wait_for_timeout(300);d=q('s593()');assert d[2]=='' and not d[5],d
   hold('q',60);pg.keyboard.up('q');pg.wait_for_timeout(400);e=q('s593()');assert e[:2]==[2,''],e
   print(name,'hold horn',h[:4],'tap on',a[:3],'hold tone',b[:3],'back',c[:3],'tap off',e[:2])
  if not touch:
   q('at593(0);log593.length=0;0');hold('q',1500);a=q('s593()');pg.keyboard.up('q');pg.wait_for_timeout(400);b=q('s593()');n=q('log593.length')
   assert a[4] and not b[4] and not b[5] and a[1]=='' and n>=1,(a,b,n)
   q('at593(22);log593.length=0;0');hold('q',500);a=q('s593()');pg.keyboard.up('q');assert not a[5] and q('log593.length')==1,a
   z=q("closeAll();p.ride=0;handleKey('q');[!!hold593,frame54(0)]");assert z==[False,0],z
   print('car horn held, bicycle bell once, nothing on foot')
  # Stage 654 split E (interact) from Q (horn/siren). Check both actual actions.
  y=q("at593(8);rate=0;G.accident=window.crash593={...coords(p),reported:false,t:0};updateHUD();['e','q'].map(k=>prompts().find(a=>a[0]===k)?.[1])")
  assert y[0]=='Call emergency services' and y[1].startswith('Siren'),y
  if touch:pg.locator('#prompts [data-key=e]').tap()
  else:pg.keyboard.press('e')
  assert q('crash593.reported&&!G.accident&&!hold593&&!s593()[1]')
 finally:pg.close()
def voice():
 from voiceChecks540 import Path,HOOK,setup
 original=Path.read_text
 def instrument(file,*a,**k):
  t=original(file,*a,**k);return t.replace('return {init,volume,play,tick,',HOOK+'\nreturn {init,volume,play,tick,') if str(file)=='palmera.html' else t
 Path.read_text=instrument
 try:pg,q=open_city()
 finally:Path.read_text=original
 try:
  q(setup);pg.set_default_timeout(90000)
  r=q('''(async()=>{opt.city221=.85;closeAll();start39(0);const out=[];for(const on of [0,1]){
   const buf=await bounce540(1.4,`(()=>{const c=car();hold593=${on}?{c,t:performance.now(),kit:false,next:1e9}:null;key.q=!!${on};for(let i=0;i<130;i++){if(i===80){key.q=false;hold593=null}stampAt(i*.01);field441(true,c,i*.01)}return [1]})()`);
   out.push([on,...buf.read(.3,.7).slice(0,2),buf.read(1.1,1.35)[0]])}hold593=null;key.q=false;return out})()''')
  print('Horn voice',r);assert r[1][1]>r[0][1]+.007 and r[1][2]<.35 and r[1][3]<r[0][3]+.006,r
 finally:pg.close()
def traffic():
 pg,q=open_city();pg.set_default_timeout(200000);q(SET)
 try:
  run='''((siren,parked)=>{window.light593??=signalColor;signalColor=()=>2;at593(8);const u=car(),l=roadLeg(-6,2,1);G.flags.traffic=true;G.cars=G.cars.filter(c=>c===u);const v=roadAxes[1];
   const mk=(t,type=0)=>{const s=lanePoint(l,t);return Object.assign(makeCar(nextCarId(),type,s.x,s.z,s.a,'#48a'),{ai:true,d:1,ix:l.I,iz:l.J,s:8,cruise:11})};
   const a=mk(38),b=mk(50);for(const c of [a,b])while(c.id%3===0)c.id=nextCarId()+1000;G.cars.push(a,b);const s=lanePoint(l,16);Object.assign(u,{x:s.x,z:s.z,a:s.a,s:10});Object.assign(p,coords(u));
   if(parked){for(const t of [44,52,60,68]){const k=lanePoint(l,t,curbLane);G.cars.push(makeCar(nextCarId(),0,k.x,k.z,k.a,'#777'))}}
   if(siren)button559(u,'siren','wail');let far=0,slow=99,hit=0;const hp=[a.hp,b.hp,u.hp];
   for(let i=0;i<110;i++){worldTime+=.05;trafficTick(.05);const f=lanePoint(l,Math.min(16+i*.5,86),1.7);u.x=f.x;u.z=f.z;u.s=10;Object.assign(p,coords(u));for(const c of [a,b]){if(alongLeg(l,c)<80){far=Math.max(far,acrossLeg(l,c));slow=Math.min(slow,c.s)}if(overlap(boundsFor(c),boundsFor(u)))hit++}}
   const whole=[a.hp,b.hp].every((h,i)=>h===hp[i]);const stop=[a.s,b.s].map(x=>+x.toFixed(1));button559(u,'siren','');driving.warning559.bar=0;const z0=coords(b);for(let i=0;i<120;i++){worldTime+=.05;const f=lanePoint(l,Math.min(71+i*.5,SPAN-8),1.7);u.x=f.x;u.z=f.z;Object.assign(p,coords(u));trafficTick(.05)}
   return [+far.toFixed(2),+slow.toFixed(1),hit,stop,+dist(z0,b).toFixed(1),parked?whole:[a.hp,b.hp].every((h,i)=>h===hp[i]),frame54(0)]})'''
  off=q(run+'(false,false)');on=q(run+'(true,false)');pk=q(run+'(true,true)');print('No siren',off);print('Siren',on);print('Parked cars at the kerb',pk)
  assert on[0]>off[0]+1.5 and on[1]<.6 and not on[2] and on[4]>8 and on[5] and not on[6],on
  assert pk[0]<4.6 and pk[5] and not pk[6],pk
  # A driver at the line on red is not pushed into the junction.
  red=q('''(()=>{signalColor=()=>0;at593(8);const u=car(),l=roadLeg(-6,2,1);G.flags.traffic=true;const s=lanePoint(l,SPAN-19);const a=Object.assign(makeCar(nextCarId(),0,s.x,s.z,s.a,'#48a'),{ai:true,d:1,ix:l.I,iz:l.J,s:0,cruise:11});G.cars=[u,a];const b=lanePoint(l,SPAN-32);Object.assign(u,{x:b.x,z:b.z,a:b.a,s:0});button559(u,'siren','wail');for(let i=0;i<160;i++){worldTime+=.05;trafficTick(.05)}signalColor=light593;return [+(SPAN-alongLeg(l,a)).toFixed(1),+a.s.toFixed(1)]})()''')
  print('Waiting at red',red);assert red[0]>9 and red[1]<.5,red
 finally:pg.close()
if __name__=='__main__':
 try:keys(False);keys(True);voice();traffic();assert not errors,errors;print('PASS · tap, hold, release, menu, priority prompts, touch, horn voice, traffic makes way')
 finally:browser.close();pl.stop()
