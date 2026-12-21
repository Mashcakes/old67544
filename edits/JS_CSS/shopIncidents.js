function insideIncident(){
 const l=L[p.lot];if(!canHaveTheft(l)||G.access?.forced||p.q.length||G.task)return false;
 return liveIncident(true)
}
function indoorTheftStep(dt){
 const s=scene,a=s.actor;s.age+=dt;
 if(p.lot!==s.indoor||!guests.includes(a)&&!knownActor(a)||s.age>21||!availableForScene(a)){finishScene();return}
 if(s.target&&!s.event){approachTarget(s,dt);return}
 if(s.stage==='approach'){
  if(s.victim||s.partner){const b=s.victim||s.partner;if(!availableForScene(b)){finishScene();return}s.goal=coords(b)}
  if(dist(a,s.goal)>1.25||!aware(a,s.goal,p.lot,1.5)){if(s.age>9){finishScene();return}walkToward(a,s.goal,dt,1.45,.42);a.moving=a.motion;return}
  commitLocal(s);return
 }
 if(s.age<1.28)return;s.stage='run';if(dist(a,door)<.62){if(!knownActor(a))guests=guests.filter(v=>v!==a);else{a.visit=now()+.8;a.lot='';Object.assign(a,freeFoot(L[p.lot].entry))}finishScene();return}
 walkToward(a,door,dt,2.3,.32);a.moving=a.motion
}
