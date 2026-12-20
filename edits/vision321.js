// Patrol observation, street witnesses and visual reacquisition all resolve
// the same target. A rider's 2-D sprite does not carry the deck identifier.
const body321=v=>v===p&&p.ride?car()||p:v;
function samePlane321(a,b){
 const u=body321(a),v=body321(b);
 if((u.deck88||v.deck88)&&u.deck88!==v.deck88)return false;
 if((u.under126||v.under126)&&under126(u)!==under126(v))return false;
 if(v===p&&surf?.depth>1.15)return false;
 return true
}
function exit321(t){
 const e=belt88[t.deck88],front=at88(e,t.x,t.z)<e.span88*.5;
 return front?coords(e):{x:road(e.I),z:road(e.J)}
}
function eyes321(a,b,reach,reason=''){
 if(!a||!b||a.dead||a.down||a.gone||a.vacant||a.lot||b.lot||!samePlane321(a,b))return false;
 const v=body321(b),d=dist(a,v),carried=a.type===8;
 if(d>reach)return false;
 const dark=G.h<5.8||G.h>20.1,rain=G.weather==='Rain',haze=G.weather==='Haze';
 const forward=cos(ad(a.a||0,angle(a,v))),mirror=carried&&forward<-.93;
 const cone=carried?abs(a.s||0)>10?.09:-.29:-.43;
 const near=carried?3.3:2.4;
 if(d>near&&forward<cone&&(!mirror||d>Math.min(14,reach*.52)))return false;
 // Close defects require the relevant end of the car, not dashboard data.
 const end=cos(ad(v.a||0,angle(v,a)));
 if(reason==='Headlamp failure'&&(d>17||end<.38)||reason==='Unsafe tire'&&(d>14||abs(end)>.965)||reason==='Missing safety gear'&&(d>10||end<-.65))return false;
 const illuminated=carried&&forward>.82||v.type!==undefined&&v.build?.lamps!=='off';
 if(d>reach*(haze?.62:rain?.78:1)*(dark?illuminated?.94:.69:1))return false;
 const ground=q=>q.deck88?carLevel88(q):walkHeight126(q.x,q.z,!!q.under126);
 const y=ground(a)+(carried?1.31:1.64),z=ground(v)+(CAR[v.type]?Math.min(1.28,CAR[v.type].h*.79):1.24);
 const steps=Math.ceil(d/.67),deck=a.deck88&&belt88[a.deck88];
 for(let i=1;i<steps;i++){
  const k=i/steps,x=mix(a.x,v.x,k),w=mix(a.z,v.z,k),h=mix(y,z,k);
  // The ramp's solid is a keep-out volume for the street beneath it, not
  // a concrete wall across the driver's lane. Check its actual profile.
  if(deck){
   const t=at88(deck,x,w),j=nearEnd88(deck,t),r=acrossLeg(deck,{x,z:w})-bend88(deck,t);
   if(h<rise88(j)+.19||abs(r)>width88(j)||abs(r)<.26&&j>89&&h<rise88(j)+1.13)return false
  }else if(solid(x,w,.105,h)||near136.length&&onCoach136(x,w,.06)&&h<3.1)return false
 }
 if(d<4.8)return true;
 const dx=(v.x-a.x)/d,dz=(v.z-a.z)/d;
 for(const c of G.cars){
  if(c===a||c===v||c.stored||c.removed||abs(c.x-a.x)>d+3||abs(c.z-a.z)>d+3||!samePlane321(a,c))continue;
  const t=(c.x-a.x)*dx+(c.z-a.z)*dz;
  if(t<1.42||d-t<1.46||abs((c.x-a.x)*dz-(c.z-a.z)*dx)>3.3||CAR[c.type].h+ground(c)<mix(y,z,t/d)+.17)continue;
  if(inCarBounds(c,a.x+dx*t,a.z+dz*t,-.12))return false
 }
 return true
}
// Speed needs a short uninterrupted observation by one unit. Light and
// stop-line violations, by contrast, are observed at the crossing instant.
const trackLog321=new WeakMap();
function track321(c,unit,reason,dt){
 if(!unit||reason!=='Excess speed'){trackLog321.delete(c);return !!unit}
 const old=trackLog321.get(c);
 const elapsed=(old?.unit===unit&&old.deck===c.deck88&&worldTime-old.at<Math.max(.065,dt*1.6)?old.elapsed:0)+dt;
 trackLog321.set(c,{unit,at:worldTime,deck:c.deck88,elapsed});
 return elapsed>=(G.weather==='Rain'||G.weather==='Haze'?.47:.28)
}
