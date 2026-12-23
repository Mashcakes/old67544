# Use the same hip position for the door, on-board camera and phone. Keep
# dash fixtures at the front of the vehicle, independent of the viewer.
after(2105,part('seatView455.js'))
edit(1580,'return {c,passenger,side:passenger?1:-1}', 'return {c,passenger,side:passenger?rear454(c)||1:-1}')
edit(1580,'const {c,side,passenger}=o.seat237,{cabZ}=glass62(c),s=sitting62(c,p.f,side,cabZ),height=s.eye-vehicleDrop(c);','''const {c,side,passenger}=o.seat237,{cabZ}=glass62(c),s=anchor454(c,p.f,passenger?1:-1,cabZ),height=s.eye-vehicleDrop(c),back=passenger&&rear454(c);''')
edit(1580,'const eye=at(-side*.133,.653,.061+shake);lensPoint121(eye,at(0,0,-.106*s.scale),1.36/s.scale,o);', '''const reach=back?cl(s.z-cabZ-.188,.363,.594):.653;
  const eye=at(-side*(back?.104:.133),reach,.061+shake);
  lensPoint121(eye,at(0,0,-.106*s.scale),1.36/s.scale*reach/.653,o);''')
edit(1580,'sideView?side*.086:-side*.064,sideView?.112:.187,.009+shake','sideView?side*.086:back?-side*.309:-side*.064,sideView?.112:.187,(back&&!sideView?.058:.009)+shake')
edit(1580,"${o.seat237.passenger?'Passenger':'Driver'}</strong>","${o.seat237.passenger?rear454(o.seat237.c)?o.seat237.side===1?'Rear right':'Rear left':'Passenger':'Driver'}</strong>")
edit(2617,'const {cabZ}=glass62(c),side=G.rideJob?1:-1,s=sitting62(c,p.f,side,cabZ),back=', '''if(G.rideJob&&rear454(c))return look455(c,yaw);
 const {cabZ}=glass62(c),side=G.rideJob?1:-1,s=sitting62(c,p.f,side,cabZ),back=''')
edit(2105,' const yaw=a+ad(a,e.c.a)*v.travel;', ''' const yaw=a+ad(a,e.c.a)*v.travel;
 if(e.rear454)return look455(e.c,yaw,v);''')
edit(2617,'const d=CAR[c.type],{cabZ}=glass62(c),s=sitting62(c,p.f,G.rideJob?1:-1,cabZ),w=d.w*.458,z=s.z,y=s.eye;', '''const d=CAR[c.type],{cabZ,cd}=glass62(c),second=rear454(c),s=sitting62(c,p.f,G.rideJob?1:-1,cabZ),w=d.w*.458,z=s.z,y=s.eye;''')
edit(2617,' box(0,base-.471,rear-.412,w*1.874,.528,.207,trim);box(0,base+.037,rear-.209,w*1.834,.028,.46,dark);\n box(0,base-.452,rear-.728,w*1.824,.144,.553,trim);', ''' if(second){
  bench454(c,d.w,cabZ,cd,trim);
  const start=cabZ+rearZ454(cd)+.129;
  if(rear>start)box(0,base-.012,(start+rear)*.5,w*1.85,.044,rear-start,dark)
 }else{
  box(0,base-.471,rear-.412,w*1.874,.528,.207,trim);box(0,base+.037,rear-.209,w*1.834,.028,.46,dark);
  box(0,base-.452,rear-.728,w*1.824,.144,.553,trim)
 }''')
edit(2617,'  box(x*.526,base+.072,rear-.415,.281,.133,.147,dark);', '  if(!second)box(x*.526,base+.072,rear-.415,.281,.133,.147,dark);')
edit(2617,"if(lens?.mode==='self'||(G.rideJob?1:-1)!==side)chair62(c,side,cabZ,trim,true)","if(second&&G.rideJob||lens?.mode==='self'||(G.rideJob?1:-1)!==side)chair62(c,side,cabZ,trim,true);\n  if(second&&G.rideJob)details455(c,side,cabZ,w,base,trim,accent)")
# Grade correction for phones and the cabin meshes. A slope shouldn't tilt
# the car away from its seated occupants when the view changes.
edit(2617,'function insideCar62(c,lens=null){', '''function insideCar62(c,lens=null){
 const prev=grade88;
 if(c.deck88)grade88=slope88(c);
 try{interior455(c,lens)}finally{grade88=prev}
}
function interior455(c,lens=null){''')
edit(1580,'const at=(x,z,y)=>({...localPoint(c,s.x+x,z-s.z),y:height+y});','const at=(x,z,y)=>{const a=localPoint(c,s.x+x,z-s.z);a.y=height+y+rise455(c,a);return a};')
edit(2617,'s.eye+.025-vehicleDrop(c)','s.eye+.025-vehicleDrop(c)+rise455(c,head)')
edit(2425,'p.ride=c.id;Object.assign(p,coords(c));p.a=c.a;if(camMode===1)', 'p.ride=c.id;Object.assign(p,coords(c));p.a=c.a;runAnim=jump=jumpV=0;shot95=boom108=null;if(camMode===1)')
edit(2425,"Sound.play('action');banner(j.dest.n,rideNames[j.type]", "Sound.cue440('clip',c,{side:rear454(c)||1});banner(j.dest.n,rideNames[j.type]")
edit(2188,"setFareRoute61(j,c,g);rememberDestination(l);Sound.play('action');", "setFareRoute61(j,c,g);rememberDestination(l);")
edit(2425,"if(j.street77){j.seated77=true;", "if(j.street77){Sound.cue440('clip',c,{side:1});j.seated77=true;")
edit(2842,"  const latch=latch454(e,t);", "  const latch=latch454(e,t);\n  if(kind==='drop'&&!e.wheel284&&!e.buckle455){e.buckle455=true;Sound.cue440('release',c,{side:e.rear454||1})}")
edit(1169,'const e=v.exchange71;e.time+=dt;c.door=swing71(e.time/e.duration);', '''const e=v.exchange71;e.time+=dt;const k=e.time/e.duration;c.door=swing71(k);
  if(k>=.046&&!e.open455){e.open455=true;Sound.cue440('open',c,{side:1})}
  if(k>=.95&&!e.shut455){e.shut455=true;Sound.cue440('close',c,{side:1})}''')
edit(1169,"target,side:1,time:0,duration:1.49", "target,side:1,rear454:1,time:0,duration:on?1.78:1.87")
