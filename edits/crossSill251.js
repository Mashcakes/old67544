function sill251(f,e){
 const {c,side}=e,seat=side,cz=glass62(c).cabZ,q=sitting62(c,f,seat,cz),eye=localPoint(c,q.x,-q.z);
 const t=cl(e.kind==='board'?e.time/e.duration:1-e.time/e.duration,0,1);
 const travel=easeBody(portion(t,.251,.793)),sink=easeBody(portion(t,.236,.61)),turn=easeBody(portion(t,.296,.75));
 const fold=sin(PI*turn),duck=sin(PI*sink),scale=mix(f.height,q.scale,sink),fore=.255*fold;
 const target=e.target,yaw=c.a-side*(1-turn)*1.415;
 return {x:mix(target.x,eye.x,travel)+sin(c.a)*fore,z:mix(target.z,eye.z,travel)-cos(c.a)*fore,
  eye:mix(1.59*f.height+heelGain(f)*.01,q.eye,sink)-.145*duck-.051*fold,
  yaw,scale,fold,seat,side,t,cz,sink,turn,travel}
}
function stepLegs251(v,f){
 const {t,side,scale,eye,travel}=v,col=f.pal.pants;
 for(const k of [-1,1]){
  const lead=k===side?.166:0,step=easeBody(portion(t,.21+lead,.622+lead)),lift=sin(PI*step);
  const knee=[k*(.117+.062*lift),mix(-1.089,-.594,step)+lift*.146,-.073-.306*step-.125*lift];
  const floor=(mix(.113,.411,step)-eye)/scale+.156*lift,ankle=[k*(.128+.075*lift),floor,-.037-.481*step];
  link([k*.111,-.659,.009],knee,.105,col,.088,6);link(knee,ankle,.089,col,.061,6);
  box(ankle[0],floor-.067,ankle[2]-.029,.132,.1,.181,f.pal.shoes||'#272c33')
 }
 if(travel<.99)tapered(0,-.789,.012,.37,.123,.281,.386,.289,col)
}
function reach251(v,i,width,elbow,hand){
 const grip=easeBody(portion(v.t,.497,.817)),reach=i===v.side?sin(PI*portion(v.t,.031,.363))+.59*sin(PI*portion(v.t,.638,.967)):0;
 elbow[2]=mix(-.036,elbow[2],grip)-.127*reach;
 hand[0]=mix(i*.255*width,hand[0],grip)+i*.127*reach;
 hand[1]=mix(-.739,hand[1],grip)+.102*reach;hand[2]=mix(-.087,hand[2],grip)-.383*reach
}
function rideBody71(f,e){
 if(e===exchange&&camMode===1)return;
 const v=sill251(f,e);occupant62(e.c,f,v.seat,v.cz,true,v);tr()
}
function crossingEye251(e){
 const v=sill251(p.f,e),a=camYaw;
 const yaw=a+ad(a,e.c.a)*v.travel;
 camera({x:v.x+.115*sin(yaw),z:v.z-.115*cos(yaw),y:v.eye+.023-vehicleDrop(e.c)},yaw,cl(camPitch-.223,-.407,.618)+.147*v.fold,.014,cl(W/H*1.37,1.07,1.53))
}
