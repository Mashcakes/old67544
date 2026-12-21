const cases249={furn:['stereo','piano','tube82','panel82','vista82','tv','speakers','radio82','console82','disco','coffeemaker','weights','bike','arcade'],tool:['kit','parts'],jewel:[2,3,4,5,6,9,13],wrist:[1,2,3,5,6]};
const held249=v=>v.kind==='jewel'||v.kind==='wrist';
function info249(v){
 const {kind,k}=v;
 if(kind==='phone'){const m=deviceSpec(handsetModels[k]);return [m.n,m.price||89,'Spare phone · '+m.gb+' GB'+((v.device||v.ref)?.storage?' base':'')]}
 const [name,cost]=kind==='furn'?FURN[k]:kind==='tool'?ITEMS[k]:styleGoods[kind][k];
 return [name,cost,kind==='furn'?'Home storage'+(v.up?' · Upgrade '+v.up:''):kind==='tool'?liters(k)+' L · Backpack':'Wardrobe · '+(kind==='wrist'?'Wrist':'Accessory')]
}
const clean249=v=>({kind:v.kind,k:v.k,condition:v.condition,up:v.up||0,col:v.col||''});
const valid249=(kind,k)=>kind==='phone'?typeof k==='string'&&own(handsetModels,k):own(cases249,kind)&&cases249[kind].includes(k);
function readPawn249(g,x={}){
 const s={day:int(x.day,0,0,g.day),seq:int(x.seq,218,218,9999999),funds:int(x.funds,920,0,1e6),asked:int(x.asked),stock:[],loans:[],closed256:[]};
 const seen=new Set();for(const key of ['loans','stock'])for(const a of arr(x[key]).slice(0,key==='stock'?32:6)){
  if(!a||!Number.isInteger(a.id)||a.id<1||a.id>9999999||seen.has(a.id))continue;
  const {kind,k,id}=a;if(!valid249(kind,k))continue;
  const v={kind,k,id,condition:num(a.condition,80,0,100),col:isColor(a.col)?a.col:'',up:int(a.up,0,0,2)};
  if(key==='loans'){
   if(kind==='phone'&&(g.modern.phones[k]||s.loans.some(t=>t.kind===kind&&t.k===k)))continue;
   Object.assign(v,{owner:g.house.includes(a.owner)?a.owner:g.active,due:int(a.due,g.day,1,g.day+14),amount:int(a.amount,1,1,2000),renew:!!a.renew,notified:!!a.notified});
   if(kind==='phone')v.device=loadMachine(a.device,false)
  }
  s.seq=Math.max(s.seq,id);seen.add(id);s[key].push(v)
 }
 for(const a of arr(x.closed256).slice(0,12)){
  if(!a||!valid249(a.kind,a.k)||!Number.isInteger(a.id)||a.id<1||a.id>s.seq||seen.has(a.id))continue;
  seen.add(a.id);s.closed256.push({id:a.id,kind:a.kind,k:a.k,tag:int(a.tag,0,0,s.seq),at:num(a.at,0,0,g.day*24),paid:int(a.paid,0,0,400)})
 }
 return s
}
function display249(s,v){s.stock.unshift({...clean249(v),id:++s.seq});if(s.stock.length>32)s.stock.length=32;return s.seq}
function roll249(s){
 if(s.day===G.day)return;
 const r=rng(mix69(G.seed,249,G.day)),opening=!s.day;
 s.day=G.day;s.funds=opening?940:Math.min(1500,s.funds+int(r(155,326)));
 // The store also sells to locals. Remove individual tickets, not the rack.
 if(!opening)for(let n=0;n<2&&s.stock.length>4;n++){
  const at=Math.floor(r(1,s.stock.length)),v=s.stock.splice(at,1)[0];s.funds=Math.min(1500,s.funds+price249(v).ask)
 }
 const arrivals=opening?[['furn','radio82'],['furn','piano'],['phone','cove'],['jewel',13],['tool','kit'],['tool','parts'],['wrist',6],['furn','panel82']]:[];
 for(let n=0;n<9&&s.stock.length+arrivals.length<8;n++){
  const kind=pickSeed(r,['phone','jewel','wrist','tool','furn','furn']),k=pickSeed(r,cases249[kind]||['lime','salt','moto','nova','cove','mini','dot']);
  if(!s.stock.some(v=>v.kind===kind&&v.k===k)&&!arrivals.some(([t,i])=>t===kind&&i===k))arrivals.push([kind,k])
 }
 for(const [kind,k] of arrivals)display249(s,{kind,k,condition:kind==='furn'?int(r(53,98)):100,col:''})
}
const dueLabel249=day=>days[(day-1)%7].slice(0,3)+', '+short227(day,true)+' · '+plannerClock227(L.pawn.hours[1]);
const fee249=v=>Math.max(1,Math.ceil(v.amount*.1));
function due249(){
 const s=G.pawn249;
 for(let i=s.loans.length-1;i>=0;i--){
  const v=s.loans[i];if(v.due>G.day+1)continue;
  if(v.due<G.day||v.due===G.day&&G.h>=L.pawn.hours[1]){
   s.loans.splice(i,1);closeClaim256(s,v,display249(s,v));msg('Pawn Kings','Ticket #'+v.id+' expired. '+info249(v)[0]+' released for sale. No further balance.');saveTimer=38
  }else if(!v.notified){v.notified=true;msg('Pawn Kings','Ticket #'+v.id+' · '+info249(v)[0]+'. Bring '+money(v.amount+fee249(v))+' by '+dueLabel249(v.due)+'.')}
 }
}
function price249(v,offer=0){
 const n=info249(v)[1],tested=v.kind==='furn',comp=cl(.98*G.market*localPrice('pawn'),.83,1.13);
 const base=n*comp*(tested?.62+.0038*v.condition+.04*v.up:1);
 // A discounted working set never costs less than the Build & Buy payout.
 const ask=Math.max(tested?Math.round(n*.65)+2:1,Math.round(base*(tested?.88:.74)*(perk('deal')?.94:1)));
 const sale=Math.max(1,Math.round(base*(.44+(relation('ray').trust>=50?.04:0)+offer)));
 return {ask,sale,loan:Math.max(1,Math.floor(sale*.76))}
}
function goods249(){
 const list=[];
 for(const [kind,keys] of Object.entries(cases249)){
  if(kind==='furn'){
   for(const f of G.room.stock)if(keys.includes(f.k)&&f.condition>=25&&!f.key&&!f.jot228&&!f.bare217)list.push({kind,k:f.k,condition:f.condition,up:f.upgrade||0,col:f.col,ref:f});
  }else for(const k of keys){
   if(kind==='tool'?G.inv[k]>0:wearingOwned(kind,k)&&p.f[kind]!==k&&!p.outfits.some(f=>f[kind]===k))list.push({kind,k,condition:100})
  }
 }
 for(const [k,d] of Object.entries(G.modern.phones))if(k!==G.modern.phone&&!(d.found121>now())&&!d.transfer230&&!d.inEar80)list.push({kind:'phone',k,condition:100,ref:d});
 return list
}
function receiveIssue249(v){
 if(v.kind==='furn')return G.room.stock.length>=90?'Make space in furniture storage.':'';
 if(v.kind==='phone')return G.modern.phones[v.k]?'You already own this model.':G.pawn249.loans.some(t=>t!==v&&t.kind==='phone'&&t.k===v.k)?'You have this model on hold.':'';
 if(held249(v))return wearingOwned(v.kind,v.k)?'Already in your wardrobe.':G.pawn249.loans.some(t=>t!==v&&t.owner===p.id&&t.kind===v.kind&&t.k===v.k)?'Redeem your matching ticket first.':'';
 return spaceFor(v.k)?'':'Make room in your bag.'
}
function transfer249(v,giving){
 const {kind,k}=v;
 if(kind==='tool'){if(giving)take(k);else addItem(k)}
 else if(kind==='furn'){
  if(giving)G.room.stock.splice(G.room.stock.indexOf(v.ref),1);
  else G.room.stock.push({k,r:0,condition:v.condition,upgrade:v.up||0,col:v.col||''})
 }else if(kind==='phone'){
  if(giving)delete G.modern.phones[k];else G.modern.phones[k]=v.device||loadMachine({charge:78,apps:[]},false)
 }else{
  const a=ownPieces()[kind];if(giving)a.splice(a.indexOf(k),1);else a.push(k)
 }
}
function brokerDeal249(v,kind,raise=0){
 const s=G.pawn249,{sale,ask,loan}=price249(v,raise),give=kind==='sell'||kind==='pawn',buy=kind==='buy',renew=kind==='extend';
 const amount=give?kind==='sell'?sale:loan:-(buy?ask:fee249(v)+(renew?0:v.amount));
 const mins=renew?4:give&&v.kind!=='furn'?8:minutes256(v);
 let issue='';
 if(counterOpen(L.pawn)&&G.h+mins/60>L.pawn.hours[1]+1e-7)issue='Not enough time before closing. This takes '+mins+' minutes.';
 else if(!counterOpen(L.pawn)||!floorReady(L.pawn,mins/60)||p.armed||G.access?.forced||scene?.target||G.rideJob)issue='Finish your activity or come back during business hours.';
 else if(give&&!goods249().some(m=>m.k===v.k&&m.kind===v.kind&&m.ref===v.ref&&m.condition===v.condition))issue='This item is no longer available.';
 else if(!give&&!(buy?s.stock:s.loans).includes(v))issue='This ticket is no longer available.';
 else if(give&&amount>s.funds)issue='Not enough in the register. Try tomorrow.';
 else if(kind==='pawn'&&s.loans.length>=6)issue='Redeem an item first. Six loans per household.';
 else if(renew&&v.renew)issue='This ticket has already been renewed.';
 else if(v.owner&&held249(v)&&p.id!==v.owner)issue='Only the original owner can collect this piece.';
 else if(!give&&G.cash< -amount)issue='You need '+money(-amount-G.cash)+' more.';
 else if(!give&&!renew)issue=receiveIssue249(v);
 return {amount,issue,mins}
}
function commit249(o,kind){
 const {v,raise}=o,who=p,s=G.pawn249,info=info249(v),d=brokerDeal249(v,kind,raise),op=verbs249[kind];
 if(d.issue)return redraw(true);
 const h=d.mins/60;
 guardTime(h,()=>perform('packUp',op+' · '+info[0],h,Math.max(0,-d.amount),()=>{
  const check=brokerDeal249(v,kind,raise);
  if(p!==who||check.issue||d.amount!==check.amount)return toast(check.issue||'Please get a new appraisal.');
  if(!transact(d.amount,'Pawn Kings · '+op+' · '+info[0]))return;
  s.funds-=d.amount;
  const ticket=kind==='pawn',renew=kind==='extend';
  if(kind==='buy')s.stock.splice(s.stock.indexOf(v),1);
  if(kind==='redeem'){s.loans.splice(s.loans.indexOf(v),1);closeClaim256(s,v)}
  if(!renew)transfer249(v,d.amount>0);
  if(kind==='sell')display249(s,v);
  if(ticket||renew){
   const t=ticket?{...clean249(v),id:++s.seq,owner:who.id,due:G.day+7,amount:d.amount,renew:false,notified:false}:v;
   if(ticket){if(v.kind==='phone')t.device=v.ref;s.loans.push(t)}else{t.due+=7;t.renew=true;t.notified=false}
   msg('Pawn Kings','#'+t.id+' · '+info[0]+' · Redeem for '+money(t.amount+fee249(t))+' by '+dueLabel249(t.due)+'.')
  }
  const receipt=info[0]+' · '+(d.amount>0?'+':'−')+money(abs(d.amount));
  if(!ticket&&!renew)msg('Pawn Kings',op+' · '+receipt+' · '+short227(G.day,true)+' · '+usClock44(G.h));
  advance(h);saveTimer=42;banner('Pawn Kings',receipt);
  if(p===who&&counterOpen(L.pawn)&&!ui.length&&!G.over&&!G.heat)show('shop',{id:'pawn',tab:ticket||renew?'slips':kind==='sell'?'sell':'buy'})
 },closestFixture(['till'])),v.owner?'claim:'+v.id:'')
}