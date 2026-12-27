function booked555(c){return !!(c?.booking&&p?.ride===c.id&&c.type===8&&tripsToStation.get(c.booking)?.d.key===personalId())}
function myEscort555(){return p?.inCustody&&tripsToStation.get(courtFor(p)?.id)}
function riderMesh555(){const t=myEscort555();return t?.approach384&&t.load525>.03?t:null}
function transferHint555(d){
 const t=tripsToStation.get(d.id);
 if(!t)return 'Waiting for a patrol unit';
 const name=driverOf(t.c).name;
 if(!t.approach384)return name+' · Driving to Central Station';
 if(t.driver)return 'Rear seat · '+name+' returning to the wheel';
 if(t.load525)return 'Boarding the rear seat';
 return (t.secure555||0)<1.38?name+' · Placing you in custody':name+' · Escorting you to the patrol car'
}
function custodyDebug555(){
 let h='';for(const t of tripsToStation.values()){
  const u=t.c;
  h+=group371('Transport · unit '+u.id,esc(transferHint555(t.d)),timeFact('Arresting officer',esc(driverOf(u).name))+timeFact('In custody',esc(t.d.name))+timeFact('Officer',t.staff384?'On foot':'At the wheel')+timeFact('Passenger',t.driver?'Rear right':'On foot'))
 }return h
}
function cuffs555(s,e,h,should){
 const t=myEscort555();if(!t||!t.approach384)return;
 const u=easeBody(portion(t.secure555||0,.19,1.12));
 for(let i=0;i<3;i++){e[i]=mix(e[i],[s*.221,should-.301,.147][i],u);h[i]=mix(h[i],[s*.068,should-.46,.269][i],u)}
 if(u>.95){const x=h[0];oval(x,h[1]+.058,.239,.063,.029,.061,'#77828e',7);link([x,h[1]+.06,.253],[0,h[1]+.046,.253],.012,'#c3c9cb',.012,6)}
}
function secure555(t,a,o,dt,step,pace){
 if(t.secure555>=1.38)return false;
 step(a,a,0,0);o.a=angle(o,a);
 if(dist(o,a)>1.25){step(o,a,pace+.24,.86);return true}
 o.motion=0;o.board384=true;
 t.secure555=Math.min(1.38,(t.secure555||0)+dt);
 a.a+=cl(ad(a.a,o.a),-2.93*dt,2.93*dt);
 if(t.secure555>=1.38){o.board384=false;hudTimer=0}
 return true
}
function sill555(t){
 if(t.driver||p.lot||!visible(t.c,5))return;
 const c=t.c,v=sill454(p.f,{c,side:1,target:p,time:t.load525,duration:1.54,kind:'board'},1);
 cab284(c,p.f,v,v.eye,v.cz,v.scale,false,1,v)
}
function loadRear555(t,a,o,dt,step,pace){
 const c=t.c; c.s=0;c.braking=true;
 if(t.load525>=1.54){
  c.rear428=false;c.door=0;o.board384=false;
  const driver=t.wheel555??=freeFoot(sideSpot(c,-1));
  step(o,driver,2.08,.38);if(dist(o,driver)>.72)return true;
  o.a=angle(o,c);o.board384=true;
  t.close555=Math.min(.71,(t.close555||0)+dt);c.doorSide=-1;c.door=swing71(t.close555/.71);
  if(t.close555<.71)return true;
  a.ride=c.id;Object.assign(a,coords(c));a.a=c.a;c.vacant=false;c.braking=false;t.staff384=null;t.approach384=false;t.boarding=0;t.after555=true;t.driver=a.f;
  camYaw=c.a;camHold=0;shot95=null;hudTimer=0;saveTimer=38;return false
 }
 const door=t.rear555??=curbSpot454(c,1)||freeFoot(localPoint(c,CAR[8].w*.5+.69,-.79));
 // Escort to the same side of the cruiser. The officer stays at the
 // trailing edge of the rear door until the passenger is buckled in.
 if(!t.load525){
  const sep=dist(a,o),near=dist(a,door)<3.4,before=dist(a,door)<dist(o,door);
  if(!t.stand555&&dist(a,door)<6.5){
   const yaw=angle(door,a);
   // Stand out of the swept path to the door, not just out of the door.
   const spots=[[-1.99,2.05],[-1.88,2.76],[.21,2.56],[.41,1.98],[-.78,3.01]].map(([z,x])=>localPoint(c,x,z));
   const score=q=>Math.min(1.41,dist(q,door))*Math.min(1,abs(ad(yaw,angle(door,q)))*.8)-dist(o,q)*.024;
   t.stand555=spots.filter(q=>canStand(q,.34)&&footSegment(q,door,'',.31)).sort((a,b)=>score(b)-score(a))[0];
  }
  const post=t.stand555||freeFoot(localPoint(c,CAR[8].w*.5+.91,-1.98));
  const hold=sep>2.27&&!near;
  // On a tail-first approach step clear of the rider's walking line.
  // A uniformed escort isn't in the ambient pedestrian avoidance set.
  const around=near&&!before&&sep<.96&&dist(o,post)>.18;
  step(a,hold&&!before?o:door,around||hold&&before||!near&&!before&&sep<.82?0:pace,.32);
  step(o,near?post:hold&&before?a:post,!near&&(hold&&!before||sep<.81&&before)?0:pace+.05,near?.14:.42);
  if(dist(a,door)>.47||dist(o,a)>1.97||dist(o,a)<.61)return true
 }
 t.load525=Math.min(1.54,(t.load525||0)+dt);a.a=angle(a,c);o.a=angle(o,a);runAnim=a.motion=o.motion=0;
 o.board384=true;c.doorSide=1;c.rear428=true;c.door=swing71(t.load525/1.54);
 if(t.load525>=1.54){t.driver=a.f;c.door=0;hudTimer=0}return true
}
function screen555(c,cz,d){
 // Low partition across the seat backs; sight line through clear glazing.
 const z=cz+.302,w=d.w*.414,top=d.h-.076,ink='#222b36';
 tr(c.x,c.z,c.a,-vehicleDrop(c));box(0,.471,z,w*2,.42,.044,ink);
 box(0,.89,z,w*2,.025,.035,'#697680');box(0,top-.072,z,w*2,.056,.042,ink);
 for(let s of [-1,1]){box(s*(w-.038),.883,z,.05,top-.923,.048,ink);box(s*.339,.92,z,.216,.01,.013,'#697680')}
}
