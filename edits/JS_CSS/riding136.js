function streetCamera136(s,h,b){
 const l=leg134(h),r=lines134[h.key],w=W/H,t=b.age,base=lift126(b.x,b.z),park=t<-3.35||t>l.seconds+.42;
 if(park){
  const here=t<0?hub134(l.from):hub134(l.to),k=bay134(hubId134(here)).q;
  const eye=point136(k,4.72,s.view===2?-7.42:7.21),yaw=k.a+(s.view===2?-2.55:-.424);
  camera({...eye,y:2.16},yaw,.08,0,cl(w*1.051,1.017,1.682));return
 }
 if(s.view===1){const q=point136(b,-.123,3.812);camera({...q,y:base+1.969+sin(worldTime*5)*.012},b.a+.071,.053,0,cl(w*.979,.914,1.422))}
 else{
  const a=b.a+(s.view===0?-.41:.62),pitch=s.view===2?.658:.213;
  const d=cl(11.5/Math.min(1,w*.8),9.5,17.52),tgt={x:b.x,z:b.z,y:base+1.596};
  // Ease in when a balcony or an overhead carriageway is in the shot.
  let lean=pitch;
  for(let i=0;i<4;i++){camera(tgt,a,lean,d,1.715);const [x,y,z]=CAM.eye;if(!cameraBlock87(x,z,y))break;lean+=.182}
 }
}
function streetRide136(s,h){
 const r=lines134[h.key],l=leg134(h),b=pos134(h),age=b.age;
 streetCamera136(s,h,b);
 const state=lightState(),meshes=[];markers=[];drawSky(state);
 for(const z of chunks)if(z.always||inFrame58(z)&&!cutDeck88(z,null)&&!cutSpan126(z))meshes.push(z.m);
 warningLights();drawSignalLights();activeCoast();streetFleet136(h);
 for(const v of G.cars)if(!v.removed&&visible(v,4)&&dist(v,p)<106&&!cutDeck88({sky:v.deck88},null))vehicle(v,simple58(v,34));
 for(const a of walkers)if(!a.ride&&!a.gone&&visible(a,1.8)&&dist(a,p)<38)drawPasserby(a,'');
 for(const a of people())if(a!==p&&!a.ride&&!a.lot&&!a.ward&&!a.dead&&dist(a,p)<34&&visible(a,2))humanoid(a.f,a.x,a.z,a.a,a.ph||0,a.motion||0,0,1,'',true);
 if(age<-4.54){const q=hub134(l.from);humanoid(p.f,q.x,q.z,bay134(l.from).q.a-PI/2,0,0,0,1,'listen')}
 // During a long wait draw the incoming unit at its real street position.
 const unit=age<-r.dwell?onLine134(r,h.unit,sec134()):h;
 if(unit){const q=unit===h?b:pos134(unit);if(dist(q,p)<130)coach136(q,dist(q,p)>32,true,unit===h?s:null)}
 tr();meshes.push(finishMesh(true));renderMeshes(meshes);ink2.clearRect(0,0,W,H)
}
function rideScreen136(s){
 const h=s.hops[s.i];if(lines134[h.key].rail)railway136(s,h);else streetRide136(s,h)
}