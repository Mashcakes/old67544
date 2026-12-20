function tempNow(){return Math.round(24+sin((G.h-9)*PI/12)*4.5+sin(G.day*.75)*2+(G.weather==='Rain'?-5:G.weather==='Haze'?3:0))}
function readiness(a=p){
 if(!G.flags.biology)return 92;
 let {need:n,bio:b}=a;
 return int(n.energy*.32+n.food*.118+n.water*.116+n.comfort*.056+(100-b.stress)*.19+b.nutrition*.11+a.hp*.09-b.debt*1.1-b.load*.079-b.injury*.47-(b.ill?9:0)+Math.min(3,b.caffeine),65,5,100)
}
function wellness(dt,sleep,a){
 let b=a.bio,n=a.need,t=tempNow(),outside=!a.lot&&!a.ride,heavy=[0,2,3,6,8,14,20,21,25].includes(a.f.look);
 let heat=outside&&t>27,wind=outside&&G.weather==='Rain',protectedNow=!outside||!heat&&!wind;
 b.exposure=cl(b.exposure+(protectedNow?-13:heat&&heavy?11:wind&&!heavy?13:5)*dt,0,100);
 b.nutrition=cl(b.nutrition-dt*(sleep?.58:1.24),0,100);
 b.load=cl(b.load+dt*(sleep?-10:b.sore>0?2.6:-1.9),0,100);
 if(b.injury>0){
  let rate=(sleep?1.72:.59)*(.5+n.food*.005)*(.7+b.nutrition*.004)*(.72+n.water*.003);
  b.injury=Math.max(0,b.injury-dt*rate);n.comfort=cl(n.comfort-dt*Math.min(3,b.injury*.17),0,100);
  if(!b.injury)moodlet('calm','I’m moving comfortably again.',3,34,a,true)
 }
 if(sleep&&n.food>34&&n.water>32)a.hp=cl(a.hp+dt*(1+b.nutrition*.014),0,100);
 if(!sleep&&G.flags.motives){
  if(heat){n.water=cl(n.water-dt*(heavy?1.58:.77),0,100);n.hygiene=cl(n.hygiene-dt*(heavy?1.3:.71),0,100)}
  if(b.exposure>30)n.comfort=cl(n.comfort-dt*1.4,0,100);
  if(b.load>64||b.nutrition<24)n.energy=cl(n.energy-dt*1.17,0,100);
  if(b.digestion>65)n.bladder=cl(n.bladder-dt*1.1,0,100);
  if(b.nutrition>69&&b.load<30&&n.water>50&&n.energy>56)a.hp=cl(a.hp+.71*dt,0,100);
  if((G.h>=23||G.h<5)&&b.caffeine>1.4)stress(dt*.65,a);
 }
 b.alert=readiness(a)
}
function healthSummary(){let b=p.bio;
 if(!G.flags.biology)return 'Body rhythms are disabled.';
 if(b.injury>.05)return 'Recovering from an impact. About '+Math.ceil(b.injury/1.25)+' hours of rest or a visit to the clinic will help.';
 if(b.nutrition<30)return 'Meals have been irregular. Cook a recipe or have some fresh produce.';
 if(b.exposure>30)return 'Weather exposure is affecting comfort. Spend some time indoors.';
 if(b.load>62||b.debt>6)return 'Fatigue is building. Rest before work or class to improve focus.';
 return 'Readiness affects learning, work performance and stamina recovery.'
}
function restHour(){closeAll();advance(1,p);changeNeed({energy:16,comfort:13});p.bio.stamina=100;toast('Rested for an hour · '+readiness()+'% readiness','var(--green)')}
function degreeRate(skillName){return G.uni?.grad?(G.uni.deptSkill===skillName?1.25:1.1):1}
function stock(id,k){
 let key=id+':'+k;if(!own(G.stocks,key)){
  let rr=rng(G.seed+(L[id]?.seq||0)*217+G.day*77+Object.keys(ITEMS).indexOf(k)*39);
  G.stocks[key]=int(rr(4,12))+(id==='market'?3:0)
 }return G.stocks[key]
}
function setStock(id,k,n){G.stocks[id+':'+k]=cl(n,0,200)}
function shelfFactor(id,k){
 if(!id)return 1;
 let base=id==='market'?.92:L[id]?.template==='cafe'?1.06:1;
 if(G.weather==='Rain'&&['fish','fruit','groceries'].includes(k))base+=.08;
 return base*(stock(id,k)<3?1.1:1)
}
function cityReport(){
 G.bulletin=[{headline:G.weather+' skies · '+tempNow()+'°C',more:G.weather==='Rain'?'Wet roads mean slower trips, higher fares and longer braking distances. Light clothing gets wet faster.':'Peak traffic runs 07:00–09:00 and 16:30–19:00 on weekdays. Light clothing is more comfortable in hot weather.',icon:G.weather==='Rain'?'rain':'sun'},
 {headline:'Market prices · '+Math.round(G.market*100)+'%',more:(G.market<1?'Local prices are below normal. ':G.market>1?'Retail prices are up. ':'Prices are holding steady. ')+'Stocks replenish each morning. The main market discounts supplies by 8%.',place:'market',icon:'money'}];
 if(G.event)G.bulletin.unshift({headline:G.event.n,more:L[G.event.id].n+' · 12:00–22:00. Meet neighbors and build trust.',place:G.event.id,icon:'people'});
 if(schoolDay())G.bulletin.push({headline:'Westgate University',more:'Weekday lecture, seminar and lab at 09:00, 13:00 and 17:00. Enroll by phone and join a society to meet classmates.',place:'college',icon:'book'});
 let wage=G.ledger.filter(e=>e.day===G.day-1).reduce((a,b)=>a+b.v,0);if(G.day>1)G.bulletin.push({headline:'Yesterday’s cash flow',more:(wage<0?'Net spending ':'Net income ')+money(abs(wage))+'. Outstanding household bills: '+money(G.bills)+'.',icon:'file'});
 G.newsDay=G.day
}
function premium(){return 12+Math.min(38,G.points*2)}
function dailyCity(){
 G.stocks={};
 if(G.cover){let cost=premium();if(cost<=G.cash){spend(cost,'Motor cover');G.premium=cost}else{G.cover=false;msg('Palmera Trust','Your vehicle cover lapsed due to insufficient funds.')}}
 if(G.flags.socialEvents){
  for(let a of people()){
   if(a===p||a.ward||a.down||G.house.includes(a.id))continue;
   const r=relation(a.id);
   if(r.met&&r.trust>30&&now()-r.last>52&&Math.random()<.18)msg(a.f.name,'It’s been a while. I’ll be around '+L[DEF[a.id].hang].n+' after my shift if you want to catch up.');
   if(r.tension>20)r.daily-=2;
   if(r.trust>20&&now()-r.last>96&&r.status!=='Married')r.trust=cl(r.trust-.75,-100,100);
  }
 }
}
function budgetView(){
 let due=G.fines.filter(f=>!f.paid).reduce((a,b)=>a+b.amount,0),tuition=Object.values(G.students).reduce((n,t)=>n+(t?.balance||0),0);
 let out=G.ledger.filter(v=>v.day===G.day).reduce((a,b)=>a+b.v,0),balance=G.cash+G.bank-G.bills-due-tuition;
 return `<hr><h3>Household budget</h3><div class="box"><div class="between"><strong>After all commitments</strong><b class="${balance<0?'bad':'good'}">${money(balance)}</b></div><p class="program-desc">Today’s net cash flow: ${out>=0?'+':''}${money(out)}<br>Rent &amp; bills ${money(G.bills)} · tuition ${money(tuition)} · tickets ${money(due)}</p><div class="flex">${due?btn('Pay tickets',()=>show('file',{}),'small'):''}${G.uni?.balance?btn('University',()=>show('uni',{tab:'record'}),'small'):''}</div></div><div class="listrow"><div><b>Motor cover</b><br><small>${money(premium())} / day · 60% of accidental damage charges on your own vehicle. Premium varies with driving points.</small></div>${btn(G.cover?'Cancel cover':'Activate',()=>{if(G.cover)G.cover=false;else if(spend(premium(),'Motor cover')){G.cover=true;G.premium=premium()}redraw(true)},'small',!G.cover&&G.cash<premium())}</div>`
}
V.news=()=>panel('Palmera daily',days[(G.day-1)%7]+' · Day '+G.day+' · '+clock(G.h),`<div class="stack">${G.bulletin.map(e=>`<div class="box"><div class="flex">${ic(e.icon,18)}<strong>${esc(e.headline)}</strong></div><p class="program-desc">${esc(e.more)}</p>${e.place?btn('View on map',()=>openMap(e.place),'small',false,'map'):''}</div>`).join('')}</div>`,btn('Back',back)+btn('Household budget',()=>show('bank',{}),'',false,'money'),'phone','sun');