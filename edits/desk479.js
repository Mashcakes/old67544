// Tessa Respray service desk. A shop does not fix a car the instant a button
// is pressed: an advisor writes it up, a technician inspects it point by
// point, the customer approves a priced line with labour and parts, the car
// goes into a bay for the hours on the estimate, and an invoice comes back.
// Every reading on the inspection is the car's own simulated state. Prices
// are the shop's existing prices, split into labour and parts, not raised.
const rate479=96;
const odo479=c=>G.modern.miles?Math.round((c.km||0)/1.609344).toLocaleString('en-US')+' mi':Math.round(c.km||0).toLocaleString('en-US')+' km';
const order479=c=>'RO-'+String(G.day).padStart(3,'0')+String(c.id).padStart(3,'0');
function inspect479(c){
 const rows=[],add=(name,level,reading,advice='')=>rows.push({name,level,reading,advice});
 const service=c.service??100,ev=electric(c);
 add(ev?'Coolant, brake fluid & filters':'Engine oil & fluids',service<25?2:service<55?1:0,ev?'Service life '+Math.round(service)+'%':'Oil life '+Math.round(service)+'%',service<55?'Full service':'');
 const dented=(c.panels290||[]).filter(v=>v>0).length;
 add('Body & paint',c.hp<60?2:c.hp<100?1:0,Math.round(c.hp)+'%'+(dented?' · '+dented+' panel'+(dented>1?'s':'')+' marked':''),c.hp<100?'Collision repair':'');
 if(four295(c)){
  const set=c.rubber295;
  if(!set)add('Tires',0,'10/32 in · '+target295(c,0)+' psi all round');
  else{
   let worst=0;const read=set.map((t,i)=>{const s=severity295(settle295(t,now()));worst=Math.max(worst,s);return Math.round(2+t.life*.08)+'/32 '+psi295(t,target295(c,i))+' psi'+(t.leak?' leak':'')});
   add('Tires · FL FR RL RR',worst>=2?2:worst,read.join(' · '),worst?'Tires & air':'')
  }
  const pull=alignment435(c);
  add('Steering & alignment',pull>=.55?2:pull>.22?1:0,pull>=.55?'Wheel mount bent':pull>.22?'Pulls off centre':'Tracks straight',pull>.22?'Body & suspension':'')
 }
 let lamps=0;for(const rear of [false,true])for(const side of [-1,1])if(brokenLight290(c,rear,side))lamps++;
 add('Lamps',lamps?2:0,lamps?lamps+' out':'All working',lamps?'Collision repair':'');
 if(!isOpenRide(c))add('Airbags',c.bag385?2:0,c.bag385?'Deployed · module and bag to replace':'Ready',c.bag385?'Collision repair':'');
 if(!footPowered(c))add(ev?'High-voltage battery':'Fuel',c.fuel<12?1:0,Math.round(c.fuel)+'%'+(ev?' charge':''));
 if(c.own){
  const clean=storageFor(c).clean??100,dust=c.build?.dust||0;
  add('Cabin & finish',clean<35||dust>70?1:0,'Cabin '+Math.round(clean)+'% · road film '+Math.round(dust)+'%',clean<35||dust>70?'Wash or detail':'');
  const due=G.municipal?.fleet?.[c.id];
  if(due!=null)add('Registration',due<G.day?2:due-G.day<=5?1:0,due<G.day?'Expired':'Valid · '+(due-G.day)+' days left')
 }
 return rows
}
function report479(c){
 const rows=inspect479(c),count=k=>rows.filter(r=>r.level===k).length,word=['OK','Soon','Now'];
 return `<section class="sheet479" aria-label="Multi-point inspection"><header><b>Multi-point inspection</b><span><i class="lv0"></i>${count(0)} <i class="lv1"></i>${count(1)} <i class="lv2"></i>${count(2)}</span></header>${rows.map(r=>`<div class="row479 lv${r.level}"><i class="lv${r.level}" aria-hidden="true"></i><div><b>${esc(r.name)}</b><small>${esc(r.reading)}</small></div><em>${word[r.level]}${r.advice?' · '+esc(r.advice):''}</em></div>`).join('')}</section>`
}
function ticket479(c){
 const cover=G.cover&&c.own;
 return `<section class="ticket479"><div><small>Repair order</small><b>${order479(c)}</b></div><div><small>Vehicle</small><b>${esc(CAR[c.type].n)}</b></div><div><small>Plate</small><b>${esc(plate62(c))}</b></div><div><small>Odometer</small><b>${odo479(c)}</b></div><div><small>Customer</small><b>${esc(p.f.name)}</b></div><div><small>Advisor</small><b>Tessa · ${money(rate479)}/h${cover?' · Harbor Mutual on file':''}</b></div></section>`
}
// Labour is a little over half of a job; the rest is parts and materials.
function split479(price){
 const hours=cl(Math.round(price*.55/rate479*10)/10,.3,6),labour=Math.min(price,Math.round(hours*rate479*.98));
 return {hours,labour,parts:price-labour,mins:Math.round(hours*60)}
}
const quote479=price=>{const s=split479(price);return money(price)+' · '+(s.hours>=1?s.hours.toFixed(1)+' h':s.mins+' min')};
function job479(c,o,label,price,commit,note=''){
 const s=split479(price),me=p;
 if(G.cash<price)return toast('That is '+money(price)+'. You have '+money(G.cash)+'.');
 if(p.q.length)return toast('Finish what you are doing first.');
 confirmBox(label+'?',`${order479(c)} · Labour ${s.hours.toFixed(1)} h at ${money(rate479)}/h ${money(s.labour)} · Parts and materials ${money(s.parts)} · Total ${money(price)}. The car is in the bay for about ${s.mins} minutes.${note?' '+note:''}`,()=>{
  if(!G.cars.includes(c)||G.cash<price)return back();
  if(!p.lot)p.a=angle(p,c);
  const live={category:'solo',title:label,parts:['Write-up','In the bay','Quality check'],motions:['notes','garageWork','garageWork'],outdoors:!p.lot,seconds:cl(2.4+s.hours*2.2,3.2,9)};
  livedStep('garageWork',label,s.hours,price,null,live,()=>{
   if(p!==me||!G.cars.includes(c)||c.removed&&!c.stored||inOtherUse(c)||G.heat||!spend(price,label))return toast('Work order cancelled. Nothing was charged.');
   commit();saveTimer=38;hudTimer=0;
   show('garage',{id:c.id,col:o.col||c.col,done479:{label,price,...s}})
  })
 },'Approve · '+money(price))
}
function receipt479(o){
 const d=o.done479;if(!d)return '';
 return `<section class="paid479" role="status"><b>Invoice paid · ${esc(d.label)}</b><small>Labour ${d.hours.toFixed(1)} h ${money(d.labour)} · Parts ${money(d.parts)} · Total ${money(d.price)} · Keep it for insurance or resale.</small></section>`
}
// The owner's side: one line of the same inspection on each vehicle card.
function health479(c){
 if(isOpenRide(c))return '';
 const rows=inspect479(c),now=rows.filter(r=>r.level===2),soon=rows.filter(r=>r.level===1);
 const text=now.length?now.map(r=>r.name.split(' · ')[0]).slice(0,2).join(', ')+' need attention':soon.length?soon.map(r=>r.name.split(' · ')[0]).slice(0,2).join(', ')+' due soon':'No items due';
 return `<div class="health479 lv${now.length?2:soon.length?1:0}"><i class="lv${now.length?2:soon.length?1:0}"></i><span>Vehicle health · ${esc(text)} · ${odo479(c)}</span></div>`
}
