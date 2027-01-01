// Stable per parking placement. These are gameplay odds, not survey data.
const cab736=c=>!!(c&&CAR[c.type]?.pay&&!isOpenRide(c)&&!c.loan&&!c.response&&!c.transient);
const glove736=c=>'car:'+c.id+':glove';
const spare736=c=>G.slots651?.objs?.find(k=>k.t==='car'&&k.ref===c.id&&k.found);
function placement736(seed,c){
 const grade=tier722(c),r=mix69(seed,736,c.id,c.type);
 const open=r%1000<[60,43,30,17][grade];
 const keyInside=mix69(r,21)%1000<(open?110:6);
 return {open,keyInside}
}
function seed736(){
 const s=things652();if(s.park736)return;
 s.park736=true;
 for(const c of G.cars){
  if(!cab736(c)||!civil722(c)||c.id<=11||c.own||c.ai||c.stolen||c.stored||c.claim||c.valet483||c.deck88||c.returnKey||c.takenUntil||c.order702||c.apron729||c.record722||c.sec730||!unattended162(c)||occupiedCar(c))continue;
  const {open,keyInside}=placement736(G.seed,c);
  if(open)c.sec730={open736:true};
  if(keyInside)placeKey736(c,glove736(c))
 }
}
function placeKey736(c,at){
 if(!cab736(c))return false;
 let k=c.own?find652('car',c.id):spare736(c);
 if(!k){
  if(c.own||things652().objs.length>=1550)return false;
  k=add652({t:'car',id:'spare:'+c.id,ref:c.id,found:true,at})
 }
 k.at=at;burden652.at=-9;return true
}
function keyNote736(k){
 const c=G.cars.find(v=>v.id===k.ref);
 return (c?plate62(c)+' · ':'')+(k.found?'Not your vehicle':on652(k)?'With you':'Not with you')
}
function recall736(c){const k=spare736(c);if(k){drop652(k);burden652.at=-9}}
// When a title changes hands, turn the existing key into the registered
// one instead of manufacturing a second copy in a different pocket.
function issue736(c){
 const k=spare736(c);
 if(k){delete k.found;k.own=p.id;k.at=me652(live651('pocket:1')?'pocket:1':'pocket:0')}
 relock730(c);seen652=null;burden652.at=-9;ensure652()
}
function witness736(c){
 // This isn't a forced entry into the player's current building. Use actual
 // street witnesses, without setting off an alarm for an unlocked door.
 const recent=heard730.get(c);if(recent?.who===p&&recent.until>worldTime)return;
 heard730.set(c,{who:p,until:worldTime+6});
 const statements=observeCrime(p,1,{vehicle:c,act730:'vehicle',odd594:()=>.34});
 if(statements.some(a=>a.call))changeHeat(1,'Theft of personal belongings',{vehicle:c,statements});
 if(statements.length)G.rep=cl((G.rep||0)-3,-100,100)
}
