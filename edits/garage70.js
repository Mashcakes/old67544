const inHome70=()=>p.lot===homeId()||L[p.lot]?.parent67===homeId();
function atShutter70(){
 const b=homeLot().apron;return !!b&&!p.lot&&!p.ride&&(homeBay(p)||dist(p,b)<5.61)
}
function leaveGarage70(c,drive){
 const b=homeLot().apron,inside=inHome70();
 if(!b||!c?.own||!G.cars.includes(c)||inOtherUse(c)||p.ride||!inside&&(p.lot||!garageAccess(c)&&!atShutter70()))return;
 if(!canTravel()||p.q.length||G.accident||surf.rescue||c.response)return toast('Finish your current activity first.');
 if(!c.stored&&(c.removed||!homeBay(c)||abs(c.s)>.4||!drive))return;
 if(inSalt(c)||inSurf())return toast('Use roadside recovery to return to land.');
 if(drive&&isOpenRide(c)&&needsCrutches(p))return toast('Resume riding after your mobility restriction ends.');
 const spot=c.stored?{x:b.x,z:b.z,a:mod(b.a+PI,TAU),type:c.type}:c;
 if(c.stored&&blockedAt(c,b.x,b.z,spot.a))return toast('Driveway blocked. Move the other vehicle or obstruction first.');
 const inBay=a=>a!==p&&!a.lot&&!a.ride&&!a.gone&&!a.ward&&!a.inCare&&!a.inCustody&&inCarBounds(spot,a.x,a.z,.33);
 if(c.stored&&(people().some(inBay)||walkers.some(inBay)))return toast('Someone is in the driveway. Wait for them to move.');
 if(inside){exitLot();if(p.lot)return}
 if(c.stored){
  Object.assign(c,spot,{s:0,ai:false,removed:false,stored:false,stand:false,door:0,braking:false,steer:0});
  delete parkingBook().parked[c.id];setTurn(c,0)
 }
 closeAll();resetKeys();saveTimer=38;hudTimer=0;
 if(drive){c.s=0;sitIn(c)}else toast(CAR[c.type].n+' is in your driveway.','var(--green)')
}
V.homeGarage=()=>{
 const home=homeLot(),b=home.apron,inside=inHome70(),local=!!b&&(inside||!p.lot&&dist(p,b)<=10);
 const busy=!local||G.heat||G.rideJob||exchange||G.task?.ride||G.task?.time||p.q.length;
 const fleet=G.cars.filter(c=>c.own&&(c.stored||!c.removed&&homeBay(c)));
 const rows=fleet.map(c=>{
  const stored=c.stored,locked=!!(busy||inOtherUse(c)||p.ride&&p.ride!==c.id||!stored&&abs(c.s)>.4);
  const name=CAR[c.type].n,meta=[stored?'In garage':'In driveway',!isOpenRide(c)&&plate62(c),Math.round(c.hp)+'% condition'].filter(Boolean).join(' · ');
  if(!inside){
   const label=stored?(atShutter70()?'Retrieve & drive':'Retrieve'):'Store';
   return tile('car',name,meta,()=>stored?leaveGarage70(c,atShutter70()):storeFromDrive(c),tag(label,locked?'':'good'),locked)
  }
  return `<div class="box"><div class="between"><strong>${name}</strong>${tag(stored?'Stored':'Outside',stored?'':'good')}</div><p>${meta}</p><div class="flex">${btn(isOpenRide(c)?'Leave on ride':'Leave in car',()=>leaveGarage70(c,true),'primary grow',locked,'car')}${btn(stored?'Retrieve only':'Store',()=>stored?leaveGarage70(c,false):storeFromDrive(c),'grow',locked)}</div></div>`
 }).join('');
 return panel('Home garage',esc(home.n),`<div class="stack">${rows||'<div class="note">There are no vehicles in your garage or driveway.</div>'}</div><p>${inside?'Leave from the driver’s seat or bring a vehicle out and stay on foot.':'Stop inside the marked driveway to store a vehicle.'} Keep the driveway clear.</p>`+btn('Vehicles',()=>show('vehicles'),'fill',false,'car'),btn('Back',back,'primary fill'),'narrow','home')
};