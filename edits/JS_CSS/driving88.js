// Cars acquire a deck only through an aligned entrance. The same geometry
// checks both manual tyres and guide samples, including the exit transition.
function levelAt88(c,x,z,a){
 if(c.deck88){const e=belt88[c.deck88];return e&&nearEnd88(e,at88(e,x,z))>10.24?c.deck88:0}
 if(c.ai&&!c.taking88||c.removed||c.loop74)return 0;
 if(abs(x-road(0))>6&&abs(abs(z-road(0))-SPAN*7)>6)return 0;
 const i=street(x),j=street(z),legs=junctions88.get(64*i+j);if(!legs||lightRide(c))return 0;
 for(const l of legs){const t=at88(l,x,z);if(t<=10.24||t>=15.2||cos(a-l.a)<.74||c.s<-.2)continue;
  const offset=(z-l.z)*l.dx-(x-l.x)*l.dz;
  if(offset>1.03&&offset<3.89)return l.deck88
 }return 0
}
function guard88(id,q,ex,ez){
 const e=belt88[id],t=at88(e,q.x,q.z),d=nearEnd88(e,t),offset=acrossLeg(e,q)-bend88(e,t),wide=e.dx?ez:ex;
 const out=abs(offset)+wide-width88(d)+.087,inside=.17+wide-abs(offset);
 if(d<16||out<=0&&inside<=0)return null;
 const dir=(out>0?-1:1)*(offset>0?1:-1);
 return {nx:-e.dz*dir,nz:e.dx*dir,depth:Math.max(out,inside,.001),environment:true}
}
function selectRoad88(c,d){
 if(c.loop74||lightRide(c)||c.type===18||c.type===8||c.type===9||c.d!==d||mod(c.id*7+G.day+c.ix,5)>2)return null;
 return junctions88.get(c.ix*64+c.iz)?.find(l=>l.d===d)||null
}
function seedTraffic88(){
 if(G.cars.some(c=>c.local88))return;
 for(const e of edges88){
  const id=nextCarId(),t=e.span88*(e.sign>0?.328:.491),pt=expressPoint88(e,t,id%3===1);
  if(G.cars.length>=379||dist(pt,p)<128)continue;
  const c=makeCar(id,[5,41,43,46,2,4,1,6][id%8],pt.x,pt.z,pt.a,paints[(id*5+1)%paints.length]);
  Object.assign(c,{ai:true,local88:true,deck88:e.deck88,d:e.d,ix:e.I,iz:e.J,cruise:11,s:14.5});if(!blockedAt(c,c.x,c.z,c.a))G.cars.push(c)
 }
}
function onBelt88(c,dt){
 const e=directed88(c),t=at88(e,c.x,c.z),outer=c.id%3===1,limit=expressLimit88(c),ahead=e.span88-t;
 c.taking88=null;c.turnTo=null;c.d=e.d;c.ix=e.I;c.iz=e.J;c.stall=0;c.plan=null;
 if(ahead<10.98){delete c.deck88;return false}
 let speed=Math.min(CAR[c.type].max*.83,limit/3.6*(outer?.846:.96))*(G.weather==='Rain'?.74:1);
 speed=Math.min(speed,Math.sqrt(7.45**2+Math.max(0,ahead-19)*5.3));
 if(ahead<43&&ahead>10.7&&(signalColor(e.I,e.J,c.d%2)===0||mustYield(c,dt,ahead)||junctionBusy(c)))speed=Math.min(speed,Math.max(0,(ahead-12.12-CAR[c.type].l/2)*1.53));
 if(c.stopFor>worldTime||c.hp<=0)speed=0;
 const view=Math.max(23,c.s*3.28);
 for(const b of G.cars){
  if(b===c||b.removed||abs(c.x-b.x)>view||abs(c.z-b.z)>view||b.deck88!==c.deck88&&ahead>67)continue;
  const at=at88(e,b.x,b.z),delta=at-t;if(delta<=0||delta>view)continue;
  const match=expressPoint88(e,Math.min(at,e.span88-10),outer);
  if(abs((b.z-match.z)*e.dx-(b.x-match.x)*e.dz)<2.43)speed=Math.min(speed,Math.max(0,(delta-6.51)*.776))
 }
 c.braking=c.s>speed+.67;c.s+=cl(speed-c.s,-dt*11.4,dt*3.16);
 const step=c.s*dt;if(step<.0001)return true;
 const at=expressPoint88(e,t+step,outer),aim=ad(c.a,at.a),off=cl((at.z-c.z)*e.dx-(at.x-c.x)*e.dz,-step*.22,step*.22);
 moveVehicle(c,e.dx*step-e.dz*off,e.dz*step+e.dx*off,cl(aim,-dt*1.25,dt*1.25));c.km+=step*.001;
 if(!c.deck88)c.turnTo=null;return true
}
function leaveExpress88(c){
 if(abs(c.s)>1)return toast('Take the next exit to get out.');
 const e=directed88(c),exit={x:road(e.I),z:road(e.J)};
 if(c.hp>0&&c.fuel>0)return toast('No foot traffic on the viaduct · '+usDistance44(Math.round(dist(c,exit)))+' to '+e.end);
 if(G.heat||G.rideJob||p.q.length||exchange)return toast('Finish the current incident first.');
 confirmBox('Expressway recovery','Move the disabled car to a surface street at '+e.end+'. Road crew service · 20 minutes.',()=>{
  if(car()!==c||!c.deck88||abs(c.s)>1)return;
  const side=mod(e.d+1,4),leg=roadLeg(e.I,e.J,side)||roadLeg(e.I,e.J,mod(side+2,4));
  const position=parkingSpot({...c,deck88:0},lanePoint(leg,36,6),leg.a,G.cars.filter(b=>b!==c));
  if(!position)return toast('The next exit is obstructed.');
  closeAll();stopRoadTrip();delete c.deck88;Object.assign(c,position,{s:0});Object.assign(p,coords(c));advance(1/3);toast('At street level · use Roadside assistance for repairs.')
 })
}