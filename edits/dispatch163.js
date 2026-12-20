// Dispatch jobs contain only saved IDs and a location snapshot, never live
// traffic actors. Recheck eligibility before each lift, including after skips.
const jobs163=()=>parkingBook().jobs163??=[],call163=c=>c&&jobs163().find(t=>t.id===c.id);
function readTows163(g,raw){
 const out=[],t=(g.day-1)*24+g.h;
 for(const row of arr(raw).slice(-400)){
  const c=g.cars.find(c=>c.id===row?.id),kind=valid(row?.kind,['enforce','report','home'],'');
  if(!c||!kind||!!c.own===(kind==='report')||c.stored||c.removed!==!!row.hold||out.some(a=>a.id===c.id)||row.hold&&kind!=='enforce')continue;
  const start=num(row.start,t,0,t),due=num(row.due,t,start,t+1);
  out.push({id:c.id,x:num(row.x,c.x),z:num(row.z,c.z),kind,hold:!!row.hold,start,due,ticket:int(row.ticket),fee:int(row.fee,0,0,200),reason:text(row.reason,'Obstruction',60)})
 }return out
}
function eligible163(c){
 return !!c&&G.cars.includes(c)&&!c.stored&&!c.deck88&&!c.ai&&!c.loan&&!c.claim&&!c.stolen&&!c.patrol&&!c.transient&&!c.returnNav&&!c.flooded&&!inSalt(c)&&!lightRide(c)&&![8,11,18].includes(c.type)&&c!==exchange?.c&&c.id!==G.task?.ride&&c.id!==G.rideJob?.carId&&!occupiedCar(c)&&unattended162(c)&&!people().some(a=>a.ride===c.id)&&!streetStops.some(s=>s.driver===c||s.unit===c)
}
function towZone163(c,v=checkCurb(c)){
 return ['Blocking the traffic lane','Sidewalk','Fire hydrant','Bus stop','Bicycle lane','Blocked driveway','Intersection or crosswalk','Leave the crossing clear','Keep the lot entrance clear','Keep the aisle clear','Ramp · keep through lanes clear'].includes(v.reason)
}
function schedule163(c,kind,ticket=0){
 if(!eligible163(c)||call163(c)||!!c.own===(kind==='report')||kind!=='home'&&!towZone163(c))return;
 const wait=kind==='home'?cl(14+Math.ceil(dist(c,homeLot())/120),14,45):kind==='report'?9:30;
 const job={id:c.id,x:c.x,z:c.z,kind,start:now(),due:now()+wait/60,hold:false,fee:kind==='home'?(G.cover?20:55):kind==='enforce'?96:0,ticket,reason:kind==='home'?'Owner request':checkCurb(c).reason};
 jobs163().push(job);saveTimer=38;
 const what=kind==='report'?'Road obstruction reported':kind==='home'?'Garage tow requested':'Tow warning · move before pickup';
 msg('Palmera dispatch',vehicleTag(c)+' · '+what+' · '+district(c.x,c.z)+'. Pickup '+dayStamp(job.due)+'.');
 if(kind!=='report')toast(what+' · '+usClock44(job.due));return job
}
function bay163(c,local=false){
 const lots=local?[L.civicBays]:publicLots.filter(l=>!l.parking.rate).sort((a,b)=>dist(a,c)-dist(b,c));
 for(const l of lots)for(const b of l.parking.stalls){
  if(b.zone!=='general'||!bayOpen(b,c)||blockedAt(c,b.x,b.z,b.a))continue;
  const q={x:b.x,z:b.z,a:b.a,type:c.type};if(checkCurb(q).reason)continue;
  if(walkers.some(a=>!a.gone&&inCarBounds(q,a.x,a.z,.56))||people().some(a=>!a.lot&&!a.gone&&!a.ride&&inCarBounds(q,a.x,a.z,.56)))continue;
  return {l,q,bay:b.bay}
 }
}
function secure163(c,bay){
 const h=homeLot(),b=h.apron||h;
 Object.assign(c,bay?bay.q:coords(b),{stored:!bay,removed:!bay,s:0,steer:0,door:0,vacant:true});
 if(c.cargo)c.cargo.air=false;delete parkingBook().parked[c.id];setTurn(c,0)
}
function dispatch163(data){
 const jobs=data.jobs163,t=now();
 for(let i=jobs.length-1;i>=0;i--){
  const a=jobs[i];if(a.hold)continue;
  const c=G.cars.find(v=>v.id===a.id);
  if(!eligible163(c)||dist(c,a)>1.5||a.kind!=='home'&&(!towZone163(c)||a.kind==='enforce'&&(!G.flags.traffic||data.parked[c.id]?.ticket!==a.ticket))){jobs.splice(i,1);continue}
  if(t<a.due)continue;
  let line='';
  if(a.kind==='enforce'){
   a.hold=true;c.removed=true;c.s=0;if(c.cargo)c.cargo.air=false;delete data.parked[c.id];
   line='Impounded · '+a.reason+'. Release desk: Central Police Station, open 24 hours. The citation is separate.'
  }else{
   jobs.splice(i,1);
   if(a.kind==='home'){
    if(G.cash<a.fee)line='Pickup canceled · insufficient cash. No charge.';
    else if(spend(a.fee,'Garage tow')){secure163(c);line='Delivered to home storage. Repairs are separate.'}
   }else{
    const bay=bay163(c);if(bay){secure163(c,bay);line='Lane cleared · relocated to '+lotName(bay.l)+', bay '+bay.bay+'.'}else line='No relocation bay available. Please try again later.'
   }
  }
  recordCase('Tow desk',vehicleTag(c),line);msg('Palmera dispatch',vehicleTag(c)+' · '+line);hudTimer=0;saveTimer=38
 }
}
const releaseSite163=()=>!inFacility()&&!G.heat&&(p.lot==='station'||inGovernment('parkingDept'));
const fine163=t=>G.fines.find(f=>f.ticket?.kind==='parking'&&f.ticket.id===t.ticket&&f.ticket.car===t.id);
function costs163(t){
 const days=cl(Math.floor((now()-t.due)/24),0,5),waived=fine163(t)?.ticket.outcome?.startsWith('Dismissed');
 return {days,waived,total:waived?0:t.fee+days*18}
}
function release163(c,t,home){
 if(!releaseSite163()||p.q.length||!t.hold||call163(c)!==t||!c.own||!c.removed)return;
 const cost=costs163(t).total;
 if(cost>G.cash)return toast('Return with '+money(cost)+' in cash.');
 guardTime(.25,()=>livedStep('notes','Vehicle release',.25,0,closestFixture(['desk','counter']),{category:'service',speaker:'Release officer',parts:['Verify owner','Inspect inventory','Sign release'],motions:['listen','notes','notes']},()=>{
  if(!releaseSite163()||call163(c)!==t||!c.removed||!c.own)return;
  const bay=!home&&bay163(c,true);if(!home&&!bay)return toast('No pickup bay available. Choose home storage. No charge.');
  const fee=Math.min(cost,costs163(t).total);if(fee&&!spend(fee,'Impound release'))return;
  jobs163().splice(jobs163().indexOf(t),1);secure163(c,bay);
  const text=home?'In home storage':lotName(bay.l)+' · bay '+bay.bay;
  if(bay)G.pin={...coords(c),n:vehicleTag(c),id:''};
  recordCase('Release',vehicleTag(c),text+' · '+money(fee));msg('Tow desk',vehicleTag(c)+' released · '+text+'. Contents returned with vehicle.');banner('Vehicle released',text,3400);saveTimer=38
 }))
}
function deskLink163(){
 const jobs=jobs163(),n=jobs.filter(t=>t.hold).length;
 return tile('car','Towing & impound',n?n+' held · release at Central Police Station':jobs.length?jobs.length+' pickups pending':'Request a tow or report a blocked lane',()=>show('desk163'),n?tag('Hold','gold'):'')
}
V.desk163=()=>{
 const jobs=jobs163(),at=releaseSite163(),remote=mapAvailable160()||at;
 let body=`<div class="bureau-head"><small>Palmera Police · Traffic services</small><strong>Tow desk</strong><p>Releases at Central Police Station, 24 hours, or Parking &amp; Transit during office hours. Bring cash. Parking notices stay separate.</p></div>`;
 if(!at)body+=btn('Find station',()=>openMap('station'),'small fill',false,'pin');
 for(const t of jobs){
  const c=G.cars.find(v=>v.id===t.id);if(!c)continue;
  body+=`<div class="box"><div class="between"><b>${vehicleTag(c)}</b>${tag(t.hold?'Impounded':now()+.05>=t.due?'Loading':'Dispatched',t.hold?'gold':'good')}</div>`+timeFact(t.reason,district(t.x,t.z))+timeFact(t.hold?'Lifted':'Pickup',dayStamp(t.due));
  if(t.hold){
   const {waived,days,total}=costs163(t),f=fine163(t);
   body+=timeFact('Tow + storage',waived?'Waived':money(t.fee)+' + '+money(days*18))+`<p>$18 per full day after pickup, capped at five days. Condition ${Math.round(c.hp)}% · cargo sealed.</p>`;
   if(f)body+=btn('View notice P'+t.ticket,()=>show('trafficHearing',{f}),'small fill');
   if(at)body+=`<div class="stack">`+[false,true].map(home=>btn((home?'Return to home storage':'Pick up by the station')+' · '+money(total),()=>release163(c,t,home),home?'fill':'fill primary',!!p.q.length||total>G.cash,'car')).join('')+'<small>15 min · contents and condition unchanged</small></div>'
  }else if(t.kind==='enforce')body+='<p>Move the car before pickup. Paying the ticket alone does not clear the obstruction.</p>';
  else body+=btn('Cancel pickup',()=>{if(call163(c)===t){jobs.splice(jobs.indexOf(t),1);saveTimer=38;redraw(true)}},'small fill');
  body+='</div>'
 }
 const candidates=G.cars.filter(c=>!call163(c)&&(c.own||!p.lot&&dist(c,p)<42)&&eligible163(c)&&(c.own||towZone163(c))).sort((a,b)=>dist(outside(),a)-dist(outside(),b));
 body+='<h3>Request service</h3><p>'+(remote?'Tow an empty vehicle to your garage, or report an unattended obstruction within sight. A moved car cancels pickup.':'Use a charged phone or visit the desk.')+'</p><div class="stack">';
 for(const c of candidates){
  const fee=G.cover?20:55;
  body+=tile('car',vehicleTag(c),c.own?'Tow home · '+money(fee)+' on pickup · no repairs':checkCurb(c).reason+' · '+usDistance44(Math.round(dist(p,c))),()=>{
   if(!remote)return;
   confirmBox(c.own?'Request tow?':'Report obstruction?',vehicleTag(c)+' · '+district(c.x,c.z)+'. '+(c.own?'A driver will take the car to home storage for '+money(fee)+'.':'Traffic services will recheck the location before moving the vehicle.'),()=>{schedule163(c,c.own?'home':'report');back();redraw(true)},'Dispatch')
  },tag(c.own?'Tow':'Report'),!remote||c.own&&G.cash<fee)
 }
 body+=(candidates.length?'':'<p>No eligible pickups. Step out of the car first.</p>')+'</div>';
 return panel('Traffic services',money(G.cash)+' cash',body,btn('Back',back),'narrow','shield')
};