// Locks and geometry are separate. A one-time cargo release isn't a key
// to the ignition, and having keys does not give you reach through a wall.
const release713=new WeakMap();
const sides713=c=>isOpenRide(c)?['cabin','trunk']:['glove','cabin','trunk'];
const storedCargo713=c=>sides713(c).some(k=>itemCount(c.cargo[k]||{}));
function anyCargo713(c){
 return sides713(c).find(side=>{const id='car:'+c.id+':'+side;return itemCount(storageFor(c)[side])||guests651({id,side}).length})
}
function local713(c){
 if(!c||G.rideJob||exchange||p.down||p.ward||G.surrender||p.ride&&p.ride!==c.id||inFacility()||abs(c.s)>.47||c.booking||c.pilot||c.ai||c.response||c.valet483||c.order702||c.claim||occupiedCar(c))return false;
 if(c.bay710)return here710(c)&&dist(c,p)<4.95&&!rolling710();
 if(c.stored){if(!inBay212())return false;const b=berth216(c);return !!b&&gap212(b)<1.75}
 if(c.removed||p.lot||dist(c,p)>CAR[c.type].l*.5+3.16||c.transient&&!c.own&&car()!==c||inOtherUse(c)||inSalt(c))return false;
 if(car()===c)return true;
 return !p.ride&&samePlane321(p,c)&&clearLine(p,c,.12)
}
function unlocked713(c){
 if(car()===c||access700(c)||current()?.id==='bag'&&current().arg.open713?.has(c))return true;
 const release=release713.get(c);return !!release&&release.who===p&&release.lot===p.lot&&release.until>worldTime&&dist(p,release)<5.6
}
const canReachCar=c=>local713(c)&&unlocked713(c);
function options713(prefer=''){
 const vehicle=car();if(vehicle)return local713(vehicle)?[vehicle]:[];
 if(inBay212())return bays212().filter(b=>gap212(b)<1.75&&local713(b.c)).sort((a,b)=>gap212(a)-gap212(b)).map(b=>b.c);
 if(p.lot&&!inShop710()||!p.lot&&swimming()||p.ride)return [];
 const fleet=inShop710()?[occupant710(p.lot,1),occupant710(p.lot,2)]:G.cars;
 const score=c=>'car:'+c.id===prefer?-10:dist(c,p)+(c.own?0:2);
 return fleet.filter(c=>c&&abs(p.x-c.x)<8&&abs(p.z-c.z)<8&&local713(c)).sort((a,b)=>score(a)-score(b))
}
const nearbyCargo=()=>options713().find(unlocked713)||null;
function addCargo713(list,prefer){
 const cars=options713(prefer);
 for(const c of cars){
  if(!unlocked713(c))continue;
  if(current()?.id==='bag')(current().arg.open713??=new Set()).add(c);
  for(const side of sides713(c)){
   if(!atPort713(c,side))continue;
   const name=isOpenRide(c)?side==='trunk'?'Carrier':'Pouch':side==='glove'?'Glove box':side==='trunk'?'Trunk':'Cabin';
   const id='car:'+c.id+':'+side;
   list.push({id,side,car713:c,cap:Math.max(0,cargoLimit(c,side)-foldedVolume(c,side)),icon:'car',bin:storageFor(c)[side],private:!c.own&&!c.loan&&G.task?.ride!==c.id,name:name+' · '+CAR[c.type].n+(cars.length>1?' · '+plate62(c):'')})
  }
 }
}
