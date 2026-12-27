// Ordinary calls allow a check of a public, open floor, not entry to a
// residence, a closed business or an upstairs suite. The resident can
// expressly arrange a meeting at home. An order alone isn't permission.
function admit522(id){
 const l=L[id];
 if(!l?.entry||l.parent67||id==='motorRoom212'||id==='county'||id==='benchHall')return false;
 if(l.private||l.kind==='home'||l.dorm||l.parcel?.type==='house'||residing246(id))return !!(G.surrender&&p.lot===id&&residing246(id));
 return serviceOpen(l)
}
function sweep522(o,point,dt){
 // Turn at the last reported spot. Don't look up the player's direction.
 if(o.spot522!==point){o.spot522=point;o.scan522=0;o.face522=o.a}
 o.scan522+=dt;o.motion=0;
 o.a+=cl(ad(o.a,o.face522+sin(o.scan522*.91)*2.42),-dt*2.25,dt*2.25)
}
function observeRoom(o,target,dt){
 const t=G.local.trail,room=t?.lot;
 if(o.lot&&(o.lot!==room||!admit522(o.lot))){
  if(dist(o,door)>.8){walkToward(o,door,dt,2.73,.7);return}
  const exit=L[o.lot].entry;o.lot='';Object.assign(o,freeFoot(exit));o.path=null;return
 }
 if(!o.lot){
  if(dist(o,target)>1.28){walkToward(o,target,dt,2.9,1.16);return}
  if(!room||!admit522(room))return sweep522(o,target,dt);
  if(indoorBlocked(door.x,door.z,.32,room)||[p,...guests,...G.officers,...people()].some(a=>a!==o&&a.lot===room&&!a.gone&&dist(a,door)<.64)){
   o.motion=0;return
  }
  o.lot=room;Object.assign(o,door);o.path=null;o.a=0;o.motion=0;return
 }
 const spot=t.floor521;
 if(spot&&!inside381(spot,room)&&dist(o,spot)>1.12&&walkToward(o,spot,dt,2.36,1.06))return;
 sweep522(o,spot||t,dt)
}
