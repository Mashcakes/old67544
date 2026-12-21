function seatCamera62(c,yaw){
 const {cabZ}=glass62(c),side=G.rideJob?1:-1,s=sitting62(c,p.f,side,cabZ),back=easeBody(portion(abs(ad(c.a,yaw)),1.95,2.96));
 const head=localPoint(c,s.x-side*back*.379,.105-s.z+back*.095);
 camera({...head,y:Math.max(.35,s.eye+.025-vehicleDrop(c))},yaw,cl(camPitch-.223,-.407,.618),.014,cl(W/H*1.37,1.07,1.53))
}
function insideCar62(c){
 const d=CAR[c.type],{cabZ}=glass62(c),s=sitting62(c,p.f,G.rideJob?1:-1,cabZ),w=d.w*.458,z=s.z,y=s.eye;
 const trim=upholstery[c.cargo?.trim||0]||'#3d5266',dark='#191d27',edge=tint(trim,1.31),accent=d.used?'#9d6941':trim,ev=electric(c),light=ev?'#8adae9':d.used?'#edb475':'#d7d5c5';
 tr(c.x,c.z,c.a,-vehicleDrop(c));
 const front=z-1.04,top=y+.361,base=y-.36,rear=z+cl(d.l*.36,1.23,1.91);
 box(0,base-.49,z,w*2.02,.057,3.38,dark);
 box(0,base-.145,front-.542,d.w*.956,.102,1.133,c.col);
 box(0,base-.491,front+.145,w*2.041,.465,.457,dark);
 box(0,base-.101,front+.381,w*2,.028,.031,accent);
 box(0,top-.039,z-.719,w*2,.104,.235,dark);
 if(ev){box(0,top+.032,z+.522,w*1.817,.049,2.36,'#384957');box(0,top,z+.461,1.621,.053,.103,dark)}else box(0,top+.007,z+.522,w*2,.06,2.36,dark);
 box(0,top-.207,z-.634,.024,.184,.032,dark);box(0,top-.223,z-.636,.329,.089,.029,dark);box(0,top-.215,z-.618,.309,.071,.009,'#6a7e93');
 box(0,base-.471,rear-.412,w*1.874,.528,.207,trim);box(0,base+.037,rear-.209,w*1.834,.028,.46,dark);
 box(0,base-.452,rear-.728,w*1.824,.144,.553,trim);
 for(const side of [-1,1]){
  const x=side*w;
  box(x*.526,base+.072,rear-.415,.281,.133,.147,dark);
  link([x,base-.088,front],[x*.903,top,z-.628],.054,dark,.062,7);
  link([x,base,rear],[x*.907,top,rear-.409],.091,dark,.067,7);
  box(x,base-.487,z+.223,.084,.51,rear-front-.14,dark);
  for(const r of [-.213,.787]){
   box(x*.954,base-.338,z+r,.036,.221,.838,accent);
   box(x*.927,base-.252,z+r,.101,.053,.542,edge);box(x*.925,base-.124,z+r-.115,.034,.039,.175,'#afb3b2');
   box(x*.944,base-.048,z+r,.016,.012,.746,light,night*.721)
  }
  box(x*.95,top-.045,z+.31,.132,.104,2.221,dark);box(x*.965,base,z+.405,.097,top-base,.119,dark);
  box(x*1.092,base+.043,z-.759,.233,.121,.092,c.col);box(x*1.092,base+.051,z-.709,.201,.095,.01,'#7286a2');
  box(side*w*.63,base-.089,front+.373,.198,.054,.029,trim);
  for(let i=0;i<3;i++)box(side*w*.63,base-.081+.015*i,front+.391,.168,.006,.014,'#a29fa5');
  if((G.rideJob?1:-1)!==side)chair62(c,side,cabZ,trim,true)
 }
 const screen=ev?.363:.261;
 box(0,base-.191,front+.406,screen,.237,.052,dark);box(0,base-.171,front+.437,screen-.035,.201,.01,d.used?'#4f332a':'#203045');
 for(let n=0;n<3;n++)box(-screen*.211,base-.129+.054*n,front+.447,screen*.268,.014,.011,light,.61);
 const fill=cl(c.fuel/100,0,1);box(screen*.226,base-.146,front+.45,.047,.142,.008,trim);if(fill)box(screen*.226,base-.146,front+.456,.039,.142*fill,.01,fill>.18?'#73deb0':'#ff7851',.55);
 box(0,base-.53,z-.131,.219,.32,.834,trim);for(const k of [-1,1]){cylinder(0,base-.21,z-.113+k*.093,.073,.007,'#b3bab5',10);cylinder(0,base-.202,z-.113+k*.093,.059,.004,dark,10)}
 if(G.rideJob){const f=driverOf(c),a=sitting62(c,f,-1,cabZ);steering62(c,a.x,a.eye-.301,a.z-.478,dark,true);occupant62(c,f,-1,cabZ,true)}
 tr()
}
