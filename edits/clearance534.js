// Look down the lane, not down the instantaneous nose of the car. A queue,
// occupied curbside car or bus stop is never a reason to change lanes here.
const passing534=new WeakMap();
function clearance534(c,normal,stop){
 const m=passing534.get(c);
 if(m&&m.d===c.d&&m.ix===c.ix&&m.iz===c.iz&&worldTime>=m.time){
  if(!m.l&&worldTime<m.retry)return normal;
  if(m.l){
   const at=alongLeg(m.l,c),u=at+cl(c.s*.55,4.5,8);
   if(at>=m.start-12.1&&at<SPAN-11){
    if(at<m.start&&(!unattended162(m.b)||!gap534(c,m.l,at,m.to,m.clear,m.b))){
     setTurn(c,0);passing534.delete(c);return normal
    }
    if(at>m.end&&m.signal){setTurn(c,0);m.signal=false}
    const goal=m.avenue?avenueOffset388(u,m.to>3.5):mix(m.to,travelLane,easeBody(portion(u,m.clear,m.clear+15)));
    return lanePoint(m.l,u,mix(m.from,goal,easeBody(portion(u,m.start,m.end))))
   }
   passing534.delete(c)
  }
 }
 if(stop||c.stall>3||c.stopFor>worldTime||G.weather==='Haze')return normal;
 const s={d:c.d,ix:c.ix,iz:c.iz,time:worldTime,retry:worldTime+.21};passing534.set(c,s);
 const axis=roadAxes[c.d],l=roadLeg(c.ix-axis[0],c.iz-axis[1],c.d);
 if(!l||Math.min(l.i,l.I)>8||Math.min(l.j,l.J)>8||roadRun94(l)||frontage88.has(l.key)||circleRuns89.has(c)||abs(ad(c.a,l.a))>.21)return normal;
 const at=alongLeg(l,c);if(at<10||at>SPAN-36)return normal;
 const avenue=avenue388(l),range=cl(c.s*3.2+7,25,44),from=acrossLeg(l,c),w=CAR[c.type].w*.5;
 if(!avenue&&streetType89(Math.min(l.i,l.I),Math.min(l.j,l.J),!l.dx)!=='local')return normal;
 const lane=avenue?(c.id%3===0&&!c.patrol&&clearOuter388(l)?5.39:1.94):travelLane;
 let b=null,delta=range;
 for(const q of cars139.around(c.x,c.z,range)){
  if(q===c||q.ai||q.removed||q.laid512||q.deck88||abs(q.s)>.25)continue;
  const ahead=alongLeg(l,q)-at;if(ahead<8||ahead>delta||abs(sin(q.a-l.a))>.34)continue;
  if(abs(acrossLeg(l,q)-lane)>w+.5*CAR[q.type].w+.49||!unattended162(q))continue;
  b=q;delta=ahead
 }
 if(!b)return normal;
 const to=avenue?(lane>3.5?1.94:5.39):Math.max(w+.48,1.61);
 const space=.5*(CAR[c.type].l+CAR[b.type].l)+1.52,clear=at+delta+space;
 if(clear>SPAN-30||delta<space+6.5||to>3.5&&!clearOuter388(l)||abs(acrossLeg(l,b)-to)<w+.5*CAR[b.type].w+.53)return normal;
 if(!gap534(c,l,at,to,clear,b))return normal;
 const start=at+cl(delta-space-14,0,cl(c.s*1.05,5.3,12)),end=Math.min(at+delta-space,start+cl(c.s*1.55,11,21));
 // No turn across a cycle lane, passenger bay, obstruction or someone on foot.
 for(let u=start;u<clear+4;u+=1.6){
  const r=mix(from,to,easeBody(portion(u,start,end))),q=lanePoint(l,u,r);
  if(nearbyStripe(q)||cycleZone152(q)||hitsCoach136(c,q.x,q.z,q.a)||solid(q.x,q.z,w+.22))return normal;
  for(const a of crowd139.around(q.x,q.z,3))if(!a.ride&&!a.lot&&!a.gone&&dist(a,q)<w+1.23)return normal
 }
 Object.assign(s,{l,b,start,end,from,to,clear,avenue,signal:true});setTurn(c,Math.sign(to-from));
 return normal
}
function gap534(c,l,at,to,clear,obstacle){
 for(const a of cars139.around(c.x,c.z,Math.max(42,clear-at+14))){
  if(a===c||a===obstacle||a.removed||a.deck88&&carLevel88(a)>2.74)continue;
  const d=alongLeg(l,a)-at;if(d< -Math.max(9,abs(a.s)*1.64)||d>clear-at+11)continue;
  if(abs(acrossLeg(l,a)-to)<.5*(CAR[c.type].w+CAR[a.type].w)+.87)return false
 }
 return true
}
