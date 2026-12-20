// Close departures stay in the physical world. Off-camera travel is still
// scheduled by the city clock; only nearby pedestrians need a detailed route.
const journeys65=new WeakMap();
function finishJourney65(a){
 if(!journeys65.has(a))return;
 crossers.delete(a);journeys65.delete(a);a.path=null;a.target=null;a.motion=0;a.nextMove=worldTime+1
}
function sidewalk65(q){
 const i=idx(q.x),j=idx(q.z),left=road(i)+9.6,right=road(i+1)-9.6,top=road(j)+9.6,bottom=road(j+1)-9.6;
 const x=cl(q.x,left,right),z=cl(q.z,top,bottom);
 const choices=[{x:left,z},{x:right,z},{x,z:top},{x,z:bottom}].filter(t=>canStand(t,.34));
 const cost=t=>dist(q,t)+(clearLine(q,t,.38)?0:80);
 return choices.sort((a,b)=>cost(a)-cost(b))[0]||freeFoot({x,z})
}
function sidewalkRoute65(a,end){
 if(dist(a,end)<46&&footSegment(a,end))return [end];
 const begin=sidewalk65(a),last=sidewalk65(end),path=[begin];
 let i=idx(begin.x),j=idx(begin.z),i2=idx(last.x),j2=idx(last.z),q=begin;
 const append=t=>{if(dist(t,q)>.4)path.push(t);q=t};
 const go=(axis,sign)=>{
  const along=axis==='x',side=along?'z':'x',n=along?i:j,other=along?j:i;
  const edge=road(n+(sign>0?1:0)),near=edge-9.6*sign;
  const lane=road(other+(q[side]>center(other)?1:0)),line=lane+(q[side]>center(other)?-9.6:9.6);
  if(abs(q[side]-line)>.4)append({[axis]:q[axis],[side]:line});
  append({[axis]:near,[side]:line});
  append({[axis]:edge+9.6*sign,[side]:line,cross:axis,i:street(q.x),j:street(q.z)});
  if(along)i+=sign;else j+=sign
 };
 while(i!==i2||j!==j2){
  if(i!==i2&&(j===j2||abs(q.z-center(j))>abs(q.x-center(i))))go('x',Math.sign(i2-i));else go('z',Math.sign(j2-j))
 }
 if(!clearLine(q,last,.4)){
  const corners=[{x:q.x,z:last.z},{x:last.x,z:q.z}];const good=corners.find(t=>canStand(t)&&clearLine(q,t,.39)&&clearLine(t,last,.39));if(good)append(good)
 }
 append(last);append(end);return path
}
function travelInstead65(a,d,w,inside,force){
 const v=journeys65.get(a);
 if(watching||force||!a.where||!G.flags.lifeSimSchedules||!G.flags.autonomy||a.lot!==p.lot||!a.lot&&dist(a,p)>52||meetingPlace(a)||a.flee>worldTime){finishJourney65(a);return false}
 if(v?.to===w)return true;
 if(a.where===w)return false;
 finishJourney65(a);
 if(residentSteps.has(a)||peerTalking65(a))return true;
 if(a.seated){a.seated=false;const q=freeIndoor(a.x,a.z+.28,a.lot);Object.assign(a,q)}
 const end=a.lot?door:freeFoot(residentSpot(d,w));
 if(dist(a,end)<1.3)return false;
 journeys65.set(a,{to:w,inside,path:a.lot?[end]:sidewalkRoute65(a,end),wait:0,done:false});a.target=a.path=null;a.flavor='On the way to '+L[w].n;return true
}
function journeyStep65(a,dt){
 const v=journeys65.get(a);if(!v)return false;
 if(a.flee>worldTime||G.house.includes(a.id)||!G.flags.autonomy||!G.flags.lifeSimSchedules){finishJourney65(a);return false}
 if(a.pause>worldTime){a.motion=0;return true}
 const t=v.path[0];if(!t){placeResident(a,DEF[a.id],v.to,v.inside);return true}
 if(t.cross&&!crossers.has(a)){
  const light=signalColor(t.i,t.j,t.cross==='x'?1:0);v.wait+=dt;
  if(v.wait<.48||light>=0&&light!==2||G.cars.some(c=>!c.removed&&abs(c.s)>1&&abs(c.x-road(t.i))<15&&abs(c.z-road(t.j))<15)||!footSegment(a,t,'',.29)){a.motion=0;return true}
  crossers.set(a,{axis:t.cross,go:true})
 }
 if(dist(a,t)<.5){crossers.delete(a);v.path.shift();v.wait=0;a.path=null;return true}
 if(v.retry>worldTime){a.motion=0;return true}
 const speed=a.lot?1.56:t.cross?2.22:1.92,old=coords(a);
 walkToward(a,t,dt,speed,.36);
 if(dist(old,a)<.002){v.retry=worldTime+.77;a.path=null;a.motion=0}
 return true
}