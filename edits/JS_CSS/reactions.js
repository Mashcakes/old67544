// Witnessed traffic offenses and repair bills are different things.
// An ordinary accident never opens a pursuit or a criminal bulletin.
function settleImpact(c,b,kind,amount,points){
 const driver=b&&occupiedCar(b)?b:null;
 const statements=observeCrime(c,1,{vehicle:c,driver});
 const e=logDispatch(kind,c,{player:p.id,statements,level:1,charge:Math.round(amount),points,citation:true,vehicle:vehicleTag(c),carId:c.id});
 if(driver){driver.stopFor=worldTime+5;driver.driverLine='Let’s exchange details.';driver.lineUntil=worldTime+5}
 if(!queueReport(e)){
  e.status='Private damage bill · no police report';trafficFine(amount,kind,0,true)
 }else if(driver&&e.pending){dispatchReport(e)}
}
function otherDriverImpact(c,b,speed){
 if(!c.ai||c.response||c.type===8||speed<5||c.lineUntil>worldTime)return;
 c.driverLine=speed<10?'Sorry! Are you all right?':'Is anyone hurt?';c.lineUntil=worldTime+6;c.stopFor=c.lineUntil;
 if(b===car()&&!G.rideJob){recordCase('Collision',driverOf(c).name,'Other driver involved · no points');toast('The other driver stopped to check on you.','var(--gold)')}
}
function trafficReaction(a,c){
 if(!a.f||a.ride||a===p||a.lot||a.unit||a.gone||a.down||a.dead||a.flee>worldTime||a.reactUntil>worldTime||a.pause>worldTime||a.nextStartle>worldTime||isSceneActor(a))return;
 let d=dist(a,c);if(d>6||d<1.1)return;
 let dx=a.x-c.x,dz=a.z-c.z,dir=c.s>0?1:-1;
 if((dx*sin(c.a)-dz*cos(c.a))*dir<1||abs(dx*cos(c.a)+dz*sin(c.a))>2.9||!clearLine(a,c,.1))return;
 if(incoming?.a===a)forgetHello();
 a.nextStartle=worldTime+24;a.react='hands';a.shout=pick(['Careful!','Slow down!','Watch it!']);a.reactUntil=worldTime+2.3;a.flee=worldTime+2.6;
 if(knownActor(a)){stress(5,a);let r=relation(a.id);r.tension=cl(r.tension+4,0,100);moodlet('tense','That car was too close.',2,35,a,true)}
}
function driverReactions(){if(p.lot)return;for(let c of G.cars)if(c.lineUntil>worldTime&&!c.removed&&dist(c,p)<16)screenLabel(c,CAR[c.type].h+.7,c.driverLine,'#f1bd88','',null,25)}
// Store visitors can also be involved. The till, stock and staff all belong
// to this branch, and even a witness statement need not identify a suspect.
const canHaveTheft=l=>l&&!l.private&&serviceOpen(l)&&['market','outfit','bodega','harbor','pawn','cafe','laundry'].includes(l.template);
function insideIncident(){
 const l=L[p.lot];if(!canHaveTheft(l)||G.access?.forced||p.q.length||G.task||G.rideJob||G.heat||exchange||scene)return false;
 const actor=guests.find(a=>availableCivilian(a)&&a.role==='Visitor'&&a!==incoming?.a);
 if(!actor)return false;
 let goods=roomFurniture().filter(f=>['produce','grocery','drinks','rack','tools','till','mail','seat','washer'].includes(f.prop)),item=goods.length?furnPos(pick(goods)):{x:3,z:-3};
 actor.target=null;actor.path=null;actor.incident=true;actor.moving=0;
 scene={indoor:l.id,actor,age:0,stage:'approach',goal:freeIndoor(item.x,item.z+1.28,p.lot),kind:'Shoplifting',store:l,event:null};return true
}
function indoorTheftStep(dt){
 const s=scene,a=s.actor,l=s.store;s.age+=dt;
 function end(){if(p.lot===s.indoor)guests=guests.filter(v=>v!==a);scene=null;streetWait=worldTime+82}
 if(p.lot!==s.indoor||!guests.includes(a)||s.age>15){end();return}
 if(s.stage==='approach'){
  if(dist(a,s.goal)>1.15&&s.age<6.2){walkToward(a,s.goal,dt,1.25,.35);a.moving=a.motion;return}
  a.moving=0;a.react='reach';a.reactUntil=worldTime+1.27;s.stage='take';s.age=0;
  let notes=observeCrime(a,1,{npc:a}),witnessed=aware(p,a,p.lot,12);
  s.event=logDispatch(s.kind,l,{place:l.id,suspect:-1,statements:notes,level:1,local:true,witnessed});
  affectShelves(l);queueReport(s.event);if(witnessed){stress(2);toast('Shoplifting · give a statement with 9');hudTimer=0}
  return
 }
 if(s.age<1.28)return;s.stage='run';
 if(dist(a,door)<.48){end();return}walkToward(a,door,dt,2.48,.32);a.moving=a.motion
}
function streetIncidentClock(area){
 const interior=!!p.lot;
 if(interior&&!canHaveTheft(L[p.lot])||worldTime<streetWait||car()&&abs(car().s)>2||!G.flags.streetLife||G.rideJob||G.heat||p.armed||area==='Palmera Bay')return;
 let weight=areaWeight(area)*(interior?.64:1);sceneChance+=weight/58;
 if(sceneChance>=1||Math.random()<weight*.013){if(interior?insideIncident():liveIncident())sceneChance=0;else streetWait=worldTime+6}
}