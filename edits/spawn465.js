// Debug · spawners. Everything placed here is an ordinary game object made by
// its usual constructor: a parked vehicle, a known resident, or a scene chosen
// by the street-life system from the people actually nearby. Nothing is
// invented, renumbered or forced on camera.
const made465=new Set();
function spot465(type){
 const probe=makeCar(0,type,p.x,p.z,p.a);
 for(let w=4.2;w<30;w+=1.7)for(let i=0;i<16;i++){
  const a=p.a+i*TAU/16,x=p.x+sin(a)*w,z=p.z+cos(a)*w;
  if(blockedAt(probe,x,z,p.a)||G.cars.some(c=>!c.removed&&dist(c,{x,z})<6.4)||walkers.some(v=>dist(v,{x,z})<2.6))continue;
  return {x,z,a:p.a}
 }
 return null
}
const noSpawn465=()=>!!(p.lot||inFacility()||exchange||G.rideJob||G.task?.ride||inSurf());
function addCar465(o,owned){
 if(noSpawn465()||G.cars.length>=388)return;
 const type=+o.model465||0,at=spot465(type);
 if(!at)return toast('No clear ground within 30 m. Try an open lot or a wider street.');
 const c=makeCar(nextCarId(),type,at.x,at.z,at.a,o.paint465||pick(paints),owned);
 G.cars.push(c);if(owned)G.municipal.fleet[c.id]=G.day+27;else made465.add(c.id);
 toast(CAR[type].n+' parked '+Math.round(dist(p,c))+' m away'+(owned?' · registered to you':''),'var(--green)')
}
function clear465(){
 let n=0;
 for(const c of G.cars)if(made465.has(c.id)&&!c.own&&!c.removed&&c.id!==p.ride&&abs(c.s)<.05){c.removed=true;n++}
 made465.clear();toast(n?n+' placed vehicle'+(n>1?'s':'')+' removed':'Nothing to remove')
}
const canBring465=a=>!!a&&a!==p&&!a.dead&&!a.inCare&&!a.ride&&!a.ward&&!a.down&&!journeys65.get(a)&&!guarded(a)&&lifeOpen65(a)&&!detained(a)&&a.f.age>=18;
function bring465(a){
 if(noSpawn465()||car()||!canBring465(a))return;
 const at=freeFoot({x:p.x+sin(p.a)*1.7,z:p.z+cos(p.a)*1.7});
 Object.assign(a,at,{lot:'',a:angle(a,p)});a.path=null;a.target=null;a.seated=null;
 toast(shortName(a)+' is here. They keep their own plans for the day.')
}
function scene465(far){
 if(!G.flags.streetLife)return toast('Street events are switched off under World.');
 const before=G.local.seq;
 if(far)backgroundIncident(0);else{sceneChance=1;streetWait=0;streetIncidentClock(district(outside().x,outside().z))}
 toast(G.local.seq!==before||scene?'The street-life system started something '+(far?'across town.':'nearby.'):'Nothing fits here right now. The usual conditions still apply.')
}
function spawn465(o,{quick}){
 const off=noSpawn465(),type=+o.model465||0,list=people().filter(canBring465).sort((a,b)=>a.f.name.localeCompare(b.f.name)),who=list.find(a=>a.id===o.who465)||list[0];
 const placed=G.cars.filter(c=>made465.has(c.id)&&!c.removed).length;
 let h=group371('Vehicles',`Parks a new vehicle on clear ground near you, facing your way. ${G.cars.length} of 388 vehicle records in use.${off?' Go outdoors and finish any ride first.':''}`,
  select('Model',type,Object.fromEntries(CAR.map((m,i)=>[i,m.n+(m.pay?'':' · service body')])),v=>{o.model465=+v;redraw(true)})+
  '<h3>Paint</h3>'+swatch(paints,o.paint465||'',v=>{o.paint465=v;redraw(true)})+
  action371(quick('Park one here',()=>addCar465(o,false),'car',off||G.cars.length>=388),quick('Park one here · mine',()=>addCar465(o,true),'plus',off||G.cars.length>=388),quick('Remove placed'+(placed?' · '+placed:''),clear465,'close',!placed))+
  '<p class="hint371">Unregistered vehicles stay in the city after a reload; Remove placed only knows this session.</p>');
 h+=group371('Residents','Brings a known resident to stand in front of you. Residents who are travelling, working a guarded post, in care or in custody are not listed. They go back to their own schedule.',
  (who?select('Resident',who.id,Object.fromEntries(list.map(a=>[a.id,a.f.name+(G.house.includes(a.id)?' · household':'')])),v=>{o.who465=v;redraw(true)})+action371(quick('Bring here',()=>bring465(who),'people',off||!!car())):'<p>Nobody is free to come over right now.</p>'));
 h+=group371('Street life','Asks the street-life system for a scene now. It still picks from the residents, property and district actually around, and may decline.',
  action371(quick('Scene near me',()=>scene465(false),'star',!G.flags.streetLife||!!scene),quick('Incident across town',()=>scene465(true),'pin',!G.flags.streetLife)));
 h+=group371('Elsewhere','',action371(btn('Bag items',()=>{o.tab='inventory';redraw()},'small',false,'bag'),btn('Garage vehicles',()=>{o.tab='auto';redraw()},'small',false,'car'),btn('Weather & time',()=>{o.tab='world';redraw()},'small',false,'sun')));
 return h
}
