// Driver, front passenger and seat camera use the same local anchor. No
// temporary seated shapes are written back to a person's appearance.
function sitting62(c,f,s,cz){
 const d=CAR[c.type],h=d.h,w=d.w,eye=Math.min(h-.195,cl(h-.266,1.075,1.506)+cl((f.height-1)*.31,-.044,.049));
 return {x:s*w*.209,z:cz-.176-(f.height-1)*.12,eye,scale:cl(.818+(h-1.39)*.33,.71,.99)}
}
function chair62(c,s,cz,fabric,high){
 const d=CAR[c.type],x=s*d.w*.211,top=cl(d.h-.38,.896,1.365);
 box(x,.67,cz+.109,.469,top-.67,.125,fabric);box(x,.71,cz-.139,.466,.095,.473,fabric);
 for(const k of [-1,1]){box(x+.19*k,.793,cz+.021,.072,top-.798,.1,tint(fabric,.81));box(x+k*.064,top,cz+.103,.021,.055,.02,'#a4a1a6')}
 box(x,top+.043,cz+.105,.274,.135,.107,fabric);
 if(high){box(x,.786,cz+.04,.276,top-.789,.018,tint(fabric,1.17));box(x,top+.102,cz+.167,.193,.008,.008,tint(fabric,1.3))}
}
function steering62(c,x,y,z,trim,close){
 const a=(c.steer||0)*1.87,pt0=(t,r=.17)=>[x+r*cos(t+a),y+r*sin(t+a),z-.033*sin(t+a)];
 const n=close?18:10;
 for(let i=0;i<n;i++)link(pt0(i*TAU/n),pt0((i+1)*TAU/n),.019,trim,.019,5);
 for(const i of [0,PI,-PI/2])link(pt0(i,.041),pt0(i),.021,'#454851',.013,5);
 box(x,y-.038,z,.112,.083,.072,'#202635');box(x,y-.014,z+.041,.035,.025,.01,'#bcbfc7');
 link([x,y,z],[x,y-.118,z-.207],.043,trim,.061,6)
}
function occupant62(c,f,s,cz,close=false){
 const {x,z,scale,eye}=sitting62(c,f,s,cz),at=localPoint(c,x,-z),sn=f.pal.skin,ink=f.pal.shirt,d=CAR[c.type];
 const driver=s<0,width=cl(frameWidth(f),.86,1.24),phone=driver&&callerBusy(c)||c.id===p.ride&&s===(G.rideJob?1:-1)&&currentHands()==='dial'&&(G.rideJob||abs(c.s)<.5);
 const bend=sin(realTime*2.31+c.id)*.003,down=vehicleDrop(c);
 tr(at.x,at.z,c.a,eye-down+bend,scale);
 tapered(0,-.59,.033,.409*width,.343,.301,.495*width,.284,ink);box(0,-.279,0,.126,.207,.126,sn);
 if(beltOn(c)||!driver)link([s*.193*width,-.214,-.112],[-s*.192,-.605,-.159],.028,'#23232c',.027,5);
 const steer=(c.steer||0)*1.87;
 for(const i of [-1,1]){
  const t=steer+(i===1?.29:PI-.29),call=phone&&i===1;
  const hand=call?[.193,-.049,-.072]:driver?[.164*cos(t)/scale,(-.301+.163*sin(t))/scale,(-.483-.03*sin(t))/scale]:[i*.15,-.528,-.22];
  const elbow=[i*.27*width,call?-.326:-.485,driver?-.228:-.096];
  link([i*.185*width,-.26,0],elbow,.085,ink,.063,6);link(elbow,hand,.062,f.look===1?sn:ink,.049,5);oval(...hand,.056,.062,.065,sn,6);
  if(call)box(.204,-.104,-.057,.034,.18,.085,'#42738b',.39)
 }
 const hairHeight=hairRise(f),headScale=Math.min(scale,(d.h-.046-eye)/Math.max(.181,hairHeight));
 const turn=driver?cl((c.steer||0)*.66,-.39,.39):sin(realTime*.47)*.135;
 tr(at.x,at.z,c.a+turn,eye-down+bend,headScale);
 tapered(0,-.14,-.012,(f.gender==='woman'?.19:.222)*[1,.84,1.15,.97,.91][f.jaw||0],.15,.223,.304,.288,sn);
 tapered(0,.01,-.012,.304,.16,.288,.25,.25,sn);
 if(close){
  for(const k of [-1,1])oval(k*.147,0,.003,.034,.054,.039,sn,5);
  const state=faceState(f,phone?'talk':'',false,null);expressFace(f,0,state);box(0,-.017,-.164,.041,.061,.054,tint(sn,.98));
  if(!f.shades)expressiveEyes(f,0,state);faceDetails3(f,0)
 }
 if(f.shades||!close)for(const i of [-1,1])box(i*.074,.009,-.165,f.shades?.123:.047,f.shades?.064:.031,.021,'#151c28');
 hair3(f,0,0,!close);
 tr(c.x,c.z,c.a,-down)
}
function openCabin(c,w,l,h,cd,cz,ch,color){
 const trim=upholstery[c.cargo?.trim||0]||'#3c4555',close=c.id===p.ride||dist(c,p)<15||c.showroom,old=CAR[c.type].used;
 box(0,.834,cz,w*.808,.037,cd*.91,'#222935');
 box(0,.846,cz-cd*.368,w*.775,.111,.233,old?'#583b35':trim);box(0,.84,cz,.157,.102,cd*.58,'#232934');
 box(0,.876,cz-cd*.355+.118,old?.203:.282,old?.06:.119,.02,old?'#eaa867':'#69b5cd',.42);
 box(0,h-.139,cz-cd*.319,.292,.075,.049,'#272c38');
 const rear=cd>2.28;if(rear)box(0,.809,cz+cd*.304,w*.743,.214,.184,trim);
 for(const s of [-1,1]){
  const x=s*w*.404;
  for(const end of [-1,1])link([x,.849,cz+end*cd*.476],[x*.945,h-.024,cz+end*cd*(old?.383:.343)+.076],.055,color,.068,5);
  if(rear)box(x*.51,.987,cz+cd*.307,.223,.127,.115,trim);
  chair62(c,s,cz,trim,close);
  const player=c.id===p.ride&&s===(G.rideJob?1:-1),driver=s===-1&&occupiedCar(c);
  const f=driver?driverOf(c):player?p.f:null;
  if(s===-1&&close){const anchor=sitting62(c,f||p.f,s,cz);steering62(c,anchor.x,anchor.eye-.301,anchor.z-.483,old?'#76513c':'#151a24',close)}
  if(s===1&&c.booking)passenger3(c);
  if(!f||exchange?.c===c&&exchange.time>.2&&(s===1?exchange.kind==='drop':exchange.kind==='pull'||exchange.kind==='cede'&&exchange.time<.86))continue;
  occupant62(c,f,s,cz,close)
 }
}
function seatCamera62(c,yaw){
 const {cabZ}=glass62(c),s=sitting62(c,p.f,G.rideJob?1:-1,cabZ),head=localPoint(c,s.x,.067-s.z);
 camera({...head,y:Math.max(.35,s.eye+.042-vehicleDrop(c))},yaw,cl(camPitch-.221,-.34,.385),.025,cl(W/H*1.41,1.11,1.54))
}
// A camera-safe cutaway windshield. Leave enough headroom on the small
// models, and keep the frame at its actual position when looking sideways.
function insideCar62(c){
 const d=CAR[c.type],{cabZ}=glass62(c),s=sitting62(c,p.f,G.rideJob?1:-1,cabZ),w=d.w*.46,z=s.z,y=s.eye;
 const trim=upholstery[c.cargo?.trim||0],dark='#191d27',accent=d.used?'#9d6941':trim;
 tr(c.x,c.z,c.a,-vehicleDrop(c));
 const near=z-1.07,top=y+.479,base=y-.37;
 box(0,Math.min(.699,base-.149),z-1.448,d.w*.957,.116,Math.max(1,d.l*.5+z-.754),c.col);
 box(0,base-.46,near+.18,w*2.075,.46,.4,dark);box(0,base-.151,near+.377,w*2,.021,.027,accent);
 box(0,top-.051,z-.71,w*2,.22,.241,'#212633');box(0,top+.04,z+.15,w*2,.048,1.65,dark);
 box(0,top-.081,z-.77,w*1.95,.033,.175,accent);
 box(0,top-.215,z-.635,.033,.189,.045,dark);box(0,top-.273,z-.64,.312,.089,.043,dark);box(0,top-.265,z-.616,.291,.072,.008,'#53677a');
 for(const side of [-1,1]){
  const x=side*w;
  link([x,base-.13,near],[x*.907,top,z-.695],.055,'#292935',.066,6);
  link([x*1.03,base-.15,near],[x*.941,top,z-.695],.033,c.col,.042,5);
  box(x,base-.482,z+.027,.095,.51,2.38,dark);box(x,base-.031,z+.047,.101,.055,2.33,accent);
  box(x*.96,top-.037,z+.15,.112,.21,1.95,dark);box(x*.985,base,z+.42,.084,.878,.114,dark);
  box(x*1.056,base+.063,z-.765,.193,.113,.084,c.col);box(x*1.056,base+.069,z-.72,.166,.092,.009,'#67768f');
  chair62(c,side,cabZ,trim,true)
 }
 if(G.rideJob){const f=driverOf(c),a=sitting62(c,f,-1,cabZ);steering62(c,a.x,a.eye-.301,a.z-.483,dark,true);occupant62(c,f,-1,cabZ,true)}
 tr()
}