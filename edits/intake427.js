function bay427(c){
 const door=L.station.entry,choices=[];
 for(let k=0;k<4;k++){
  const edge=legAt(door,k);if(!edge||acrossLeg(edge,door)<0)continue;
  for(const delta of [-8,-16,0,8,16,-22,22]){
   const at=alongLeg(edge,door)+delta;if(at<22||at>SPAN-21)continue;
   const end=endpoint201([edge.i,edge.j,k,at]),pt=end.here;
   if(dist(pt,door)>34||[...tripsToStation.values()].some(v=>v.c!==c&&v.bay427&&dist(v.dock,pt)<7.4))continue;
   const gate=localPoint(pt,1.61,-.51);
   if(!canStand(gate,.36)||!clearDrivePath(c,end.path,G.cars.filter(b=>b!==c&&!b.ai&&!b.removed)))continue;
   end.score=dist(door,gate)+(clearLine(door,gate,.39)?0:14);choices.push(end)
  }
 }
 return choices.sort((a,b)=>a.score-b.score)[0]
}
function guide427(c,bay){
 const parked=G.cars.filter(b=>b!==c&&!b.removed&&!b.ai&&!b.serviceRide&&!b.returnNav);
 const route=connectRoads(c,depart61(c,parked),[bay]);return route&&assembleGuide(c,route)
}
function intake427(t,dt){
 const {c,d,event427:e}=t,door=L.station.entry;
 if(!t.walk427){
  c.braking=true;c.s=Math.max(0,c.s-dt*11);
  if(c.s>.04){const delta=Math.min(dist(c,t.dock),c.s*dt);moveVehicle(c,sin(c.a)*delta,-cos(c.a)*delta);return}
  const driver=freeFoot(localPoint(c,1.61,-.51)),officer=freeFoot(sideSpot(c,-1));
  if(!t.driver||dist(c,driver)>2.6||dist(c,officer)>2.6)return;
  const make=(f,side,z,to)=>{const from=localPoint(c,.48*side,z);return {...from,from,to,side,a:c.a,lot:'',motion:0,ph:0,f}};
  c.s=0;t.walk427={time:0,passenger:make(t.driver,1,-.51,driver),officer:make(driverOf(c),-1,.38,officer)};
  plans384.delete(c);e.status='Arrived at Central Station'
 }
 const walk=t.walk427,{passenger:a,officer:o}=walk;
 if(walk.time<2.12){
  walk.time+=dt;
  const k=cl(walk.time/2.12,0,1);
  c.doorSide=k<.5?-1:1;c.door=swing71(mod(2*k,1));
  for(const b of [o,a]){
   const u=easeBody(portion(k,b===o?.1:.59,b===o?.41:.92));
   b.x=mix(b.from.x,b.to.x,u);b.z=mix(b.from.z,b.to.z,u);b.a=c.a+b.side*u*1.42;
   b.step423=-.36*(1-u);b.motion=sin(u*PI)*.46;b.ph+=dt*5;b.out=u>.01
  }
  if(o.out)c.vacant=true;if(a.out)t.driver=null;return
 }
 c.door=0;e.status='Walking to intake';
 // The passenger waits if the officer is still walking around the hood.
 const gap=dist(o,a);
 if(gap<4.35&&dist(a,door)>.49)walkToward(a,door,dt,1.68,.32);else a.motion=0;
 if(gap>1.44||dist(o,door)>2.1)walkToward(o,dist(a,door)<1?door:a,dt,1.98,.44);
 else{o.motion=0;o.a=angle(o,a)}
 if(dist(a,door)>.75||dist(o,door)>2.6)return;
 o.unit=c.id;o.step423=0;o.react='';o.motion=0;o.receipt423='Checked in at Central.';o.until423=worldTime+2.6;
 c.officer426=o;arriveStation(d);delete c.officer426
}
function drawIntake427(walk){
 for(const b of [walk.officer,walk.passenger])if(b.out&&visible(b,2))humanoid(b.f,b.x,b.z,b.a,b.ph,b.motion,b.step423||0,1,walk.time<2.12?'reach':'')
}