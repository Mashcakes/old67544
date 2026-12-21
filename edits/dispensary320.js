function waitCounter320(a,m){
 // Reopen a pre-320 short waiting-room hold as a pickup, not a second stay.
 m.stay=0;m.ack320=false;m.round202=m.rounded202=0;
 const known=knownActor(a),base=L[a.lot]||L[a.where]||a;
 let l=L[m.pickup320]||L.clinic;
 if(!m.pickup320&&known&&!m.loan220)for(const b of entrances){
  if(b.template!=='clinic'||!serviceOpen(b)||ownerKey(b)||b.hours?.[1]<24&&b.hours[1]<G.h+.8)continue;
  if(dist(b,base)<dist(l,base))l=b
 }
 m.pickup320=l.id;m.site=l.n;
 if(known){residentSteps.delete(a);if(journeys65.has(a))finishJourney65(a)}
 pauseCitizen(a,'care');
 if(!known)return;
 const counter=roomFurniture(l.id).find(f=>f.k==='counter');
 const at=counter?fixturePoint(counter,0,1.42):{x:0,z:1.25};
 Object.assign(a,{where:l.id,lot:l.id,ward:false,flavor:m.loan220?'Waiting for a fitting':'Waiting at the pharmacy',visit:m.pack220},spacedPoint(at,l.id,a));
 a.a=counter?angle(a,furnPos(counter)):0;a.anchor=coords(a)
}
function collect320(a,m,k,r,dt,sleep){
 const at=m.pack220;
 if(!at||now()+1e-8<at||m.chart319?.rx)return 0;
 // Split an accelerated tick at handover. Waiting, including sleeping, can
 // never dispense medication early or increase progress at the full rate.
 const wait=cl(at-now()+dt,0,dt);
 m.progress=Math.min(m.total,m.progress+wait*(sleep?1.28:1)*recovery319(m,a,sleep));
 counter319(r,k,m);m.chart319.rx=at;m.aid=!!m.loan220;
 if(a&&a.inCare)resumeCitizen(k,L[m.pickup320]?m.pickup320:'clinic');
 if(knownActor(a)){
  a.flavor=m.aid?'Leaving with crutches':'Picked up a prescription';
  a.visit=at+.32;m.chart319.release={...reading319(a,m),at}
 }
 return wait
}
