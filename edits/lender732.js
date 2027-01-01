// Palmera Trust uses its own fictional contract terms. A lender hold is
// distinct from a police impound, a garage slot, a job loaner or a shop bay.
const trust732=()=>G.recovery732??={cars:[],homes:[],balance:0,history:[]};
const autoNotes732=()=>trust732().cars.filter(q=>!q.local);
const asset732=q=>G.cars.find(v=>v.id===q.id);
const fee732=240,grace732=21,sale732=14;
const late732=q=>q.missed?Math.max(0,G.day-(q.since??G.day)):0;
const pause732=q=>q.review>G.day;
const order732=q=>q.missed>0&&!q.held&&!pause732(q)&&late732(q)>=grace732;
const date732=day=>short227(day,true);
function readLate732(q,v,day){
 if(!v)return;
 q.review=int(v.review,0,0,day+35);
 if(q.missed){q.since=int(v.since,day,-730,day);q.notice=int(v.notice,0,0,6);if(v.filed)q.filed=int(v.filed,day,1,day)}
}
function read732(g,raw){
 const b=raw.recovery732;
 if(g.town.loan)readLate732(g.town.loan,raw.town?.loan,g.day);
 if(!b)return;
 const r=g.recovery732={cars:[],homes:[],balance:int(b.balance,0,0,1e9),history:arr(b.history).slice(-22).map(v=>text(v,'',320)).filter(Boolean)};
 for(const v of arr(b.cars).slice(0,96)){
  const c=v&&g.cars.find(c=>c.id===v.id),local=!!v?.local;
  if(!c||local===c.own||local&&v.local!=='d'+c.id||lightRide(c)||c.loan||r.cars.some(w=>w.id===c.id)||!(v.owed>0))continue;
  const owed=int(v.owed,1,1,1e7),initial=int(v.initial,owed,1,1e7);
  const q={id:c.id,owner:g.house.includes(v.owner)?v.owner:g.active,local:local?v.local:'',owed,initial,term:int(v.term,60,12,72),rate:num(v.rate,6.9,0,22),down:int(v.down,0,0,1e7),payment:int(v.payment,1,1,1e6),due:int(v.due,g.day+30,1,g.day+90),missed:int(v.missed,0,0,owed),auto:v.auto!==false};
  readLate732(q,v,g.day);
  if(v.held&&c.removed&&!c.stored&&!c.bay710&&!c.claim&&!c.booking&&!c.pilot&&!g.municipal.parking.jobs163.some(j=>j.id===c.id))q.held=int(v.held,g.day,1,g.day);
  r.cars.push(q)
 }
 if(b.check!=null)r.check=num(b.check,(g.day-1)*24+g.h,0,g.day*24+2);
}
function quote732(id,price,term){
 const used=!!CAR[id].used,down=Math.ceil(price*(used?.2:.15)),initial=price-down,rate=used?8.4:6.9,i=rate/1200;
 const payment=Math.ceil(initial*i/(1-Math.pow(1+i,-term)));
 return {initial,down,term,payment,rate}
}
const terms732=v=>money(v.down)+' down. Finance '+money(v.initial)+' at '+v.rate+'% APR. Up to '+v.term+' payments of '+money(v.payment)+' every 30 days, savings first, then cash. Unpaid for 21 days: recovery possible. $240 recovery fee. Sale after 14 days unless reinstated.';
function issue732(id,fee,signing=false){
 if(!signing&&signIssue358())return signIssue358();
 if(p.f.age<18||!residentCard().card||!has652('id'))return 'Bring your resident ID. Applicants must be at least 18.';
 if(lightRide({type:id})||[8,11,18].includes(id)||G.cars.length>=390)return 'Vehicle financing unavailable.';
 if(G.town.loan?.missed||trust732().balance||autoNotes732().some(q=>q.missed||q.held))return 'Bring past-due accounts current at Palmera Trust first.';
 if(autoNotes732().length>=3)return 'Three active auto loans. Pay one off before applying.';
 return G.bank+G.cash<fee?'Not enough cash and savings for this down payment.':''
}
function sign732(c,quote){
 const q={...quote,id:c.id,owner:p.id,local:'',owed:quote.initial,due:G.day+30,missed:0,auto:true};trust732().cars.push(q);
 write358('finance','motor:'+c.id,vehicleTag(c)+' · installment sale','Palmera Trust',q.down,terms732(q)+' You may owe a remaining balance after sale. Surplus goes to savings.',0,'paper');
 bankNote732(q,'Contract signed. First payment '+money(q.payment)+' on '+date732(q.due)+'. Manage AutoPay in Bank.');ensure652()
}
function log732(line){const r=trust732();r.history.unshift(short227(G.day)+' · '+line);r.history.length=Math.min(22,r.history.length);saveTimer=39}
function bankNote732(q,line){
 if(q.local)return;
 const c=asset732(q),note=(c?vehicleTag(c):'Auto account')+' · '+line;
 line421(q.owner,'Palmera Trust',note);log732(note);hudTimer=0
}
function settled732(q){delete q.since;delete q.notice;delete q.filed;delete q.review}
function close732(q){
 const b=trust732(),i=b.cars.indexOf(q);if(i<0)return;
 b.cars.splice(i,1);if(!q.local)endDoc358('finance','motor:'+q.id,q.owed?'Closed after sale':'Paid off');saveTimer=39
}
function post732(q,n){
 const c=asset732(q),fee=q.held?fee732:0;
 if(!c||!trust732().cars.includes(q)||n<=0||n>q.owed||fee&&n<q.missed)return false;
 const amount=n+fee,lot=q.local&&q.held?bay163(c):null;
 if(q.local){
  if(q.held&&!lot||cashOn(q.local)<amount||civilSpend(q.local,amount)!==amount)return false
 }else if(!jointPay(amount,'Motor loan · '+plate62(c)))return false;
 q.owed-=n;q.missed=Math.max(0,q.missed-n);
 if(q.held){
  delete q.held;secure163(c,lot);if(!q.local)bays212();q.due=Math.max(q.due,G.day+1);
  bankNote732(q,'Released to home storage. Recovery fee paid.')
 }
 if(!q.missed){
  if(q.since!=null)bankNote732(q,'Arrears cleared. Any recovery order is canceled.');settled732(q)
 }
 if(!q.owed){bankNote732(q,'Paid in full. Lien released.');close732(q)}
 saveTimer=39;hudTimer=0;return true
}
function clearSite732(c,agent=false){
 if(!c||c.removed||c.stored||c.bay710||c.stolen||c.theft594||c.apron729||c.deck88||c.returnNav||c.record722?.due||blocked729(c)||!unattended162(c)||inSalt(c)||c.flooded||G.heat||G.accident)return false;
 if(!agent&&!p.lot&&dist(c,p)<12)return false;
 // No entry into a building or occupied driveway, no involvement in a stop.
 if(homeBay(c)||drivewayRule(c)||lane701(c)||streetStops.some(s=>s.driver===c||s.unit===c))return false;
 return !walkers.some(a=>!a.gone&&!a.lot&&!a.ride&&dist(a,c)<2.35)&&!people().some(a=>a!==p&&!a.gone&&!a.lot&&!a.ride&&dist(a,c)<3)
}
function personal732(c){
 // No personal goods are sold with the car. All stacks and object addresses
 // are moved, not copied; a folded bag is no longer stowed in this trunk.
 const cargo=storageFor(c),kit=bagLocations(),prefix='car:'+c.id+':';
 for(const side of ['glove','cabin','trunk']){
  for(const [k,n] of Object.entries(cargo[side]))if(n>0)kit.shelf[k]=(kit.shelf[k]||0)+n;
  cargo[side]={}
 }
 for(const [k,id] of Object.entries(kit.stowed))if(id===c.id)delete kit.stowed[k];
 const s=things652();
 for(const key of Object.keys(s.cash))if(key.startsWith(prefix)){s.cash.shelf=(s.cash.shelf||0)+s.cash[key];delete s.cash[key]}
 for(const key of Object.keys(s.box))if(key.startsWith(prefix))delete s.box[key];
 for(const v of s.objs)if(v.at.startsWith(prefix))v.at='shelf';
 for(const a of Object.values(s.wallets||{}))if(a.key?.startsWith(prefix))a.key='shelf';
 for(const a of Object.values(s.left||{}))if(a.key?.startsWith(prefix))a.key='shelf';
 for(const [id,at] of Object.entries(s.port699||{}))if(at.startsWith(prefix))s.port699[id]='shelf';
 cargo.air=false
}
function recover732(q,agent=false){
 const c=asset732(q);
 if(!trust732().cars.includes(q)||!order732(q)||!clearSite732(c,agent))return false;
 personal732(c);delete parkingBook().parked[c.id];relock730(c);
 Object.assign(c,{s:0,removed:true,stored:false,vacant:true,door:0});q.held=G.day;
 bankNote732(q,'Foundry Recovery has the car. Belongings returned to home shelves at no cost. Open Bank to reinstate or redeem before sale on '+date732(G.day+sale732)+'.');
 if(!q.local){recordCase('Foundry Recovery',vehicleTag(c),'Lender hold · not a police impound');toast('Lender hold · see Bank','var(--gold)')}
 saveTimer=39;hudTimer=0;return true
}
function saleBalance732(net,label){
 const db=trust732();if(net>0)bankChange(net,label+' · surplus');else if(net<0)db.balance-=net;
 return net>0?money(net)+' surplus returned to savings.':net<0?money(-net)+' remains due in Bank.':'No balance remains.'
}
function auction732(q,c){
 if(!q.held||!c.removed||c.stored||c.bay710||G.day<q.held+sale732)return;
 const value=Math.round(carValue(c.type)*cl(.73-(100-c.hp)*.0048-c.km/9e5,.12,.78)),net=value-q.owed-fee732;
 if(q.local){
  if(net>0)civilEarn(q.local,net);
  else if(net<0){const r=recordOf(q.local);if(r)r.debt=(r.debt||0)-net}
 }else{
  bankNote732(q,'Sold for '+money(value)+'. Payoff '+money(q.owed)+' plus '+money(fee732)+' costs. '+saleBalance732(net,'Vehicle sale'));
  closeRisk358('auto:'+c.id);delete G.municipal.fleet[c.id];c.own=false;
  for(const o of [...things652().objs])if(o.t==='car'&&o.ref===c.id)drop652(o)
 }
 close732(q);hudTimer=0
}
function due732(q){
 const c=asset732(q);if(!c||c.own===!!q.local){close732(q);return}
 if(q.held){
  if(q.local&&cashOn(q.local)>=q.missed+fee732+80&&post732(q,q.missed))return;
  if(G.day===q.held+sale732-3)bankNote732(q,'Sale in three days. Reinstate in Bank to stop the sale.');
  if(G.day>=q.held+sale732)auction732(q,c);return
 }
 if(G.day===q.due-3&&!q.missed)bankNote732(q,money(Math.min(q.payment,q.owed+Math.floor(q.owed*q.rate/1200)))+' due '+date732(q.due)+(q.auto?' · AutoPay on.':' · AutoPay off.'));
 if(G.day>=q.due){
  const day=q.due;q.owed+=Math.floor(q.owed*q.rate/1200);q.due+=30;
  q.missed=Math.min(q.owed,q.missed+q.payment);q.since??=day;
  if(!q.local&&q.auto&&G.cash+G.bank>=q.missed){if(!q.notice)delete q.since;post732(q,q.missed);return}
 }
 if(!q.missed)return;
 if(q.local&&cashOn(q.local)>=q.missed+80&&post732(q,q.missed))return;
 const days=late732(q),n=days>=grace732?4:days>=15?3:days>=7?2:1;
 if(!pause732(q)&&n>(q.notice||0)){
  q.notice=n;
  bankNote732(q,(n===4?'Recovery authorized. ':n===3?'Final notice. ':n===2?'Payment reminder. ':'Payment missed. ')+money(q.missed)+' past due. '+(n===4?'Pay in Bank before collection.':'Cure by '+date732(q.since+grace732)+' or request a review in Bank.'))
 }
}
function follow732(){
 const b=trust732();delete b.check;
 for(const q of b.cars){
  if(!order732(q))continue;
  // A local field ticket gets a five-day window before the offscreen unit.
  if(q.local&&late732(q)<grace732+5)continue;
  if(!recover732(q))b.check=now()+1
 }
 const q=G.town.loan;if(q?.filed&&!pause732(q)&&G.day>=q.filed+45&&!foreclose732(q))b.check=now()+1
}
function next732(){
 for(const q of [...trust732().cars])due732(q);
 follow732()
}
