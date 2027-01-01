// A lane belongs to a directed street. A driver already in the right lane
// must not drift to the common centre of the two lanes at a stop line.
const approach766=new WeakMap(),exits766=new WeakMap();
function inbound766(c){
 const v=roadAxes[c.d];return v&&roadLeg(c.ix-v[0],c.iz-v[1],c.d)
}
function offset766(l,q,t=alongLeg(l,q)){
 if(l.span88)return acrossLeg(l,q)-l.sign*bend88(belt88[l.deck88],l.sign>0?t:l.span88-t);
 if(!roadRun94(l))return acrossLeg(l,q);
 return acrossLeg(l,q)-acrossLeg(l,lanePoint(l,t,0))
}
function right766(l,q,t=alongLeg(l,q)){
 if(!l)return false;
 if(l.span88){const d=nearEnd88(l,t);return offset766(l,q,t)>(lane88(d)+lane88(d,true))*.5}
 return avenue388(l)&&offset766(l,q,t)>3.91
}
function center766(l,t,outer){
 return l.span88?expressPoint88(l,t,outer):lanePoint(l,t,avenue388(l)?avenueOffset388(t,outer):travelLane)
}
function place766(c,placed){
 if(!c.ai||c.stand||c.turnTo||c.deck88||c.own||c.serviceRide||c.pilot||lightRide(c)||carCuts143.has(c)||c.id===p.ride)return;
 const l=inbound766(c);if(!l)return;
 const at=cl(alongLeg(l,c),21,SPAN-23),outer=avenue388(l)&&clearOuter388(l)&&c.id%3!==1;
 for(const shift of [0,-12,12,-24,24,-37,37,-53,53,-70,70]){
  const t=at+shift;if(t<18||t>SPAN-20)continue;
  const a=center766(l,t,outer);
  if(placed.some(b=>dist(a,b)<8.4)||blockedAt(c,a.x,a.z,a.a,placed))continue;
  Object.assign(c,a);return
 }
}
function intent766(c,l){
 let m=approach766.get(c);if(m&&m.l.key===l.key)return m;
 const outer=right766(l,c),d=c.d,fromRamp=!!exits766.get(c),through=roadLeg(l.I,l.J,d);
 const options=[];
 if(through)options.push(through,through,through);
 for(const side of [-1,1]){
  const next=roadLeg(l.I,l.J,mod(d+side,4));if(!next)continue;
  if(through&&avenue388(l)&&outer!==(side===1))continue;
  options.push(next)
 }
 const next=options.length?pick(options):roadLeg(l.I,l.J,mod(d+2,4));if(!next)return;
 const side=routeTurn(l,next),ramp=!side&&(!outer||fromRamp)&&selectRoad88(c,d);
 const to=ramp||next,wide=avenue388(next)&&(side===1||!side&&(avenue388(l)?outer:!fromRamp&&clearOuter388(next)&&c.id%3!==1));
 m={l,to,next,side,outer,wide,ramp:!!ramp};approach766.set(c,m);return m
}
function approachLane766(c,l){
 if(!l||c.turnTo||c.taking88||lightRide(c))return;
 const left=SPAN-alongLeg(l,c);
 if(left>33||circle89(l.I,l.J))return;
 const m=intent766(c,l);
 if(m?.side&&left<29&&blinking(c)!==Math.sign(m.side))setTurn(c,Math.sign(m.side));
 return m
}
function line766(c,l,m){
 if(exits766.get(c)===l?.key)return lane88(10);
 if(avenue388(l))return avenueOffset388(SPAN,m?.outer??right766(l,c));
 return arrivalLane88(c)
}
function leave766(c){
 const l=inbound766(c),m=l&&intent766(c,l);approach766.delete(c);exits766.delete(c);
 if(!m)return false;
 const {next,to,wide,side,ramp}=m;
 if(side)setTurn(c,Math.sign(side));
 Object.assign(c,{d:to.d,ix:next.I,iz:next.J,taking88:ramp?to:null,turnTo:center766(to,11.35,wide)});
 return true
}
function corner766(c,d){
 trafficExit(c);
 if(!c.turnTo||carCuts143.has(c)||c.d===d&&abs(sin(c.a)*(c.turnTo.z-c.z)+cos(c.a)*(c.turnTo.x-c.x))<.4)return;
 // Follow tangents through the box instead of aiming diagonally across it.
 const arc=guideCurve(c,c.turnTo,4.8,false,c.d===d?.32:.398);
 const steps=arc.filter((_,i)=>i%3===2||i===arc.length-1);
 if(steps.length){c.turnTo=steps.shift();circleRuns89.set(c,steps)}
}
// GPS, hired drivers, buses and responding units all use the same path
// builder. A required lane change finishes upstream of the crosswalk.
function strips766(legs,first,end,c){
 const strips=[];
 for(let i=0;i<legs.length;i++){
  const l=legs[i],prev=legs[i-1],next=legs[i+1];
  const entry=i?routeTurn(prev,l):0,turn=next?routeTurn(l,next):0;
  const at=i?10:alongLeg(l,first),stop=next?SPAN-11:alongLeg(l,end.path[0]);
  let outer=false,final=false;
  if(l.span88){outer=final=i||at<100?true:right766(l,first)}
  else if(avenue388(l)){
   outer=!i?right766(l,first):entry?entry===1&&!c.cityBus134:avenue388(prev)?strips[i-1].final:false;
   final=next?turn?turn===1&&!c.cityBus134:next.span88?false:frontage88.has(next.key)?true:outer:right766(l,end.path[0]);
   if(stop-at<31)final=outer
  }
  const b=Math.min(stop-11,SPAN-41),a=Math.max(at+3,b-29);
  strips.push({outer,final,a,b})
 }
 return strips
}
function trace766(l,first,to,add,v,turns,points){
 if(!avenue388(l))return trace94(l,first,to,add);
 const from=alongLeg(l,first),r=t=>v.outer===v.final?avenueOffset388(t,v.outer):mix(avenueOffset388(t,v.outer),avenueOffset388(t,v.final),easeBody(portion(t,v.a,v.b)));
 let start;
 for(let t=from+2.47;t<to-.42;t+=2.47){
  const q=lanePoint(l,t,r(t));
  if(v.outer!==v.final&&t>=v.a&&t<v.b){
   start??=points.at(-1).s;q.a+=Math.atan(r(t+.5)-r(t-.5));q.cap=Math.min(q.cap||16,13.74)
  }
  add(q);
  if(start!=null&&t>=v.b){turns.push({start,end:points.at(-1).s,side:v.final?1:-1,text:v.final?'Move right':'Move left'});start=null}
 }
}
