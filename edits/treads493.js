// Stairs that feel like stairs. Stage 484 put the player on the flights but
// moved them like a parcel on a ramp: constant speed the instant a key was
// pressed, an instant quarter turn, a straight-line rise, and nearly three
// steps a second. Now the body rises tread by tread with the stride in time
// with the treads, speed builds and fades, turns take a moment, the body
// leans into the climb and sits back on the way down, and each tread is a
// footfall. A flight is eight treads at two steps a second going up, a
// little quicker coming down. Household members climb by the same rules.
const steps493=8,upPace493=2*run484/steps493,downPace493=2.25*run484/steps493;
function lift493(t){
 // Height along a flight, as a fraction: flat on a tread, rising through the middle of each stride.
 const k=cl(t,0,1)*steps493,i=Math.min(steps493-1,Math.floor(k)),f=k-i;
 return (i+easeBody(cl(f*1.7-.35,0,1)))/steps493
}
const ease493=(v,want,dt)=>(v||0)+cl(want-(v||0),-dt*5.2,dt*(abs(want)>abs(v||0)?3.4:5.2));
function stride493(v,dist,flight){
 // One footfall per tread on a flight, per 0.7 m on the flat. The leg cycle turns over once every two.
 const stepLen=flight?run484/steps493:.7;v.clock+=dist/stepLen*PI/9;
 v.foot=(v.foot||0)+dist/stepLen;
 if(v.foot>=1){v.foot-=1;return true}
 return false
}
