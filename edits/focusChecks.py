"""Focus drives use actual meters and the same clock as the HUD."""
from filmChecks import city,pl,browser,errors

def drive():
 a,q=city((390,844),True)
 try:
  a.set_default_timeout(4400);panel=a.locator('#panel')
  def tap(k):panel.get_by_role('button',name=k,exact=True).first.tap()
  # Control curb occupancy so this route is comparable across time scales.
  q('''const random234=rng(464432);Math.random=()=>random234(0,1);worldTime=0;
  startWorld(newState(profile({name:'Rowan King',age:27,body:10,hair:4}),'parole',opt.flags,false,464432));
  rate=0;closeAll();G.parole.free=true;G.h=11;G.cash=8500;G.flags.accidents=G.flags.approaches=G.flags.bias=false;
  G.flags.biology=G.flags.traffic=G.flags.motives=G.flags.socialEvents=G.flags.weather=G.flags.streetLife=false;G.weather='Clear';trafficTick(.05);closeAll();
  window.set229=(id='clinic')=>{let b=homeLot().apron,c=G.cars.find(c=>c.own);Object.assign(c,b,{a:b.a+PI,type:27,ai:false,removed:false,stored:false,s:0,hp:100,service:100});if(!car())sitIn(c);G.pin={...L[id].entry,id,n:L[id].n};residentCard().license=20;openRoadFocus();return current().arg.route?.length};
  window.end229=()=>{const g=roadTrip(),at=now();let j=0;while(roadTrip()&&!ui.length&&j++<5200)simulate(.05);return [!roadTrip()&&g.at+.01>=g.length,+(now()-at).toFixed(2),+attentionDebt90().toFixed(3),+g.spent.toFixed(2),frame54()]};set229()''')
  data=q('''const t=current().arg.route,out=[];for(const limit of [24,40,56,72,108]){const g={...t,limit};let row=[];for(const sk of [0,10]){p.skills.drive=sk;const v=attention90(g);row.push([Math.round(v.hours*60),Math.round(v.range),Math.round(v.base)])}out.push(row)}p.skills.drive=0;out''');print('Time / distance limits & estimated range',data,flush=True)
  for low,high in data:assert 0<low[0]<high[0]<=182 and 0<low[1]<high[1]<=1783 and 0<low[2]<high[2],data
  assert q('''let g=current().arg.route;const v=attention90(g);G.weather='Rain';G.h=2;const x=attention90(g);G.weather='Clear';G.h=11;[x.range<v.range,x.hours<v.hours,x.base<v.base]''')==[True,True,True]
  tap('City');tap('Start focus');d=q('end229()');print('Mercy',d,flush=True);assert d[0] and d[1]>1 and .66<d[2]<=1.25 and not d[-1],d
  result=q('''let a=attentionDebt90();let e=reload54();let b=attentionDebt90();advance(.075);[e,Math.abs(a-b)<.002,Math.abs(a-attentionDebt90())<.002]''');assert result==[0,True,True],result
  q("set229('college')");tap('Posted');tap('Start focus');d=q('end229()');assert d[0] and d[3]>0 and d[-1]==0,d
  state=q('''let d=wheelRecord229(),x=reload54();set229();[d.rest229,wheelRecord229().rest229,x,$('panel').scrollWidth-$('panel').clientWidth]''');assert state==[True,True,0,0],state
  assert not panel.get_by_role('button',name='Start focus',exact=True).count()
  tap('Break · 30 min');assert q("current().id")== 'waitPlan'
  tap('Simulate')
  if q("current()?.id==='confirm'"):tap('Continue')
  assert q("[current()?.id,wheelRecord229().rest229,attentionDebt90()<1]")==['roadFocus',False,True]
  tap('City');tap('Start focus');before=q('''frame54(42);window.keep229=roadTrip();attentionDebt90()''')
  for key,mode in [('Auto Drive','auto'),('Driver focus','focus'),('Relaxed','focus'),('Rush','focus'),('City','focus')]:
   q("handleKey('v')");tap(key);tap('Resume');result=q('''const a=roadTrip().at,t=roadTrip().age;let ok=frame54(26);[roadTrip()===keep229,roadTrip()?.mode,roadTrip()?.at>=a&&roadTrip()?.age>t,attentionDebt90(),ok,pace60(roadTrip()).name]''');assert result[:3]==[True,mode,True] and not result[4],result
   if key in ('Relaxed','Rush','City'):assert result[5]==key,result
   if mode=='auto':assert abs(before-result[3])<.00001,(before,result)
  assert q('''stopRoadTrip();let b=attentionDebt90();car().s=3;for(let j=0;j<14;j++){advance(.05);finishDriveFrame(car(),.05,0,3)}let c=attentionDebt90();car().s=0;advance(2);[Math.abs(b-c)<.001,attentionDebt90(),gl.getError()]''')==[True,0,0]
  print('PASS · pace, skill, conditions, real trips, rest requirement, reload, live changes, supervision and recovery')
  # No imaginary driving, even when previewing a route crossing midnight.
  assert q('''G.day=214;G.h=23.15;G.diary227=readDiary227({events:[{id:1,name:'Late shift',day:215,minute:11,span:60,place232:'clinic',lead:10}]});
  let t=now();set229();residentCard().license=400;p.road90=readWheel229({used:.49,at:now()});redraw();let g=current().arg.route;
  let key=JSON.stringify([g.events,car().km,p.road90]);let v=forecast234(g);[now()===t,key===JSON.stringify([g.events,car().km,p.road90]),v.tiring,$('panel').innerText.includes('Jan 1'),!!document.querySelector('.late234')]''')==[True]*5
  panel.locator('.agenda234').tap();assert q('current().arg.day')==215
  q('back()');tap('City');tap('Start focus');q("frame54(381);handleKey('v')");tap('Pull over')
  view=q('''let g=roadTrip(),n=0,t=now(),old=attentionDebt90();while(roadTrip()&&!ui.length&&n++<1050)simulate(.05);
  [g.kind,now()>t,current()?.id,car().s,!checkCurb(car()).reason,G.pin?.id,Math.abs(old-attentionDebt90())<.001]''')
  assert view==['park',True,'waitPlan',0,True,'clinic',True],view
  tap('Simulate');assert q("[current()?.id,G.pin.id,attentionDebt90()<.47,car().s,G.messages.filter(t=>t.entry227).length]")==['roadFocus','clinic',True,0,1]
  tap('Start focus');assert q("[end229()[0],dist(car(),L.clinic.entry)<65,G.messages.filter(t=>t.entry227).length,reload54()]")==[True,True,1,0]
  print('PASS · preview, calendar handoff, pull over, rest across midnight, single alert, GPS continuation')
 finally:a.close()
if __name__=='__main__':
 try:drive();assert not errors,errors
 finally:browser.close();pl.stop()
