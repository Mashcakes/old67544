 for(let j=0;j<2;j++){
  l=roadLeg(l.I,l.J,r.d);if(!l)break;
  if(frontage88.has(l.key)||roadRun94(l))continue;
  for(const u of G.cars){
   if(!onBeat(u)||u.deck88||u.turnTo||u.d!==l.d||u.ix!==l.I||u.iz!==l.J||abs(ad(u.a,l.a))>.14||u.s<0||u.s>14)continue;
   const t=alongLeg(l,u),ahead=dist(c,u),side=acrossLeg(l,u);
   if(t<31||t>SPAN-32||side<1.28||side>4.59||ahead<Math.max(128,c.s*5.4)||ahead>249)continue;
   if(near136.some(b=>dist(b,u)<32)||G.cars.some(b=>b!==u&&!b.removed&&dist(b,u)<16))continue;
   if(!joinPursuit(u))return;
   u.post296={...coords(u),a:l.a,age:0,lost:0,street:street286(u)};u.setting384=true;
   u.hazards=u.braking=true;u.duty='hold296';watch.next=worldTime+35;watch.seen=0;return
  }
 }
}
function brake384(u,target,dt){
 const q=u.post296;
 if(!freshContact()||G.heat<3||G.surrender||dist(u,target)<49||!G.flags.traffic||u.hp<=0){release296(u);return false}
 u.s=Math.max(0,u.s-dt*(G.weather==='Rain'?4.6:6.3));u.braking=true;
 if(u.s>.01){if(moveVehicle(u,sin(u.a)*u.s*dt,-cos(u.a)*u.s*dt)){release296(u);return false}return true}
 if((q.age+=dt)<2.15)return true;
 if([...walkers,...people()].some(a=>!a.lot&&!a.ride&&!a.gone&&dist(a,u)<9)||G.cars.some(c=>!c.removed&&dist(c,u)<10)){release296(u);return false}
 Object.assign(q,coords(u),{age:0});delete u.setting384;
 recordCase('Traffic control','Lane closed',q.street+' · '+district(q.x,q.z));hudTimer=0;return true
}