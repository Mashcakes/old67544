// Driver-side Vylo. The next curb is also the goal used by the GPS and planner.
const goods351={ride:['Passenger','car'],meal:['Food delivery','bag'],parcel:['Parcel delivery','box']};
const riderTypes351=new Set([0,1,2,3,5,6,7,14,15,27,28,31,32,33,34,36,37,39,41,42,44,45,46,47,49]);
const door351=l=>l.entry||l;
const board351=()=>G.run351??={log:[]};
const driverLog351=()=>board351().log.filter(v=>v.owner===p.id);
const names351=['Sam','Jo','Drew','Dani','Nico','Kira','Jordan','Finley','Vera','Ayana','Yuri','Alma','Morgan','Lee','Ira','Robin'];
const brief351=t=>t.kind==='ride'?(t.seed%2?'Prefers a quiet ride':'Has a bag for the trunk'):t.kind==='meal'?(t.seed%2?'Contactless drop-off':'Hand over in person'):(t.seed%2?'Signature required':'Deliver to reception');
const user351=t=>names351[t.seed%names351.length]+' '+String.fromCharCode(65+(t.seed>>>7)%26)+'.';
const number351=t=>String(1000+(t.seed>>>3)%9000);
const final351=t=>t.i===t.steps.length-1;
const validSite351=k=>typeof k==='string'&&own(L,k)&&!L[k].parent67&&Number.isFinite(L[k].x);
const passengerFaces351=new WeakMap();
function passenger351(c){
 const t=G?.task,v=t?.partner351;if(!v||v.kind!=='ride'||t.ride!==c.id||!final351(t))return null;
 if(!passengerFaces351.has(v)){
  const r=rng(v.seed),gender=r()<.5?'man':'woman';
  const f=profile({name:user351(v),gender,age:21+(v.seed%45),look:pickSeed(r,[0,2,7,16,18,19]),hair:pickSeed(r,[0,1,2,4,6]),pal:{skin:pickSeed(r,swatches.skin),shirt:pickSeed(r,swatches.shirt)}});
  passengerFaces351.set(v,f)
 }
 return passengerFaces351.get(v)
}
function rating351(){const log=driverLog351().filter(v=>v.stars).slice(0,20);return log.length?log.reduce((n,v)=>n+v.stars,0)/log.length:5}
function can351(c,kind){
 if(!c||!c.own||c.removed||c.stored||c.stolen||c.pilot||c.loan||c.booking||c.flooded||c.claim||!CAR[c.type]?.pay||isOpenRide(c))return 'Use a roadworthy car you own.';
 if(kind==='ride'&&!riderTypes351.has(c.type))return 'Choose a passenger car with a rear seat.';
 if(vehicleTerm(c)<G.day)return 'Renew your registration.';
 if(c.hp<58||c.service<10)return 'Service this car first.';
 if(c.fuel<9)return electric(c)?'Charge the car first.':'Refuel the car first.';
 return ''
}
function issue351(kind,c,active=false){
 if(base349())return 'Get dressed first.';
 if(!active&&(G.task||G.rideJob||p.q.length||G.municipal.lesson||p.armed||inFacility()||exchange||inSurf()))return 'Finish your current activity first.';
 if(G.heat||G.accident||playerStop()||p.down||p.ward||G.surrender)return 'Resolve the emergency first.';
 if(!active&&(handUnit().data.charge<1||handUnit().data.found121>now()))return 'A charged phone is required to go online.';
 if(bac341()>.0001)return 'Vylo requires a sober driver.';
 if(!active&&G.flags.motives&&p.need.energy<12)return 'Rest before taking a trip.';
 if(p.f.age<(kind==='ride'?21:18))return kind==='ride'?'Vylo rides are 21+.':'Vylo deliveries are 18+.';
 if(!qualified('D'))return 'Valid Class D license needed.';
 if(kind==='ride'&&!qualified('P'))return 'Passenger endorsement required.';
 if(!active&&p.ride&&p.ride!==c?.id)return 'Step out or choose the current car.';
 if(abs(c?.s||0)>.4)return 'Come to a full stop.';
 return active?'':can351(c,kind)
}
// Use legal spaces selected by the same curb and door rules as hailed rides.
function curb351(l,c,parked){
 const spot=curbArrivals(c,door351(l),parked,false,true).filter(e=>e.walk<68&&canStand(sideSpot({...c,...e.here},1),.35)).sort((a,b)=>a.walk-b.walk)[0];
 return spot&&{x:spot.here.x,z:spot.here.z,a:spot.here.a}
}
function offers351(car){
 const c=car||{type:0,id:-1},from=car||outside(),wave=Math.floor(now()*2),m=quickMarket105(),done=board351().log;
 const parked=G.cars.filter(b=>b!==c&&!b.removed&&!b.ai&&!b.response&&!b.pilot&&!b.serviceRide&&!b.returnNav);
 const merchants=ownedLots().filter(l=>ownership(l)==='shop'&&serviceOpen(l)).map(l=>l.id);
 const dest=['salon','motel','shelter','outfit','theater','bodega','bank','gym','clinic','laundry','union','pier','beach','taxi','college','cafe','depot'];
 const available=k=>validSite351(k)&&publicStop(L[k])&&!L[k].private;
 const order=(list,seed,pt)=>[...new Set(list)].filter(available).map(k=>L[k]).sort((a,b)=>dist(a,pt)-dist(b,pt)+(mix69(seed,a.seq||1)%450)-(mix69(seed,b.seq||1)%450));
 const results=[];
 for(const [n,kind] of ['meal','parcel','ride'].entries()){
  const seed=mix69(G.seed,wave,351,n),ride=kind==='ride';if(done.some(e=>e.seed===seed))continue;
  const shops=kind==='meal'?['cafe','diner','bodega','harbor','mercado','union']:['post','cannery','depot','outfit','laundry','bodega','motel'];
  const stores=merchants.filter(k=>kind==='parcel'||['cafe','diner','market'].includes(L[k].template));
  const candidates=ride?order(dest,seed,from):[...order(stores,seed,from).slice(0,1),...order(shops,seed,from)].filter(l=>serviceOpen(l)&&serviceOpen(l,mod(G.h+.36,24),forDay(now()+.36)));
  let a,b,pick,drop;
  for(const l of candidates){pick=curb351(l,c,parked);if(pick){a=l;break}}
  if(!a)continue;
  const choices=order(dest,seed^211,a).filter(l=>l!==a&&dist(l,a)>135);
  const start=(seed>>>5)%Math.min(6,choices.length||1);
  for(const l of choices.slice(start).concat(choices.slice(0,start))){drop=curb351(l,c,parked);if(drop){b=l;break}}
  if(!b)continue;
  const approach=Math.round(routeLen(from,pick)),haul=Math.max(100,Math.round(routeLen(pick,drop))),meters=approach+haul;
  // On an accepted run use the same time conversion as a booked car. Walking to
  // the vehicle still uses the normal city clock. Do not include that in drive time.
  const eta=Math.ceil(8+cityMinutes105(meters/(m.rain||m.peak?5.5:7.5)+12));
  const walk=car&&!p.ride?Math.ceil(dist(outside(),car)*opt.timeScale/7.6)+6:0;
  const due=now()+(eta+walk+9)/60;
  const fare=ride?fare105(haul,'go',m):Math.round((kind==='meal'?6.5:8)*m.surge+.016*haul);
  const fee=Math.max(1,Math.round(.16*fare)),extra=Math.round(approach*.005),base=fare-fee+extra;
  results.push({kind,seed,wave,owner:p.id,from:a.id,to:b.id,pick,drop,meters,eta,due,base,fee,extra,fare})
 }
 return results
}
function steps351(v,c,first){
 const ride=v.kind==='ride',steps=[{...v.pick,id:v.from,label:(ride?'Meet '+user351(v):'Collect #'+number351(v))+' · '+L[v.from].n,action:'drive'},
  {...v.drop,id:v.to,label:(ride?'Drop off '+user351(v):'Deliver #'+number351(v))+' · '+L[v.to].n,action:'drive'}];
 if(first)steps.unshift(makeStep(c,'Enter '+vehicleTag(c),'ride'));
 return steps
}
function next351(t){
 const s=stepGoal();if(!s)return;
 if(!G.pin)G.pin={...coords(s),id:'',n:s.label};hudTimer=0;saveTimer=39;
 if(s.action==='drive')toast(s.label+' · Stop at the curb.');
}
function take351(v,c){
 if(!v||!G.cars.includes(c))return;
 const why=issue351(v.kind,c);if(why)return toast(why);
 if(Math.floor(now()*2)!==v.wave||v.owner!==p.id||board351().log.some(k=>k.seed===v.seed)||(v.kind!=='ride'&&!serviceOpen(L[v.from]))){redraw();return toast('That pickup changed. Review the new offers.')}
 const j={...v,km:c.km||0,condition:c.hp,accepted:now(),miss:0};
 const n=v.kind==='ride'?'Vylo ride':v.kind==='meal'?'Vylo food':'Vylo parcel';
 startTask({type:'partner351',n,ride:c.id,steps:steps351(v,c,p.ride!==c.id),fee:v.base,partner351:j});
 if(G.task?.partner351!==j)return;
 next351(G.task);useCharge(handUnit(),.1);saveTimer=39
}
function whyStop351(t){
 if(!t||t!==G.task||!t.partner351||t.partner351.owner!==p.id)return 'This offer is no longer active.';
 const c=car(),s=stepGoal();if(!c||c.id!==t.ride||s.action==='ride')return 'Get into the assigned vehicle.';
 if(!final351(t)&&t.partner351.kind!=='ride'&&!serviceOpen(L[t.partner351.from]))return 'Pickup closed. Cancel from the itinerary or return during business hours.';
 if(c.deck88||dist(c,s)>19)return 'Drive to the marked curb.';
 const why=issue351(t.partner351.kind,c,true);if(why)return why;
 const v=checkCurb(c);if(!curbOK61(v)&&!(v.bay&&!v.reason))return v.reason||'Pull over at a legal curb.';
 if(doorSide(c,1)!==1)return 'Clear the passenger side.';
 return ''
}
function transfer351(t,matched,expected=t?.i){
 if(!t||expected!==t.i)return;
 const why=whyStop351(t);if(why)return toast(why);
 const v=t.partner351;
 if(!matched){v.miss=1;saveTimer=39;redraw();return toast('Not a match. Check the pickup ticket again.')}
 const i=t.i;closeAll();useHands('packUp',1.7);advance((final351(t)?2:3)/60);
 if(t!==G.task||t.i!==i||p.down||G.heat||car()?.id!==t.ride)return;
 if(!final351(t)&&v.kind!=='ride'&&ownership(L[v.from])==='shop'&&typeof pickup352==='function')pickup352(L[v.from]);
 t.confirm351=true;nextStep();delete t.confirm351
}
function measured351(t){const c=G.cars.find(a=>a.id===t.ride);return Math.max(0,Math.round(((c?.km||0)-t.partner351.km)*1000))}
function note351(t,paid,tip,stars,cut=0){
 const v=t.partner351,b=board351();
 const rec={day:G.day,owner:p.id,kind:v.kind,seed:v.seed,from:v.from,to:v.to,paid,tip,fee:paid?v.fee:0,stars,cut,meters:measured351(t),mins:Math.round((now()-v.accepted)*60),late:now()>v.due,miss:!!v.miss};
 b.log.unshift(rec);b.log.length=Math.min(60,b.log.length);saveTimer=39;hudTimer=0;
 return rec
}
function cancel351(t){
 const s=stepGoal();if(G.pin&&s&&dist(G.pin,s)<1)G.pin=null;
 note351(t,0,0,final351(t)?2:0);if(final351(t)){stress(3);msg('Vylo','A driver is taking over your pickup. No pay for an unfinished trip.')}
}
function settle351(t){
 const v=t.partner351,c=car();if(G.task!==t||!c||t.ride!==c.id||v.owner!==p.id)return;
 const late=now()>v.due,damage=Math.max(0,v.condition-c.hp),stars=cl(5-(late?1:0)-v.miss-(damage>3?2:0),1,5);
 const tip=stars===5?1+(v.seed>>>12)%5:stars===4?(v.seed>>>5)%3:0;
 const paid=pay(v.base,t.n+' · '+user351(v));if(tip)transact(tip,'Vylo tip',true);
 const ride=v.kind==='ride';if(ride){G.stat.fares++;wish('fare')}else G.stat.deliveries++;
 skill('drive',ride?.32:.26);if(stars>=4)skill('social',.09);else stress(3);
 const rec=note351(t,paid+tip,tip,stars,Math.max(0,paid-v.base));G.task=null;G.score+=stars*17;
 banner('Trip complete · '+stars+'/5',money(rec.paid)+' earned'+(tip?' · includes '+money(tip)+' tip':''));
 msg('Vylo',user351(v)+' · '+(damage>3?'The ride was rough.':v.miss?'Please check the ticket first.':late?'Arrived later than planned.':'Thanks for the smooth handoff!')+' '+stars+'/5 · '+money(rec.paid));saveGame(AUTO,true)
}
function restore351(g,raw){
 const v=raw.run351;
 g.run351={log:arr(v?.log).filter(e=>e&&own(goods351,e.kind)&&own(g.people,e.owner)&&validSite351(e.from)&&validSite351(e.to)).slice(0,60).map(e=>({owner:e.owner,day:int(e.day,1,1,g.day),seed:int(e.seed,0,0,4294967295),kind:e.kind,from:e.from,to:e.to,stars:int(e.stars,0,0,5),paid:int(e.paid,0,0,1000),fee:int(e.fee,0,0,100),tip:int(e.tip,0,0,8),cut:int(e.cut,0,0,300),meters:int(e.meters,0,0,1e6),mins:int(e.mins,0,0,1e6),late:!!e.late,miss:!!e.miss}))};
 const t=raw.task,j=t?.partner351;if(!j||t.type!=='partner351'||g.task||g.active!==j.owner||!own(goods351,j.kind))return;
 const c=g.cars.find(k=>k.id===t.ride&&k.own&&!k.removed),seed=int(j.seed,0,0,4294967295);
 if(!c||g.run351.log.some(e=>e.seed===seed)||j.to===j.from||!validSite351(j.from)||!validSite351(j.to))return;
 const snap=(q,k)=>q&&Number.isFinite(q.x)&&Number.isFinite(q.z)&&dist(q,door351(L[k]))<70?{x:q.x,z:q.z,a:num(q.a)}:null;
 const pick=snap(j.pick,j.from),drop=snap(j.drop,j.to);if(!pick||!drop)return;
 const accepted=num(j.accepted,0,0,(g.day-1)*24+g.h),value={owner:j.owner,seed,from:j.from,to:j.to,pick,drop,kind:j.kind,accepted,due:num(j.due,accepted,accepted,accepted+72),km:num(j.km,0,0,c.km),condition:num(j.condition,100,0,100),miss:int(j.miss,0,0,1),base:int(j.base,1,1,500),fee:int(j.fee,0,0,100),meters:int(j.meters,0,0,1e6)};
 const steps=steps351(value,c,arr(t.steps).length===3);
 g.task={partner351:value,type:'partner351',ride:c.id,steps,time:0,elapsed:num(t.elapsed),serial273:int(t.serial273),n:text(t.n,'Vylo',30),fee:value.base,i:int(t.i,0,0,steps.length-1)}
}
function open351(tab='offers'){
 if(!appOn('Vylo')&&!G.task?.partner351)return show('phone',{store:true,want:'Vylo'});
 show('partner351',{tab:typeof tab==='string'?tab:'offers'})
}
function button351(){return `<button class="history106 driverLink351" ${action(()=>open351())}>${ic('car',16)}Drive</button>`}
function entry351(active=false,income=false){
 return tile('vylo',active?'Driver details':income?'Vylo earnings':'Drive with Vylo',active?'Pickup ticket, GPS and handoff':income?'Tips, mileage and ratings':'Deliver food & parcels or pick up riders',()=>open351(income?'earn':'offers'))
}
const go351=(title,fn,cls='',off=false)=>`<button type="button" class="do351 ${cls}" ${action(fn)} ${off?'disabled':''}>${title}</button>`;
function rates351(){const n=driverLog351().filter(v=>v.stars).length;return n?`<span>${ic('star',15)} ${rating351().toFixed(2)}</span>`:'<span>New driver</span>'}
// Use in-game dates, including a week that crosses July 1. For a later game
// year keep the final 2026 rate as a labelled simulation benchmark only.
const cents351=d=>date227(d).getTime()<Date.UTC(2026,6,1)?72.5:76;
function mileage351(v){return v.meters/1609.344*cents351(v.day)/100}
function earnings351(){
 const records=driverLog351(),start=G.day-mod(G.day-1,7),week=records.filter(e=>e.day>=start&&e.paid),sum=k=>week.reduce((n,v)=>n+v[k],0);
 const line=(n,v)=>`<div class="row351"><span>${n}</span><b>${v}</b></div>`;
 const total=sum('paid'),tip=sum('tip'),fee=sum('fee'),bonus=sum('cut'),amount=money(total+fee-tip-bonus);
 const distance=usDistance44(sum('meters')),estimate='$'+week.reduce((n,v)=>n+mileage351(v),0).toFixed(2);
 const copy=()=>editor228(null,0,{title:'Vylo · '+short227(start,true),body:`${week.length} paid trips · ${distance}\nFares: ${amount}\nService fees: ${money(fee)}\nTips: ${money(tip)}\nPerks: ${money(bonus)}\nPaid: ${money(total)}\nMileage reference: ${estimate} (2026 rates)`,color:3});
 const log=week.length?go351('Copy week to Jotpad',copy):'';
 return `<section class="money351"><small>This week · ${short227(start)} – ${short227(start+6)}</small><h1>${money(total)}</h1>${line('Fares & pickup pay',amount)}${line('Service fees','−'+money(fee))}${line('Tips',money(tip))}${bonus?line('Income perk',money(bonus)):''}${line('Trip odometer',distance)}${line('Mileage reference',estimate)}</section><article><details><summary>2026 mileage & records</summary><p>Paid trips count miles from acceptance. The US business mileage benchmark is 72.5¢/mi through June and 76¢/mi from July. Palmera keeps 76¢ for later years. This estimate is not a payout, tax bill or extra fuel charge.</p></details><p>Track side income and expenses. Earnings are before taxes and fuel.</p>${log}</article><h2>Recent trips</h2>${records.map(v=>`<article>${line(goods351[v.kind][0],v.paid?money(v.paid):'Canceled')}<p>${esc(L[v.from].n)} → ${esc(L[v.to].n)}</p><small>${short227(v.day)} · ${usDistance44(v.meters)} · ${v.mins} min${v.stars?' · '+v.stars+'/5':''}${v.tip?' · '+money(v.tip)+' tip':''}${v.late?' · Late':''}${v.miss?' · Ticket rechecked':''}</small></article>`).join('')||'<p>Complete a ride or delivery to see your first receipt.</p>'}`
}
function ticket351(t){
 const j=t.partner351,final=final351(t),s=stepGoal(),ride=j.kind==='ride',why=whyStop351(t),mins=Math.round((j.due-now())*60),id=number351(j);
 const map=()=>{G.pin={...coords(s),id:'',n:s.label};saveTimer=39;closeAll();toast(s.label+' · GPS set')};
 const handoff=ride?'End ride':j.kind==='meal'?(j.seed%2?'Leave at the door':'Hand to customer'):(j.seed%2?'Collect signature':'Hand to reception');
 const idx=t.i,pick=ride?'Confirm '+esc(user351(j)):'Collect #'+id;
 const choices=[go351(final?handoff:pick,()=>transfer351(t,true,idx),'primary351')];
 if(!final){
  const other=ride?'Confirm '+esc(user351({seed:j.seed+117})):'Collect #'+(1000+(+id+153)%9000);
  choices.splice((j.seed>>>3)%2,0,go351(other,()=>transfer351(t,false,idx),'primary351'))
 }
 const hint=final?'Complete the handoff to receive your payout.':ride?'Match the rider’s name before starting.':'Match the four digits on your pickup ticket.';
 return `<article class="now351"><small>${esc(t.n)} · ${money(j.base)} + tips</small><h1>${esc(s.label)}</h1><p>${esc(user351(j))} · ${brief351(j)}</p><div class="row351"><b>Target · ${usClock44(j.due)}</b><span>${mins<0?'Late':mins+' min left'}</span></div></article><article><h2>${s.action==='ride'?'Start at your car':final?'Drop-off':'Pickup'}${ride?'':' · #'+id}</h2>${why?`<p>${esc(why)} ${s.action==='ride'?'':'Stop safely within 62 ft of the marked curb.'}</p>`:`<p>${hint}</p><div class="actions351">${choices.join('')}</div>`}<div class="actions351">${go351('Set GPS',map,why?'primary351':'')}${go351('Itinerary',()=>show('route273'))}</div></article>`
}
V.partner351=o=>{
 const task=G.task?.partner351&&G.task;if(!task){const issue=power305(handUnit());if(issue)return issue}
 const tab=o.tab==='earn'?'earn':'offers',change=k=>{o.tab=k;redraw()};
 const nav=`<nav>${['offers','earn'].map(k=>go351(k==='earn'?'Earnings':task?'Active trip':'Offers',()=>change(k),k===tab?'chosen351':'')).join('')}</nav>`;
 let body='';
 if(tab==='earn')body=earnings351();else if(task)body=ticket351(task);else{
  const fleet=G.cars.filter(c=>c.own&&!c.removed&&!c.stored&&!isOpenRide(c)&&CAR[c.type].pay),c=car()||fleet.find(c=>c.id===o.ride)||fleet.find(c=>!can351(c,'ride'))||fleet[0];
  const offers=offers351(c),market=quickMarket105();
  const vehicle=c?`<div class="car351">${carArt106('go',c.col)}<div><b>${esc(CAR[c.type].n)}</b><small>${c.hp.toFixed(0)}% condition · ${Math.floor(c.fuel)}% ${electric(c)?'charge':'fuel'}</small></div>${!p.ride&&fleet.length>1?go351('Switch',()=>{o.ride=fleet[(fleet.indexOf(c)+1)%fleet.length].id;redraw(true)}):''}</div>`:`<p>You’ll need to bring your own car.</p>`;
  const tiles=offers.map(v=>{
   const [kind,icon]=goods351[v.kind],reason=issue351(v.kind,c),price=money(v.base);
   const address=(k,label)=>`<div class="point351"><i></i><div><b>${esc(L[k].n)}</b><small>${label} · ${esc(district(L[k].x,L[k].z))}</small></div></div>`;
   return `<article><header>${ic(icon,18)}<b>${kind}</b><strong>${price}</strong></header>${address(v.from,'Pickup')}${address(v.to,'Drop-off')}<div class="row351"><span>${usDistance44(v.meters)} · ~${v.eta} min</span><span>${brief351(v)}</span></div><details><summary>Pay breakdown</summary><p>${money(v.fare)} fare + ${money(v.extra)} pickup pay − ${money(v.fee)} service fee. Tips and perks extra. Target ${usClock44(v.due)}.</p></details>${reason?`<p class="issue351">${esc(reason)}</p>`:''}${reason.includes('endorsement')||reason.includes('license')?go351('View credentials',()=>show('credentials',{focus:v.kind==='ride'?'P':'D'})):go351('Accept · '+price,()=>take351(v,c),'primary351',!!reason)}</article>`
  }).join('');
  body=`<section class="demand351"><h1>Drive & deliver</h1><span>${esc(market.reason)}</span>${market.surge>1?`<b>${market.surge.toFixed(1)}×</b>`:''}</section>${vehicle}${base349()?go351('Get dressed',()=>show('dressing349')):''}<div class="row351"><h2>Nearby requests</h2><small>Next · ${usClock44((Math.floor(now()*2)+1)/2)}</small></div>${tiles||'<p>No curbside offers right now. Check again after the next half hour.</p>'}<p>Palmera partner rules: registered vehicle, sober driver, 18+ for deliveries. Passenger work requires a Class P endorsement and age 21+. Tips depend on timing, service and safe driving.</p>`
 }
 return shell106(`<div class="vtBody106 pad351">${nav}${body}</div>`,{cls:'partner351',extra:`<div class="rating351">${rates351()}</div>`})
};
