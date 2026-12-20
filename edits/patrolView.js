function followPatrol(){
 const live=streetStops.find(s=>!s.mine&&s.phase!=='leave'&&!s.unit.removed)?.unit;
 const moving=G.cars.filter(v=>onBeat(v)&&v.ai&&!v.removed&&v.hp>15&&v.s>1.35&&!(v.stopFor>worldTime));
 const v=live||moving.find(c=>c!==reel.follow&&!c.turnTo&&dist(c,{x:road(c.ix),z:road(c.iz)})>41)||moving[0]||G.cars.find(onBeat)||L.station;
 reel.follow=v;reel.trail=coords(v);reel.lastRoll=reel.lookStamp=worldTime;reel.bearing=v.a||0;return v
}
function watchPatrol(){
 const v=reel.follow,stop=v&&streetStops.find(s=>s.unit===v&&s.phase!=='leave');
 if(!v||v.removed||!reel.trail||!stop&&!onBeat(v))return followPatrol();
 if(dist(v,reel.trail)>1.5||stop){reel.lastRoll=worldTime;reel.trail=coords(v)}
 // Red lights and conversations are part of the simulation. Only move the
 // observer to another unit if a traffic obstruction persists.
 if(!stop&&worldTime-reel.lastRoll>8.6)return followPatrol();
 const dt=Math.max(0,worldTime-reel.lookStamp);reel.lookStamp=worldTime;
 reel.bearing+=ad(reel.bearing,stop?.driver.a??v.a??0)*(1-Math.exp(-dt*3.4));return v
}
