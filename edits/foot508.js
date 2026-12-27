// A held key is a request to press the accelerator. Keep partial stick
// input if it is lighter. There is deliberately no second control output.
const assist477=new WeakMap(),probe477={x:0,z:0,a:0,deck88:0,type:0};
function foot477(c,v){
 const tense=G.flags.biology?cl(((p.bio?.stress||0)-45)/55,0,1):0;
 const tired=G.flags.motives?cl((30-p.need.energy)/30,0,1):0;
 const first=.56+.023*tense-.031*tired-(G.weather==='Rain'?.045:0);
 const rolling=cl(v/14,0,1);
 // A shorter initial stroke in a high-output car, then relax the foot.
 return cl((first-.146*rolling)*(16/Math.max(10,CAR[c.type].acc))**.67,.26,.68)
}
function ahead477(c,v,previous){
 const posted=localLimit(c)/3.6;
 if(c.deck88||lessonFor(c))return posted;
 const sn=sin(c.a),cs=cos(c.a),at=s=>{
  probe477.x=c.x+sn*s;probe477.z=c.z-cs*s;
  return localLimit(probe477)/3.6
 };
 probe477.a=c.a;probe477.type=c.type;
 // Never accelerate into the temporary higher district reading between
 // two street segments. On a genuine lower sign, leave room to coast.
 const rise=previous!=null&&posted>previous+.35;
 const reach=rise?Math.max(42,posted*13):Math.max(32,v*v*.52);
 const roll=electric(c)&&c.build?.recovery==='coast'?.82:1.14;
 let goal=posted,last=0;
 for(const s of [7,14,23,34,47,62,79,97,118,141,166,190,218,250,290,335]){
  const limit=at(s);
  if(limit<posted-.2){
   let lo=last,hi=s;
   for(let k=0;k<5;k++){const mid=(hi+lo)*.5;if(at(mid)<posted-.2)hi=mid;else lo=mid}
   if(hi<22||rise&&limit<=previous+.4&&hi<posted*13)goal=limit;
   else goal=Math.min(goal,Math.sqrt(limit*limit+2*roll*Math.max(0,hi-7)));
   break
  }
  if(s>=reach)break;
  last=s
 }
 return goal
}
function ease477(c,fw,dt,v,d,cruising){
 if(!easy505(c)||fw<=.02||c.s<-.1||G.rideJob||d.off||d.gear==='park'||d.gear==='neutral'||d.gear==='reverse'||key[' ']){
  assist477.delete(c);return fw
 }
 const m=assist477.get(c)||{};
 const last=worldTime-m.time<.3&&abs(ad(c.a,m.a))<.34?m.road:null;
 const road=ahead477(c,v,last),target=cruising?Math.min(road,d.speed/3.6):road;
 m.road=road;m.target=target;m.time=worldTime;m.a=c.a;assist477.set(c,m);
 const gap=target-v,hold=hold468(c,v);
 // Ease into the road-load opening, or lift off completely if we entered
 // too fast. A lower limit is never grounds to press the brake for you.
 const settle=gap<0?hold*Math.max(0,1+gap*2.5):hold+gap*.258;
 return Math.min(fw,foot477(c,v),settle)
}
