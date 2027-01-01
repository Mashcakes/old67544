// 729 · Workshop custody. A clock is attached to the car, never a duplicate
// display car. The city clock wakes only at a deadline, even on long skips.
function paintLot729(s,h,ink,stripe,rib){
 const x=s*14.65;
 flat(x,.017,17.5,7.07,11.84,'#424c58');
 for(let i=0;i<4;i++)flat(x,.032,11.8+i*3.8,6.94,.098,rib);
 flat(x+s*3.47,.034,17.5,.12,11.49,rib);
 for(let i=0;i<3;i++){
  const z=13.7+i*3.8;
  flat(x+s*2.77,.04,z,.17,2.02,stripe);
  for(let k=0;k<=i;k++)flat(x-s*2.93,.036,z+(k-i*.5)*.33,.62,.153,stripe)
 }
 box(x,2.51,h+.22,5.67,1.05,.19,ink);box(x,2.51,h+.325,5.67,.07,.029,stripe);
 facadeType(x,3.28,h+.337,'PICKUP   '+(s<0?'A':'B'),4.65,.393,'#e3fbff',.6);
 facadeType(x,2.82,h+.337,'7 DAYS   /   TOW',4.07,.226,'#ffe082',.71)
}
const code729=n=>(n<3?'A':'B')+(n%3+1);
function spot729(id,n){
 const b=L[id]?.bay701;if(!b)return;
 const side=n<3?-1:1;
 return {x:b.x+b.face*14.65*side,z:b.z+b.face*(13.7+n%3*3.8),a:mod(b.yaw-side*PI/2,TAU)}
}
function wake729(g,t){g.next729=Math.min(g.next729??Infinity,t)}
function ready729(c,t){
 c.bay710.ready729=t;delete c.bay710.warn729;delete c.bay710.retry729;
 wake729(G,t+20)
}
function restore729(g,raw){
 const time=(g.day-1)*24+g.h,rows=new Map(arr(raw.cars).filter(v=>v?.bay710||v?.apron729).map(v=>[v.id,v]));
 for(const c of g.cars){
  const v=rows.get(c.id),a=v?.apron729;
  if(c.bay710){
   const r=c.bay710;r.ready729=num(v?.bay710?.ready729,time,time-720,time);r.warn729=v?.bay710?.warn729===true;
   if(!c.order702)wake729(g,time)
  }else if(a&&!c.removed&&!c.stored&&shops646.includes(a.id)&&Number.isInteger(a.n)&&a.n>=0&&a.n<6){
   const q=spot729(a.id,a.n);if(!q||dist(c,q)>1.55)continue;
   c.apron729={id:a.id,owner:g.house.includes(a.owner)?a.owner:g.active,n:a.n,since:num(a.since,time,time-720,time),warn:int(a.warn,0,0,2)};wake729(g,time)
  }
 }
}
const still729=c=>!c.removed&&!c.stored&&!c.bay710&&dist(c,spot729(c.apron729.id,c.apron729.n))<=1.55;
function pickTime729(c){
 const r=c.bay710,t=(r?.ready729??now())+24;
 return t>now()?'Pickup by '+dayStamp(t):'Waiting for an outside space'
}
function notify729(c,r,line){
 line421(r.owner,names658[r.id][0],vehicleTag(c)+' · '+line);
 if(p.id===r.owner&&phone361())toast(names658[r.id][0]+' · '+line,'var(--gold)');
 hudTimer=0;saveTimer=39
}
function blocked729(c){
 return c.order702||c.pilot||c.booking||c.claim||c.ai||c.response||c.pursuit||c.valet483||c===car()||exchange?.c===c||roll710?.c===c||inspecting710()===c||G.rideJob?.carId===c.id||G.task?.ride===c.id||people().some(v=>v.ride===c.id)||abs(c.s)>.25||call163(c)||unsafe289(c)
}
function move729(c){
 const r=c.bay710;if(!r||blocked729(c))return false;
 const near=a=>!a.lot&&!a.ride&&!a.gone&&!a.dead;
 const other=G.cars.concat(police).filter(v=>v!==c&&!v.removed&&!v.deck88),peopleHere=[...people(),...walkers,...G.officers].filter(near);
 for(const slot of [0,1,2,3,4,5]){
  const n=(slot+(r.lane===2?3:0))%6,q=spot729(r.id,n);if(!q)continue;
  if(blockedAt(c,q.x,q.z,q.a,other)||others729(other,q)||peopleHere.some(a=>inCarBounds({...q,type:c.type},a.x,a.z,.56)))continue;
  if(bay658?.c===c)bay658=null;
  delete c.bay710;secure163(c,{q});c.ai=false;c.stand=false;c.slip=0;pass700.delete(c);
  const a=c.apron729={id:r.id,owner:r.owner,n,since:now(),warn:0};
  const note='Moved to pickup '+code729(n)+' outside. Collect by '+dayStamp(a.since+168)+' to avoid a $96 tow plus storage.';
  notify729(c,a,note);recordCase('Workshop pickup',vehicleTag(c),names658[r.id][0]+' · '+note);wake729(G,a.since+120);return true
 }
 return false
}
const others729=(others,q)=>others.some(v=>dist(v,q)<2.9);
function tow729(c){
 const r=c.apron729;if(!r||!still729(c)||blocked729(c)||!unattended162(c))return false;
 const reason=names658[r.id][0]+' · 7-day pickup expired';
 // Police release is the same inventory-preserving hold as any other tow.
 // A borrowed or stolen vehicle goes to its registered owner, not our garage.
 if(c.own){
  const t={id:c.id,x:c.x,z:c.z,kind:'enforce',start:r.since,due:now(),hold:true,fee:96,ticket:0,reason};
  jobs163().push(t);c.removed=true;c.stored=false;c.s=0;if(c.cargo)c.cargo.air=false;
  notify729(c,r,'Impounded. Release at Central Police Station, 24 h. $96 tow + $18/day for up to five days.')
 }else{
  const dest=bay163(c);if(!dest)return false;
  secure163(c,dest);notify729(c,r,'Towed to '+lotName(dest.l)+', bay '+dest.bay+'. Only the registered owner may claim the vehicle.')
 }
 delete parkingBook().parked[c.id];delete c.apron729;recordCase('Tow desk',vehicleTag(c),reason);return true
}
function clock729(){
 const t=now();delete G.next729;
 for(const c of G.cars){
  if(c.order702)continue;
  const r=c.bay710;
  if(r){
   const ready=r.ready729??=t,deadline=ready+24;
   if(t+1e-6<ready+20){wake729(G,ready+20);continue}
   if(t+1e-6<deadline){
    if(!r.warn729){r.warn729=true;notify729(c,r,'Still in bay 0'+r.lane+'. Moving outside at '+dayStamp(deadline)+'.')}
    wake729(G,deadline);continue
   }
   // At least one closing and a full 24 hours without another order.
   const [open,close]=L[r.id].hours,closed=ready-mod(ready,24)+close+(mod(ready,24)>=close?24:0);
   if(open!==close&&closed>t+1e-6){wake729(G,closed);continue}
   if(!move729(c))wake729(G,t+.25);
   continue
  }
  const a=c.apron729;if(!a)continue;
  if(!still729(c)){delete c.apron729;continue}
  const due=a.since+168,left=due-t;
  if(left<=1e-6){if(!tow729(c))wake729(G,t+.25);continue}
  const stage=left<=24.00001?2:left<=48.00001?1:0;
  if(stage>a.warn){a.warn=stage;notify729(c,a,(stage===2?'Final notice':'Pickup reminder')+' · Space '+code729(a.n)+'. Tow scheduled '+dayStamp(due)+'.')}
  wake729(G,due-(stage===0?48:stage===1?24:0))
 }
}
function lotLinks729(id=''){
 return G.cars.filter(c=>c.apron729&&still729(c)&&(!id||c.apron729.id===id)&&(c.own||c.apron729.owner===p.id)).map(c=>{
  const r=c.apron729,name=names658[r.id][0]+' · Pickup '+code729(r.n),left=r.since+168-now();
  return tile('pin',esc(CAR[c.type].n)+' · '+code729(r.n),name+' · '+(left>0?'Tow '+dayStamp(r.since+168):'Tow pending'),()=>{G.pin={...coords(c),n:name,id:''};closeAll();hudTimer=0},tag(left>24?'Outside':'Tow due',left>24?'good':'gold'),!phone361())
 }).join('')
}
function desk729(id){
 return `<div class="box"><b>Pickup lot · A / B</b><p>After closing and 24 hours without work, we move your vehicle to the marked spaces outside. Seven days free, then a $96 tow plus storage. Watch your messages.</p>${lotLinks729(id)}</div>`
}
function debug729(c,quick){
 const r=c.bay710,a=c.apron729;
 return group371('Workshop pickup',r?c.order702?'Work in progress':pickTime729(c):a?'Space '+code729(a.n)+' · tow '+dayStamp(a.since+168):'No pickup pending',action371(quick('Move to pickup lot',()=>{if(!move729(c))toast('Car in use or no safe space.')},'car',!r||!!c.order702),quick('Final notice',()=>{a.since=now()-144;a.warn=1;clock729()},'clock',!a),quick('Pickup tow',()=>{if(!tow729(c))toast('Wait for the driver to leave.')},'truck',!a),btn('Tow desk',()=>show('desk163'),'small',false,'pin')))
}
