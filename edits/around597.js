// 597 · Getting round things. A driver used to wait nine seconds behind any
// parked car, then nose about until something gave, and never passed a slow
// one. They now read what is ahead, wait for a gap and go round it.
// Streets here carry a double yellow line. As in Ohio (ORC 4511.31), it may
// be crossed for an obstruction or for traffic under half the limit, when
// the other side is clear. On two-lane avenues a slow car is simply passed.
const around597=new WeakMap();
function still597(b,c){
 if(b.removed||b.laid512||b.deck88||b.turnTo||abs(b.s)>.25)return false;
 if(unattended162(b))return true;
 if(b.hazards||b.stand||b.response||b.pursuit||b.ems201||b.engine289||b.hp<=0)return true;
 return b===car()&&(c.behind597||0)>7
}
function room597(c,b){return around597.get(c)?.b!==b&&still597(b,c)?5.4:1}
// Already committed to this pass: judge the real gap beside the car.
function beside597(c,b,ft,sd,goal){
 if(around597.get(c)?.b!==b)return null;
 const side=.5*(CAR[c.type].w+CAR[b.type].w),nose=ft-.5*(CAR[c.type].l+CAR[b.type].l);
 if(abs(sd)>side+.22)return goal;
 return Math.min(goal,nose<.3?0:Math.max(1.5,(nose-.4)*1.5))
}
function oncoming597(c,l,at,clear,to,time){
 const w=CAR[c.type].w*.5;
 for(const list of [G.cars,police])for(const b of list){
  if(b===c||b.removed||b.deck88||abs(b.x-c.x)>150||abs(b.z-c.z)>150)continue;
  const o=acrossLeg(l,b);if(o>.4||o<-7.4)continue;
  const d=alongLeg(l,b)-at,own=abs(b.s)<.25&&!occupiedCar(b)&&b!==car();
  if(own&&o<to-w-CAR[b.type].w*.5-.3)continue;
  if(d>-7&&d<clear-at+10+(own?0:Math.max(abs(b.s),7)*time))return true
 }
 return false
}
// Prefer a lane change to crossing the line, unless there is no room to
// swing that far from where the car has stopped.
function plan597(c,l,at,b,slow,want){
 const ob=acrossLeg(l,b),need=.5*(CAR[c.type].w+CAR[b.type].w),other=ob>3.6?1.94:5.39;
 const lane=avenue388(l)&&abs(other-ob)>need+.35&&(other<3||clearOuter388(l))?other:null,left=ob-need-.52;
 const nose=alongLeg(l,b)-at-.5*(CAR[c.type].l+CAR[b.type].l),easy=to=>nose>1.6*abs(to-acrossLeg(l,c))+1.35;
 if(slow)return route597(c,l,at,b,slow,want,avenue388(l)?lane:left);
 const list=lane===null?[left]:!easy(lane)&&easy(left)?[left,lane]:[lane,left];let wait=null;
 for(const to of list){const m=route597(c,l,at,b,slow,want,to);if(m&&m!=='wait')return Object.assign(m,{tight:!easy(to)});wait=wait||m}
 return wait
}
function route597(c,l,at,b,slow,want,to){
 if(to==null||to<-2.6)return null;
 const w=CAR[c.type].w*.5,from=acrossLeg(l,c),space=.5*(CAR[c.type].l+CAR[b.type].l);
 const ahead=alongLeg(l,b)-at,nose=ahead-space,av=avenue388(l);
 const speed=slow?want:5,close=slow?1-b.s/want:1,clear=at+(ahead+space+(slow?4:1.6))/close;
 const back=slow?15:cl(SPAN-9-clear,0,14);
 if(at<(slow?10:3)||(slow?clear+(av?4:back)>SPAN-31:back<5))return null;
 const cross=to-w<.1;
 if(cross&&oncoming597(c,l,at,clear,to,(clear-at)/speed+1)||!gap534(c,l,at,to,clear,b))return 'wait';
 const start=at+Math.max(0,nose-(slow?16:9)),end=slow?Math.max(start+9,at+nose-1.5):at+Math.max(nose-1,2.4);
 for(let u=at+1;u<clear+3;u+=1.5){
  const q=lanePoint(l,cl(u,0,SPAN),mix(from,to,easeBody(portion(u,start,end))));
  if(solid(q.x,q.z,w+.08)||hitsCoach136(c,q.x,q.z,q.a))return null;
  for(const a of crowd139.around(q.x,q.z,3))if(!a.ride&&!a.lot&&!a.gone&&dist(a,q)<w+1)return 'wait'
 }
 return {b,l,slow,av,from,to,start,end,clear,back,cross,want,space,d:c.d,ix:c.ix,iz:c.iz,still:0}
}
function pass597(c,D,red,gap,dt){
 let m=around597.get(c);
 const drop=()=>{if(m){around597.delete(c);setTurn(c,0)}m=null};
 if(c.turnTo||c.deck88||c.booking||lightRide(c)||circleRuns89.has(c)||c.taking88||c.stopFor>worldTime||c.avoid>now()){drop();return null}
 const v=roadAxes[c.d],l=roadLeg(c.ix-v[0],c.iz-v[1],c.d);
 if(!l||roadRun94(l)||frontage88.has(l.key)||l.cut143||abs(ad(c.a,l.a))>1.1){drop();return null}
 const at=alongLeg(l,c),lane=avenue388(l)?avenueOffset388(at,c.id%3===0&&!c.patrol&&clearOuter388(l)):travelLane;
 if(m&&(m.d!==c.d||m.ix!==c.ix||m.iz!==c.iz))drop();
 if(m){
  const pos=alongLeg(l,m.b);
  if(m.slow&&!m.b.removed)m.clear=Math.max(at+1,pos+m.space+4);
  const beside=at>pos-m.space-1.2;
  if(m.b.removed||!m.slow&&abs(m.b.s)>1.4&&!beside||at>m.clear+m.back){drop();return null}
  // Someone is coming, or the slow driver has sped up: tuck back in.
  if(!beside&&(m.cross&&oncoming597(c,l,at,m.clear,m.to,(m.clear-at)/Math.max(3,m.want||5))||m.slow&&m.b.s>m.want*.86)){drop();c.next597=worldTime+1.2;return {goal:m?.slow?0:Math.max(0,c.s-4)}}
  m.still=c.s<.35?m.still+dt:0;
  if(m.still>4){drop();c.next597=worldTime+7;return null}
  c.stall=0;c.plan=null;
  const u=at+cl(c.s*.55,3.4,8),r=u<m.clear?mix(m.from,m.to,easeBody(portion(u,m.start,m.end))):mix(m.to,lane,easeBody(portion(u,m.clear,m.clear+m.back)));
  if(!m.over&&u>m.clear){m.over=true;setTurn(c,m.to<lane?1:-1)}
  return {goal:m.slow?m.want:at<m.clear?5.2:8,bend:lanePoint(l,cl(u,0,SPAN),r)}
 }
 if(c.plan?.length||red&&D<40||D<16){c.tail597=0;return null}
 // The first thing in this lane decides. A queue for a light is a queue.
 const w=CAR[c.type].w*.5,mine=acrossLeg(l,c);let b=null,near=30;
 for(const q of cars139.around(c.x,c.z,31)){
  if(q===c||q.removed||q.deck88||q.laid512)continue;
  const s=alongLeg(l,q)-at;if(s<2||s>near||abs(acrossLeg(l,q)-mine)>w+CAR[q.type].w*.5+.3||abs(cos(q.a-l.a))<.5)continue;
  b=q;near=s
 }
 if(!b){c.tail597=c.behind597=0;return null}
 c.behind597=abs(b.s)<.25?(c.behind597||0)+dt:0;
 const want=Math.min(c.cruise,limit472(c)/3.6),slow=!still597(b,c);
 if(slow){
  const held=b.ai&&b.d===c.d&&!b.turnTo&&!b.braking&&b.s>.8&&cos(b.a-l.a)>.8&&gap>40&&G.weather!=='Haze'&&b.s<want*(avenue388(l)?.74:.5);
  c.tail597=held&&near<24?(c.tail597||0)+dt:0;
  if(b===car()&&c.behind597>3.5)honk597(c,'Hello? It’s a street, not a driveway.');
  if(c.tail597<(avenue388(l)?1.6:4))return null
 }
 if(c.next597>worldTime)return null;c.next597=worldTime+.27;
 const plan=plan597(c,l,at,b,slow,want);
 if(!plan||plan==='wait'){
  // Waiting for a gap is not being stuck. Give it a while before the older,
  // blind way out of a jam is allowed to try.
  if(plan==='wait'){c.gap597=(c.gap597||0)+.27;if(c.gap597<30)c.stall=Math.min(c.stall||0,8.6);if(c.gap597>6&&b!==car()&&occupiedCar(b)&&!b.hazards)honk597(c,'Any day now.')}
  return null
 }
 c.gap597=0;
 if(plan.tight){
  const go=lanePoint(l,cl(at+near+2,0,SPAN),plan.to),steps=maneuverPlan(c,go);
  if(steps.length)c.plan=steps;c.next597=worldTime+3;return null
 }
 m=plan;around597.set(c,m);setTurn(c,Math.sign(m.to-m.from));
 return {goal:m.slow?m.want:5.2}
}
function honk597(c,line){
 if(c.honk597>worldTime||dist(c,outside())>45)return;c.honk597=worldTime+14;
 Sound.cue440('horn',c);c.driverLine=line;c.lineUntil=worldTime+3
}
