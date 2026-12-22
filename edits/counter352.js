// Palmera's counter model uses one four-hour service window per city day.
// Planning and financial forecasts never sell a single unit or pay a worker.
// The register locks at opening and settles through the existing dayEnd once.
const industries352={
 salon:['Salon bookings','client kits',42,9,5,201,'salon'],market:['Grocery pickup','order kits',18,8,17,154,'bodega'],
 cafe:['Coffee bar','servings',12,4,21,144,'bodega'],diner:['Lunch service','servings',22,8,12,166,'bodega'],
 gym:['Fitness desk','day passes',24,4,9,166,'shelter'],arcade:['Game floor','play cards',17,3,12,150,'outfit'],
 motel:['Guest services','room kits',68,17,4,170,'motel'],outfit:['Retail counter','pieces',47,22,7,158,'outfit'],
 laundry:['Wash & fold','laundry kits',22,6,11,154,'laundry'],agency:['Front office','client files',43,5,5,173,'bank'],
 studio:['Studio bookings','sessions',61,9,4,177,'motel']
};
const prices352=[.88,1,1.16],levels352=['Value','Standard','Premium'];
const sector352=l=>industries352[l.template]||industries352.market;
function openHour352(l){
 const [opens,closes]=l.hours||[0,24];
 const peak=({cafe:8,diner:11,market:15,outfit:14,arcade:17,gym:16,agency:10,studio:12,motel:15})[l.template]??13;
 return cl(peak,opens,(closes>opens?closes:24)-4)
}
function relief352(v){
 const r=v.r;if(!r?.site352||r.desk352!==G.day)return '';
 const l=L[r.site352],h=openHour352(l),v2=operation352(l);
 return v2?.lock?.day===G.day&&!v2.lock.closed&&G.h>=h&&G.h<h+4?l.id:''
}
const manager352=()=>G.ops352??={units:{},history:[],next:25};
function operation352(l){return l&&G?.ops352?.units[l.id]}
function leased352(){return Object.values(G.ops352?.units||{}).find(t=>t.lease)}
function leaseIncome352(){const v=leased352();return v?closing352(L[v.id]).payout:0}
function shelf352(id){const v=G?.ops352?.units[id];return v?prices352[v.lock?.price??v.price]:1}
const suitable352=(l,use=ownership(l))=>!!l?.parcel&&!!l.entry&&(use==='shop'||!use&&l.parcel.type==='shop');
const shiftDay352=(l,day=G.day)=>day+(G.h+1e-7>=openHour352(l)?1:0);
const limit352=120;
function estimate352(l){
 const [, , ,unit,count]=sector352(l),stock=Math.max(16,count*2),till=300;
 const fee=ownership(l)?0:7*Math.round(cl(l.parcel.price*.000068,20,45));
 return {stock,till,fee,total:fee+till+unit*stock,unit}
}
function startIssue352(l){
 if(!suitable352(l)||operation352(l))return 'This counter is not available.';
 if(!ownership(l)&&leased352())return 'One lease at a time. Close your other counter first.';
 if(G.access?.forced||G.heat||p.ward||inFacility()||p.ride||G.rideJob||G.task?.time||G.task?.partner351||p.q.length)return 'Finish your current activity first.';
 if(p.f.age<18)return 'Adult operators only.';
 if(G.cash+G.bank<estimate352(l).total)return 'Not enough cash and savings.';
 return ''
}
function start352(l){
 const issue=startIssue352(l);if(issue)return toast(issue);
 const q=estimate352(l),start=shiftDay352(l),term=q.fee?'Seven trading days. No automatic renewal. This is a counter lease, not a deed.':'Managed income replaces automatic payouts until you return control to staff.';
 confirmBox(q.fee?'Lease this counter?':'Manage directly?',`${l.n} · ${money(q.total)} from savings, then cash. Includes ${money(q.till)} in the till and ${money(q.stock*q.unit)} in supplies.${q.fee?' Lease: '+money(q.fee)+' prepaid.':''} ${term}`,()=>{
  if(startIssue352(l)||estimate352(l).total!==q.total||start!==shiftDay352(l)||!jointPay(q.total,'Open counter · '+l.n))return back();
  const data=manager352();
  data.units[l.id]={id:l.id,lease:!!q.fee,first:start,end:q.fee?start+6:0,fee:q.fee,stock:q.stock,till:q.till,price:1,team:1,auto:true,quality:100,rep:65,ad:0,orders:0,last:0,lock:null,help:0,good:false,profit:0,expenses:0};
  data.next=0;clock352();saveTimer=39;hudTimer=0;
  msg('Properties',l.n+' · First shift '+short227(start)+' at '+usClock44(openHour352(l))+'. Payroll comes from your till.');
  back();toast('Counter ready · '+short227(start),'var(--green)')
 },q.fee?'Sign lease':'Take over')
}
// Contract positions are separate from the resident's ordinary pay. When an
// off-duty resident covers one, pay their own wallet at the start of the shift.
function crew352(l,v,day){
 const seed=mix69(G.seed,l.seq,day,352),candidates=walkers.filter(w=>{
  const a=w.local250;if(!a||!schedules250()||w.gone&&!w.atRest||w.down||w.dead||w.ride||w.inCare||w.inCustody||w.f?.age<18||a.job==='Student'||a.r.well<45||a.r.fatigue>78||workday250(a,day))return false;
  return !!L[a.home]&&dist(L[a.home],l)<520&&a.r.desk352!==day&&!a.r.trip253
 });
 candidates.sort((a,b)=>mix69(seed,a.wid)-mix69(seed,b.wid));
 return Array.from({length:v.team},(_,i)=>candidates[i]||null)
}
function demand352(l,v,day){
 const k=sector352(l),seed=mix69(G.seed,l.seq,day,81),rain=G.weather==='Rain',weekend=mod(day-1,7)>4;
 const draw=!!G.event&&G.event.id&&L[G.event.id]&&dist(l,L[G.event.id])<380;
 const weather=rain?(['market','cafe','laundry'].includes(l.template)?1.11:.84):1;
 const work=weekend?(l.template==='agency'?.79:1.18):1;
 const price=v.price,premium=price===2?(v.rep>=80?.93:.73):price===0?1.27:1;
 const campaign=v.ad>=day,help=v.help===day&&v.good;
 const feet=(.86+(seed%34)/100)*work*weather*(draw?1.16:1)*(.74+v.rep/226)*(campaign?1.25:1)*premium;
 const demand=Math.max(1,Math.round(k[4]*1.43*feet*shopYield(l)));
 const priceEach=Math.round(k[2]*prices352[price]*G.market),rate=Math.round(k[5]*wageArea73(l.id)/2*1.14);
 const capacity=Math.max(1,Math.round(k[4]*(1+.71*(v.team-1)+(help?.32:0))*(v.quality<50?.65:1)));
 const pay=rate*v.team,fixed=18+Math.floor(k[2]/6),closed=closed297(l,day);
 const reason=!v.team?'Paused':closed?'Holiday closure':v.quality<20?'Equipment offline':v.stock<1?'Out of supplies':v.till<pay+fixed?'Payroll shortfall':'';
 const sold=reason?0:Math.min(capacity,v.stock,demand);
 const note=reason||[campaign?'Local ads':'',rain?'Rain':'',draw?'Event nearby':'',weekend?'Weekend':'',help?'Owner support':''].filter(Boolean).join(' · ')||'Regular traffic';
 return {day,price,demand,capacity,sold,pay:reason?0:pay,fixed:reason?0:fixed,rate,priceEach,note,closed:!!reason,names:[],team:reason?0:v.team}
}
function clock352(){
 const data=G.ops352;if(!data)return;data.next=25;
 for(const v of Object.values(data.units)){
  if(v.first>G.day||v.last>=G.day||v.lock)continue;
  const l=L[v.id],hour=openHour352(l);if(G.h+1e-7<hour){data.next=Math.min(data.next,hour);continue}
  const r=v.lock=demand352(l,v,G.day);
  if(r.closed){if(v.team)msg('Properties',l.n+' · '+r.note+'. No shift costs today.');continue}
  const crew=crew352(l,v,G.day);
  // Generated names repeat across districts; only the permanent walker id
  // identifies the person who was paid and sent to this counter.
  r.wids=crew.map(a=>a?.wid??-1);
  r.names=crew.map((a,i)=>{
   if(!a)return 'Agency relief '+(i+1);
   const w=a.local250.r;
   w.desk352=G.day;w.site352=l.id;a.local250.next=0;
   w.cash=cl(w.cash+Math.floor(r.rate/1.14),0,5000);w.fatigue=cl(w.fatigue+8,0,100);
   return a.f.name
  });
  v.stock-=r.sold;v.till-=r.pay+r.fixed;saveTimer=38
 }
}
function closing352(l,v=operation352(l)){
 const day=Math.max(v.first,G.day),r=v.lock||demand352(l,v,day),cost=sector352(l)[3];
 const sales=r.sold*r.priceEach+v.orders*(cost+6),supplies=(r.sold+v.orders)*cost;
 const profit=sales-supplies-r.pay-r.fixed;
 const cash=v.till+sales-(v.lock?0:r.pay+r.fixed),left=v.stock-(v.lock?0:r.sold);
 const target=Math.min(limit352,Math.max(16,sector352(l)[4]*Math.max(v.team,1)*2));
 const restock=v.auto&&v.team&&v.end!==day?Math.min(Math.max(0,target-left),Math.max(0,Math.floor((cash-120)/cost))):0;
 const after=cash-restock*cost,payout=day>G.day||v.last>=G.day?0:Math.max(0,Math.min(profit,after-250));
 return {...r,orders:v.orders,sales,supplies,profit,payout,restock,cost,balance:after-payout,left:left+restock}
}
function release352(l,v){
 if(operation352(l)!==v)return 0;
 const value=v.till+v.stock*sector352(l)[3];
 delete G.ops352.units[l.id];
 if(value)transact(value,'Counter balance & supplies · '+l.n);
 if(ownership(l)==='shop'){
  const b=G.town.business[l.id]??={level:0,visit:0,until:0};b.hold352=G.day
 }
 return value
}
function stop352(l,v){
 if(operation352(l)!==v||v.lock||v.orders)return toast('Settle today’s trading at midnight first.');
 const value=v.till+v.stock*sector352(l)[3];
 confirmBox(v.lease?'End counter lease?':'Return to staff?',l.n+' · '+money(value)+' in cash and unused supplies will return to your wallet. '+(v.lease?'Prepaid rent is not refunded.':'Staff payouts resume tomorrow.'),()=>{
  if(operation352(l)!==v||v.lock||v.orders)return back();
  release352(l,v);saveTimer=39;back();toast('Account closed · '+money(value))
 },'Close account')
}
function close352(){
 const data=G.ops352;
 for(const v of Object.values(data.units)){
  if(!v.lock||v.lock.day!==G.day||v.last>=G.day)continue;
  const l=L[v.id],r=closing352(l,v),lost=Math.max(0,r.demand-r.sold);
  v.till=r.balance;v.stock=r.left;v.orders=0;v.last=r.day;v.lock=null;v.profit+=r.profit;
  if(!r.closed){
   v.quality=Math.max(0,v.quality-5-Math.ceil(r.sold/5));
   v.rep=cl(v.rep+(lost>r.demand*.36?-5:lost>0?1:4),10,100)
  }else if(v.team&&r.note!=='Holiday closure')v.rep=Math.max(10,v.rep-3);
  const row={id:v.id,day:G.day,sales:r.sales,customers:r.sold,pay:r.pay,supplies:r.supplies,fixed:r.fixed,orders:r.orders,payout:r.payout,profit:r.profit,restock:r.restock*r.cost,balance:v.till,note:r.note};
  data.history.unshift(row);if(data.history.length>48)data.history.length=48;
  if(v.lease&&v.end<=G.day){const returned=release352(l,v);msg('Properties',l.n+' · Lease ended. '+money(returned)+' in cash and remaining supplies returned. Net after rent and expenses: '+amount352(v.profit-v.expenses-v.fee)+'.')}
  else if(v.quality<30||v.stock===0||v.till<145)msg('Properties',l.n+' · '+(v.quality<30?'Service equipment':!v.stock?'Restock supplies':'Check your payroll reserve')+' before the next shift.')
 }
 data.next=0
}
function pickupSites352(){
 const sites=ownedLots().filter(l=>ownership(l)==='shop');const lease=leased352();if(lease)sites.unshift(L[lease.id]);
 return sites.filter(l=>{const v=operation352(l);return serviceOpen(l)&&(!v||v.first<=G.day&&(v.lock?.team??v.team)&&v.quality>=20&&v.stock&&v.orders<5)}).map(l=>l.id)
}
function pickup352(l){const v=operation352(l);if(!v||!v.stock||v.first>G.day||v.orders>=5)return;v.stock--;v.orders++;saveTimer=39}
function action352(l,v,k){
 if(v!==operation352(l)||G.access?.forced||G.heat||inFacility()||p.ward)return;
 const unit=sector352(l)[3];
 const blocks={deposit:[150,'Add working capital'],supplies:[12*unit,'Order 12 units'],service:[72,'Service equipment'],ad:[42,'Promote for two shifts']};
 if(!own(blocks,k))return;
 const [amount,title]=blocks[k],first=Math.max(v.first,G.day+Number(!!v.lock));
 const disabled=()=>k==='deposit'?G.cash+G.bank<amount:v.till<amount||(k==='supplies'?v.stock+12>limit352:k==='service'?v.quality>=100:v.ad>=first||v.lease&&first>v.end);
 if(disabled())return;
 confirmBox(title+'?',l.n+' · '+money(amount)+(k==='deposit'?' from savings, then cash.':' from your business till.'),()=>{
  if(operation352(l)!==v||disabled())return back();
  if(k==='deposit'){if(!jointPay(amount,'Fund counter · '+l.n))return back();v.till+=amount}
  else{v.till-=amount;if(k!=='supplies')v.expenses+=amount;if(k==='ad')v.ad=first+1;else if(k==='supplies')v.stock+=12;else v.quality=100}
  hudTimer=0;saveTimer=39;back();toast(title+' · '+money(amount),'var(--green)')
 },'Confirm')
}
const specialty352={
 gym:'Day pass|The treadmill cuts out while a guest is using it.|Stop use and call maintenance|Restart it for the next guest|The floor lead signs out the machine.',
 cafe:'Drink order|An oat milk drink is on the wrong pickup tray.|Remake and label the drink|Switch the lids|The right order goes to the guest.',
 diner:'Lunch rush|A customer says the order is missing an allergy note.|Check with the kitchen|Send the order as written|The kitchen confirms the allergy request.',
 arcade:'Play cards|The reader charged a family twice.|Check the register and credit it|Sell a replacement card|The family gets the missing credit.',
 agency:'Client records|A file was left open on a public screen.|Lock the screen and notify staff|Wait for the agent to return|The client’s records are secured.',
 studio:'Studio release|A client wants to use a session photo in an ad.|Check for a signed release|Assume approval|The producer clears usage rights first.'
};
function help352(l,v){
 if(!counterOpen(l)||v!==operation352(l)||v.help===G.day||p.q.length||base349()||G.task||!serviceOpen(l,G.h+.74)||G.h>=23.25)return;
 const role=sector352(l)[6],n=mix69(l.seq,G.day,G.seed),caseFile=specialty352[l.template]?.split('|')||local350[role].cases[n%4];
 const right=(n>>>7)%2,[detail,a,b,c,d]=options350(caseFile,right),day=G.day;
 const data={category:'service',speaker:'Shift lead · '+l.n,title:caseFile[0],parts:['Check in',caseFile[0],'Review with staff'],motions:['speaking','notes','speaking'],detail,choice:[a,b],yes:right,replies:[c,d],seconds:10.8};
 guardTime(.75,()=>livedStep('notes','Cover the counter',.75,0,closestFixture(['counter','desk','till','stylist']),data,()=>{
  if(operation352(l)!==v||v.help===day||p.lot!==l.id||G.day!==day)return;
  v.help=day;v.good=data.answer===right;v.rep=cl(v.rep+(v.good?5:-2),10,100);
  skill(careers[role][1],v.good?.3:.12);changeNeed({energy:-4});saveTimer=39;
  const text=v.good?'Good handoff. Service rating +5.':'Review the handoff with your lead. Service rating −2.';
  toast(text);msg(l.n,text)
 }))
}
function read352(g,v){
 if(!v?.units||typeof v.units!=='object')return null;
 const units={},history=[];let leased=false;
 for(const [id,x] of Object.entries(v.units)){
  const l=L[id],use=g.property.deeds[id]||'';if(!x||!own(L,id)||!suitable352(l,use)||x.id!==id||!!x.lease===!!use||(!use&&(leased||x.end<g.day)))continue;
  const first=int(x.first,g.day,1,g.day+1),end=use?0:first+6;if(!use&&end<g.day)continue;
  if(!use)leased=true;
  const y=units[id]={id,lease:!use,first,end,fee:int(x.fee,0,0,420),stock:int(x.stock,0,0,limit352),till:int(x.till,0,0,1e8),price:int(x.price,1,0,2),team:int(x.team,1,0,3),auto:!!x.auto,quality:int(x.quality,100,0,100),rep:int(x.rep,65,10,100),ad:int(x.ad,0,0,g.day+2),orders:int(x.orders,0,0,5),last:int(x.last,0,0,g.day-1),lock:null,help:int(x.help,0,0,g.day),good:!!x.good};
  y.profit=int(x.profit,0,-1e9,1e9);y.expenses=int(x.expenses,0,0,1e9);
  const a=x.lock;if(a&&a.day===g.day&&first<=g.day&&g.h+1e-7>=openHour352(l)){
   y.lock={day:g.day,price:int(a.price,1,0,2),demand:int(a.demand,0,0,500),capacity:int(a.capacity,0,0,150),sold:int(a.sold,0,0,limit352),pay:int(a.pay,0,0,1500),fixed:int(a.fixed,0,0,100),rate:int(a.rate,0,0,500),priceEach:int(a.priceEach,0,0,150),note:text(a.note,'Service',65),closed:!!a.closed,names:arr(a.names).slice(0,3).map(n=>text(n,'Relief',45)),team:int(a.team,0,0,3)}
   y.lock.wids=arr(a.wids).slice(0,3).map(id=>int(id,-1,-1,1e5));
  }
 }
 for(const h of arr(v.history).slice(0,48))if(h&&L[h.id]?.parcel){
  const row={id:h.id,day:int(h.day,1,1,g.day),note:text(h.note,'Service',65)};
  for(const k of ['sales','customers','pay','supplies','fixed','orders','payout','profit','restock','balance'])row[k]=int(h[k],0,k==='profit'?-2000:0,1e8);
  history.push(row)
 }
 return {units,history,next:0}
}
