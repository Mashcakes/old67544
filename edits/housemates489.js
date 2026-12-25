// Household members use the whole house. Until now they were put on the
// ground floor when they moved in and never left it, whatever was upstairs.
// Now each one decides, every half minute or so, which floor they have a
// reason to be on, walks to the door, and takes the stairs the same way the
// player does: through the doorway, along the flight at walking pace, across
// the half landing, and in through the next floor's door. Seen from either
// floor, or from the stairs themselves. Nobody changes floor without walking.
const stairs489=new Map();
const floorHas489=(id,kinds)=>roomFurniture(id).some(f=>kinds.includes(f.k)&&f.condition>0&&!f.prop);
function wantFloor489(a){
 const floors=homeLot().floors246;if(!floors||floors.length<2||!floors.includes(a.lot))return '';
 const here=a.lot,n=a.need||{},h=G.h,near=kinds=>{
  if(floorHas489(here,kinds))return here;
  const at=floors.indexOf(here);
  return floors.filter(id=>floorHas489(id,kinds)).sort((x,y)=>abs(floors.indexOf(x)-at)-abs(floors.indexOf(y)-at))[0]||here
 };
 if(n.bladder<32)return near(['toilet']);
 if(n.hygiene<28)return near(['shower','bath']);
 if(h>=22.5||h<6.5||n.energy<18){
  // Everyone has their own bed: the household in order, the beds floor by floor from the ground up.
  const beds=floors.flatMap(id=>roomFurniture(id).filter(f=>['bed','bed2'].includes(f.k)&&f.condition>0&&!f.prop).map(()=>id));
  return beds.length?beds[Math.min(beds.length-1,Math.max(0,G.house.indexOf(a.id)))]:here
 }
 if(n.food<38)return near(['fridge','stove']);
 // Keep the player company now and then, if they are in and on another floor.
 if(n.social<46&&residing246(p.lot)&&p.lot!==here&&!p.q.some(q=>['bed','bed2','toilet','shower','bath'].includes(q.k||q.kind))&&mod(Math.floor(worldTime/40)+(DEF[a.id]?.i||0),3)===0)return p.lot;
 // By day people drift back to where the kitchen and the sofa are.
 if(h>=7&&h<21){const living=floors.find(id=>floorHas489(id,['fridge','stove','sofa','tv']))||floors[0];if(here!==living&&!floorHas489(here,['fridge','sofa','tv','desk']))return living}
 return here
}
function free489(a){
 return a!==p&&!a.dead&&!a.down&&!a.ward&&!a.ride&&!a.inCare&&!a.seated&&!a.sleeping&&!(a.q?.length)&&!residentSteps.has(a)&&!speakingWith(a)&&a!==routineGuest()&&!callerBusy(a)&&!isSceneActor(a)&&!detained(a)&&!journeys65.has(a)
}
function send489(a,dest){
 if(stairs489.has(a)||!L[dest]||a.lot===dest||!free489(a))return false;
 const seen=a.lot===p.lot,path=seen?stairPath246(a):null;
 stairs489.set(a,{dest,stage:'door',path,wait:seen?0:cl(dist(a,door)/1.4,1,7),seg:'in',t:0,clock:0,face:PI,city:G});
 a.target=null;a.path=null;a.motion=0;return true
}
function hop489(a,v,dt){
 // The same three segments and the same pace as the player's walk in stage 484.
 const l=L[a.lot],side=l.wing246||1,floors=house246(l).floors246,step=Math.sign(L[v.dest].level246-l.level246);
 const pace=(v.seg==='in'?1.5:v.seg==='down'?1.22:1.08)*(needsCrutches(a)?.5:1);
 v.clock+=dt;
 if(v.seg==='in'){
  if(step){v.t+=pace*dt/hall484;v.face=PI;if(v.t>=1){v.seg=step>0?'up':'down';v.t=0}}
  else{v.t-=pace*dt/hall484;v.face=0;if(v.t<=0)return true}
  return false
 }
 const out=step&&v.seg===(step>0?'up':'down'),sign=v.seg==='up'?-side:side;
 v.t+=(out?1:-1)*pace*dt/run484;v.face=(out?sign:-sign)>0?PI/2:-PI/2;
 if(out&&v.t>=1){
  const next=L[floors[l.level246+step]];if(!next){v.dest=a.lot;v.t=1;return false}
  a.lot=next.id;v.seg=v.seg==='up'?'down':'up';v.t=1
 }else if(!out&&v.t<=0){v.seg='in';v.t=1}
 return false
}
function housemates489(dt){
 if(!G||!p||G.house.length<2)return void stairs489.clear();
 for(const [a,v] of stairs489){
  if(v.city!==G||a===p||!G.house.includes(a.id)||!residing246(a.lot)||a.dead||a.down||a.ride||a.ward){stairs489.delete(a);continue}
  if(v.stage==='door'){
   if(a.lot===p.lot&&v.path){if(walkStep(a,v.path,dt))continue}
   else if((v.wait-=dt)>0)continue;
   Object.assign(a,{x:door.x,z:door.z,motion:0});v.stage='stairs';v.t=0;v.seg='in'
  }else if(!hop489(a,v,dt)){
   // Name tags and anyone looking for them follow the body, not the door.
   const q=spot489(a,v);a.x=q.x;a.z=q.z;a.a=v.face
  }else{
   stairs489.delete(a);Object.assign(a,{x:door.x,z:door.z-.3,a:0,motion:0,target:null,path:null});a.anchor=coords(a);a.nextMove=worldTime+.4;
   Object.assign(a,spacedPoint(freeIndoor(a.x+((DEF[a.id]?.i||0)%3-1)*1.6,door.z-1.6,a.lot),a.lot,a));a.flavor='At home'
  }
 }
 const several=homeLot().floors246?.length>1;
 for(const id of G.house){
  const a=G.people[id];if(!a||a===p||stairs489.has(a)||!residing246(a.lot))continue;
  // A save made while they were in the stair hall: step back inside the door.
  if(abs(a.z)>ROWS*TILE/2-.2||abs(a.x)>COLS*TILE/2-.2)Object.assign(a,{x:door.x,z:door.z-.3,motion:0,target:null,path:null});
  if(!several||!G.flags.autonomy)continue;
  if(!(a.think489<=worldTime)){if(!(a.think489>worldTime)||a.think489>worldTime+60)a.think489=worldTime+9+((DEF[a.id]?.i||0)%7)*3;continue}
  a.think489=worldTime+24+((DEF[a.id]?.i||0)%5)*4;
  if(!free489(a))continue;
  const want=wantFloor489(a);if(want&&want!==a.lot)send489(a,want)
 }
}
function spot489(a,v){
 const side=L[a.lot]?.wing246||1,on=v.seg!=='in',t=on?v.t:0;
 return {x:v.seg==='up'?-side*t*run484:v.seg==='down'?side*t*run484:0,y:v.seg==='up'?t*rise484:v.seg==='down'?-t*rise484:0,z:door.z+(on?1:v.t)*hall484}
}
function climber489(a){
 const v=stairs489.get(a);if(!v||v.stage!=='stairs')return false;
 const q=spot489(a,v);humanoid(careLook(a),q.x,q.z,v.face,v.clock*9,.83,q.y,1,'',false);return true
}
