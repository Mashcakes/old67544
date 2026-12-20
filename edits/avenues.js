// These are real city blocks, not a second map. Append them after the old
// addresses so the same address and resident IDs work in existing saves.
const fringe=(i,j)=>i===-3||j===-3;
const fringeName=(i,j)=>j===-3&&i>=2?'Palm Junction':i===-3&&j>0?'West Yards':'Cypress Ridge';
const fringeZone=(i,j)=>j===-3?'RPRSRSSDSRSB'[i+3]:'SRSSPSIISIS'[j+2];
Object.assign(areas,{
 'Orchard Hill':[.46,1.02,'orchard','Quiet streets and fruit trees around the neighborhood produce stand. The growers take on help in the mornings.'],
 'Sunset Terrace':[.53,.97,'terrace','Family homes around a shaded community pavilion. Neighbors bring food to share in the evening.'],
 'Cypress Ridge':[.23,1.21,'glasshouse','Stone villas, gardens and a glass conservatory along the ridge. The gallery and racquet club draw visitors in the afternoon.'],
 'Palm Junction':[.81,1.03,'junction','A northern transit hub with late screenings, covered stalls and apartments over the shops. Busiest at shift changes.'],
 'West Yards':[1.26,.89,'forge','Loading bays, brick workshops and worker housing. The diner serves the night shift and an old machine hall now hosts live music.']
});
const additions=[
 ['orchard','Orchard Farm Stand',6,2,0,42,'shop','F','Fresh fruit · morning shifts','orchard',7,18],
 ['terrace','Sunset Pavilion',6,7,0,42,'life','S','Shaded seating · neighborhood dinners','terrace',6,22],
 ['glasshouse','Cypress Conservatory',-2,-3,0,-14,'life','G','Glass gardens · plant nursery','garden',7,20],
 ['crest','The Crest Hotel',-3,-1,-1,1,'home','H','Ridge suites · overnight stays','motel',0,24],
 ['museo','Marisol Gallery',-3,0,1,-1,'life','A','Local art · life drawing classes','exhibit',9,20],
 ['racquet','Ridge Athletic Club',0,-3,-1,1,'life','R','Coached strength sessions · showers','gym',6,23],
 ['junction','Palm Arcade Market',2,-3,-1,1,'shop','M','Produce stalls · pantry stock','bodega',6,22],
 ['outpost','Junction Outfitters',3,-3,1,1,'shop','O','Equipment · city license counter','outpost',9,21],
 ['moon','Moonbeam Cinema',4,-3,-1,1,'life','C','Double features · acting workshops','theater',12,2],
 ['airwave','Palm FM',5,-3,1,-1,'work','F','Local radio · recording shifts','broadcast',7,23],
 ['junctionCare','Junction Clinic',7,-3,-1,1,'civic','+','Neighborhood doctor · pharmacy','clinic',7,22],
 ['yardsCafe','Third Shift Diner',-3,1,-1,1,'shop','D','Coffee and meals at all hours','diner',0,24],
 ['liveHall','Rivet Hall',-3,3,1,-1,'life','V','Factory stage · live music','club',17,3],
 ['forge','West Yards Works',-3,5,0,36,'work','J','Fabrication shop · paid shifts','workshop',5,23],
 ['unionFoods','Union Foods',-3,8,-1,1,'shop','M','Provisions · supplies','market',6,22]
];
const stationBrands=[['Sunline','#ff733d','#302739'],['Current','#24b9a3','#123b47'],['Bolt','#f6be42','#253052']];
const fuelStops=[];
function addAvenues(){
 colors.fuel='#ffab58';kinds.fuel='Gas stations & EV';
 for(let [id,n,i,j,u,v,k,s,desc,template,a,b] of additions){
  spot(id,n,i,j,u,v,k,s,desc,!u);Object.assign(L[id],{outer:true,fresh:true,template,hours:[a,b]});
 }
 for(let [id,n,i,j,u,v,brand] of [
  ['gasCenter','Civic',2,3,1,1,0],['gasFront','Bayfront',7,3,-1,-1,1],['gasPort','Port',0,6,-1,1,2],
  ['gasSouth','South',6,6,1,1,0],['gasSol','Sol',-2,2,1,-1,2],['gasNorth','Northgate',5,-2,-1,1,1],
  ['gasRidge','Ridge',-3,-2,1,1,0],['gasPalm','Junction',3,-3,-1,-1,2],['gasYard','Yards',-3,6,1,-1,1]
 ]){
  const [name,col]=stationBrands[brand];spot(id,name+' '+n+' Gas',i,j,u,v,'fuel','F','Gas station · EV charging · 24h shop');
  const l=L[id];Object.assign(l,{z:center(j)+v*35.6,col,brand,forecourt:true,outer:i<0||j<0,template:'forecourt',hours:[0,24]});fuelStops.push(l)
 }
 for(let [n,i,j,x,label] of [[10,0,-3,12,'Cypress Ridge'],[11,3,-3,-14,'Palm Junction'],[12,-3,3,-14,'West Yards']]){
  spot('bus'+n,'Bus Stop · '+label,i,j,x,46.8,'life','b','Transit shelter · city connections',true);L['bus'+n].outer=true
 }
}
addAvenues();
const extensionLots=places.filter(l=>fringe(l.i,l.j)&&!l.id.startsWith('bus'));
function rimTraffic(add,rr){
 for(let j=0;j<11;j++)for(let west of [false,true]){
  const ix=west?EDGE:EDGE+j+1,iz=west?EDGE+j+1:EDGE,d=west?2:1,a=d*PI/2;
  const v=localPoint({x:road(ix),z:road(iz),a},3.25,-rr(19,99));let type=j===3?8:j===8?9:west&&j>6?12:pickSeed(rr,[0,1,3,5,6,14,15]);
  const c=add(type,v.x,v.z,a,type===9?'#ffbc33':type===8?'#243765':pickSeed(rr,paints));Object.assign(c,{ai:true,ix,iz,d,cruise:rr(9,16),s:6,patrol:type===8})
 }
}
function offHoursStop(d,where){
 if(!G.flags.lifeSimSchedules||!G.flags.socialEvents||where!==d.hang||where===d.work||d.guard||d.student||d.intro||d.id==='vance'||d.id==='walt'||d.id==='cass'||d.id==='rory'||(G.day+d.i)%4!==2)return where;
 let options=G.h>=17?['liveHall','moon','yardsCafe','museo','terrace']:['racquet','junction','glasshouse','museo','orchard'];
 let stop=options[mod(d.i+Math.floor(G.day/3),options.length)];return serviceOpen(L[stop])?stop:where
}
const electric=c=>c?.type===15;
const stationName=l=>l.n.replace(/ Gas$/,'');
const powerUnit=c=>electric(c)?'kWh':'L';
const tankSize=c=>electric(c)?35:[1,2,13,19].includes(c.type)?40:[3,4,5,7,11,12,16,17,18].includes(c.type)?68:50;
function pumpRate(l,ev=false){
 const local=localPrice(l.id),daily=daySeed(G.day,331+(l.brand??0))(.97,1.05);
 return Math.round((ev?.34:1.44)*local*daily*(1+(G.market-1)*.6)*100)/100
}
const unitLabel=(l,ev=false)=>'$'+pumpRate(l,ev).toFixed(2)+(ev?'/kWh':'/L');
const nearestFuel=(q=outside(),distance=routeLen)=>fuelStops.reduce((a,b)=>distance(q,a)<=distance(q,b)?a:b);
const limiterOn=()=>p?.limiter!==false;
const atWheel=()=>!!car()&&!G.rideJob&&!exchange&&!G.surrender&&!inFacility();
function switchLimiter(){
 if(!atWheel())return;
 p.limiter=!limiterOn();hudTimer=0;Sound.play('move');
 toast(p.limiter?'Limiter on · '+localLimit(car())+' km/h':'Limiter off · '+localLimit(car())+' km/h posted',p.limiter?'var(--green)':'var(--gold)')
}
function limitSpeed(c,old,dt){
 if(!limiterOn())return;
 const limit=localLimit(c)/3.6;
 if(c.s>limit){if(old>limit+.01)c.braking=true;c.s=Math.min(c.s,Math.max(limit,old-8*dt))}
}
function energyTick(c,dt,old){
 const v=abs(c.s),ev=electric(c),effort=(v*.0028+.00083*Math.max(0,v-old)/(dt||1)*v*.12)*(1+Math.max(0,v-15)*.025+(100-(c.service??100))*.002);
 const demand=(ev?effort*(c.braking?.42:.77):effort+.0018)*(c.type===18?1.45:1);
 const was=c.fuel;c.fuel=cl(was-dt*demand,0,100);
 if(was>15&&c.fuel<=15)toast((ev?'Low charge':'Low fuel')+' · '+stationName(nearestFuel(c))+' is closest. Map → Fuel','var(--gold)');
 if(was>0&&!c.fuel)toast((ev?'Battery depleted.':'Out of fuel.')+' Open Vehicles for roadside help.','var(--red)')
}
function stationVehicle(l){
 if(G.rideJob||inFacility()||exchange||p.lot&&p.lot!==l.id||!p.lot&&distanceToLot(p,l)>11)return null;
 const atPad=v=>v&&!v.removed&&!v.stored&&!v.serviceRide&&!v.flooded&&(l.forecourt?dist(v,l)<=11:distanceToLot(v,l)<=16);
 if(car())return atPad(car())?car():null;
 return G.cars.filter(v=>v.own&&atPad(v)&&!occupiedCar(v)).sort((a,b)=>dist(a,l)-dist(b,l))[0]||null
}
function fillQuote(l,c,amount){
 const ev=electric(c),size=tankSize(c),gap=(100-c.fuel)*size/100,qty=Math.max(0,Math.min(gap,amount));
 return {qty,full:qty>=gap-.0001,fee:Math.max(1,Math.ceil(qty*pumpRate(l,ev)-1e-6)),mins:Math.ceil((ev?3:2)+qty*(ev?.95:.055))}
}
function canFuel(l,c){return !!c&&abs(c.s)<.35&&c.fuel<99.95&&!G.heat&&!G.task?.time&&!G.access?.forced&&stationVehicle(l)===c}
function fillTank(l,c,amount,voucher=false){
 if(!canFuel(l,c))return;
 const q=fillQuote(l,c,amount),ev=electric(c);if(!q.qty)return;
 if(voucher?!take('fuel'):!spend(q.fee,(ev?'Charging':'Fuel')+' · '+stationName(l)))return;
 c.fuel=q.full?100:Math.min(100,c.fuel+q.qty/tankSize(c)*100);c.s=0;
 const receipt=`${q.qty.toFixed(1)} ${powerUnit(c)} · ${voucher?'Voucher':money(q.fee)} · ${Math.round(c.fuel)}%`;
 if(!G.visited.includes(l.id))G.visited.push(l.id);closeAll();advance(q.mins/60);hudTimer=0;
 banner(ev?'Charging complete':'Refueled',receipt,2450);logMemory(stationName(l)+' · '+receipt,'content');saveGame(AUTO,true)
}
function garageEnergy(l){
 const c=stationVehicle(l);
 if(!c)return fuelShortcut();
 const q=fillQuote(l,c,tankSize(c)),ev=electric(c),full=c.fuel>=99.95;
 return tile('fuel',ev?'Full charge':'Fill the tank',CAR[c.type].n+' · '+(full?'Full':abs(c.s)>=.35?'Stop the vehicle first':q.qty.toFixed(1)+' '+powerUnit(c)+' · '+q.mins+' min'),()=>fillTank(l,c,tankSize(c)),full?'':tag(money(q.fee),'gold'),!canFuel(l,c)||G.cash<q.fee)
}
const pumpIcon=`<svg viewBox="0 0 32 32" width="32" height="32" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"><path d="M3 28h17M6 28V5q0-2 2-2h8q2 0 2 2v23M18 15h3q2 0 2 2v5c0 4 5 4 5 0V10l-5-5m2 2v4q0 2 3 2"/><path d="M9 7h6v5H9z" fill="currentColor"/></svg>`;
function fuelHeader(l,compact=false){
 const [brand,col,dark]=stationBrands[l.brand];
 return `<div class="fuel-banner ${compact?'brief':''}" style="--fuel:${col};--base:${dark}"><div>${pumpIcon}</div><div><small>OPEN 24H · ${esc(district(l.x,l.z))}</small><b>${esc(stationName(l))}</b><span>Gas ${unitLabel(l)} &nbsp; · &nbsp; EV ${unitLabel(l,true)}</span></div></div>`
}
function forecourtCard(l){
 const c=stationVehicle(l),ready=canFuel(l,c);
 return fuelHeader(l)+`<div class="stack service-links">${tile('fuel',c?(electric(c)?'Charge ':'Refuel ')+CAR[c.type].n:'Gas & EV service',c?Math.round(c.fuel)+'% remaining'+(abs(c.s)>=.35?' · Stop at a pump':''):'Bring a vehicle under the canopy',()=>show('refuel',{id:l.id}),ready?tag('Ready','good'):'')}${p.lot===l.id?tile('bag','Convenience store','Snacks, drinks, repair kits & fuel vouchers',()=>show('shop',{id:'forecourt',branch:l.id})):''}</div>`
}
V.refuel=o=>{
 const l=L[o.id]?.forecourt?L[o.id]:nearestFuel(),c=stationVehicle(l);let body=fuelHeader(l);
 if(!c)body+=`<p>Park under the canopy. You can also pay inside for your own vehicle at the pumps.</p><div class="flex">${navigateButton(l)}${btn('Vehicles',()=>show('vehicles',{}),'small')}</div>`;
 else{
  const size=tankSize(c),ev=electric(c),unit=powerUnit(c),full=c.fuel>=99.95;
  body+=`<div class="between"><strong>${CAR[c.type].n}</strong>${tag(Math.round(size*c.fuel/100)+' / '+size+' '+unit)}</div>${bar(ev?'Charge':'Fuel',c.fuel,'var(--green)')}`;
  if(!canFuel(l,c))body+=`<p>${full?(ev?'Battery full.':'Tank full.'):abs(c.s)>=.35?'Stop your vehicle first.':'Finish any pursuit or timed assignment first.'}</p>`;
  else{
   let amounts=[5,Math.round(size/2),size].filter(n=>n===size||n+.1<(100-c.fuel)*size/100);
   body+=`<h3>${ev?'Charging options':'At the pump'}</h3><div class="stack">${amounts.map(n=>{let q=fillQuote(l,c,n);return tile('fuel',q.full?ev?'Full charge':'Fill tank':'Add '+n+' '+unit,'+'+q.qty.toFixed(1)+' '+unit+' · '+q.mins+' min',()=>fillTank(l,c,n),tag(money(q.fee),G.cash<q.fee?'bad':'good'),G.cash<q.fee)}).join('')}${G.inv.fuel?tile('check','Redeem fuel voucher','Top up to 100% · '+G.inv.fuel+' in bag',()=>fillTank(l,c,size,true)):''}</div><p>Prices change daily. The total is rounded up to the next dollar.</p>`
  }
 }
 return panel('Service station',money(G.cash)+' · '+clock(G.h),body,btn('Back',back)+btn('All stations',openFuelMap,'primary',false,'map'),'narrow','fuel')
};
function localActivity(l){
 const t=l.template,here=p.lot===l.id||!l.entry&&!p.lot&&dist(l,p)<9,locked=!here||car()||G.heat||G.rideJob||G.task?.time||G.access?.forced;
 const done=G.cool['venue_'+l.id]===G.day;
 function work(label,wage,h,sk,end=l.hours[1]){
  const unavailable=locked||done||G.h+h>end||!serviceOpen(l);
  return tile('job',done?'Shift finished today':label,h+' h · '+money(wage)+(G.h+h>end?' · last start '+clock(end-h):here?' · once a day':l.entry?' · go inside to work':' · visit to work'),()=>{
   if(unavailable)return;
   G.cool['venue_'+l.id]=G.day;closeAll();advance(h);changeNeed({fun:6,energy:-15,social:14});skill(sk,.33);
   const paid=pay(wage,l.n+' shift');G.stat.shifts++;banner('Shift complete',l.n+' · +'+money(paid));
   if(!G.over&&!inFacility())shiftConcern(l.id)
  },'',unavailable)
 }
 if(t==='orchard')return tile('bag','Produce stand','Fruit, tea, seeds and groceries',()=>show('shop',{id:t,branch:l.id}),'',locked)+work('Pack fruit for the growers',46,1.5,'body',12);
 if(t==='terrace'){
  const diners=people().filter(a=>a!==p&&!a.lot&&!unavailable(a)&&dist(a,l)<9),share=!!G.inv.groceries;
  return tile('sun','Rest in the shade','30 min · recover comfort and social energy',()=>simpleActivity('Pavilion break',0,.5,{comfort:28,energy:8},'calm','',()=>{stress(-8);p.bio.battery=cl(p.bio.battery+12,0,100)}),'',locked)+tile('people',done?'Shared dinner today':'Community supper','17:00–21:00 · 1 hour · '+(share?'bring groceries':'$7')+(diners.length?' · '+diners.map(a=>esc(shortName(a))).join(', '):''),()=>{
   if(locked||done||share&&!take('groceries'))return;G.cool['venue_'+l.id]=G.day;
   simpleActivity('Community supper',share?0:7,1,{food:60,social:26,fun:12},'happy','cooking',()=>{for(const a of diners){relation(a.id).met=true;changeRel(a,5);changeNeed({food:48,social:17},a)}})
  },'',locked||done||G.h<17||G.h>20||!share&&G.cash<7)
 }
 if(t==='garden')return tile('seed','Walk the conservatory','40 min · no admission fee',()=>simpleActivity('A walk in the glass gardens',0,.66,{comfort:30,fun:28},'calm','',()=>stress(-17)),'',locked)+tile('sun','Take home a seedling','Help in the nursery · 1 hour',()=>{G.cool['venue_'+l.id]=G.day;simpleActivity('Cypress nursery',0,1,{energy:-6,social:14},'happy','',()=>addItem('seed'))},done?tag('Done'):'',locked||done);
 if(t==='exhibit')return tile('star','Gallery tour','Local landscapes · $12 · 45 min',()=>simpleActivity('Marisol collection',12,.75,{fun:32,comfort:18},'inspired','art'),'',locked||G.cash<12)+tile('book','Sketching workshop','$30 · 1½ hours · Art',()=>simpleActivity('Sketching at Marisol',30,1.5,{fun:34,social:18},'inspired','art',()=>skill('art',.6)),'',locked||G.cash<30);
 if(t==='broadcast')return work('Record the local bulletin',88,2,'social')+tile('music','Sit in on a live session','30 min · music & local news',()=>simpleActivity('Palm FM live',0,.5,{fun:28,social:12},'happy','social'),'',locked);
 if(t==='workshop')return work('Workshop shift',105,2,'mechanic')+tile('tool','Parts counter','Repair kits, tools & parts',()=>show('shop',{id:t,branch:l.id}),'',locked);
 if(t==='outpost')return equipmentDesk(l);
 return ''
}
function trainingSession(){
 const sore=p.bio.sore>4||p.bio.load>70||p.bio.injury>1||needsCrutches(p)||!!careOf(p),off=G.cool['strength_'+p.id]===G.day;
 return tile('body','Strength session',sore?'Rest and recover first':off?'Trained today':'1 hour · $18 · Fitness & strength',()=>{
  if(G.cash<18||off||sore)return;G.cool['strength_'+p.id]=G.day;
  simpleActivity('Strength training',18,1,{energy:-14,water:-13,hygiene:-12,fun:12},'energized','body',()=>{
   const b=p.bio;b.fitness=cl(b.fitness+1.1,0,100);b.sore=Math.max(b.sore,2.5);b.load=cl(b.load+17,0,100);skill('body',.32);wish('exercise');logMemory('Strength session · '+armStrength()+'/100','energized')
  })
 },'',sore||off||G.cash<18||!!car()||!!G.heat)
}
