// Existing civic motorists have their own budgets, identities and plates.
// Terms and billing dates are seeded once. A shortage, not an assigned role,
// determines a default, and restored or settled accounts aren't rerolled.
function read733(g,raw){
 const b=g.recovery732;if(!b||!raw?.seed733)return;
 b.seed733=true;b.moves=int(raw.moves,0,0,1e6);b.finished=int(raw.finished,0,0,1e6);
 for(const v of arr(raw.homes).slice(0,50)){
  if(!v||!own(L,v.id)||!Number.isInteger(v.hh)||!L[v.id].parcel||b.homes.some(a=>a.id===v.id)||!(v.owed>0))continue;
  const owed=int(v.owed,1,1,1e7),q={id:v.id,hh:v.hh,owed,missed:int(v.missed,0,0,owed),payment:int(v.payment,1,1,1e5),due:int(v.due,g.day+30,1,g.day+31)};
  q.escrow=int(v.escrow,0,0,q.payment);readLate732(q,v,g.day);b.homes.push(q)
 }
 const t=raw.run;if(t&&g.house.includes(t.who)&&t.day===g.day&&b.cars.some(q=>q.local&&q.id===t.id&&!q.held&&q.missed))b.run={id:t.id,who:t.who,plate:text(t.plate,'',22),day:t.day,checked:!!t.checked}
}
// A parked motorist's off-camera workday is longer than a four-hour player
// shift. Rent, food and taxes leave only part of the paycheck for the loan.
function budget733(r,id){
 const sector={'Food service':'diner','Evening retail':'outfit','Office hours':'meridian','Early shift':'depot','Freelance':'post','Student':'bodega'}[r.dayJob]||'diner';
 const roll=mix69(G.seed,733,id),wage=Math.round(careers[sector][4]*(1.26+(roll%46)/100)),cost=Math.round(wage*(.43+((roll>>>12)%9)/100));
 return {wage,cost,net:Math.round(wage*150/7-cost*30)}
}
function portfolio733(){
 const b=trust732();if(b.seed733)return;
 b.seed733=true;b.moves=b.finished=0;
 for(const c of G.cars){
  if(!loose600(c)||!civil722(c)||c.apron729||c.deck88||c.record722||!unattended162(c))continue;
  const key='d'+c.id,h=mix69(G.seed,c.id,733);
  if(h%10>3)continue;
  const r=citizen(c,key),age=(h>>>8)%30,{net}=budget733(r,c.id);
  const v=quote732(c.type,Math.min(carValue(c.type),net*60),60),owed=Math.ceil(v.initial*(.34+(h>>>13)%62/100));
  const q={...v,id:c.id,owed,local:key,auto:true,missed:0,due:G.day+30-age};
  // A life starts mid-contract. Some first statements are still open. Don't
  // re-debit payments from before the first day or create a synthetic driver.
  if((h>>>21)%5===0&&cashOn(key)<q.payment&&r.dayJob!=='Student'){
   q.missed=Math.min(q.payment,owed);q.since=G.day-age
  }else r.cash+=Math.floor(v.payment*age/30);
  b.cars.push(q)
 }
 const book=G.homes626||{},seen=new Set();
 for(const a of walkers){
  const r=book[a.wid];if(!r||a.dead||a.f.age<24||!['a','p'].includes(r[2])||seen.has(r[1]))continue;
  const [id,hh]=r,l=L[id];if(!l||mine606(l)||l.template!=='residence'||l.parcel?.type!=='house')continue;
  seen.add(hh);const h=hash652('house note '+id);if(h%4||b.homes.length>=32)continue;
  const owners=r[2]==='p'?2:1,age=(h>>>16)%30;
  const owed=Math.ceil(Math.min(l.parcel.price*(.24+(h>>>6)%38/100),owners*(126000+(h>>>9)%40000)));
  const payment=Math.ceil(owed*.0062),escrow=Math.floor(payment*age/30);
  b.homes.push({id,hh,owed,payment,escrow,missed:0,due:G.day+30-age})
 }
}
function settleHome733(q,b){
 const book=book626(),family=walkers.filter(a=>!a.dead&&book[a.wid]?.[0]===q.id&&book[a.wid][1]===q.hh),owners=family.filter(a=>a.f.age>=18&&['p','a'].includes(book[a.wid][2])),l=L[q.id];
 if(!owners.length||!l||mine606(l))return false;
 // The civic ledger already deducts living costs. Put the housing share of
 // that deduction in escrow, not a second rent bill on top of the mortgage.
 for(const a of owners){
  const r=recordOf(a);if(!r||r.care?.stay||detained(a))continue;
  if(r.lastWork===G.day-1)q.escrow=Math.min(q.payment,q.escrow+27)
 }
 if(q.due<=G.day){
  q.owed+=Math.floor(q.owed*.0047);q.missed=Math.min(q.owed,q.missed+q.payment);q.since??=q.due;q.due+=30
 }
 if(!q.missed)return true;
 const credit=Math.min(q.missed,q.escrow);q.escrow-=credit;q.owed-=credit;q.missed-=credit;
 // Protect a small living allowance and never take a child's or roommate's
 // earnings. A recovered household can bring the loan current between bills.
 for(const a of owners){
  const key=personKey(a),paid=civilSpend(key,Math.min(q.missed,Math.max(0,cashOn(key)-95)));
  q.missed-=paid;q.owed-=paid
 }
 if(!q.missed){settled732(q);return q.owed>0}
 q.since=Math.max(q.since,q.due-30*Math.ceil(q.missed/q.payment));
 if(late732(q)<=120)delete q.filed;
 if(!q.review&&owners.some(a=>a.inCare||recordOf(a)?.care?.stay))q.review=G.day+30;
 if(late732(q)>120&&!pause732(q)&&!q.filed)q.filed=G.day;
 if(!q.filed||pause732(q)||G.day<q.filed+45||p.lot===q.id||L[p.lot]?.parent67===q.id)return true;
 const destination=vacancy626(l.entry,q.id),value=Math.round(marketValue(l)*.94)-q.owed;
 for(const a of family){
  book[a.wid][0]=destination;
  if(a.local250)settle626(a,a.local250,destination);
  const r=recordOf(a);if(r)r.stress=cl(r.stress+16,0,100)
 }
 if(value>0)civilEarn(personKey(owners[0]),value);
 else if(value<0){const r=recordOf(owners[0]);if(r)r.debt=(r.debt||0)-value}
 b.moves++;return false
}
function townDay733(){
 const b=trust732();
 if(b.run&&b.run.day!==G.day)clearRun733(b);
 for(const q of b.cars){
  if(!q.local)continue;
  const c=asset732(q);if(!c||c.own)continue;
  const r=citizen(c,q.local);
  // Never post a second paycheck for an active street actor.
  if(!actorFor(q.local)&&r.lastWork!==G.day-1){
   r.lastWork=G.day-1;
   const {wage,cost}=budget733(r,c.id),paid=!r.care?.stay&&!detained(q.local)&&mod(G.day-2,7)<5;
   r.cash=cl(r.cash+(paid?wage:0)-cost,0,5000);settleNPC(q.local)
  }
  if(q.missed&&!q.held&&!q.review&&r.care?.stay)q.review=G.day+30
 }
 b.homes=b.homes.filter(q=>settleHome733(q,b))
}
