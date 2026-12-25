// Easy drive: the left Shift assist as a relaxed, lawful way of driving, not
// a cap on a floored pedal. Holding the key now means "go"; how hard the car
// is driven comes from who is driving it.
//  · the foot: a calm, practised driver rolls on gently; stress makes it
//    heavier, fatigue lighter. It is scaled so every car pulls away at about
//    the same everyday rate, and it eases off over the last few km/h.
//  · the road ahead: the limit is read where the car is and up to 84 m in
//    front. A lower zone ahead is met by lifting off early. A short stretch
//    with a higher figure (the middle of a junction reads the district
//    default, not the street) is ignored until it has lasted 16 m.
//  · the gearbox sees the same light pedal, so it shifts early.
const assist477=new WeakMap(),probe477={x:0,z:0,a:0,deck88:0,type:0};
function foot477(c){
 const b=p.bio||{},tense=G.flags.biology?cl(((b.stress||0)-45)/55,0,1):0,tired=G.flags.motives?cl((30-p.need.energy)/30,0,1):0;
 const base=.5+.1*tense+(trait('wheelman')?.05:0)-.04*cl((p.skills.drive||0)/10,0,1)-.06*tired;
 return cl(base*16/Math.max(8,CAR[c.type].acc),.24,.72)
}
function ahead477(c){
 let target=localLimit(c)/3.6;
 if(c.deck88||lessonFor(c))return target;
 const sn=sin(c.a),cs=cos(c.a);
 probe477.a=c.a;probe477.type=c.type;
 const here=target,at=s=>{probe477.x=c.x+sn*s;probe477.z=c.z-cs*s;return localLimit(probe477)/3.6};
 let before=0,high=here;
 for(const s of [8,16,26,38,52,68,84]){
  const lim=at(s);
  if(lim<high-.2){
   // Find where the lower zone starts to within a metre, so the easing is smooth.
   let lo=before,hi=s;
   for(let k=0;k<4;k++){const mid=(lo+hi)/2;if(at(mid)<high-.2)hi=mid;else lo=mid}
   // Slow at an easy 1.5 m/s² and be at the lower figure 16 m before it.
   target=Math.min(target,Math.sqrt(lim*lim+3*Math.max(0,hi-16)))
  }
  // A higher figure only counts once it reaches 16 m ahead without a break.
  if(s<=16)target=Math.min(target,lim);
  high=Math.min(high,lim);before=s
 }
 return target
}
function ease477(c,fw,dt,v){
 if(!limiterOn()||footPowered(c)||fw<=.02||c.s<-.1||G.rideJob||rig(c).mode==='sport'){assist477.delete(c);return fw}
 const m=assist477.get(c)||{pedal:0},target=ahead477(c),gap=target-v,foot=foot477(c);
 m.target=target;m.t=worldTime;assist477.set(c,m);
 const hold=hold468(c,v),want=gap<=.05?hold:Math.min(foot,Math.max(hold,foot*gap/4.5+.06));
 // A foot moves over about a third of a second; it does not step.
 m.pedal=mix(m.pedal,Math.min(fw,want),1-Math.exp(-dt/.35));
 return Math.min(fw,Math.max(m.pedal,.03))
}
