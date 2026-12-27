// There is no omniscient dispatch ticker. A visible phone is just a phone.
// Keep the call, its possible interruption and the officer's report intact.
let seen518=null;
const recent518=()=>seen518?.owner===p&&worldTime-seen518.time<65;
function noticed518(a,reach=48){
 if(!a||!p||a.removed||a.gone||a.down||a.ward||a.ride||sceneLot(a)!==p.lot)return false;
 const d=dist(p,a);
 if(d>reach||d<.1||cos(ad(camMode===2?p.a:camYaw,angle(p,a)))<.39)return false;
 return p.lot?roomLine213(p,a):eyes321(p,a,reach)
}
function drawPhoneCalls(){
 if(!opt.bubbles)return;
 for(const e of G.local.log)if(e.pending)for(const s of e.statements){
  if(!s.call||s.failed||s.filed||s.remote)continue;
  const a=callerFor(s);
  if(a?.type!==undefined||!callerBusy(a)||!noticed518(a,6.8)||recoil515(a))continue;
  screenLabel(a,a.seated?1.93:2.21,'On the phone','#acbbcb','',null,17)
 }
 if(inspection&&noticed518(inspection.c,22))screenLabel(inspection.c,2.58,'Traffic patrol','#89caff','',null,31)
}
function readStreet518(){
 // Never infer what they saw, who was recognised, a call's outcome, the
 // radius of a search, or how long it will last. Orders are delivered aloud.
 const label=G.surrender?'Surrendering':held339()?'Detained':G.officerOrdered?'Officer nearby':playerStop()?.phase==='signal'?'Pull over':police.some(c=>noticed518(c,35))?'Patrol in sight':'';
 if(label){if(seen518?.owner!==p)seen518={owner:p};seen518.time=worldTime}
 label147('wanted',label)
}
function dispatchHint(){
 return G.officerOrdered&&!G.surrender&&!car()?'Stand still · Listen to the officer':''
}
// An old switch position isn't current news. Keep receipts and urgent
// instructions ahead of ambient feedback; never relay another person's queue.
function fresh518(v,t){
 return v.owner===p&&v.city===G&&(v.priority>0&&!v.family||t-v.stamp<(v.family?1500:4600))
}
