// Measure following distances along the road, including both directions of
// a bowed bridge. The lane ID survives a stop, not a change of street.
const flow767=new WeakMap();
function lane767(l,t,outer){return l.span88?lane88(nearEnd88(l,t),outer):avenueOffset388(t,outer)}
function bank767(c,l,t){
 let m=flow767.get(c);
 if(!m||m.key!==l.key||t<m.t-6||abs(t-m.t)>25||m.when>worldTime){
  const outer=l.span88&&t<115?c.id%3!==0:right766(l,c,t);
  m={key:l.key,outer,change:null,scan:0,rest:0,when:worldTime,t};flow767.set(c,m)
 }
 m.t=t;m.when=worldTime;return m
}
const half767=b=>b.coach175||b.type===18&&b.ai?4.75:CAR[b.type].l*.5;
const side767=b=>b.coach175||b.type===18&&b.ai?1.3:CAR[b.type].w*.5;
function nearby767(c,l,r){
 const out=[];
 const add=b=>{
  if(c===b||b.removed||b.laid512||abs(b.x-c.x)>r||abs(b.z-c.z)>r)return;
  if((b.deck88||0)!==(c.deck88||0)&&separate88(c.deck88,c.x,c.z,b))return;
  out.push(b)
 };
 if(indexed139){for(const b of cars139.around(c.x,c.z,r))add(b)}
 else{for(const b of G.cars)add(b);for(const b of police)if(!G.cars.includes(b))add(b)}
 if(!l.span88)for(const b of near136)if(abs(b.x-c.x)<r&&abs(b.z-c.z)<r)add({...shape643(b),id:token134(b),berth767:b.age<0});
 return out
}
function path767(l,t,r){
 if(!l.span88)return lanePoint(l,t,r);
 const q=expressPoint88(l,t),d=r-lane88(nearEnd88(l,t));q.x-=l.dz*d;q.z+=l.dx*d;return q
}
// Reject an occupied blind spot and fast-closing traffic from behind. A
// signalling car in the next lane gets the space it has already claimed.
function clear767(c,l,at,to,run,list,leader){
 const wet=G.weather==='Rain',v=Math.max(0,c.s),speedMargin=wet?1.75:1.32;
 for(const b of list){
  const s=alongLeg(l,b),dist=s-at,room=half767(c)+half767(b);
  if(dist< -61||dist>run+41)continue;
  const k=offset766(l,b,s),lateral=abs(k-lane767(l,s,to)),other=flow767.get(b);
  const claimed=other?.key===l.key&&other.change?.to===to&&worldTime-other.when<.35;
  if(lateral>side767(c)+side767(b)+.43&&!claimed)continue;
  const vs=b.s*cos(ad(l.a,b.a));
  if(dist<0){if(-dist-room<Math.max(4,vs*.7+(vs-v)*speedMargin))return false}
  else if(b===leader||dist-room<Math.max(run+3,7+v*.68+Math.max(0,v-vs)*speedMargin))return false
 }
 if(!p.lot&&!p.ride&&(p.deck88||0)===(c.deck88||0)){
  const s=alongLeg(l,p);if(s>at-3&&s<at+run+12&&abs(offset766(l,p,s)-lane767(l,s,to))<2)return false
 }
 return true
}
function leader767(c,l,t,list,view){
 const here=offset766(l,c,t),side=side767(c),half=half767(c);let closest=null;
 for(const b of list){
  const s=alongLeg(l,b),ahead=s-t;if(ahead<=0||ahead>view||closest&&closest.ahead<=ahead)continue;
  const off=offset766(l,b,s),sep=abs(off-here),width=side+side767(b)+.37;
  const funnel=l.span88&&nearEnd88(l,s)<160&&abs(off-lane767(l,s,false))<width;
  if(sep>=width&&!funnel)continue;
  const gap=ahead-half-half767(b),speed=Math.max(0,b.s*cos(ad(l.a,b.a)));
  closest={b,s,ahead,gap,speed,sep}
 }
 return closest
}
function slower767(c,l,h,desired,rest){
 if(!h||desired<4)return false;
 const {b,s,speed}=h;
 if(!l.span88&&(s>SPAN-24||s<12||b.turnTo||b.stopFor>worldTime))return false;
 if(b.hazards||b.hp<=0||b.stand||b.berth767||b.vacant&&!b.ai||speed<.5&&unattended162(b))return true;
 if(abs(ad(b.a,l.a))>.48||b.pursuit||b.ems201||b.response)return rest>4&&speed<.35;
 if(speed<.55)return rest>(b===car()?6:3.2);
 return !b.braking&&!blinking(b)&&speed<desired*.79&&speed<desired-1.88
}
function plan767(c,l,m,h,t,desired,list){
 const deck=!!l.span88,left=(l.span88||SPAN)-t,to=!m.outer;
 const merge=deck&&m.outer&&left<244&&left>148;
 if(m.scan>worldTime&&!merge)return;
 m.scan=worldTime+.29;
 if(deck?t<180||left<203&&!merge:t<14||left<46)return;
 const pass=slower767(c,l,h,desired,m.rest);
 const back=deck&&!m.outer&&!h&&m.back&&m.back<worldTime&&left>257;
 if(!merge&&!pass&&!back||c.stopFor>worldTime||c.hp<=0||c.plan?.length)return;
 if(!merge&&(!deck&&G.weather==='Haze'||h&&h.speed>.6&&c.s<h.speed-.5))return;
 const available=pass?h.gap+h.speed*.61:Infinity;
 const run=Math.min(cl(c.s*1.47+6,12,deck?36:25),available-.55,left-(deck?142:28));
 if(run<6.3||!clear767(c,l,t,to,run,list,h?.b))return;
 // Check the swept path at both axles before committing, including the
 // inside of a bend and street furniture by a bus bay.
 const from=offset766(l,c,t),sample=d=>path767(l,t+d,mix(from,lane767(l,t+d,to),easeBody(d/run)));
 let prev=sample(0);
 for(let d=1;d<run+1;d++){
  const q=sample(d),a=angle(prev,q);
  if(blockedAt(c,q.x,q.z,a,list,true,l.deck88||0)||!deck&&hitsCoach136(c,q.x,q.z,a))return;
  if(!deck)for(const v of crowd139.around(q.x,q.z,3))if(!v.gone&&!v.ride&&!v.lot&&!v.deck88&&dist(v,q)<side767(c)+.82)return;
  prev=q
 }
 const delay=cl((available-run)/Math.max(1,c.s),.13,.55);
 m.change={to,from,run,merge,signal:worldTime+delay};setTurn(c,to?1:-1)
}
function shift767(c,l,m,u){
 const a=m.change;
 if(!a||a.start==null)return lane767(l,u,m.outer);
 return mix(a.from,lane767(l,u,a.to),easeBody((u-a.start)/a.run))
}
function flowStep767(c,l,desired,hold,dt){
 const t=alongLeg(l,c),m=bank767(c,l,t),deck=!!l.span88,left=(l.span88||SPAN)-t;
 const view=Math.max(34,cl(c.s*3.17+7,30,85)),list=nearby767(c,l,Math.max(view+12,65)),h=leader767(c,l,t,list,view);
 m.rest=h&&h.speed<.48&&m.lead===h.b.id?m.rest+dt:0;m.lead=h?.b.id;
 if(!m.change&&!hold&&c.s>=0&&!c.turnTo&&!c.taking88&&!lightRide(c)&&!carCuts143.has(c))plan767(c,l,m,h,t,desired,list);
 const a=m.change;
 if(a){
  if(a.start==null){
   if(hold||!clear767(c,l,t,a.to,a.run,list,h?.b)){m.change=null;setTurn(c,0)}
   else if(worldTime>=a.signal){a.start=t;a.from=offset766(l,c,t)}
  }else if(t>=a.start+a.run-.15){
   m.outer=a.to;m.change=null;m.scan=worldTime+1.66;m.back=!a.to&&!a.merge?worldTime+2.8:0;setTurn(c,0)
  }else if(!blinking(c))setTurn(c,a.to?1:-1)
 }
 let limit=desired;
 if(h){
  const back=m.change?.start!=null,room=back?.53:!hold&&h.speed<.5&&left>40?7.72:deck?3.3:1.91;
  const gap=Math.max(0,h.gap-room),closing=h.speed+(h.gap-room)*.79;
  limit=Math.min(limit,Math.max(0,closing),Math.sqrt(h.speed*h.speed+gap*10.1));
  if(back&&h.gap>1.4)limit=Math.min(desired,Math.max(limit,Math.min(3.8,h.gap*.85)))
 }
 // At a lane drop the merging car yields. Don't funnel two abreast into a
 // one-lane exit or freeze the through lane while waiting for a gap.
 if(deck&&m.outer&&left<240&&left>148&&!m.change)limit=Math.min(limit,Math.max(0,(left-186)*.56));
 if(m.change){
  if(m.change.start==null&&h)limit=Math.min(limit,Math.max(h.speed,Math.max(0,h.gap-6)*1.21));
  else limit=Math.min(limit,Math.max(3.5,m.change.run*.79))
 }
 return {m,h,t,limit,list}
}
function dual767(c,l,goal,hold,dt){
 const f=flowStep767(c,l,goal,hold,dt),u=Math.min(SPAN,f.t+cl(c.s*.535,3.48,8.6));
 return {goal:f.limit,bend:f.m.change?path767(l,u,shift767(c,l,f.m,u)):null}
}
function onBelt88(c,dt){
 const e=directed88(c),t=at88(e,c.x,c.z),ahead=e.span88-t;
 c.taking88=null;c.turnTo=null;c.d=e.d;c.ix=e.I;c.iz=e.J;c.plan=null;
 if(ahead<10.98){delete c.deck88;exits766.set(c,inbound766(c)?.key);flow767.delete(c);return false}
 const signal=ahead<43&&(brakeLamp152(c,c.d,ahead)||mustYield(c,dt,ahead)||junctionBusy(c));
 const pace=c.cruise>0&&c.cruise<8?c.cruise:expressLimit88(c)/3.6*cl(.737+(c.cruise||11)*.017,.79,1);
 let speed=Math.min(CAR[c.type].max*.83,pace)*(G.weather==='Rain'?.74:1);
 speed=Math.min(speed,Math.sqrt(7.45**2+Math.max(0,ahead-19)*5.3));
 if(signal)speed=Math.min(speed,Math.max(0,(ahead-12.12-half767(c))*1.53));
 const f=flowStep767(c,e,speed,signal,dt);speed=f.limit;
 if(p.deck88===c.deck88&&!p.ride&&!p.lot){
  const s=alongLeg(e,p);
  if(s>t&&abs(offset766(e,p,s)-shift767(c,e,f.m,s))<side767(c)+.73)speed=Math.min(speed,Math.max(0,(s-t-half767(c)-2)*.91))
 }
 if(c.stopFor>worldTime||c.hp<=0||c.avoid>now())speed=0;
 c.braking=c.s>speed+.55||speed<.15;c.s=Math.max(0,c.s+cl(speed-c.s,-dt*10.7,dt*3.16));
 const step=c.s*dt;c.stall=step<.4*dt?(c.stall||0)+dt:0;
 if(step<.0001)return true;
 const at=t+step,q=path767(e,at,shift767(c,e,f.m,at));
 const off=cl(acrossLeg(e,q)-acrossLeg(e,c),-step*.59,step*.59),yaw=e.a+Math.atan(off/step),da=cl(ad(c.a,yaw),-dt*1.46,dt*1.46);
 const dx=e.dx*step-e.dz*off,dz=e.dz*step+e.dx*off;
 if(blockedAt(c,c.x+dx,c.z+dz,c.a+da,f.list,true,c.deck88)){c.s=0;c.braking=true;return true}
 if(!moveVehicle(c,dx,dz,da))c.km+=Math.hypot(dx,dz)*.001;
 c.steer=mix(c.steer||0,cl(Math.atan(da*layout434(c).base/step),-.6,.6),1-Math.exp(-dt*8));return true
}
