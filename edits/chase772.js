// Exit by the actual shop door, keeping the same actor, face, statement
// and civic key. No throwaway double in the room or outside it.
function outside772(s){
 const l=L[s.indoor],a=s.actor;if(!l?.entry||!s.event||a.ride||a.down||a.dead||l.parent67)return false;
 const point=freeFoot(l.entry);if(!point||dist(point,l.entry)>4)return false;
 if(a.local250)interrupt250(a);
 guests=guests.filter(b=>b!==a);
 Object.assign(a,point,{lot:'',gone:false,atRest:false,seated:false,visit:now()+.78,platform:0,target:null,path:null,pause:0,moving:0,motion:0});
 if(!knownActor(a)&&!walkers.includes(a)){
  Object.assign(a,{guest772:true,horizontal:true,base:a.z,lo:a.x-38,hi:a.x+38,s:1.38,dir:1,ph:a.ph||0,hp:a.hp||96});walkers.push(a)
 }
 markArrival(a);bindCitizen(a);s.door772=s.indoor;s.indoor='';s.stage='run';s.runTo=null;
 if(s.event.reported)respondLocal(s.event);
 return true
}
function stopCar772(s,c,o,dt){
 if(c.deck88||abs(c.s)>1.1||s.age<3)return;
 c.stopFor=worldTime+2;s.stopped772=(s.stopped772||0)+dt;
 if(s.stopped772<1.1||!clearLine(o,c,.2)||!doorSide(c,-1))return;
 returnVehicle(c);s.getaway=null;s.actor.path=null;s.stage='run';s.runTo=null;
 if(nerve662(s.actor)<.38)s.yield772=true
}
// Units use a witness location until someone actually sees the suspect.
// Recover the last visible point if the person ducks behind a building.
function last772(s,unit,place){
 const a=s.actor,e=s.event;if(s.fix537)return s.fix537;
 if((!e.physical530||facts536(e))&&samePlane321(unit,a)&&dist(unit,a)<(unit.type===8?49:37)&&clearLine(unit,a,.16)){
  s.mark772=coords(a);s.lost772=0;return a
 }
 return s.mark772||place
}
function run772(s,dt,c,o){
 const a=s.actor,v=s.victim||p,seen=o&&!o.down&&dist(o,a)<26&&clearLine(a,o,.16),patrol=c&&dist(a,c)<39&&clearLine(a,c,.23);
 const danger=seen?o:patrol?c:v&&!v.lot&&!v.gone&&!v.ride?v:s.event;
 const effort=s.effort772||0,stamina=1-cl((recordOf(a)?.fatigue||24)*.005+effort*.035,0,.91);
 const drive=s.nerve772??=nerve662(a),hot=seen||patrol;
 const tired=s.age>14+drive*10||effort>15+drive*7;
 if(seen&&(tired||drive<.24||dist(a,o)<3&&stamina<.63||a.down||s.boxed772>1.34))s.yield772=true;
 if(s.yield772||tired){
  a.motion=a.moving=0;
  if(seen){a.a=angle(a,o);a.react='hands';a.reactUntil=worldTime+.32;o.order=1}
  return
 }
 if(!s.next772||s.age>=s.next772||s.hot772!==!!hot||!s.runTo||dist(a,s.runTo)<.85||s.block772>.47){
  // Short, ground-tested stages prevent a single bad long destination from
  // marooning a runner against a fence. Do not run through cars or into water.
  const away=dist(a,danger)>.28?angle(danger,a):a.a,sign=hash652(personKey(a))%2?1:-1;
  let best=null,score=-1e3;
  for(const j of [0,1,-1,2,-2,3,-3,4,-4,5]){
   const yaw=away+j*.603*sign,direction={x:a.x,z:a.z,a:yaw};
   let end=0;
   for(let n=.65;n<=9.4;n+=.52){
    const b=localPoint(direction,0,n);
    if(!canStand(b,.355)||swimmingDepth(b)>.18)break;end=n
   }
   if(end<.7)continue;
   const q=localPoint(direction,0,end),gain=dist(q,danger)-dist(a,danger),value=end*.82+gain*.5+cos(yaw-a.a)*1.12;
   if(value>score&&footSegment(a,q,'',.28)){score=value;best=q}
   if(score>11.35)break
  }
  s.runTo=best||freeFoot(a);s.hot772=!!hot;s.next772=s.age+(best?1.17:.45);s.block772=0;a.path=null;
  if(hot&&!s.saw772){s.saw772=true;a.shout='Police!';a.reactUntil=worldTime+.93;a.react='';s.event.status='Patrol in pursuit'}
 }
 const at=coords(a),pace=cl((hot?3.04:2.47)+stamina*.82+drive*.51-(s.event.defended530?.39:0),1.6,4.56);
 if(dist(a,s.runTo)>.2)walkToward(a,s.runTo,dt,pace,.18);else a.motion=0;
 const moved=dist(at,a);s.block772=moved<dt*.37?(s.block772||0)+dt:0;s.boxed772=moved<dt*.37?(s.boxed772||0)+dt:0;
 s.effort772=effort+dt*(hot?1:.84);a.moving=a.motion;
 const r=recordOf(a);if(r&&moved){r.fatigue=cl(r.fatigue+moved*.14,0,100);r.stress=cl(r.stress+dt*(hot?1.31:.37),0,100)}
}
