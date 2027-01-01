// Player flight uses the same vertical impulse as the free jump. Only the
// wardrobe loops its own clock. A landing is transient, never part of a save.
const landed692=new WeakMap();
// Releasing a key doesn't instantly stop a runner, especially in the air.
// Match cadence and reach to the same measured stride without changing the
// movement input, stamina use or the noise value the simulation reads.
function effort692(m){
 const v=stride113;
 if(!v||v.a!==p||v.at!==worldTime||needsCrutches(p))return m;
 const speed=Math.hypot(v.vx,v.vz);
 const rate=speed<1.5?.61*speed/1.5:speed<3.8?.61+.22*(speed-1.5)/2.3:.83+.17*cl((speed-3.8)/3.6,0,1);
 return Math.max(m,rate)
}
function jump692(f,preview,demo,leap){
 let t=0,bend=0;
 if(preview){
  if(demo!=='jump')return null;
  const at=mod(realTime,1.9);
  t=cl((at-.32)/.78,0,1);bend=at<.32?sin(PI*at/.32)**2:at>1.1&&at<1.39?sin(PI*(at-1.1)/.29)**2:0
 }else if(p&&(f===p.f||faceActors.get(f)===p)){
  if(leap)t=cl((5.1-jumpV)/10.2,.001,.999);
  else{const since=worldTime-(landed692.get(p)??-5);if(since<0||since>=.24)return null;bend=sin(PI*since/.24)**2}
 }else return null;
 return {air:sin(PI*t),bend,t}
}
function bounce692(phase,m,gait,j){
 const c=contact383(m),weight=cos(phase*2-PI*(1+c));
 // The hips are lowest as the planted leg bears the body's weight, not
 // when the foot swings forward. Keep each character's carriage and spring.
 return (.012-weight*(.021+.017*m))*m*(.61+.39*gait[3])*(1-(j?.air||0))-(j?.bend||0)*.095
}
function leg692(f,phase,side,m,knee,foot,hip,j,bare){
 const t=mod(phase-side*PI*.5,TAU)/TAU,c=contact383(m),u=portion(t,c,1),run=portion(m,.66,1),fade=easeBody(m/.29);
 const air=j?.air||0,fold=sin(PI*u),ground=bare||f.shoes===bare458?.117:.109;
 // Push off behind the hip, recover the heel and bring the knee through.
 // Below the heel, stance speed exactly cancels world displacement.
 foot[2]=fade*(sole383(f,m,t)+.106*run*fold*sin(TAU*u));
 foot[1]=ground+m*fold*(.084+.238*run)*(.82+.42*run*cos(PI*u));
 if(air){
  const lead=side*(1-.38*j.t);
  foot[1]=mix(foot[1],.31+lead*.05,air);foot[2]=mix(foot[2],.095-lead*.27,air)
 }
 knee[0]=mix(knee[0],foot[0],.45);
 leg527(knee,foot,hip+.018);
 // Shift the knee ahead of the ankle. The joint flexes further with a
 // raised heel, but the foot never gets pulled off the planted surface.
 knee[2]-=.043*run*fold+.031*air
}
function arms692(phase,side,m,e,h,x,should,gait,tread,j,r){
 const full=cl(m,0,1),load=r?.step586,run=portion(full,.61,1),c=load?.stance??contact383(full);
 const dir=side*sin(phase+PI*(.5-c));
 const across=load?cl(abs(load.vx*cos(r.yaw)+load.vz*sin(r.yaw)),0,1):0;
 const drive=dir*full*(.63+.35*run)*(.61+.39*gait[4])*(1-tread*.013)*(1-.48*across);
 const back=drive+.075,front=back-(.35+run*.94+.19*drive),weight=easeBody(full/.36);
 const y=should-.022;
 e[0]=mix(e[0],x*(1.02+across*.24),weight);e[1]=mix(e[1],y-.271*cos(back),weight);e[2]=mix(e[2],.275*sin(back),weight);
 h[0]=mix(h[0],x*(.98+.28*across+.17*drive),weight);h[1]=mix(h[1],e[1]-.284*cos(front),weight);h[2]=mix(h[2],e[2]+.285*sin(front),weight);
 if(j){
  const v=j.air,land=j.bend;
  e[0]=mix(e[0],x*1.51,v);e[1]=mix(e[1],y-.012+side*.074,v);e[2]=mix(e[2],-.113,v)+land*.12;
  h[0]=mix(h[0],x*1.52,v);h[1]=mix(h[1],e[1]+.14+side*.092-.19*j.t,v)+land*.093;h[2]=mix(h[2],-.312,v)-.105*land
 }
}
