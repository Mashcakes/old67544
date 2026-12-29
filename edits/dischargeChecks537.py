"""Treatment first. Compare a real subsequent contact, poor sight lines and no ID."""
from accountChecks536 import BOOT,UNIT,SETUP,CASES,open_city,browser,pl,errors

CHECK='''window.care44=(side=0,t=4,save='',who=true)=>{
 start531('shove',-11,who);handleKey('e');let j=0;
 while(j++<140&&scene?.stage!=='settled')simulate(.05);
 let a=G.people.nia,e=scene.event,id=e.id,missing=0;
 const read=()=>{missing+=reload54();e=G.local.log.find(x=>x.id===id);a=G.people.nia};
 hurtCivilian(a,105);jump44(135);
 // Build 52: this street fixture holds no Mercy vehicle. The call has to
 // queue, then be covered by an actual county crew, before the hospital.
 const kin=personKey(a),call=()=>runs201.get(kin);if(call()||!pending557.has(kin))throw Error('expected a queued call');
 let w=0;while(!call()&&w++<900)simulate(.05);if(!call()?.c.county589)throw Error('no county cover');
 rescueTick201(620,true);
 if(save==='ward')read();let ward=!!careOf(a)?.stay,early=0;
 for(let n=0;n<32&&careOf(a)?.stay;n++){advance(1);if(detained(a))early++}
 const at=coords(a),l=localPoint(a,side,t),u=unit521(l,angle(l,a));
 Object.assign(p,localPoint(a,4.8,2.4),{a:0});
 if(!ward||a.ward||!!e.resolved||detained(a)||early||dist(at,L.clinic.entry)>4)throw Error('medical handoff');
 let n=0,seen=0;streetClock=0;let name=driverOf(u).name;
 while(n++<525&&!detained(a)){
  simulate(.05);
  if(scene?.fix537){seen++;if(save==='walk'&&seen===26)read()}
  else if(n>35)break
 }
 let d=courtFor(a),trip=d&&tripsToStation.get(d.id),same=trip?.staff384?.f.name===name;
 if(interview531)handleKey('8');let board=0;
 while(trip?.approach384&&board++<530){simulate(.05);if(save==='car'&&board===42){read();d=courtFor(a);trip=tripsToStation.get(d.id)}}
 let c=0;while(d?.stage==='transit'&&c++<5300){worldTime+=.05;moveTransports(.05)}
 return [side,t,save,seen,!!e.resolved,same,board,c,d?.stage,!!interview531,G.heat,G.civic.cases.filter(v=>v.event===id).length,missing,frame54(0)]
};0'''

def run():
 pg,q=open_city()
 try:
  for s in (BOOT,UNIT,SETUP,CASES,CHECK):q(s)
  for trial in ["0,4","0,4,'walk'","-2,3.7,'car'","0,4,'ward'","-9,4","0,19","0,4,'',false"]:
   r=q(f'care44({trial})');print(trial,r)
   if trial in ['-9,4','0,19',"0,4,'',false"]:assert r[3:]==[0,False,False,0,0,None,False,0,0,0,0],r
   else:assert r[3]>0 and r[4:6]==[True,True] and 5<r[6]<530 and 5<r[7]<5300 and r[8:]==['holding',False,0,1,0,0],r
  print('PASS · medical care, recognition after discharge, actual officer walk, boarding, station and no contact controls')
 finally:pg.close()

if __name__=='__main__':
 try:run();assert not errors,errors
 finally:browser.close();pl.stop()
