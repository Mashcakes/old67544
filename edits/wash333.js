function washAfter(a,previous){
 if(a.lot!==previous.where||a.down||a.ward||a===p&&p.q[0]?.kind==='sink')return;
 const f=previous.annex?washroomFixtures[1]:basinFor333(a,previous.station);
 if(!f){if(a===p)toast('No working basin. Use a hygiene wipe or find a sink.');return}
 const q={kind:'sink',annex:previous.annex,label:'Wash hands',duration:2/60,option:'wash',auto:previous.auto,index:-1,need:'hygiene'};
 prepareStep(q,f,a);
 q.keep333=previous.room333?.cells.has(tile262(f));
 if(a!==p){
  if(!reserved(f)&&(!p.q.some(v=>claim333(v,f))||previous.room333?.cells.has(tile262(f))))residentSteps.set(a,q);
  return
 }
 q.done=()=>{if(!q.flow331?.clock)advance(q.duration);changeNeed({hygiene:Math.round(15*cleanFactor332(f))});if(!q.auto)toast('Freshened up','var(--green)')};
 p.q.unshift(q)
}