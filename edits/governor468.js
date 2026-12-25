// A speed limiter closes the throttle; it is not a brake pedal. Three cases:
//  holding the limit    the pedal reads the part-throttle that level road needs
//  a little over        lift off: engine braking and drag, no brake lamps
//  well over (new zone) a firm, ordinary stop rate with the lamps on, eased off
//                       before the limit so the car does not pitch at the end
// The old rule cut 8 m/s² with the lamps on at every lower zone, and left the
// engine reading full throttle for as long as the key was held at the limit.
const hold468=(c,v)=>cl(.085+.5*(v/Math.max(8,CAR[c.type].max))**2+(c.cargo?.02:0),.06,.62);
function limitSpeed(c,old,dt){
 if(!limiterOn()){c.ease468=false;return}
 const limit=localLimit(c)/3.6,over=c.s-limit,pedal=pedals439.get(c),mine=pedal&&pedal.t===worldTime;
 if(over<=0){
  c.ease468=false;
  // Feather in over the last 1.2 m/s so the note settles before the limit.
  if(mine&&over>-1.2&&pedal.open>0)pedal.open=Math.min(pedal.open,Math.max(hold468(c,c.s),-over/1.2));
  return
 }
 const past=old-limit;
 if(past<=.01){c.ease468=false;c.s=limit;if(mine&&pedal.open>0)pedal.open=Math.min(pedal.open,hold468(c,limit));return}
 if(past>2.2)c.ease468=true;else if(past<=.6)c.ease468=false;
 const rate=c.ease468?cl(2.4+.35*past,2.4,4.6):1.5+.03*old;
 if(c.ease468)c.braking=true;
 if(mine)pedal.open=0;
 c.s=Math.min(c.s,Math.max(limit,old-rate*dt));
 // The assist is complying. A patrol does not time a car that is slowing for the sign.
 if(c.fast>.6)c.fast=.6
}
