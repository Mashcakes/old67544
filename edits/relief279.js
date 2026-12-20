// Only a stopped vehicle with a continuing physical conflict can call a
// crew. Signals, moving queues, people in vehicles and bridges do not count.
function corridor279(c){
 if(c.deck88)return false;
 if(!curbs252)indexCurbs279();
 const q=boundsFor(c);q.w+=.046;q.l+=.21;
 return curbs252.around(c.x,c.z,11).some(v=>abs(v.x-c.x)<11&&abs(v.z-c.z)<11&&overlap(q,v))
}
function obstruction279(b,prev,dt){
 let c=b.block279;
 if(!c){
  // A hard stop during a bend can be caught by the swept-body guard
  // before the coarser braking samples overlap.
  const l=leg134(b),v=shell136(roadSample(l.path,Math.min(l.length,b.metres+.6)));
  c=street252.around(b.x,b.z,11).find(a=>!a.removed&&!a.deck88&&abs(a.s)<.25&&overlap(boundsFor(a),v))
 }
 if(!c||c.ai||!unattended162(c))return;
 b.block279=c;b.still279=(prev?.block279===c?prev.still279||0:0)+dt;
 let job=call163(c);
 if(b.still279>2.75&&(!job?.eta279||!job.line279))job=request279(c,b.key);
 if(job?.eta279)b.response279=job.eta279
}
function request279(c,line){
 if(!G.municipal?.parking||!eligible163(c,true)||!(towZone163(c)||line&&corridor279(c)))return;
 const jobs=jobs163(),job=call163(c);
 if(job?.eta279||job?.hold){if(line&&!job.line279&&!job.hold)job.line279=line;return job}
 const delay=c.own?32:13,eta279=sec134()+delay;
 if(job){
  if(job.kind==='report'||job.kind==='enforce'){
   job.eta279=Math.min(eta279,sec134()+Math.max(0,(job.due-now())/pickupRate279()));job.line279=line;saveTimer=38
  }
  return job
 }
 const area=district(c.x,c.z),kind=checkCurb(c).reason||'Bus clearance',reason=(line?line+' · ':'')+kind;
 const ticket=parkingBook().parked[c.id]?.ticket;
 const a={id:c.id,x:c.x,z:c.z,kind:ticket&&c.own&&G.flags.traffic&&towZone163(c)?'enforce':'lane',line279:line,reason,start:now(),due:now()+delay*pickupRate279(),eta279,ticket:ticket||0,fee:ticket?96:0,hold:false};
 jobs.push(a);saveTimer=38;hudTimer=0;
 if(c.own){msg('Palmera dispatch',vehicleTag(c)+' · '+reason+' in '+area+'. Move before pickup. Check Towing & impound.');toast('Clear the lane · pickup in '+delay+'s')}
 return a
}
function readRelief279(raw,time){
 return arr(raw).slice(0,6).flatMap(a=>{
  if(!Number.isFinite(a?.at)||a.at>time||time-a.at>7200)return [];
  return [{at:a.at,line:valid(a.line,['B1','B2','B3','B4'],''),label:text(a.label,'Clearance',105),to:own(L,a.to)?a.to:''}]
 })
}
function finish279(c,t,jobs,index){
 if(!eligible163(c,true)||dist(c,t)>1.5||!towZone163(c)&&!corridor279(c)){
  jobs.splice(index,1);saveTimer=38;return
 }
 if(sec134()<t.eta279)return;
 const depot=c.type===18&&!c.own,spot=depot?null:bay163(c);
 if(!depot&&!spot){t.eta279=sec134()+15;t.due=now()+.05;return}
 jobs.splice(index,1);
 const where=depot?'Transit depot':lotName(spot.l)+' · bay '+spot.bay;
 const label=vehicleTag(c)+' → '+where;
 secure163(c,spot);const recent=link134().relief279??=[];
 recent.unshift({at:sec134(),line:t.line279,label,to:spot?.l.id||''});recent.length=Math.min(6,recent.length);
 if(c.own||c.stolen){recordCase('Lane cleared',vehicleTag(c),where);msg('Palmera dispatch',label+'. Existing notices still apply.')}
 else if(!p.lot&&dist(p,t)<48)toast('Lane cleared · '+where,'var(--green)');
 hudTimer=0;saveTimer=38
}
// Dispatch runs on the service clock even when a passenger's city clock
// slows down. Only the wall-clock estimate changes on transfer.
const pickupRate279=()=>live134()?cityMinutes105(1)/60:cityRate63();
const pickupTime279=t=>t.eta279&&!t.hold?now()+Math.max(0,t.eta279-sec134())*pickupRate279():t.due;
const phase279=t=>t.eta279-sec134()<4?'Lifting':t.eta279-sec134()<10?'At scene':'En route';
function progress279(t){
 const left=Math.max(0,t.eta279-sec134()),own=G.cars.find(c=>c.id===t.id)?.own;
 return timeFact('Road crew',phase279(t)+' · '+away134(left))+meter(100*cl(1-left/(own?32:13),0,1),'#f9ae62')
}
// Ease a following service back to its interval in motion rather than
// holding it at a shared bay where other lines still need curb access.
function spacing279(b,c){
 const r=lines134[b.key],span=Math.min(58,r.interval*.43);
 const gap=mod(leg134(c).start+c.age-leg134(b).start-b.age,r.loop);
 if(gap<span&&b.age>0&&b.speed>.5)b.fraction174=Math.min(b.fraction174,.65+.35*gap/span)
}
function crossingTime279(g,turn){
 const q=roadSample(g,turn.start+3);
 const n=walkers.reduce((v,a)=>v+Number(!a.ride&&!a.down&&!a.gone&&abs(a.x-q.x)<39&&abs(a.z-q.z)<39&&dist(a,q)<39),0);
 return Math.min(3.6,n*1.35)
}
function reports279(){
 const items=link134().relief279?.filter(t=>sec134()-t.at<7200);
 return items?.length?'<h3>Recently cleared</h3><div class="stack">'+items.map(t=>tile('car',esc(t.label),(t.line||'Road patrol')+' · '+away134(sec134()-t.at)+' ago',()=>openMap(t.to),'',!t.to)).join('')+'</div>':''
}
function serviceInfo279(r){
 const t=jobs163().find(a=>!a.hold&&a.line279===r.key);
 if(t)return `<div class="serviceHint254">${ic('tool',16)} ${esc(t.reason)} · ${phase279(t)} · ${away134(t.eta279-sec134())}</div>`;
 const last=link134().relief279?.find(a=>a.line===r.key&&sec134()-a.at<65);
 return last?`<div class="serviceHint254">Road clear · Allow extra time as buses resume.</div>`:''
}
// Wheel dollies and the amber scene lights stay inside the affected lane.
// They are visual equipment, not another collision body blocking the rescue.
function crew279(){
 for(const t of G.municipal?.parking.jobs163||[]){
  if(t.hold||dist(p,t)>74)continue;
  const left=t.eta279?t.eta279-sec134():(t.due-now())/pickupRate279();
  if(left<0||left>10)continue;
  const c=G.cars.find(v=>v.id===t.id);if(!c||c.removed||!unattended162(c)||dist(c,t)>1.5)continue;
  const m=CAR[c.type],h=m.w*.5,d=m.l*.46,flash=mod(worldTime,1)<.5;
  tr(c.x,c.z,c.a,lift126(c.x,c.z));
  for(const sign of [-1,1]){
   const x=sign*(h+.154),on=flash===(sign>0);
   box(x,.025,d+.49,.39,.064,.39,'#333440');cylinder(x,.085,d+.49,.168,.52,'#fd742a',7,.04);
   cylinder(x,.274,d+.49,.13,.083,'#fff1dc',7,.107);box(x,.59,d+.49,.128,.089,.136,'#ffc047',on?1:.16);
   if(left<7)for(const v of [-1,1]){
    const z=v*d*.77;box(x,.094,z,.33,.14,.87,'#ef943e');
    for(const a of [-1,1])box(x,.03,z+a*.33,.29,.14,.124,'#20232e');
    if(left<4)box(x,.16,z,.113,.49,.249,'#ffc057')
   }
  }
  tr()
 }
}