// E at the wheel. A tap switches the siren. Held, it changes the tone for as
// long as it is down, or sounds the horn when the siren is off. A car without
// a siren has only its horn. Anything else E offers on screen comes first.
let hold593=null;
const HOLD593=.28;
function honk593(c){
 horn326={...coords(c),at:worldTime};streetReaction(c,true);
 for(const q of G.cars)if(q.ai&&!q.removed&&dist(q,c)<14)q.avoid=now()+.025
}
function press593(){
 const c=car();if(!c||!atWheel()||hold593)return;
 if(ready559(c)){driving.warning559??={bar:0,tone:'',until:0};hold593={c,t:performance.now(),kit:true,next:0};return}
 if(c.hp<=0&&!footPowered(c)||c.flooded)return toast('The horn is dead.');
 Sound.cue440('horn',c);honk593(c);
 if(!isOpenRide(c)||motorCycle(c))hold593={c,t:performance.now(),kit:false,next:worldTime+1.1}
}
function tick593(){
 const h=hold593;if(!h)return;
 const {c}=h,w=h.kit&&driving?.id===c.id?driving.warning559:null,long=performance.now()-h.t>HOLD593*1000;
 if(car()!==c||!atWheel()||ui.length||h.kit&&(!w||!ready559(c))){if(w)w.over='';hold593=null;return}
 if(!key.e){
  hold593=null;if(!h.kit)return;w.over='';
  if(!h.used){const on=w.tone;if(on)w.last=on;button559(c,'siren',on?'':w.last||'wail')}
  return
 }
 if(!h.kit){if(worldTime>=h.next){h.next=worldTime+1.1;honk593(c)}return}
 if(!long)return;h.used=true;
 if(w.tone)w.over=w.tone==='yelp'?'wail':'yelp';
 else{w.until=worldTime+.11;if(worldTime>=h.next){h.next=worldTime+1.1;honk593(c)}}
}
const horn593=c=>!!c&&hold593?.c===c&&!hold593.kit&&!!key.e;
function pitch593(c){
 const big=trail44(c)||CAR[c.type].h>1.86,f=(big?271:motorCycle(c)?439:359)+(c.type%5)*8;
 return {hz:f,top:f*1.221,gain:1.12,mix:.72,lag:.009}
}
function prompt593(a,c){
 if(!c||!ready559(c)||hold593)return a;
 const at=a.findIndex(v=>v[0]==='e'),on=manual559(c)?.tone;
 if(at>=0){if(a[at][1]!=='Stop in the aisle')return a;a.splice(at,1)}
 a.push(['e',on?'Siren off · hold for tone':'Siren · hold for horn',press593]);return a
}
// Drivers ahead hear it and make room: move to the kerb if it is free and
// wait there, otherwise ease off. They carry on once it has gone by.
function siren593(){const c=car(),w=c&&manual559(c);return w&&w.bar===2&&(w.tone||w.over)?c:null}
function clear593(c,link,D){
 const u=siren593();if(!u||u===c||link||c.turnTo||c.deck88||c.patrol||lightRide(c)||abs(u.x-c.x)>52||abs(u.z-c.z)>52)return null;
 const along=(u.x-c.x)*sin(c.a)-(u.z-c.z)*cos(c.a),same=cos(c.a-u.a);
 if(same<-.7)return along>0&&along<34?{goal:6}:null;
 if(same<.7||along>4||dist(u,c)>50||abs((u.x-c.x)*cos(c.a)+(u.z-c.z)*sin(c.a))>9)return null;
 const v=roadAxes[c.d],l=roadLeg(c.ix-v[0],c.iz-v[1],c.d);if(!l||D<17)return null;
 const at=alongLeg(l,c),side=acrossLeg(l,c),half=CAR[c.type].l*.5;
 const reach=6.86-CAR[c.type].w*.5,blocked=G.cars.some(b=>{
  if(b===c||b.removed||b.deck88||abs(b.x-c.x)>24||abs(b.z-c.z)>24)return false;
  const s=alongLeg(l,b)-at;return s>-half-CAR[b.type].l*.5-.8&&s<13+half&&abs(acrossLeg(l,b)-reach)<2.05
 });
 c.stall=0;c.plan=null;
 if(blocked||cycleZone152(c)||frontage88.has(l.key))return side>4.4?{goal:0}:{goal:7};
 return {goal:side>reach-.45?0:Math.max(3.4,Math.min(6.4,c.s)),bend:lanePoint(l,cl(at+5.4,0,SPAN),reach)}
}
