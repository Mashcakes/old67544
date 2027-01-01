// Controls add a cut to an existing assignment, not unrestricted movement
// of the whole team. Rates are in field units per game second. Braking on
// skates takes longer than stopping on a hardwood floor.
const cuts693={court:[5.28,22,29],flagField:[5.76,19,21],stadium:[5.48,18,20],icePark:[5.95,12,7.4],pitch:[5.11,16,18]};
function travel693(m,s,x,z,dt){
 const [speed,accel,brake]=cuts693[m.f.id],push=Math.hypot(x,z);
 const tank=cl((s.play.en622??p.bio.stamina)/100,0,1),fade=.84+.16*tank-.08*cl(m.effort/165,0,1);
 const go=push>.17,scale=go?speed*fade/Math.max(1,push):0;
 let vx=m.vx693||0,vz=m.vz693||0;
 if(!go&&!vx&&!vz)return;
 const diff=Math.hypot(x*scale-vx,z*scale-vz),t=diff?Math.min(1,(go?accel:brake)*dt/diff):1;
 vx=mix(vx,x*scale,t);vz=mix(vz,z*scale,t);
 const a=cl(m.ux+vx*dt,-4,4),b=cl(m.uz+vz*dt,-3.4,3.4),travel=Math.hypot(a-m.ux,b-m.uz);
 if(travel>.0001){m.moved693=true;m.effort+=travel/speed}
 m.vx693=abs(a)>=4?0:vx;m.vz693=abs(b)>=3.4?0:vz;
 m.ux=a;m.uz=b
}
const checkStep693=t=>easeBody(t/.26)*(1-easeBody((t-.49)/.42));
function target693(frame,s,x,z){
 const v=s.play,id=s.f.id,a=frame.teams[0][0],huddle=!!v.snap75;
 const w=huddle?id==='stadium'?41.21:37.45:s.d.area[0]-.99,d=huddle?18.81:s.d.area[1]-.71;
 const envelope=huddle?checkStep693(s.at/v.snap75):sin(PI*s.beat);
 const ox=a.fx-x*envelope*(huddle?.47:.74),oz=a.fz-z*envelope*(huddle?.54:.76);
 // The target follows the assigned route, not the distant set formation.
 const lead=huddle?.88:id==='court'?1.09:1.03,width=huddle?1.48:id==='court'?1.67:1.48;
 const tx=cl(ox+v.dir*lead,-w,w),tz=cl(oz+v.wide*width,-d,d);
 frame.ringTarget={...worldField(id,tx,tz,.131),dx:tx-a.fx,dz:tz-a.fz,reach:Math.hypot(tx-ox,tz-oz)}
}
function grade693(m,s){
 if(!m.moved693||s.play.kick)return 0;
 const frame=sportFrame(s,m.ux,m.uz),goal=frame.ringTarget;
 if(!goal||goal.reach<.36)return 0;
 const gap=dist(frame.teams[0][0],goal);
 // A well timed stop at the ring beats running straight through it. Stay
 // neutral on a coach-controlled play; never reward opposing input.
 const gain=(goal.reach-gap)/Math.max(.8,goal.reach-.54);
 return cl(gain*.076,-.044,.076)
}
function showTarget693(t,a){
 const gap=dist(a,t),color=gap<=.55?'#91ffc1':'#79f4ed';
 ring(t.x,.118,t.z,.608,.115,'#123641',24,.8);
 ring(t.x,.135,t.z,.558,.081,color,24,.96);
 if(gap<=.55)disc(t.x,.115,t.z,.455,.455,'#32b581',18);
 else if(gap>1.41)for(let i=1;i<4;i++)disc(mix(a.x,t.x,.37+i*.084),.128,mix(a.z,t.z,.37+i*.084),.045+i*.009,.045+i*.009,color,7)
}
// Quadratic flight and separate pre-load/impact beats in real seconds. The
// defender leaves a little later; neither hangs in the air for a long shot.
function rise693(a,at,shoot){
 const span=shoot?.622:.49,t=cl(.5+at/span,0,1);
 a.lift68=4*t*(1-t)*(shoot?.475:.294);
 const knee=at<0?portion(at,-span*.5-.248,-span*.5):portion(at,span*.5,span*.5+.246);
 a.gather693=sin(knee*PI)**2*(at<0?.42:.31);
 a.raise68=easeBody(portion(at,-.46,-.067))*(1-easeBody(portion(at,shoot?.13:.054,shoot?.54:.386)));
 a.follow693=shoot?easeBody(portion(at,-.01,.14)):0
}
function kick693(r,s,team,i){
 const v=s.play,leg=s.touch75;
 if(team!==v.side||i!==(leg?leg.from:0)||!leg&&v.lost)return 0;
 const at=s.at-(leg?leg.release*v.drive75/.755:v.fire75);
 if(at<-.231||at>.31)return 0;
 // A trailing heel before the strike, then a short, controlled follow-through.
 r.swing693=.31-.76*easeBody(portion(at,-.145,.056));
 return easeBody(portion(at,-.231,-.115))*(1-easeBody(portion(at,.082,.31)))
}
