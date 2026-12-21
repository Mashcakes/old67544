function curb168(c){
 const e=homeLot().entry,j=street(e.z),d=e.z<road(j)?3:1;
 const l=roadLeg(idx(e.x)+Number(d===3),j,d);if(!l)return null;
 for(let i=0;i<13;i++){
  const t=alongLeg(l,e)+(i%2?1:-1)*Math.ceil(i/2)*5.95;
  if(t<13||t>SPAN-13)continue;
  const v=lanePoint(l,t,curbLane),q={...v,type:c.type,id:c.id,own:true,s:0};
  if(checkCurb(q).reason||blockedAt(c,v.x,v.z,v.a)||near136.some(b=>overlap(boundsFor(q),b.shell)))continue;
  if([...people(),...walkers].some(a=>a!==p&&!a.ride&&!a.lot&&!a.gone&&!a.ward&&inCarBounds(q,a.x,a.z,.4)))continue;
  return {...v,curb168:true}
 }
 return null
}
function byHome168(c){
 const h=homeLot();return !!(c.own&&!c.removed&&!c.stored&&!c.deck88&&(dist(c,h.entry||h)<(h.apron?19:52)||h.apron&&dist(c,h.apron)<18))
}
function garageIntro168(fleet){
 const alert=p.q.length?'Finish your current activity before leaving.':!canTravel()||G.accident?'Travel is currently unavailable.':fleet.some(c=>c.stored)&&fleet.some(c=>!c.stored&&homeBay(c))?'Store the vehicle in the driveway before retrieving another.':'';
 return (alert?`<div class="note">${alert}</div>`:'')+(fleet.length?'<h3>Choose a vehicle</h3>':'')
}
function storageExit168(c){
 if(!inHome70())return '';
 return `<div class="flex keys168">${departBtn168(c)}${btn('Home garage',()=>show('homeGarage'),'grow small',false,'home')}</div>`
}
function problem168(c){
 return !G.cars.includes(c)||!c.own||c.removed&&!c.stored?'Not available':call163(c)?'Tow pending':inOtherUse(c)||c.response||c.claim||c.deck88||abs(c.s)>.4?'In use':c.hp<=0||!footPowered(c)&&c.fuel<=0||inSalt(c)?'Needs service':p.ride||p.q.length||!canTravel()||G.accident?'Finish your current activity':''
}
function departBtn168(c){
 const away=!c.stored&&!byHome168(c)&&!homeBay(c),disabled=!!problem168(c)||away&&G.cash<20;
 return btn((isOpenRide(c)?'Leave on ride':'Leave in car')+(away?' · $20':''),()=>away?valet168(c,true):leaveGarage70(c,true),'primary grow',disabled,'car')
}
function garageCard168(c,locked,away=false){
 const open=isOpenRide(c),stored=c.stored,roadside=!away&&!stored&&!homeBay(c),issue=problem168(c);
 const location=away?district(c.x,c.z):stored?'Garage':roadside?'Curbside':'Driveway';
 const drawing=open?rideArt(c.type,c.col):autoSketch(c,'cabin').replaceAll('coat','coat168_'+c.id);
 const service=issue==='Needs service'&&stored;
 const main=service?btn('Garage service · '+money(towCost(c)),()=>callRecovery(c),'primary grow',locked||G.cash<towCost(c),'tool'):departBtn168(c);
 const secondary=away?btn('Bring home',()=>valet168(c,false),'grow',!!(locked||issue||G.cash<20)):roadside?'':btn(stored?'Retrieve only':'Store',()=>stored?leaveGarage70(c,false):storeFromDrive(c),'grow',locked||!!call163(c));
 return `<div class="bay168"><div class="info168"><div><small>${esc(location)}</small><strong>${esc(CAR[c.type].n)}</strong><span>${open?esc(CAR[c.type].body):plate62(c)}</span></div><div class="art168">${drawing}</div></div><div class="meters168"><span>${Math.round(c.hp)}% condition</span>${footPowered(c)?'':`<span>${Math.floor(c.fuel)}% ${electric(c)?'charge':'fuel'}</span>`}${!away&&canReachCar(c)?btn(open?'Ride storage':'Cabin & trunk',()=>openStorage(c,'trunk'),'small',false,'bag'):''}</div>${issue?`<small class="gold">${issue}</small>`:away?`<small>Valet · ${eta168(c)} min · $20</small>`:''}<div class="flex keys168">${main}${secondary}</div></div>`
}
function streetCars158(fleet,busy){
 const away=G.cars.filter(c=>c.own&&!fleet.includes(c)&&!c.removed);
 return away.length?'<h3>Parked away from home</h3><div class="stack">'+away.map(c=>garageCard168(c,busy,true)).join('')+'</div>':''
}
const eta168=c=>cl(8+Math.ceil(dist(homeLot(),c)/195),10,35);
function valet168(c,drive){
 const home=homeLot(),b=home.apron,actor=p,mins=eta168(c),name=CAR[c.type].n;
 const valid=()=>inHome70()&&p===actor&&homeLot()===home&&!problem168(c)&&!c.stored&&!byHome168(c)&&G.cash>=20;
 if(!valid())return;
 confirmBox('Bring '+name+' home?',`A valet will collect it in ${district(c.x,c.z)}. ${mins} min · $20. ${drive?'You’ll take the wheel '+(b?'in the driveway.':'at the curb.')+' If the exit becomes blocked, the car stays in your garage.':'You’ll stay inside the house.'}`,()=>{
  if(!valid())return back();
  if(drive&&(b?blockedAt(c,b.x,b.z,b.a+PI):!curb168(c))){back();return toast(b?'Clear the driveway before requesting a departure.':'No clear curb outside. Try again shortly.')}
  if(!spend(20,'Valet · '+name))return back();
  secure163(c);if(b)c.a=mod(b.a+PI,TAU);saveTimer=38;
  advance(mins/60);
  if(G.over||p!==actor||!inHome70()||current()?.id!=='confirm')return;
  back();redraw();if(drive)leaveGarage70(c,true);else toast(name+' parked in your garage.')
 },drive?'Bring home & drive':'Bring home')
}